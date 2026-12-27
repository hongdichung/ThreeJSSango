import { PLAYABLE_GENERALS, ENEMY_TEMPLATES } from '../data/generals.js';

/**
 * Stylized Imperial Ink-and-Gold Three Kingdoms Portrait Generator (Canvas DataURL)
 * Renders expressive heroic portraits for dialogues, party cards, and Dynasty Warriors Musou Cut-Ins!
 */

const _portraitCache = new Map();

function hexToCss(num) {
  return '#' + (num & 0xffffff).toString(16).padStart(6, '0');
}

export function getHeroPortraitDataUrl(speakerOrId) {
  const key = String(speakerOrId || 'narrator');
  if (_portraitCache.has(key)) return _portraitCache.get(key);

  // Match by id OR Chinese name across playable heroes and enemies
  let meta = PLAYABLE_GENERALS[key] || ENEMY_TEMPLATES[key];
  if (!meta) {
    meta =
      Object.values(PLAYABLE_GENERALS).find((g) => key.includes(g.name)) ||
      Object.values(ENEMY_TEMPLATES).find((e) => key.includes(e.name.replace(/（.*）/, '')));
  }

  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  const app = meta?.appearance || { armor: 0x8f2822, cape: 0xd4af37, skin: 0xf0c8a0, helmet: 0x3b2c22, plume: 0xe6bc55 };
  const armorCol = hexToCss(app.armor);
  const capeCol = hexToCss(app.cape);
  const skinCol = hexToCss(app.skin);
  const helmCol = hexToCss(app.helmet);
  const plumeCol = hexToCss(app.plume);
  const id = meta?.id || '';
  const isFemale = id === 'sunshangxiang';
  const isOld = id === 'huangzhong' || id === 'huangzhong_boss' || id === 'zhangjiao';
  const isFierce = id === 'zhangfei' || id === 'lvbu' || id === 'huaxiong' || id === 'weiyan' || id === 'dianwei' || id === 'xuchu';
  const isStrategist = meta?.weaponType === 'fan';

  // Rich dramatic imperial radial backdrop
  const bg = ctx.createRadialGradient(80, 62, 12, 80, 84, 96);
  bg.addColorStop(0, capeCol);
  bg.addColorStop(0.55, '#2b1b15');
  bg.addColorStop(1, '#120c09');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 160, 160);

  // Subtle golden halo brushwork behind hero
  ctx.strokeStyle = 'rgba(235, 194, 92, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(80, 74, 58, 0, Math.PI * 2);
  ctx.stroke();

  if (!meta) {
    // Imperial Seal Portrait for Narrator / Messenger
    ctx.fillStyle = '#9c261f';
    ctx.beginPath();
    ctx.roundRect(38, 38, 84, 84, 10);
    ctx.fill();
    ctx.strokeStyle = '#ebc25c';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#fff5dc';
    ctx.font = 'bold 46px "Noto Serif TC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(key.slice(0, 1) || '史', 80, 82);
  } else {
    // Flowing cape silhouette
    ctx.fillStyle = capeCol;
    ctx.beginPath();
    ctx.moveTo(18, 160);
    ctx.quadraticCurveTo(32, 108, 80, 106);
    ctx.quadraticCurveTo(128, 108, 142, 160);
    ctx.closePath();
    ctx.fill();

    // Broad armored shoulders + gold pauldrons
    ctx.fillStyle = armorCol;
    ctx.beginPath();
    ctx.moveTo(24, 160);
    ctx.quadraticCurveTo(36, 114, 80, 112);
    ctx.quadraticCurveTo(124, 114, 136, 160);
    ctx.closePath();
    ctx.fill();

    // Gold collar & shoulder trim
    ctx.strokeStyle = '#ebc25c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(36, 130);
    ctx.quadraticCurveTo(80, 108, 124, 130);
    ctx.stroke();

    // Neck
    ctx.fillStyle = skinCol;
    ctx.fillRect(70, 96, 20, 22);

    // Hair back
    ctx.fillStyle = isOld ? '#dde2e8' : '#181416';
    ctx.beginPath();
    ctx.ellipse(80, 72, 34, 38, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sculpted Face oval
    ctx.fillStyle = skinCol;
    ctx.beginPath();
    ctx.ellipse(80, 74, 26, 31, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes & Heroic Sword-Brows
    const drawEye = (ex, dir) => {
      ctx.fillStyle = '#fff9f0';
      ctx.beginPath();
      ctx.ellipse(ex, 73, 7, isFemale ? 4.2 : 3.4, dir * -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1b1412';
      ctx.beginPath();
      ctx.arc(ex, 73, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex - 1, 72, 1.0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isOld ? '#e0e6ed' : '#181310';
      ctx.lineWidth = isFierce ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.moveTo(ex - dir * 9, isFierce ? 66 : 64);
      ctx.lineTo(ex + dir * 8, isFierce ? 60 : 62);
      ctx.stroke();
    };
    drawEye(68, -1);
    drawEye(92, 1);

    // Nose & Mouth
    ctx.strokeStyle = 'rgba(80, 45, 30, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(80, 74);
    ctx.lineTo(79, 85);
    ctx.stroke();

    ctx.strokeStyle = isFemale ? '#c43e3e' : '#7a4534';
    ctx.lineWidth = isFemale ? 2.6 : 2;
    ctx.beginPath();
    ctx.moveTo(73, 93);
    ctx.quadraticCurveTo(80, isFierce ? 90 : 95, 87, 93);
    ctx.stroke();

    // Iconic Beard
    if (app.beard) {
      ctx.fillStyle = isOld ? '#dde2e8' : '#181416';
      ctx.beginPath();
      ctx.moveTo(58, 92);
      ctx.quadraticCurveTo(80, id === 'guanyu' ? 148 : 124, 102, 92);
      ctx.quadraticCurveTo(80, 104, 58, 92);
      ctx.fill();
    }

    // Helmet / Scholar Guan-jin / Lu Bu Twin Pheasant Plumes
    ctx.fillStyle = helmCol;
    if (isStrategist) {
      ctx.beginPath();
      ctx.roundRect(56, 22, 48, 30, 6);
      ctx.fill();
      ctx.fillStyle = '#ebc25c';
      ctx.fillRect(54, 46, 52, 6);
    } else {
      ctx.beginPath();
      ctx.arc(80, 56, 30, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#ebc25c';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(50, 54);
      ctx.quadraticCurveTo(80, 46, 110, 54);
      ctx.stroke();
      // Plume / Lu Bu dual feathers
      ctx.strokeStyle = plumeCol;
      ctx.lineWidth = 5;
      if (id === 'lvbu') {
        ctx.beginPath();
        ctx.moveTo(74, 28);
        ctx.quadraticCurveTo(38, 6, 16, 46);
        ctx.moveTo(86, 28);
        ctx.quadraticCurveTo(122, 6, 144, 46);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(80, 26);
        ctx.quadraticCurveTo(96, 10, 116, 28);
        ctx.stroke();
      }
    }
  }

  // Aged Gold Border Frame
  ctx.strokeStyle = '#e1b860';
  ctx.lineWidth = 5;
  ctx.strokeRect(2.5, 2.5, 155, 155);

  const url = canvas.toDataURL('image/png');
  _portraitCache.set(key, url);
  return url;
}
