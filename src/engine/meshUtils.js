import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * 場景圖工具：
 * - mergeStaticMeshes：把同材質的靜態網格合併成單一 draw call，保留會動的樞紐節點
 * - disposeObject3D：釋放整棵子樹的 GPU 資源（共用貼圖不動）
 * - retireObject3D／flushRetired：換場時延後釋放，避免 shader 重新編譯造成卡頓
 */

/** 只合併單純的不透明 Mesh；透明物件要排序、InstancedMesh／SkinnedMesh 有額外狀態，一律保留原樣 */
function isMergeable(obj) {
  if (!obj.isMesh || obj.isInstancedMesh || obj.isSkinnedMesh || obj.isBatchedMesh) return false;
  if (Array.isArray(obj.material) || obj.material.transparent || obj.material.vertexColors) return false;
  if (obj.userData.noMerge || obj.renderOrder !== 0 || obj.children.length > 0) return false;
  const g = obj.geometry;
  return Boolean(g?.attributes.position && g.attributes.normal && !Object.keys(g.morphAttributes).length);
}

/** 複製幾何體並烘焙變換，統一成 position／normal／uv ＋ index，才能互相合併 */
function bakeGeometry(source, matrix) {
  const g = new THREE.BufferGeometry();
  const count = source.attributes.position.count;
  g.setAttribute('position', source.attributes.position.clone());
  g.setAttribute('normal', source.attributes.normal.clone());
  g.setAttribute('uv', source.attributes.uv ? source.attributes.uv.clone() : new THREE.Float32BufferAttribute(count * 2, 2));

  const index = source.index ? Array.from(source.index.array) : Array.from({ length: count }, (_, i) => i);
  // 鏡射（負縮放）會翻轉三角形繞序，需反轉才不會被背面剔除
  if (matrix.determinant() < 0) {
    for (let i = 0; i < index.length; i += 3) [index[i + 1], index[i + 2]] = [index[i + 2], index[i + 1]];
  }
  g.setIndex(index);
  g.applyMatrix4(matrix);
  return g;
}

/**
 * 合併 root 之下的靜態網格。
 * @param {THREE.Object3D} root
 * @param {Iterable<THREE.Object3D>} [anchors] 執行期會被移動／旋轉／切換顯示的節點；
 *   它們的變換不會被烘焙，其下的網格只會合併到它們自己底下。
 * @returns {THREE.Object3D} root（方便串接）
 */
export function mergeStaticMeshes(root, anchors = []) {
  const anchorSet = new Set(anchors);
  anchorSet.delete(root);
  root.updateMatrixWorld(true);

  for (const anchor of [root, ...anchorSet]) {
    const toLocal = anchor.matrixWorld.clone().invert();
    const buckets = new Map();

    const visit = (node) => {
      for (const child of node.children) {
        // 其他樞紐會自行處理；隱藏節點保留原樣，避免被合併後重新出現
        if (anchorSet.has(child) || !child.visible || child.userData.noMerge) continue;
        if (isMergeable(child)) {
          const key = `${child.material.id}|${child.castShadow}|${child.receiveShadow}`;
          if (!buckets.has(key)) buckets.set(key, []);
          buckets.get(key).push(child);
        }
        visit(child);
      }
    };
    visit(anchor);

    for (const meshes of buckets.values()) {
      if (meshes.length < 2) continue;
      const baked = meshes.map((m) => bakeGeometry(m.geometry, toLocal.clone().multiply(m.matrixWorld)));
      const merged = new THREE.Mesh(mergeGeometries(baked), meshes[0].material);
      merged.castShadow = meshes[0].castShadow;
      merged.receiveShadow = meshes[0].receiveShadow;
      baked.forEach((g) => g.dispose());
      meshes.forEach((m) => {
        m.removeFromParent();
        m.geometry.dispose();
      });
      anchor.add(merged);
    }
  }
  return root;
}

/**
 * 釋放子樹的 geometry 與 material。
 * 貼圖多半來自 aaaMaterials 的共用快取，預設不釋放；
 * 專屬貼圖（招牌、名牌等 CanvasTexture）請在材質上標記 userData.ownsMap = true。
 */
export function disposeObject3D(root) {
  root.traverse((obj) => {
    if (obj.isInstancedMesh) obj.dispose();
    // Sprite 的 geometry 是 three.js 全域共用，不可釋放
    if (!obj.isSprite) obj.geometry?.dispose();
    const materials = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
    for (const m of materials) {
      if (m.userData.ownsMap) m.map?.dispose();
      m.dispose();
    }
    if (obj.isLight) obj.dispose?.();
  });
}

const retired = new Map(); // scene → 等待釋放的物件

/**
 * 從場景移除 obj，但等該場景渲染過下一幀才釋放。
 * 材質一旦全數釋放，three.js 會連 shader program 一起刪除；先讓新內容沿用既有 program，
 * 換場就不必重新編譯。
 */
export function retireObject3D(scene, obj) {
  obj.removeFromParent();
  if (!retired.has(scene)) retired.set(scene, []);
  retired.get(scene).push(obj);
}

/** 在 scene 渲染完成後呼叫，釋放先前汰換的物件 */
export function flushRetired(scene) {
  const list = retired.get(scene);
  if (!list) return;
  retired.delete(scene);
  list.forEach(disposeObject3D);
}
