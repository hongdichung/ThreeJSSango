(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var or=1e3,pl=1001,ml=1002,Tl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,A=1033,te=33776,j=33777,M=33778,ne=33779,re=35840,N=35841,P=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,lt=2303,F=2400,ut=2401,dt=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,L=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in yt||(yt[t]=!0,R(...e))}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=1234567,en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function rn(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dn={DEG2RAD:en,RAD2DEG:tn,generateUUID:nn,clamp:rn,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Et=e);let t=Et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*en},radToDeg:function(e){return e*tn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new V,mn=new fn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new H,gn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=vt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new V,tr=class e extends wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pl,i=pl,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=nn(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x-=Math.floor(e.x);break;case pl:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y-=Math.floor(e.y);break;case pl:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tl,this.minFilter=Tl,this.wrapR=pl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tl,this.minFilter=Tl,this.wrapR=pl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new V,lr=new sr,ur=new V(0,0,0),dr=new V(1,1,1),fr=new V,pr=new V,mr=new V,hr=new sr,gr=new fn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new V,xr=new fn,Sr=new sr,Cr=new V,wr=new V,Tr=new V,Er=new fn,ei=new V(1,0,0),ti=new V(0,1,0),ni=new V(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new _r,r=new fn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new H}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new V(0,1,0);var U=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new U,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new U,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new U,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new U;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=an(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=fi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return vn.workingToColorSpace(gi.copy(this),e),Math.round(rn(gi.r*255,0,255))*65536+Math.round(rn(gi.g*255,0,255))*256+Math.round(rn(gi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=pt){vn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=on(pi.h,mi.h,t),r=on(pi.s,mi.s,t),i=on(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new W;W.NAMES=fi;var _i=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new W(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},vi=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new V,na=new nr,ra=new nr,ia=new nr,aa=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new V,new V,new V,new V,new V,new V,new V,new V],ca=new V,la=new oa,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=new V,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new V,Ca=new B,wa=0,Ta=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},to=new oa,no=new V,ro=new V,io=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?to.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(no,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(ro)),this.expandByPoint(no.copy(e.center).sub(ro)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ao=0,oo=new sr,so=new li,co=new V,lo=new oa,uo=new oa,fo=new V,po=new V,mo=new V,ho=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oo.makeRotationFromQuaternion(e),this.applyMatrix4(oo),this}rotateX(e){return oo.makeRotationX(e),this.applyMatrix4(oo),this}rotateY(e){return oo.makeRotationY(e),this.applyMatrix4(oo),this}rotateZ(e){return oo.makeRotationZ(e),this.applyMatrix4(oo),this}translate(e,t,n){return oo.makeTranslation(e,t,n),this.applyMatrix4(oo),this}scale(e,t,n){return oo.makeScale(e,t,n),this.applyMatrix4(oo),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,lo.min),mo.addVectors(this.boundingBox.max,lo.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(lo.min),this.boundingBox.expandByPoint(lo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(lo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(po.addVectors(lo.min,uo.min),mo.addVectors(lo.max,uo.max),lo.expandByPoint(po),lo.expandByPoint(mo)):(lo.expandByPoint(uo.min),lo.expandByPoint(uo.max))}lo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fo.fromBufferAttribute(a,t),o&&(co.fromBufferAttribute(e,t),fo.add(co)),r=Math.max(r,n.distanceToSquared(fo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fo.fromBufferAttribute(e,t),fo.normalize(),e.setXYZ(t,fo.x,fo.y,fo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_o(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _o(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=nn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vo=new V,yo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:cn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix4(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyNormalMatrix(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.transformDirection(e),this.setXYZ(t,vo.x,vo.y,vo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){bt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ta(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.data.array):Math.round(e*t)}},bo=new V,xo=new V,So=new H,Co=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bo.subVectors(n,t).cross(xo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||So.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wo=0,To=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wo++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Co().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Eo=class extends To{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,ts=new V,ns=new V,rs=new V,is=new B,as=new B,os=new sr,ss=new V,cs=new V,ls=new V,us=new B,ds=new B,fs=new B,ps=class extends li{constructor(e=new Eo){if(super(),this.isSprite=!0,this.type=`Sprite`,es===void 0){es=new ho;let e=new go(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);es.setIndex([0,1,2,0,2,3]),es.setAttribute(`position`,new yo(e,3,0,!1)),es.setAttribute(`uv`,new yo(e,2,3,!1))}this.geometry=es,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ns.setFromMatrixScale(this.matrixWorld),os.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-rs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ms(ss.set(-.5,-.5,0),rs,a,ns,r,i),ms(cs.set(.5,-.5,0),rs,a,ns,r,i),ms(ls.set(.5,.5,0),rs,a,ns,r,i),us.set(0,0),ds.set(1,0),fs.set(1,1);let o=e.ray.intersectTriangle(ss,cs,ls,!1,ts);if(o===null&&(ms(cs.set(-.5,.5,0),rs,a,ns,r,i),ds.set(0,1),(o=e.ray.intersectTriangle(ss,ls,cs,!1,ts))===null))return;let s=e.ray.origin.distanceTo(ts);s<e.near||s>e.far||t.push({distance:s,point:ts.clone(),uv:aa.getInterpolation(ts,ss,cs,ls,us,ds,fs,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ms(e,t,n,r,i,a){is.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?as.copy(is):(as.x=a*is.x-i*is.y,as.y=i*is.x+a*is.y),e.copy(t),e.x+=as.x,e.y+=as.y,e.applyMatrix4(os)}var hs=new V,gs=new V,_s=new V,vs=new V,ys=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gs.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(gs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),s=-vs.dot(_s),c=vs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(gs).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;hs.subVectors(e.center,this.origin);let n=hs.dot(this.direction),r=hs.dot(hs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,N=T-M*D,P=E-ne*D,ie=O-M*k,ae=ee-ne*k,oe=A-M*j,se=te-ne*j,ce=oe*ae-se*ie,le=N*se-P*oe,ue=ie*P-ae*N;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bs=class extends To{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xs=new sr,Ss=new ys,Cs=new io,ws=new V,Ts=new V,Es=new V,ec=new V,tc=new V,nc=new V,rc=new V,ic=new B,ac=new B,oc=new B,sc=new nr,cc=new nr,lc=new V,uc=new V,K=class extends li{constructor(e=new ho,t=new bs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(sc.fromBufferAttribute(a[e],t),o?cc.addScaledVector(sc,r):cc.addScaledVector(sc.sub(n),r))}n.add(cc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(i),Ss.copy(e.ray).recast(e.near),Cs.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Cs,ws)===null||Ss.origin.distanceToSquared(ws)>(e.far-e.near)**2)||(xs.copy(i).invert(),Ss.copy(e.ray).applyMatrix4(xs),(n.boundingBox===null||Ss.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Ts),e.getVertexAttribute(`position`,c,Es),e.getVertexAttribute(`position`,l,ec);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;uc.copy(s),uc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(uc);return c<n.near||c>n.far?null:{distance:c,point:uc.clone(),object:e}}(e,t,n,r,Ts,Es,ec,lc);if(u){let t=new V;aa.getBarycoord(lc,Ts,Es,ec,t),i&&(e.getVertexAttribute(`uv`,s,ic),e.getVertexAttribute(`uv`,c,ac),e.getVertexAttribute(`uv`,l,oc),u.uv=new B().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ic),e.getVertexAttribute(`uv1`,c,ac),e.getVertexAttribute(`uv1`,l,oc),u.uv1=new B().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z)),o&&(e.getVertexAttribute(`normal`,s,tc),e.getVertexAttribute(`normal`,c,nc),e.getVertexAttribute(`normal`,l,rc),u.normal=new V().addScaledVector(tc,t.x).addScaledVector(nc,t.y).addScaledVector(rc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};aa.getNormal(Ts,Es,ec,n.normal),u.face=n,u.barycoord=t}return u}var fc=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Tl,l=Tl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pc=class extends Ta{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mc=new sr,hc=new sr,gc=[],_c=new oa,vc=new sr,yc=new K,bc=new io,xc=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mc),_c.copy(e.boundingBox).applyMatrix4(mc),this.boundingBox.union(_c)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mc),bc.copy(e.boundingSphere).applyMatrix4(mc),this.boundingSphere.union(bc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yc.geometry=this.geometry,yc.material=this.material,yc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bc.copy(this.boundingSphere),bc.applyMatrix4(n),e.ray.intersectsSphere(bc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mc),hc.multiplyMatrices(n,mc),yc.matrixWorld=hc,yc.raycast(e,gc);for(let e=0,n=gc.length;e<n;e++){let n=gc[e];n.instanceId=i,n.object=this,t.push(n)}gc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sc=new io,Cc=new B(.5,.5),wc=new V,Tc=class{constructor(e=new Co,t=new Co,n=new Co,r=new Co,i=new Co,a=new Co){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sc)}intersectsSprite(e){return Sc.center.set(0,0,0),Sc.radius=.7071067811865476+Cc.distanceTo(e.center),Sc.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wc.x=r.normal.x>0?e.max.x:e.min.x,wc.y=r.normal.y>0?e.max.y:e.min.y,wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ec=new sr,el=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tc),n[e].setFromProjectionMatrix(Ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tl=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nl=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rl=class extends tr{constructor(e,t,n=m,r,i,a,o=Tl,s=Tl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},il=class extends rl{constructor(e,t=m,n=301,r,i,a=Tl,o=Tl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},al=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},q=class e extends ho{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ol=class e extends ho{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new G(o,3)),this.setAttribute(`normal`,new G(s,3)),this.setAttribute(`uv`,new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},sl=class e extends ho{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`normal`,new G(o,3)),this.setAttribute(`uv`,new G(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},J=class e extends ho{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cl=class e extends J{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ll=class e extends ho{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ul=class e extends ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new sr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fl=class extends dl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends fl{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var hl=new V,gl=new V,_l=new n,vl=new n,yl=new n,bl=class extends dl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(gl.subVectors(n[0],n[1]).add(n[0]),s=gl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(hl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=hl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),_l.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),vl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),yl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(_l.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),vl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),yl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(_l.calc(o),vl.calc(o),yl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Sl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Cl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var wl=class extends dl{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cl(e,n.x,r.x,i.x,a.x),Cl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends dl{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Cl(e,n.x,r.x,i.x,a.x),Cl(e,n.y,r.y,i.y,a.y),Cl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends dl{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends dl{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends dl{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sl(e,n.x,r.x,i.x),Sl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends dl{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(Sl(e,n.x,r.x,i.x),Sl(e,n.y,r.y,i.y),Sl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ru=class extends dl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(xl(a,o.x,s.x,c.x,l.x),xl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:bl,CubicBezierCurve:wl,CubicBezierCurve3:r,EllipseCurve:fl,LineCurve:El,LineCurve3:eu,QuadraticBezierCurve:tu,QuadraticBezierCurve3:nu,SplineCurve:ru}),au=class extends dl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new iu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ou=class extends au{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new El(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new tu(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new wl(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ru([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new fl(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},su=class extends ou{constructor(e){super(e),this.uuid=nn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ou().fromJSON(n))}return this}};function cu(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lu(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=lu(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(bu(o))}i.sort(gu);for(let e=0;e<i.length;e++)n=_u(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return du(a,o,n,s,c,l,0),o}function lu(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=id(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=id(i/r|0,e[i],e[i+1],a);return a&&Tu(a,a.next)&&(ad(a),a=a.next),a}function uu(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Tu(n,n.next)||wu(n.prev,n,n.next)===0)){if(ad(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function du(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=yu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?pu(e,r,i,a):fu(e))t.push(c.i,e.i,l.i),ad(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=mu(uu(e),t),du(e,t,n,r,i,a,2)):o===2&&hu(e,t,n,r,i,a):du(uu(e),t,n,r,i,a,1);break}}}function fu(e){let t=e.prev,n=e.next;if(wu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Su(r,o,i,s,a,c,p.x,p.y)&&wu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pu(e,t,n,r){let i=e.prev,a=e.next;if(wu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=yu(f,p,t,n,r),_=yu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Su(o,l,s,u,c,d,v.x,v.y)&&wu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Su(o,l,s,u,c,d,y.x,y.y)&&wu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Su(o,l,s,u,c,d,v.x,v.y)&&wu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Su(o,l,s,u,c,d,y.x,y.y)&&wu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Tu(r,i)&&Eu(r,n,n.next,i)&&nd(r,i)&&nd(i,r)&&(t.push(r.i,n.i,i.i),ad(n),ad(n.next),n=e=i),n=n.next}while(n!==e);return uu(n)}function hu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Cu(o,e)){let s=rd(o,e);o=uu(o,o.next),s=uu(s,s.next),du(o,t,n,r,i,a,0),du(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function gu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function _u(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Tu(e,n))return n;do{if(Tu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);nd(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&vu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=rd(n,e);return uu(r,r.next),uu(n,n.next)}function vu(e,t){return wu(e.prev,e,t.prev)<0&&wu(t.next,e,e.next)<0}function yu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function bu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Su(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xu(e,t,n,r,i,a,o,s)}function Cu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Eu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(nd(e,t)&&nd(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(wu(e.prev,e,t.prev)||wu(e,t.prev,t))||Tu(e,t)&&wu(e.prev,e,e.next)>0&&wu(t.prev,t,t.next)>0)}function wu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Tu(e,t){return e.x===t.x&&e.y===t.y}function Eu(e,t,n,r){let i=td(wu(e,t,n)),a=td(wu(e,t,r)),o=td(wu(n,r,e)),s=td(wu(n,r,t));return!!(i!==a&&o!==s||i===0&&ed(e,n,t)||a===0&&ed(e,r,t)||o===0&&ed(n,e,r)||s===0&&ed(n,t,r))}function ed(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function td(e){return e>0?1:e<0?-1:0}function nd(e,t){return wu(e.prev,e,e.next)<0?wu(e,t,e.next)>=0&&wu(e,e.prev,t)>=0:wu(e,t,e.prev)<0||wu(e,e.next,t)<0}function rd(e,t){let n=od(e.i,e.x,e.y),r=od(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function id(e,t,n,r){let i=od(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ad(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function od(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sd=class{static triangulate(e,t,n=2){return cu(e,t,n)}},cd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ld(e),ud(n,e);let a=e.length;t.forEach(ld);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ud(n,t[e]);let o=sd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ld(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ud(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var dd=class e extends ho{constructor(e=new su([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?fd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;cd.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];cd.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let te=[],j,M=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=cd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=cd.triangulateShape(e,t)}let re=ne.length,N=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],M[e],N):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],M[t],N):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<re;e++){let n=ne[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<re;e++){let n=ne[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];ae(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];ae(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;P(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];P(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function P(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function oe(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new iu[i.type]().fromJSON(i)),new e(r,t.options)}},fd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}},pd=class e extends ho{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},md=class e extends ll{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},hd=class e extends ho{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gd=class e extends ho{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new G(s,3)),this.setAttribute(`normal`,new G(c,3)),this.setAttribute(`uv`,new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},_d=class e extends ho{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vd=class e extends ho{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},yd=class e extends ho{constructor(e=new nu(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new iu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Sd(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Sd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function xd(e){let t={};for(let n=0;n<e.length;n++){let r=bd(e[n]);for(let e in r)t[e]=r[e]}return t}function Sd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Cd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var wd={clone:bd,merge:xd},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ef=class extends To{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tf=class extends ef{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Y=class extends To{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends To{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rf=class extends To{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},af=class extends To{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function of(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},lf=class extends cf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},uf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},df=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ff=class extends cf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hf(n,t,g,y,r);i[p]=pf(x,o,_,b,m)}return i}};function pf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function mf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=mf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=of(t,this.TimeBufferType),this.values=of(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:of(e.times,Array),values:of(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sf(e.settings)&&(n.settings={inTangents:of(e.settings.inTangents,Array),outTangents:of(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ff(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sf(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sf(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gf.prototype.ValueTypeName=``,gf.prototype.TimeBufferType=Float32Array,gf.prototype.ValueBufferType=Float32Array,gf.prototype.DefaultInterpolation=st;var yf=class extends gf{constructor(e,t,n){super(e,t,n)}};yf.prototype.ValueTypeName=`bool`,yf.prototype.ValueBufferType=Array,yf.prototype.DefaultInterpolation=ot,yf.prototype.InterpolantFactoryMethodLinear=void 0,yf.prototype.InterpolantFactoryMethodSmooth=void 0;var bf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`color`;var xf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};xf.prototype.ValueTypeName=`number`;var Sf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sf(this.times,this.values,this.getValueSize(),e)}};Cf.prototype.ValueTypeName=`quaternion`,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends gf{constructor(e,t,n){super(e,t,n)}};wf.prototype.ValueTypeName=`string`,wf.prototype.ValueBufferType=Array,wf.prototype.DefaultInterpolation=ot,wf.prototype.InterpolantFactoryMethodLinear=void 0,wf.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends gf{constructor(e,t,n,r){super(e,t,n,r)}};Tf.prototype.ValueTypeName=`vector`;var Ef=class extends li{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ep=class extends Ef{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tp=new sr,np=new V,rp=new V,ip=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new sr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;np.setFromMatrixPosition(e.matrixWorld),t.position.copy(np),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ap=new V,op=new fn,sp=new V,cp=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ap,op,sp),sp.x===1&&sp.y===1&&sp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ap,op,sp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lp=new V,up=new B,dp=new B,fp=class extends cp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lp.x,lp.y).multiplyScalar(-e/lp.z),lp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lp.x,lp.y).multiplyScalar(-e/lp.z)}getViewSize(e,t){return this.getViewBounds(e,up,dp),t.subVectors(dp,up)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pp=class extends ip{constructor(){super(new fp(90,1,.5,500)),this.isPointLightShadow=!0}},mp=class extends Ef{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hp=class extends cp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gp=class extends ip{constructor(){super(new hp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_p=class extends Ef{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new gp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vp=-90,yp=1,bp=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fp(vp,yp,e,t);r.layers=this.layers,this.add(r);let i=new fp(vp,yp,e,t);i.layers=this.layers,this.add(i);let a=new fp(vp,yp,e,t);a.layers=this.layers,this.add(a);let o=new fp(vp,yp,e,t);o.layers=this.layers,this.add(o);let s=new fp(vp,yp,e,t);s.layers=this.layers,this.add(s);let c=new fp(vp,yp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xp=class extends fp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cp.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Cp(){this._document.hidden===!1&&this.reset()}var wp=RegExp(`[\\[\\]\\.:\\/]`,`g`),Tp=`[^\\[\\]\\.:\\/]`,Ep=`((?:WC+[\\/:])*)`.replace(`WC`,Tp),em=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Tp),tm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Tp),nm=RegExp(`^`+Ep+`([^\\[\\]:\\/]+)?`+em+tm+`$`),rm=[`material`,`materials`,`bones`,`map`],im=[`__proto__`,`constructor`,`prototype`],am=class{constructor(e,t,n){let r=n||om.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},om=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wp,``)}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);rm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(im.includes(r)||im.includes(n.objectIndex)||im.includes(i)||im.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};om.Composite=am,om.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},om.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},om.prototype.GetterByBindingType=[om.prototype._getValue_direct,om.prototype._getValue_array,om.prototype._getValue_arrayElement,om.prototype._getValue_toArray],om.prototype.SetterByBindingTypeAndVersioning=[[om.prototype._setValue_direct,om.prototype._setValue_direct_setNeedsUpdate,om.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[om.prototype._setValue_array,om.prototype._setValue_array_setNeedsUpdate,om.prototype._setValue_array_setMatrixWorldNeedsUpdate],[om.prototype._setValue_arrayElement,om.prototype._setValue_arrayElement_setNeedsUpdate,om.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[om.prototype._setValue_fromArray,om.prototype._setValue_fromArray_setNeedsUpdate,om.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sm=new sr,cm=class{constructor(e,t,n=0,r=1/0){this.ray=new ys(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return sm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sm),this}intersectObject(e,t=!0,n=[]){return um(e,this,n,t),n.sort(lm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)um(e[r],this,n,t);return n.sort(lm),n}};function lm(e,t){return e.distance-t.distance}function um(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)um(r[e],t,n,!0)}}function dm(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case A:return e*t*4/i.components*i.byteLength;case te:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case ie:return Math.max(e,16)*Math.max(t,8)/4;case re:case P:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var mm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},hm=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new q(5,5,5),i=new ef({name:`CubemapFromEquirect`,uniforms:bd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new bp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bp(1,10,null),this._boxMesh=new K(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _m(e,t,n){return new hm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function vm(e,t,n){return new ef({name:e,uniforms:t,vertexShader:mm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ym(e){return vm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bm(e){return vm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xm=256,Sm=256,Cm=512,wm=class{constructor(e){this._cubeMapGenerator=new gm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),xm),s=Math.min(2*a,Sm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_m(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),Sm),Cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_m(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Tm={basic:{uniforms:xd([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:mm.meshbasic_vert,fragmentShader:mm.meshbasic_frag},lambert:{uniforms:xd([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:mm.meshlambert_vert,fragmentShader:mm.meshlambert_frag},phong:{uniforms:xd([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mm.meshphong_vert,fragmentShader:mm.meshphong_frag},standard:{uniforms:xd([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mm.meshphysical_vert,fragmentShader:mm.meshphysical_frag},toon:{uniforms:xd([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new W(0)}}]),vertexShader:mm.meshtoon_vert,fragmentShader:mm.meshtoon_frag},matcap:{uniforms:xd([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:mm.meshmatcap_vert,fragmentShader:mm.meshmatcap_frag},points:{uniforms:xd([X.points,X.fog]),vertexShader:mm.points_vert,fragmentShader:mm.points_frag},dashed:{uniforms:xd([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mm.linedashed_vert,fragmentShader:mm.linedashed_frag},depth:{uniforms:xd([X.common,X.displacementmap]),vertexShader:mm.depth_vert,fragmentShader:mm.depth_frag},normal:{uniforms:xd([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:mm.meshnormal_vert,fragmentShader:mm.meshnormal_frag},sprite:{uniforms:xd([X.sprite,X.fog]),vertexShader:mm.sprite_vert,fragmentShader:mm.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mm.background_vert,fragmentShader:mm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:mm.backgroundCube_vert,fragmentShader:mm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mm.cube_vert,fragmentShader:mm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mm.equirect_vert,fragmentShader:mm.equirect_frag},distance:{uniforms:xd([X.common,X.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mm.distance_vert,fragmentShader:mm.distance_frag},shadow:{uniforms:xd([X.lights,X.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:mm.shadow_vert,fragmentShader:mm.shadow_frag}};Tm.physical={uniforms:xd([Tm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:mm.meshphysical_vert,fragmentShader:mm.meshphysical_frag};var Em={r:0,b:0,g:0},eh=new sr,th=new H;th.set(-1,0,0,0,1,0,0,0,1);function nh(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Em,Cd(e)),n.buffers.color.setClear(Em.r,Em.g,Em.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new q(1,1,1),new ef({name:`BackgroundCubeMaterial`,uniforms:bd(Tm.backgroundCube.uniforms),vertexShader:Tm.backgroundCube.vertexShader,fragmentShader:Tm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(th),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new hd(2,2),new ef({name:`BackgroundMaterial`,uniforms:bd(Tm.background.uniforms),vertexShader:Tm.background.vertexShader,fragmentShader:Tm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function rh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function ih(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ah(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function oh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Co,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sh=256,ch=3,lh=20,uh=256,dh=16,fh=3,ph=new V,mh=new W,hh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ph}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mh));let h=new bp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sh,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_m(e,!1,!1),n=Math.log2(e)-ch;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_m(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=vm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new hh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new hm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _h(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function xh(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ar(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Ch={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wh(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ho;u.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let d=new tf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new hp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new rl(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ch[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Th=new tr,Eh=new rl(1,1),eg=new il(1),tg=new ar,ng=new e,rg=new tl,ig=[],ag=[],og=new Float32Array(16),sg=new Float32Array(9),cg=new Float32Array(4);function lg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ig[i];if(a===void 0&&(a=new Float32Array(i),ig[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ug(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fg(e,t){let n=ag[t];n===void 0&&(n=new Int32Array(t),ag[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2fv(this.addr,t),dg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ug(n,t))return;e.uniform3fv(this.addr,t),dg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4fv(this.addr,t),dg(n,t)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;cg.set(r),e.uniformMatrix2fv(this.addr,!1,cg),dg(n,r)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;sg.set(r),e.uniformMatrix3fv(this.addr,!1,sg),dg(n,r)}}function yg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ug(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dg(n,t)}else{if(ug(n,r))return;og.set(r),e.uniformMatrix4fv(this.addr,!1,og),dg(n,r)}}function bg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2iv(this.addr,t),dg(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ug(n,t))return;e.uniform3iv(this.addr,t),dg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4iv(this.addr,t),dg(n,t)}}function wg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ug(n,t))return;e.uniform2uiv(this.addr,t),dg(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ug(n,t))return;e.uniform3uiv(this.addr,t),dg(n,t)}}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ug(n,t))return;e.uniform4uiv(this.addr,t),dg(n,t)}}function t_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t_(Eh):Th,n.setTexture2D(t||a,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ng,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t_(eg):rg,n.setTextureCube(t||a,i)}function a_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tg,i)}function o_(e,t){e.uniform1fv(this.addr,t)}function s_(e,t){let n=lg(t,this.size,2);e.uniform2fv(this.addr,n)}function c_(e,t){let n=lg(t,this.size,3);e.uniform3fv(this.addr,n)}function l_(e,t){let n=lg(t,this.size,4);e.uniform4fv(this.addr,n)}function u_(e,t){let n=lg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d_(e,t){let n=lg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function f_(e,t){let n=lg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function p_(e,t){e.uniform1iv(this.addr,t)}function m_(e,t){e.uniform2iv(this.addr,t)}function h_(e,t){e.uniform3iv(this.addr,t)}function g_(e,t){e.uniform4iv(this.addr,t)}function __(e,t){e.uniform1uiv(this.addr,t)}function v_(e,t){e.uniform2uiv(this.addr,t)}function y_(e,t){e.uniform3uiv(this.addr,t)}function b_(e,t){e.uniform4uiv(this.addr,t)}function x_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i),o;ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t_(Eh):Th;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i);ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ng,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i),o;ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t_(eg):rg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function w_(e,t,n){let r=this.cache,i=t.length,a=fg(n,i);ug(r,a)||(e.uniform1iv(this.addr,a),dg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tg,a[e])}var T_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return hg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return bg;case 35667:case 35671:return xg;case 35668:case 35672:return Sg;case 35669:case 35673:return Cg;case 5125:return wg;case 36294:return Tg;case 36295:return Eg;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}(t.type)}},E_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return o_;case 35664:return s_;case 35665:return c_;case 35666:return l_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return h_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return y_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return w_}}(t.type)}},e1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t1=/(\w+)(\])?(\[|\.)?/g;function n1(e,t){e.seq.push(t),e.map[t.id]=t}function r1(e,t,n){let r=e.name,i=r.length;for(t1.lastIndex=0;;){let a=t1.exec(r),o=t1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n1(n,l===void 0?new T_(s,e,t):new E_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e1(s),n1(n,e)),n=e}}}var i1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o1=37297,s1=0,c1=new H;function l1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var u1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d1=new V;function f1(e){return e!==``}function p1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function g1(e){return e.replace(h1,_1)}function _1(e,t){let n=mm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return g1(n)}var v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y1(e){return e.replace(v1,b1)}function b1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var S1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},C1={302:`ENVMAP_MODE_REFRACTION`},w1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function T1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return S1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:C1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:w1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f1).join(`
`)).length>0&&(g+=`
`)):(h=[x1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f1).join(`
`),g=[x1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u1[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mm.colorspace_pars_fragment,function(e,t){let n=function(e){vn._getMatrix(c1,vn.workingColorSpace,e);let t=`mat3( ${c1.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(d1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d1.x.toFixed(4)}, ${d1.y.toFixed(4)}, ${d1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f1).join(`
`)),o=g1(o),o=p1(o,n),o=m1(o,n),s=g1(s),s=p1(s,n),s=m1(s,n),o=y1(o),s=y1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a1(i,i.VERTEX_SHADER,v),x=a1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l1(i,b,`vertex`),n=l1(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var E1=0,e0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new t0(e),t.set(e,n)),n}},t0=class{constructor(e){this.id=E1++,this.code=e,this.usedTimes=0}};function n0(e,t,n,r,i,a){let o=new vr,s=new e0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Tm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,P=N&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ft.length-1:null,envMapSize:P?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Tm[t];n=wd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new T1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function r0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function i0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||i0),r.length>1&&r.sort(t||a0),i.length>1&&i.sort(t||a0)}}}function s0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new o0,e.set(t,[i])):n>=r.length?(i=new o0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function c0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var l0=0;function u0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function d0(e){let t=new c0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new sr,o=new sr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(u0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=l0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function f0(e){let t=new d0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function p0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new f0(e),t.set(n,[a])):r>=i.length?(a=new f0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,g0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],_0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],v0=new sr,y0=new V,b0=new V;function x0(e,t,n){let r=new Tc,i=new B,a=new B,s=new nr,c=new rf,l=new af,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ef({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:m0,fragmentShader:h0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ho;v.setAttribute(`position`,new Ta(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new K(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ir(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new rl(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tl,f.map.depthTexture.magFilter=Tl}else u.isPointLight?(f.map=new hm(i.x),f.map.depthTexture=new il(i.x,m)):(f.map=new ir(i.x,i.y),f.map.depthTexture=new rl(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tl,f.map.depthTexture.magFilter=Tl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),y0.setFromMatrixPosition(u.matrixWorld),e.position.copy(y0),b0.copy(e.position),b0.add(g0[t]),e.up.copy(_0[t]),e.lookAt(b0),e.updateMatrixWorld(),n.makeTranslation(-y0.x,-y0.y,-y0.z),v0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(v0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function S0(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new nr().fromArray(ne),P=new nr().fromArray(re);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function C0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new B,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):vt(`canvas`)}function C(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:vn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,M),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let P=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[or]:e.REPEAT,[pl]:e.CLAMP_TO_EDGE,[ml]:e.MIRRORED_REPEAT},se={[Tl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&St(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Tl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Tl),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),A(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=be(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=dm(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=dm(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(l.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=P;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),A(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}y.clear(),g.clear()}}function w0(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ev=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new al(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ef({vertexShader:T0,fragmentShader:E0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new hd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tv=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ev,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,ee=null,k=null,A=new fp;A.viewport=new nr;let te=new fp;te.viewport=new nr;let j=[A,te],M=new xp,ne=null,re=null;function N(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new rl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new fm;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new fp,o.layers.enable(n),o.viewport=new nr,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new al,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},nv=new sr,rv=new H;rv.set(-1,0,0,0,1,0,0,0,1);function iv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(rv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Cd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function av(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sv=null,cv=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([A,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new nr,he=new nr,ge=null,_e=new W(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new nr(0,0,ye,be),Te=new nr(0,0,ye,be),Ee=!1,et=new Tc,tt=new el,nt=!1,rt=!1,it=new sr,at=new V,ot=new nr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,ht,gt,yt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,B,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),z(`WebGLRenderer: `+e.message),e}function un(){dt=new _h(F),dt.init(),sn=new w0(F,dt),ft=new ah(F,dt,e,sn),I=new S0(F,dt),ft.reversedDepthBuffer&&b&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new bh(F),L=new r0,ht=new C0(F,dt,I,L,ft,sn,mt),gt=new gh(P),yt=new pm(F),cn=new rh(F,yt),xt=new vh(F,yt,mt,cn),St=new Sh(F,xt,yt,cn,mt),rn=new xh(F,ft,ht),en=new oh(L),Ct=new n0(P,gt,dt,ft,cn,en),wt=new iv(P,L),Tt=new s0,Et=new p0(dt),nn=new nh(P,gt,I,St,S,u),tn=new x0(P,St,ft),ln=new av(F,mt,ft,I),an=new ih(F,dt,mt),on=new yh(F,dt,mt),mt.programs=Ct.programs,P.capabilities=ft,P.extensions=dt,P.properties=L,P.renderLists=Tt,P.shadowMap=tn,P.state=I,P.info=mt}C!==1009&&(N=new wh(C,t.width,t.height,s,r,i));let dn=new tv(P,F);function B(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),ie=!0}function fn(){bt(`WebGLRenderer: Context Restored.`),ie=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;un(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function pn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),L.remove(e)}(t)}function H(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){dn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),N!==null&&N.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),L.dispose(),gt.dispose(),St.dispose(),xt.dispose(),cn.dispose(),ln.dispose(),Ct.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,gn),dn.removeEventListener(`sessionend`,_n),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:vn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):En(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,ht),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(sv===null&&(sv=new fc(ov,16,16,ee,g),sv.name=`DFG_LUT`,sv.minFilter=o,sv.magFilter=o,sv.wrapS=pl,sv.wrapT=pl,sv.generateMipmaps=!1,sv.needsUpdate=!0),sv)),E){if(O.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&wt.refreshFogUniforms(k,a),wt.refreshMaterialUniforms(k,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}i1.upload(F,er(b),k,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i1.upload(F,er(b),k,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let _,v=an;if(l!==null&&(_=yt.get(l),(v=on).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ae!==null&&ae.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=en.init(this.clippingPlanes,rt))===!0&&en.setGlobalState(this.clippingPlanes,t),ae!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),M=re.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){yn.stop()}function _n(){yn.start()}let yn=new fm;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&en.setGlobalState(P.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&nn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&en.setGlobalState(P.clippingPlanes,r),Cn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=Ct.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){hn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,gn),dn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=N!==null&&(de===null||n)&&N.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,_t,t.reversedDepth),rt=this.localClippingEnabled,nt=en.init(this.clippingPlanes,rt),j=Tt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,P.sortObjects)}bn(e,t,0,P.sortObjects),j.finish(),ae!==null&&ae.updateLights(M.state.lightsArray),P.sortObjects===!0&&j.sort(Se,Ce),(ct=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&en.endShadows(),(r&&N.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ct&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ct&&nn.render(e),xn(j,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),cn.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),nt===!0&&en.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},lv=class extends vi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new q;e.deleteAttribute(`uv`);let t=new Y({side:1}),n=new Y,r=new mp(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new K(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new xc(e,n,6),o=new li;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new K(e,uv(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new K(e,uv(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new K(e,uv(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new K(e,uv(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new K(e,uv(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new K(e,uv(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function uv(e){return new nf({color:0,emissive:0xffffff,emissiveIntensity:e})}var dv={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},fv=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},pv=new hp(-1,1,1,-1,0,1),mv=new class extends ho{constructor(){super(),this.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new G([0,2,0,0,2,0],2))}},hv=class{constructor(e){this._mesh=new K(mv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},gv=class extends fv{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ef?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=wd.clone(e.uniforms),this.material=new ef({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new hv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},_v=class extends fv{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},vv=class extends fv{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},yv=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new ir(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gv(dv),this.copyPass.material.blending=0,this.timer=new Sp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}_v!==void 0&&(r instanceof _v?n=!0:r instanceof vv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},bv=class extends fv{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new W}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},xv={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new W(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Sv=class e extends fv{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new W(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ir(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ir(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ir(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=xv;this.highPassUniforms=wd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ef({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=wd.clone(dv.uniforms),this.blendMaterial=new ef({uniforms:this.copyUniforms,vertexShader:dv.vertexShader,fragmentShader:dv.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new W,this._oldClearAlpha=1,this._basic=new bs,this._fsQuad=new hv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ef({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ef({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Sv.BlurDirectionX=new B(1,0),Sv.BlurDirectionY=new B(0,1);var Cv={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},wv=class extends fv{constructor(){super(),this.isOutputPass=!0,this.uniforms=wd.clone(Cv.uniforms),this.material=new tf({name:Cv.name,uniforms:this.uniforms,vertexShader:Cv.vertexShader,fragmentShader:Cv.fragmentShader}),this._fsQuad=new hv(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Tv={minX:-66,maxX:66,minZ:-54,maxZ:54},Ev=2.2,ey={shu:{name:`漢／蜀漢`,hex:`#2e8b57`,num:3050327},yellow:{name:`黃巾軍`,hex:`#d4a017`,num:0xd4a017},dong:{name:`董卓軍`,hex:`#8b2635`,num:9119285},yuanshu:{name:`袁術軍`,hex:`#b45309`,num:0xb45309},wei:{name:`曹魏`,hex:`#2563eb`,num:2450411},wu:{name:`東吳`,hex:`#c0392b`,num:0xc0392b},liu_zhang:{name:`益州軍`,hex:`#7c5cbf`,num:8150207},neutral:{name:`中立`,hex:`#94a3b8`,num:9741240}},ty=[{id:`zhuojun`,name:`涿郡城`,region:`幽州`,type:`city`,x:37,z:-37,initialOwner:`shu`,shopTier:1,innCost:20,desc:`桃園結義之地，劉關張起兵匡扶漢室的起點。`,npcQuote:`涿郡太守劉焉：「黃巾賊張角於鉅鹿廣宗作亂，請玄德速往西南方的【廣宗城】平亂！」`},{id:`guangzong`,name:`廣宗城`,region:`冀州`,type:`fortress`,x:24,z:-26,initialOwner:`yellow`,shopTier:1,innCost:30,battleEnv:`plains`,desc:`黃巾軍大本營，天公將軍張角盤踞於此。`,npcQuote:`百姓歡呼：「多虧劉皇叔剿滅黃巾，天下百姓方得安寧！」`},{id:`hulaoguan`,name:`虎牢關`,region:`司隸`,type:`pass`,x:9,z:-11,initialOwner:`dong`,shopTier:2,innCost:50,battleEnv:`pass`,desc:`洛陽東面天險，西涼猛將華雄與無雙呂布把守此關。`,npcQuote:`盟軍傳令兵：「虎牢關已破！董卓正退守西方的【洛陽皇城】，快乘勝追擊！」`},{id:`luoyang`,name:`洛陽皇城`,region:`司隸`,type:`capital`,x:-7,z:-9,initialOwner:`dong`,shopTier:2,innCost:60,battleEnv:`palace`,desc:`大漢東都，董卓焚掠宮闕、挾持朝政之地。`,npcQuote:`洛陽長老：「董卓雖誅，中原群雄並起！徐州陶謙來信求援，請速往東方的【徐州城】！」`},{id:`xuzhou`,name:`徐州城`,region:`徐州`,type:`city`,x:40,z:-4,initialOwner:`yuanshu`,shopTier:2,innCost:80,battleEnv:`city`,desc:`江淮重鎮，袁術稱帝後遣大將紀靈進犯徐州。`,npcQuote:`徐州軍民：「常山趙子龍與奇士徐庶已歸附主公！曹軍正逼近西南方的【博望坡】！」`},{id:`bowangpo`,name:`博望坡`,region:`豫州`,type:`pass`,x:11,z:4,initialOwner:`wei`,shopTier:3,innCost:100,battleEnv:`forest`,desc:`荊豫交界險道，徐庶獻計誘敵，夏侯惇大軍來襲！`,npcQuote:`徐庶臨別進言：「襄陽南郊【臥龍崗】有奇人諸葛孔明，主公宜往【新野城】整軍並三顧茅廬！」`},{id:`xinye`,name:`新野城`,region:`荊州`,type:`city`,x:2,z:13,initialOwner:`shu`,shopTier:3,innCost:100,desc:`劉備屯駐荊北之城，往西南即是臥龍崗茅廬。`,npcQuote:`新野百姓：「聽聞臥龍先生隱居在城西【臥龍崗】，主公快去禮賢下士吧！」`},{id:`wolonggang`,name:`臥龍崗`,region:`荊州`,type:`shrine`,x:-9,z:18,initialOwner:`neutral`,shopTier:3,innCost:0,desc:`南陽茅廬，臥龍諸葛亮躬耕隱居之處。`,npcQuote:`童子：「先生已隨劉皇叔出山，祝主公赤壁大捷，早成霸業！」`},{id:`chibi`,name:`赤壁水寨`,region:`荊州・長江`,type:`fortress`,x:20,z:24,initialOwner:`wei`,shopTier:3,innCost:140,battleEnv:`chibi`,desc:`長江南岸決戰地，曹操號稱八十萬水師連舟橫江！`,npcQuote:`周瑜使者：「赤壁烈火破曹百萬！孫尚香願隨軍同行，接下來可南下平定【長沙城】！」`},{id:`changsha`,name:`長沙城`,region:`荊南`,type:`city`,x:11,z:37,initialOwner:`liu_zhang`,shopTier:4,innCost:180,battleEnv:`city`,desc:`荊南首郡，老將黃忠與勇將魏延鎮守於此。`,npcQuote:`龐統微笑道：「荊南既定，黃忠魏延歸心！西川天府之國【成都城】正待主公西進！」`},{id:`chengdu`,name:`成都城`,region:`益州`,type:`capital`,x:-40,z:22,initialOwner:`liu_zhang`,shopTier:4,innCost:220,battleEnv:`city`,desc:`天府之國益州首府，西涼錦馬超亦於西川現身。`,npcQuote:`法正奏報：「益州平定，錦馬超歸附！曹操大將夏侯淵正據守北方【漢中城】，宜速奪漢中！」`},{id:`hanzhong`,name:`漢中城`,region:`漢中`,type:`fortress`,x:-31,z:2,initialOwner:`wei`,shopTier:4,innCost:250,battleEnv:`pass`,desc:`益州北面門戶，定軍山一戰決定漢中歸屬！`,npcQuote:`諸葛亮：「恭喜主公進位漢中王！今奉出師表北伐，首攻西北【天水城】！」`},{id:`tianshui`,name:`天水城`,region:`涼州`,type:`city`,x:-46,z:-15,initialOwner:`wei`,shopTier:5,innCost:300,battleEnv:`pass`,desc:`隴西重鎮，青年智將姜維智勇雙全，守禦甚嚴。`,npcQuote:`姜維抱拳：「維蒙丞相知遇，願隨大軍東進【長安城】，與司馬懿決一雌雄！」`},{id:`changan`,name:`長安城`,region:`關中`,type:`capital`,x:-24,z:-13,initialOwner:`wei`,shopTier:5,innCost:350,battleEnv:`palace`,desc:`西漢古都，司馬懿於五丈原與長安布下重兵防線。`,npcQuote:`諸葛亮羽扇輕搖：「關中已克！如今天下僅餘東吳【建業城】與曹魏【許昌皇都】，一統大業就在眼前！」`},{id:`jianye`,name:`建業城`,region:`揚州・江東`,type:`capital`,x:46,z:26,initialOwner:`wu`,shopTier:5,innCost:400,battleEnv:`chibi`,desc:`江東六朝龍蟠虎踞之都，吳主孫權與都督陸遜嚴陣以待。`,npcQuote:`江東士民：「孫吳歸順大漢！最後只剩中原的【許昌皇都】，速往一戰定乾坤！」`},{id:`xuchang`,name:`許昌皇都`,region:`中原・豫州`,type:`capital`,x:20,z:-7,initialOwner:`wei`,shopTier:5,innCost:450,battleEnv:`palace`,desc:`曹魏權力中樞！曹操、司馬懿與虎衛眾將在此展開最終決戰！`,npcQuote:`滿朝文武齊呼：「萬歲！萬歲！萬萬歲！炎漢中興，天下歸一！」`}],ny=[[`zhuojun`,`guangzong`],[`guangzong`,`hulaoguan`],[`hulaoguan`,`luoyang`],[`hulaoguan`,`xuchang`],[`xuchang`,`xuzhou`],[`xuzhou`,`bowangpo`],[`xuchang`,`bowangpo`],[`bowangpo`,`xinye`],[`xinye`,`wolonggang`],[`xinye`,`chibi`],[`chibi`,`changsha`],[`chibi`,`jianye`],[`xuzhou`,`jianye`],[`wolonggang`,`chengdu`],[`changsha`,`chengdu`],[`chengdu`,`hanzhong`],[`hanzhong`,`tianshui`],[`hanzhong`,`changan`],[`tianshui`,`changan`],[`changan`,`luoyang`]],ry=[{chapter:1,year:`中平元年（184年）`,title:`第一章：黃巾之亂`,subtitle:`桃園結義起義兵，廣宗破陣斬張角`,targetLocationId:`guangzong`,objective:`由涿郡出發，前往西南方【廣宗城】擊敗黃巾教主「張角」。`,introDialogue:[{speaker:`旁白`,text:`東漢末年，朝政昏暗，鉅鹿張角以太平道起兵，頭裹黃巾，天下震動。`},{speaker:`劉備`,text:`「二弟、三弟，桃園結義誓言猶在耳畔。今黃巾作亂，我等當起義兵，上報國家，下安黎庶！」`},{speaker:`關羽`,text:`「大哥所言極是！簡雍先生已願出任我軍軍師，且先在涿郡整裝，再直取西南方【廣宗城】！」`},{speaker:`張飛`,text:`「哈哈哈！俺老張的丈八矛早就飢渴難耐了，走吧！」`}],bossStages:[{title:`廣宗城外・黃巾先鋒陣`,preDialogue:[{speaker:`程遠志`,text:`「來者何人？敢犯我天公將軍大營！受死吧！」`},{speaker:`張飛`,text:`「燕人張飛在此，黃巾逆賊休走！」`}],enemies:[`chengyuanzhi`,`yt_soldier`,`yt_archer`],env:`plains`},{title:`廣宗城內・太平道三公決戰`,preDialogue:[{speaker:`張角`,text:`「蒼天已死，黃天當立！劉備小兒，看我太平妖術與雷火之威！」`},{speaker:`劉備`,text:`「逆賊惑亂天下，今日必將汝等一網打盡！」`}],enemies:[`zhangjiao`,`zhangbao`,`zhangliang`],env:`city`}],victoryDialogue:[{speaker:`張角`,text:`「不可能……大賢良師的夢想竟在此破滅……」`},{speaker:`旁白`,text:`廣宗城克復，黃巾之亂宣告平定！然而數年後，西涼軍閥董卓入京廢立，殘暴專權，天下諸侯起兵討董！`},{speaker:`關羽`,text:`「大哥，關東諸侯會盟於【虎牢關】外，我等速往助陣！」`}],rewards:{gold:500,unlockLocations:[`guangzong`]}},{chapter:2,year:`初平元年（190年）`,title:`第二章：討伐董卓`,subtitle:`溫酒斬華雄，三英戰呂布，攻克洛陽`,targetLocationId:`hulaoguan`,secondaryTargetId:`luoyang`,objective:`攻破【虎牢關】力戰華雄與呂布，隨即進軍西方【洛陽皇城】討伐董卓。`,subSteps:[{locationId:`hulaoguan`,stages:[{title:`虎牢關前・溫酒斬華雄`,preDialogue:[{speaker:`華雄`,text:`「關東諸侯皆土雞瓦狗耳！誰敢出馬與我一戰？」`},{speaker:`關羽`,text:`「酒且斟下，某去便來！」`}],enemies:[`huaxiong`,`xiliang_cav`,`xiliang_cav`],env:`pass`},{title:`虎牢關下・三英戰呂布`,preDialogue:[{speaker:`呂布`,text:`「人中呂布，馬中赤兔！區區織席販履之徒，也敢擋我方天畫戟？」`},{speaker:`劉備`,text:`「二弟、三弟，呂布驍勇無雙，我兄弟三人齊上！」`}],enemies:[`lvbu`,`lijue`,`xiliang_cav`],env:`pass`}],postDialogue:[{speaker:`呂布`,text:`「哼，今日暫且撤退！來日定再分高下！」`},{speaker:`關羽`,text:`「虎牢關已破！董卓老賊就在西方【洛陽皇城】，速速殺入！」`}]},{locationId:`luoyang`,stages:[{title:`洛陽皇城・誅殺國賊董卓`,preDialogue:[{speaker:`董卓`,text:`「區區劉備竟敢闖入皇城！李儒、李傕，替我殺光這些叛賊！」`},{speaker:`劉備`,text:`「國賊董卓，禍亂漢室，今日便是你的末日！」`}],enemies:[`dongzhuo`,`liru`,`lijue`,`xiliang_cav`],env:`palace`}],postDialogue:[{speaker:`旁白`,text:`董卓伏誅，洛陽重光！然群雄割據之世已然開啟。`},{speaker:`信使`,text:`「報！淮南袁術僭號稱帝，派紀靈猛攻【徐州城】！且有常山猛將趙雲、穎川奇士徐庶正欲投奔主公！」`},{speaker:`劉備`,text:`「快馬加鞭，馳援東方【徐州城】！」`}]}],rewards:{gold:900}},{chapter:3,year:`建安四年（199年）`,title:`第三章：徐州風雲與博望坡`,subtitle:`子龍元直來投，破袁術、火燒博望坡`,targetLocationId:`xuzhou`,secondaryTargetId:`bowangpo`,objective:`前往東方【徐州城】討伐稱帝逆賊袁術，再轉戰【博望坡】抵禦曹軍先鋒！`,subSteps:[{locationId:`xuzhou`,preRecruit:[`zhaoyun`,`xushu`],stages:[{title:`徐州城外・討伐偽帝袁術`,preDialogue:[{speaker:`趙雲`,text:`「常山趙子龍願隨劉皇叔左右，共破逆賊！」`},{speaker:`徐庶`,text:`「徐元直願暫任軍師！袁術無道稱帝，今日正是揚威之時！」`},{speaker:`袁術`,text:`「朕乃大仲皇帝！紀靈，替朕踏平劉備！」`}],enemies:[`yuanshu`,`jiling`,`yuanshu_guard`,`yuanshu_guard`],env:`city`}],postDialogue:[{speaker:`旁白`,text:`袁術敗亡，徐州平定！趙雲與徐庶正式加入陣營（可於城中【編所】調整出戰陣容與軍師）。`},{speaker:`徐庶`,text:`「主公，北方曹操已統一河北，遣大將夏侯惇、曹仁直逼【博望坡】！請速往西南方迎敵！」`}]},{locationId:`bowangpo`,stages:[{title:`博望坡・奇謀破曹軍先鋒`,preDialogue:[{speaker:`夏侯惇`,text:`「劉備小兒，丞相命我領十萬雄師前來，還不束手就擒！」`},{speaker:`徐庶`,text:`「博望坡林木茂密，正宜用火計破之！全軍出擊！」`}],enemies:[`xiahoudun`,`caoren`,`wei_vanguard`,`wei_vanguard`],env:`forest`}],postDialogue:[{speaker:`夏侯惇`,text:`「可惡！竟然中了埋伏，全軍撤退！」`},{speaker:`徐庶`,text:`「主公，曹操必將傾巢南下。庶才疏學淺，舉薦襄陽【臥龍崗】隱士諸葛亮！請先往【新野城】休整，再親赴【臥龍崗】三顧茅廬！」`}]}],rewards:{gold:1300}},{chapter:4,year:`建安十三年（208年）`,title:`第四章：三顧茅廬與赤壁大戰`,subtitle:`隆中定三分，東風焚曹艦`,targetLocationId:`wolonggang`,secondaryTargetId:`chibi`,objective:`前往【臥龍崗】請出諸葛亮出山，隨後東進長江【赤壁水寨】大破曹操水師！`,subSteps:[{locationId:`wolonggang`,noBattleRecruit:[`zhugeliang`],dialogue:[{speaker:`劉備`,text:`「漢室傾頹，奸臣竊命，備不量力，欲伸大義於天下，敢請先生教我！」`},{speaker:`諸葛亮`,text:`「將軍既帝室之冑，信義著於四海。若跨有荊、益，外結好孫權，內修政理，則霸業可成，漢室可興矣！」`},{speaker:`旁白`,text:`《隆中對》定鼎天下三分大計！臥龍【諸葛亮】正式加入並接任軍師，解鎖高階策略與強陣！`},{speaker:`諸葛亮`,text:`「曹操水師已陳兵長江【赤壁水寨】，亮已借得東南風，請主公點兵直撲赤壁！」`}]},{locationId:`chibi`,stages:[{title:`赤壁水寨・先鋒水師戰`,preDialogue:[{speaker:`蔡瑁`,text:`「荊州水軍鐵索連舟，劉備你們竟敢以卵擊石！」`},{speaker:`諸葛亮`,text:`「萬事俱備，只欠東風——如今東風已起，火攻！」`}],enemies:[`caimao`,`wei_marine`,`wei_marine`,`wei_vanguard`],env:`chibi`},{title:`赤壁火海・決戰丞相曹操`,preDialogue:[{speaker:`曹操`,text:`「竟被諸葛村夫算計！張遼、曹仁護駕，殺出一條血路！」`},{speaker:`劉備`,text:`「天火助我漢室！眾將士，今日一舉大破曹軍！」`}],enemies:[`caocao_chibi`,`zhangliao`,`caoren`,`wei_marine`],env:`chibi`}],postDialogue:[{speaker:`曹操`,text:`「赤壁一戰……折我數十萬大軍！撤回許昌！」`},{speaker:`孫尚香`,text:`「赤壁大捷真是痛快！我孫尚香願隨劉軍征戰天下！」`},{speaker:`旁白`,text:`【孫尚香】加入陣營！諸葛亮建議趁勝南下平定荊南重鎮【長沙城】！`}],postRecruit:[`sunshangxiang`]}],rewards:{gold:2200}},{chapter:5,year:`建安十四年（209年）`,title:`第五章：平定荊南四郡`,subtitle:`長沙收黃忠魏延，鳳雛龐統歸心`,targetLocationId:`changsha`,objective:`進軍荊南【長沙城】，力戰老將黃忠與魏延，收服荊南英傑。`,subSteps:[{locationId:`changsha`,stages:[{title:`長沙城下・義戰黃忠魏延`,preDialogue:[{speaker:`黃忠`,text:`「關將軍威名震世，老夫黃漢升雖年逾六旬，今日亦要領教一二！」`},{speaker:`關羽`,text:`「老將軍寶刀未老，正合某意，請出招！」`}],enemies:[`huangzhong_boss`,`weiyan_boss`,`hanxuan`,`jingnan_guard`],env:`city`}],postDialogue:[{speaker:`黃忠`,text:`「劉皇叔仁義無雙，老夫願傾盡餘生報效！」`},{speaker:`魏延`,text:`「韓玄昏庸，某早欲投明主！魏延願為前部先鋒！」`},{speaker:`龐統`,text:`「哈哈哈，臥龍既在，怎少得了鳳雛龐士元？西川益州富庶，請隨我西進【成都城】！」`},{speaker:`旁白`,text:`【黃忠】、【魏延】、【龐統】加入陣營！西川天府之國就在西方！`}],postRecruit:[`huangzhong`,`weiyan`,`pangtong`]}],rewards:{gold:2800}},{chapter:6,year:`建安十九年（214年）`,title:`第六章：入蜀與漢中爭奪戰`,subtitle:`克成都收錦馬超，定軍山奪漢中`,targetLocationId:`chengdu`,secondaryTargetId:`hanzhong`,objective:`西征益州【成都城】收服錦馬超，隨後北上【漢中城】擊敗夏侯淵奪取漢中！`,subSteps:[{locationId:`chengdu`,stages:[{title:`成都城外・西川決戰與錦馬超`,preDialogue:[{speaker:`馬超`,text:`「西涼馬孟起奉命前來較量！若能勝我手中銀槍，便心服口服歸順蜀漢！」`},{speaker:`張飛`,text:`「好小子！俺老張正想和你挑燈夜戰三百回合！」`}],enemies:[`machao_boss`,`zhangren`,`yizhou_guard`,`yizhou_guard`],env:`city`}],postDialogue:[{speaker:`馬超`,text:`「果真名不虛傳！馬超願率西涼鐵騎歸附漢室，共報父仇！」`},{speaker:`旁白`,text:`成都平定，五虎上將（關羽、張飛、趙雲、黃忠、馬超）全數齊聚！【馬超】加入陣營！`},{speaker:`諸葛亮`,text:`「益州既得，北面門戶【漢中城】正被曹將夏侯淵、張郃盤踞，速往定軍山決戰！」`}],postRecruit:[`machao`]},{locationId:`hanzhong`,stages:[{title:`定軍山・漢中爭奪戰`,preDialogue:[{speaker:`夏侯淵`,text:`「妙才在此，誰敢越定軍山雷池一步！」`},{speaker:`黃忠`,text:`「老夫正要於定軍山斬將奪旗，建不世之功！」`}],enemies:[`xiahouyuan`,`zhanghe`,`wei_vanguard`,`wei_elite`],env:`pass`}],postDialogue:[{speaker:`旁白`,text:`漢中克復，劉備進位漢中王，蜀漢基業大成！`},{speaker:`諸葛亮`,text:`「今南方已定，兵甲已足，當獎率三軍，北定中原！請向西北【天水城】進發！」`}]}],rewards:{gold:3800}},{chapter:7,year:`建興六年（228年）`,title:`第七章：北伐中原`,subtitle:`天水收姜維，長安破司馬懿`,targetLocationId:`tianshui`,secondaryTargetId:`changan`,objective:`出師北伐！先克西北【天水城】收服姜維，再直搗【長安城】大破司馬懿！`,subSteps:[{locationId:`tianshui`,stages:[{title:`天水城・智取麒麟兒姜維`,preDialogue:[{speaker:`姜維`,text:`「諸葛丞相果真神機妙算！然天水乃我守土，請先過維這一關！」`},{speaker:`諸葛亮`,text:`「好一個文武雙全的青年奇才！全軍不可輕敵！」`}],enemies:[`jiangwei_boss`,`caozhen`,`wei_elite`,`wei_elite`],env:`pass`}],postDialogue:[{speaker:`姜維`,text:`「丞相仁德智計，維願拜於門下，誓死匡扶大漢！」`},{speaker:`旁白`,text:`天水麒麟兒【姜維】加入陣營！前方即是司馬懿重兵把守的關中重鎮【長安城】！`}],postRecruit:[`jiangwei`]},{locationId:`changan`,stages:[{title:`五丈原與長安・臥龍對決塚虎`,preDialogue:[{speaker:`司馬懿`,text:`「孔明，你六出祁山，今日竟能兵臨長安城下！且看誰的八卦奇陣更勝一籌！」`},{speaker:`諸葛亮`,text:`「司馬仲達，漢賊不兩立，王業不偏安——今日便是見分曉之時！」`}],enemies:[`simayi_changan`,`caozhen`,`zhanghe`,`wei_elite`,`wei_elite`],env:`palace`}],postDialogue:[{speaker:`司馬懿`,text:`「可恨……諸葛亮竟真的攻破長安！急撤回許昌拱衛魏王！」`},{speaker:`諸葛亮`,text:`「長安重歸大漢！如今大勢已定，先赴江東【建業城】一統東南，再決戰中原【許昌皇都】，則天下歸一！」`}]}],rewards:{gold:5200}},{chapter:8,year:`延熙元年（238年）`,title:`第八章：天下歸一`,subtitle:`平定江東建業，決戰許昌皇都，一統華夏`,targetLocationId:`jianye`,secondaryTargetId:`xuchang`,objective:`平定江東【建業城】孫權，並直搗中原【許昌皇都】決戰曹魏，完成統一天下大業！`,subSteps:[{locationId:`jianye`,stages:[{title:`建業決戰・江東霸主孫權`,preDialogue:[{speaker:`孫權`,text:`「江東三世基業，豈容拱手讓人！陸遜、甘寧，傾江東全力迎敵！」`},{speaker:`劉備`,text:`「為免蒼生再受戰火之苦，今日必當一統南北！」`}],enemies:[`sunquan`,`luxun`,`ganning`,`wu_elite`,`wu_elite`],env:`chibi`}],postDialogue:[{speaker:`孫權`,text:`「大勢所趨，非人力可違……江東願歸大漢一統！」`},{speaker:`諸葛亮`,text:`「東南已定！天下僅餘中原【許昌皇都】最後一戰，主公，全軍直指許昌！」`}]},{locationId:`xuchang`,stages:[{title:`許昌皇都・虎衛雙雄防線`,preDialogue:[{speaker:`典韋`,text:`「想見魏王，先過俺典韋與許褚這關！」`},{speaker:`關羽`,text:`「虎衛猛將，來得好！眾將隨我衝破宮門！」`}],enemies:[`dianwei`,`xuchu`,`zhangliao`,`wei_elite`,`wei_elite`],env:`palace`},{title:`許昌金鑾殿・天下歸一終極決戰`,preDialogue:[{speaker:`曹操`,text:`「劉玄德！當年青梅煮酒，孤言天下英雄唯使君與操耳——如今數十載風雲，就在今日了斷吧！」`},{speaker:`司馬懿`,text:`「大魏國運在此一舉，全軍死戰！」`},{speaker:`劉備`,text:`「自桃園結義以來，多少英傑浴血沙場，皆為天下蒼生！諸將隨我，成就千秋一統！」`}],enemies:[`caocao_final`,`simayi_final`,`zhangliao`,`xiahoudun`,`wei_elite`],env:`palace`}],postDialogue:[{speaker:`曹操`,text:`「哈哈哈哈……玄德，你贏了。這片江山與百姓，便託付於你吧！」`},{speaker:`諸葛亮`,text:`「恭喜主公！四海歸心，九州一統，炎漢中興大業終於功成！」`},{speaker:`旁白`,text:`自黃巾起義起兵涿郡，歷經虎牢、徐州、赤壁、入蜀、漢中、北伐，終至許昌一統華夏！天下太平，千古傳頌！`}]}],rewards:{gold:1e4}}],iy=Object.fromEntries(ty.map(e=>[e.id,e])),ay=ny.map(([e,t])=>{let n=iy[e],r=iy[t];return[n.x,n.z,r.x,r.z]});function oy(e){let t=e/Ev;return(-10.5+Math.sin(t*.14)*2.2+(t>8?-1.5:0))*Ev}function sy(e){let t=e/Ev;return(10.5+Math.sin(t*.15+.5)*2+(t<-8?2.8:0))*Ev}function cy(e,t){if(e<Tv.minX||e>Tv.maxX||t<Tv.minZ||t>Tv.maxZ)return`water`;let n=e/Ev,r=t/Ev;if(n>25.5+Math.sin(r*.16)*2.4-Math.max(0,(r-8)*.2)||r>21.5+Math.sin(n*.2)*1.2)return`water`;for(let n of ty){let r=e-n.x,i=t-n.z;if(r*r+i*i<16)return`road`}for(let[n,r,i,a]of ay)if(ly(e,t,n,r,i,a)<2.2)return`road`;let i=oy(e);if(Math.abs(t-i)<2.35&&n>-24&&n<26)return`river`;let a=sy(e);if(Math.abs(t-a)<2.85&&n>-25&&n<26)return`river`;let o=Math.sin(n*.27)*Math.cos(r*.27),s=Math.sin((n+r)*.2);return n<-24.5||r<-20.5||o+s*.5>.85?`mountain`:Math.sin(n*.34+1.2)*Math.cos(r*.32-.7)>.32?`forest`:`plain`}function ly(e,t,n,r,i,a){let o=i-n,s=a-r,c=e-n,l=t-r,u=o*c+s*l;if(u<=0)return Math.hypot(e-n,t-r);let d=o*o+s*s;if(d<=u)return Math.hypot(e-i,t-a);let f=u/d,p=n+f*o,m=r+f*s;return Math.hypot(e-p,t-m)}function uy(e,t){let n=cy(e,t);return n===`plain`||n===`forest`||n===`road`}var dy=new Map,fy=typeof window>`u`||window.innerWidth>820,py=fy?1024:512,my=fy?512:256;function hy(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function gy(e,{repeatX:t=1,repeatY:n=1,srgb:r=!0}={}){let i=new nl(e);return i.wrapS=or,i.wrapT=or,i.repeat.set(t,n),r&&(i.colorSpace=pt),i.anisotropy=16,i.needsUpdate=!0,i}function _y(e){let t=Math.sin(e)*43758.5453;return t-Math.floor(t)}function vy(e,t,n,r,i){if(dy.has(t))return dy.get(t);let a=dy.get(e);a||(a=i(),dy.set(e,a));let o=function(e,t,n){let r={};for(let[i,a]of Object.entries(e)){if(!a||!a.isTexture)continue;let e=a.clone();e.repeat.set(t,n),e.needsUpdate=!0,r[i]=e}return r}(a,n,r);return dy.set(t,o),o}function yy(e,t=2.6,{repeatX:n=1,repeatY:r=1}={}){let i=e.width,a=e.height,o=e.getContext(`2d`).getImageData(0,0,i,a).data,s=hy(i,a),c=s.getContext(`2d`),l=c.createImageData(i,a),u=l.data,d=(e,t)=>{let n=(e%i+i)%i,r=(t%a+a)%a;return o[(r*i+n)*4]/255};for(let e=0;e<a;e++)for(let n=0;n<i;n++){let r=d(n-1,e-1),a=d(n,e-1),o=d(n+1,e-1),s=d(n-1,e),c=d(n+1,e),l=d(n-1,e+1),f=d(n,e+1),p=d(n+1,e+1),m=o+2*c+p-(r+2*s+l),h=l+2*f+p-(r+2*a+o),g=-m*t,_=h*t,v=1,y=1/Math.hypot(g,_,v);g*=y,_*=y,v*=y;let b=(e*i+n)*4;u[b]=Math.max(0,Math.min(255,Math.round((g*.5+.5)*255))),u[b+1]=Math.max(0,Math.min(255,Math.round((_*.5+.5)*255))),u[b+2]=Math.max(0,Math.min(255,Math.round((v*.5+.5)*255))),u[b+3]=255}return c.putImageData(l,0,0),gy(s,{repeatX:n,repeatY:r,srgb:!1})}function by(){if(dy.has(`silk_1k`))return dy.get(`silk_1k`);let e=py,t=hy(e,e),n=hy(e,e),r=hy(e,e),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.getContext(`2d`);i.fillStyle=`#e6e1d8`,i.fillRect(0,0,e,e),a.fillStyle=`#747474`,a.fillRect(0,0,e,e),o.fillStyle=`#8e8e8e`,o.fillRect(0,0,e,e);let s=Math.max(4,Math.floor(e/140));i.strokeStyle=`rgba(255,255,255,0.15)`,i.lineWidth=1,a.strokeStyle=`#929292`,a.lineWidth=1;for(let t=-e;t<e*2;t+=s)i.beginPath(),i.moveTo(t,0),i.lineTo(t+e,e),i.stroke(),a.beginPath(),a.moveTo(t,0),a.lineTo(t+e,e),a.stroke();let c=e/4;i.strokeStyle=`rgba(248, 212, 124, 0.56)`,i.lineWidth=Math.max(2,e/320),a.strokeStyle=`#e6e6e6`,a.lineWidth=Math.max(2,e/320),o.strokeStyle=`#383838`,o.lineWidth=Math.max(2,e/320);for(let t=c*.5;t<e;t+=c)for(let n=c*.5;n<e;n+=c){for(let e of[c*.28,c*.17,c*.08])i.beginPath(),i.arc(n,t,e,0,Math.PI*2),i.stroke(),a.beginPath(),a.arc(n,t,e,0,Math.PI*2),a.stroke(),o.beginPath(),o.arc(n,t,e,0,Math.PI*2),o.stroke();for(let e=0;e<4;e++){let r=e*Math.PI/2,o=n+Math.cos(r)*c*.22,s=t+Math.sin(r)*c*.22;i.beginPath(),i.arc(o,s,c*.07,0,Math.PI*2),i.stroke(),a.beginPath(),a.arc(o,s,c*.07,0,Math.PI*2),a.stroke()}}let l=Math.floor(e*.075),u=e-Math.floor(e*.095);i.fillStyle=`rgba(242, 198, 96, 0.85)`,i.fillRect(0,u,e,l),i.fillStyle=`rgba(135, 38, 26, 0.55)`,i.fillRect(0,u-Math.floor(e*.018),e,Math.floor(e*.018)),a.fillStyle=`#e8e8e8`,a.fillRect(0,u,e,l),o.fillStyle=`#2c2c2c`,o.fillRect(0,u,e,l);let d=yy(n,1.9,{repeatX:1,repeatY:1}),f={map:gy(t,{repeatX:1,repeatY:1,srgb:!0}),normalMap:d,bumpMap:gy(n,{repeatX:1,repeatY:1,srgb:!1}),roughnessMap:gy(r,{repeatX:1,repeatY:1,srgb:!1})};return dy.set(`silk_1k`,f),f}function xy(e=4,t=3){return vy(`roof_1k_base`,`roof_1k_${e}_${t}`,e,t,()=>function(e,t){let n=py,r=hy(n,n),i=hy(n,n),a=hy(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`),l=n/16;for(let e=0;e<16;e++){let t=e*l,r=o.createLinearGradient(t,0,t+l,0);r.addColorStop(0,`#54504a`),r.addColorStop(.22,`#cfc9bf`),r.addColorStop(.48,`#ffffff`),r.addColorStop(.76,`#9c958b`),r.addColorStop(1,`#3e3a35`),o.fillStyle=r,o.fillRect(t,0,l,n);let i=s.createLinearGradient(t,0,t+l,0);i.addColorStop(0,`#161616`),i.addColorStop(.2,`#888888`),i.addColorStop(.5,`#f8f8f8`),i.addColorStop(.8,`#888888`),i.addColorStop(1,`#161616`),s.fillStyle=i,s.fillRect(t,0,l,n);let a=c.createLinearGradient(t,0,t+l,0);a.addColorStop(0,`#969696`),a.addColorStop(.5,`#343434`),a.addColorStop(1,`#969696`),c.fillStyle=a,c.fillRect(t,0,l,n)}let u=n/10;for(let e=0;e<n;e+=u)o.fillStyle=`rgba(18, 12, 10, 0.44)`,o.fillRect(0,e,n,Math.max(3,n/130)),o.fillStyle=`rgba(255, 255, 255, 0.28)`,o.fillRect(0,e+Math.max(3,n/130),n,Math.max(2,n/220)),s.fillStyle=`#0a0a0a`,s.fillRect(0,e,n,Math.max(3,n/140)),s.fillStyle=`#ffffff`,s.fillRect(0,e+Math.max(3,n/140),n,Math.max(2,n/240));let d=yy(i,3.4,{repeatX:e,repeatY:t});return{map:gy(r,{repeatX:e,repeatY:t,srgb:!0}),normalMap:d,bumpMap:gy(i,{repeatX:e,repeatY:t,srgb:!1}),roughnessMap:gy(a,{repeatX:e,repeatY:t,srgb:!1})}}(1,1))}function Sy(e=6,t=12){return vy(`flagstone_1k_base`,`flagstone_1k_${e}_${t}`,e,t,()=>function(e,t){let n=py,r=hy(n,n),i=hy(n,n),a=hy(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`);o.fillStyle=`#3c3a32`,o.fillRect(0,0,n,n),s.fillStyle=`#101010`,s.fillRect(0,0,n,n),c.fillStyle=`#e0e0e0`,c.fillRect(0,0,n,n);let l=n/8,u=n/4,d=Math.max(4,n/140);for(let e=0;e<8;e++){let t=e%2*(u*.5);for(let r=-1;r<=4;r++){let i=r*u+t,a=e*l,f=Math.sin(e*19.3+r*47.7)*.5+.5,p=Math.floor(132+f*38),m=Math.floor(125+f*33),h=Math.floor(115+f*29),g=o.createLinearGradient(i,a,i+u,a+l);g.addColorStop(0,`rgb(${p+12},${m+10},${h+8})`),g.addColorStop(1,`rgb(${p-10},${m-10},${h-8})`),o.fillStyle=g,o.beginPath(),o.roundRect(i+d,a+d,u-d*2,l-d*2,d*1.4),o.fill(),o.strokeStyle=`rgba(255, 250, 238, 0.18)`,o.lineWidth=Math.max(1.5,n/380),o.stroke();let _=Math.floor(182+f*56);s.fillStyle=`rgb(${_},${_},${_})`,s.beginPath(),s.roundRect(i+d*1.2,a+d*1.2,u-d*2.4,l-d*2.4,d*1.3),s.fill();let v=Math.floor(88+f*60);c.fillStyle=`rgb(${v},${v},${v})`,c.beginPath(),c.roundRect(i+d*1.3,a+d*1.3,u-d*2.6,l-d*2.6,d*1.2),c.fill()}}for(let e=0;e<2400;e++){let t=(Math.sin(e*29.7)*.5+.5)*n,r=(Math.cos(e*83.1)*.5+.5)*n;o.fillStyle=e%2==0?`rgba(25,24,20,0.12)`:`rgba(255,252,242,0.1)`,o.fillRect(t,r,3,3),s.fillStyle=e%2==0?`rgba(0,0,0,0.12)`:`rgba(255,255,255,0.1)`,s.fillRect(t,r,3,3)}let f=yy(i,2.8,{repeatX:e,repeatY:t});return{map:gy(r,{repeatX:e,repeatY:t,srgb:!0}),normalMap:f,bumpMap:gy(i,{repeatX:e,repeatY:t,srgb:!1}),roughnessMap:gy(a,{repeatX:e,repeatY:t,srgb:!1})}}(1,1))}function Cy(e=6,t=2){return vy(`brick_1k_base`,`brick_1k_${e}_${t}`,e,t,()=>function(e,t){let n=py,r=hy(n,n),i=hy(n,n),a=hy(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`);o.fillStyle=`#403b35`,o.fillRect(0,0,n,n),s.fillStyle=`#141414`,s.fillRect(0,0,n,n),c.fillStyle=`#d8d8d8`,c.fillRect(0,0,n,n);let l=n/10,u=n/5,d=Math.max(3,n/180);for(let e=0;e<10;e++){let t=e%2*(u*.5);for(let n=-1;n<=5;n++){let r=n*u+t,i=e*l,a=Math.sin(e*31.1+n*17.7)*.5+.5,f=Math.floor(136+a*38);o.fillStyle=`rgb(${f},${f-5},${f-13})`,o.beginPath(),o.roundRect(r+d,i+d,u-d*2,l-d*2,d),o.fill();let p=Math.floor(170+a*68);s.fillStyle=`rgb(${p},${p},${p})`,s.beginPath(),s.roundRect(r+d,i+d,u-d*2,l-d*2,d),s.fill();let m=Math.floor(145+a*55);c.fillStyle=`rgb(${m},${m},${m})`,c.fillRect(r+d,i+d,u-d*2,l-d*2)}}for(let e=0;e<1800;e++){let t=(Math.sin(e*41.3)*.5+.5)*n,r=(Math.cos(e*67.9)*.5+.5)*n;o.fillStyle=`rgba(20,18,15,0.14)`,o.fillRect(t,r,4,3),s.fillStyle=`rgba(0,0,0,0.18)`,s.fillRect(t,r,4,3)}let f=yy(i,3,{repeatX:e,repeatY:t});return{map:gy(r,{repeatX:e,repeatY:t,srgb:!0}),normalMap:f,bumpMap:gy(i,{repeatX:e,repeatY:t,srgb:!1}),roughnessMap:gy(a,{repeatX:e,repeatY:t,srgb:!1})}}(1,1))}function wy(e=18){let t=`terrain_grain_1k_${e}`;if(dy.has(t))return dy.get(t);let n=dy.get(`terrain_grain_base`);if(n){let r=n.clone();r.repeat.set(e,e),r.needsUpdate=!0;let i=n.userData.normalMap.clone();return i.repeat.set(e,e),i.needsUpdate=!0,r.userData={normalMap:i},dy.set(t,r),r}let r=my,i=hy(r,r),a=i.getContext(`2d`);a.fillStyle=`#808080`,a.fillRect(0,0,r,r);for(let e=0;e<6400;e++){let t=_y(e*19.19)*r,n=_y(e*73.13+1.7)*r,i=86+Math.floor((Math.sin(e*7.3)+1)*.5*88);a.fillStyle=`rgb(${i},${i},${i})`,a.fillRect(t,n,3,3)}let o=gy(i,{repeatX:e,repeatY:e,srgb:!1});return o.userData={normalMap:yy(i,1.85,{repeatX:e,repeatY:e})},dy.set(`terrain_grain_base`,o),dy.set(t,o),o}function Ty(e=`plains`){let t=`bf_ground_1k_${e}`;if(dy.has(t))return dy.get(t);let n=py,r=hy(n,n),i=hy(n,n),a=hy(n,n),o=r.getContext(`2d`),s=i.getContext(`2d`),c=a.getContext(`2d`),l={plains:[`#4e6936`,`#5e7a3f`,`#73684a`,`#3d542b`],forest:[`#34542b`,`#416634`,`#594b36`,`#284020`],pass:[`#6e614e`,`#82735c`,`#574e42`,`#91836b`],city:[`#7a6e5a`,`#8c7f68`,`#635949`,`#576348`]},u=l[e]||l.plains;o.fillStyle=u[0],o.fillRect(0,0,n,n),s.fillStyle=`#787878`,s.fillRect(0,0,n,n),c.fillStyle=`#c8c8c8`,c.fillRect(0,0,n,n);for(let e=0;e<620;e++){let t=_y(e*23.71)*n,r=_y(e*61.13+1.7)*n,i=(16+e%44)*(n/512);o.fillStyle=u[e%u.length],o.globalAlpha=.28;let a=95+e%55;s.fillStyle=`rgba(${a},${a},${a},0.22)`;for(let e of[-n,0,n])for(let a of[-n,0,n])t+e+i<0||t+e-i>n||r+a+i<0||r+a-i>n||(o.beginPath(),o.arc(t+e,r+a,i,0,Math.PI*2),o.fill(),s.beginPath(),s.arc(t+e,r+a,i*.85,0,Math.PI*2),s.fill())}o.globalAlpha=1;for(let e=0;e<7200;e++){let t=_y(e*19.19)*n,r=_y(e*73.13+1.7)*n;o.fillStyle=e%3==0?`rgba(25, 22, 16, 0.24)`:`rgba(230, 218, 175, 0.16)`,o.fillRect(t,r,2,5);let i=68+e*37%130;s.fillStyle=`rgb(${i},${i},${i})`,s.fillRect(t,r,3,4)}let d=yy(i,2.5,{repeatX:6,repeatY:6}),f={map:gy(r,{repeatX:6,repeatY:6,srgb:!0}),normalMap:d,bumpMap:gy(i,{repeatX:6,repeatY:6,srgb:!1}),roughnessMap:gy(a,{repeatX:6,repeatY:6,srgb:!1})};return dy.set(t,f),f}function Ey({skinHex:e=1578e4,isFemale:t=!1,isFierce:n=!1,isOld:r=!1,hasBeard:i=!1}){let a=`face_hd_${e}_${t}_${n}_${r}_${i}`;if(dy.has(a))return dy.get(a);let o=hy(512,512),s=o.getContext(`2d`);s.scale(2,2);let c=new W(e),l=`#${c.getHexString()}`,u=c.clone().multiplyScalar(.74),d=c.clone().multiplyScalar(.58),f=c.clone().lerp(new W(0xffffff),.22);s.fillStyle=l,s.fillRect(0,0,256,256);let p=s.createRadialGradient(128,118,10,128,128,90);p.addColorStop(0,`#${f.getHexString()}`),p.addColorStop(.62,l),p.addColorStop(1,`#${u.getHexString()}`),s.fillStyle=p,s.fillRect(42,42,172,172),s.fillStyle=`rgba(${Math.round(d.r*255)}, ${Math.round(d.g*255)}, ${Math.round(d.b*255)}, 0.24)`,s.beginPath(),s.ellipse(104,123,15,8.5,0,0,Math.PI*2),s.ellipse(152,123,15,8.5,0,0,Math.PI*2),s.fill(),t&&(s.fillStyle=`rgba(228, 105, 112, 0.26)`,s.beginPath(),s.ellipse(97,140,15,8.5,0,0,Math.PI*2),s.ellipse(159,140,15,8.5,0,0,Math.PI*2),s.fill());let m=(e,i)=>{s.fillStyle=`#faf7f2`,s.beginPath(),s.ellipse(e,124,11.4,t?6.8:5.4,i*-.08,0,Math.PI*2),s.fill();let a=t?5:4.4,o=s.createRadialGradient(e+i*.5,124.5,.8,e+i*.5,124,a);o.addColorStop(0,`#0f0a08`),o.addColorStop(.55,n?`#4a2414`:`#2e1e16`),o.addColorStop(1,`#140e0b`),s.fillStyle=o,s.beginPath(),s.arc(e+i*.5,124,a,0,Math.PI*2),s.fill(),s.fillStyle=`#080605`,s.beginPath(),s.arc(e+i*.5,124,a*.46,0,Math.PI*2),s.fill(),s.fillStyle=`#ffffff`,s.beginPath(),s.arc(e-1.6,122,1.55,0,Math.PI*2),s.arc(e+1.8,125.6,.75,0,Math.PI*2),s.fill(),s.strokeStyle=`#140f0d`,s.lineWidth=t?2.5:2.1,s.beginPath(),s.moveTo(e-12.4,123.5),s.quadraticCurveTo(e,115.6,e+12.4,123.5),s.stroke(),s.strokeStyle=`rgba(42, 26, 20, 0.45)`,s.lineWidth=1,s.beginPath(),s.moveTo(e-10,125.5),s.quadraticCurveTo(e,129.5,e+10,125.5),s.stroke(),s.strokeStyle=r?`#e2e7ed`:`#181310`,s.lineWidth=t?2.4:n?4.6:3.5,s.lineCap=`round`,s.beginPath(),s.moveTo(e-i*13.5,n?114.5:111.5),s.quadraticCurveTo(e,n?104.5:106,e+i*14.5,n?103.5:108.5),s.stroke()};m(104,-1),m(152,1),s.fillStyle=`rgba(255, 250, 240, 0.3)`,s.fillRect(126.2,122,3.6,22),s.fillStyle=`#${u.getHexString()}`,s.beginPath(),s.ellipse(128,146.5,6.5,2.8,0,0,Math.PI*2),s.fill(),t?(s.fillStyle=`rgba(198, 66, 72, 0.85)`,s.beginPath(),s.moveTo(118,161),s.quadraticCurveTo(128,157.5,138,161),s.quadraticCurveTo(128,166.5,118,161),s.fill()):(s.strokeStyle=`#6e3f31`,s.lineWidth=2.2,s.beginPath(),n?(s.moveTo(115,164),s.quadraticCurveTo(128,158.5,141,164)):(s.moveTo(117.5,161),s.quadraticCurveTo(128,164,138.5,161)),s.stroke()),r&&(s.strokeStyle=`rgba(85, 58, 42, 0.32)`,s.lineWidth=1.1,s.beginPath(),s.moveTo(112,148),s.quadraticCurveTo(106,158,108,167),s.moveTo(144,148),s.quadraticCurveTo(150,158,148,167),s.stroke()),i&&(s.strokeStyle=r?`#dce2e8`:`#181310`,s.lineWidth=3.4,s.beginPath(),s.moveTo(128,152.5),s.quadraticCurveTo(115,153.5,105,165),s.moveTo(128,152.5),s.quadraticCurveTo(141,153.5,151,165),s.stroke());let h=new nl(o);return h.colorSpace=pt,h.anisotropy=8,h.needsUpdate=!0,dy.set(a,h),h}function e2(e=0xffdf78,t=0xffffff){return new ef({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uColor:{value:new W(e)},uCoreColor:{value:new W(t)},uProgress:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform vec3 uCoreColor;
      uniform float uProgress;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        // vUv.x = along arc (0 tail -> 1 head), vUv.y = across blade width (0 inner -> 1 outer edge)
        float headWindow = smoothstep(uProgress - 0.85, uProgress + 0.06, vUv.x) *
                           (1.0 - smoothstep(uProgress + 0.02, uProgress + 0.16, vUv.x));

        // Razor-sharp glowing outer cutting edge + wispy inner wake
        float outerEdge = smoothstep(0.18, 0.92, vUv.y);
        float tipTaper = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);

        // Flowing energy streaks along the arc
        float streak = 0.72 + 0.28 * sin(vUv.x * 26.0 - uTime * 28.0 + vUv.y * 9.0);
        float coreMask = smoothstep(0.72, 0.98, vUv.y);

        vec3 hdrCol = mix(uColor * 1.45, uCoreColor * 2.6, coreMask) * streak;
        float alpha = headWindow * outerEdge * tipTaper * (1.0 - uProgress * 0.68);

        if (alpha < 0.01) discard;
        gl_FragColor = vec4(hdrCol, clamp(alpha, 0.0, 1.0));
      }
    `})}function t2(e=`day`){let t={day:{top:new W(2380154),mid:new W(8172238),horizon:new W(0xf6dfc0),sunColor:new W(0xfff2cf),sunDir:new V(.45,.42,-.78).normalize()},town:{top:new W(3037314),mid:new W(9617108),horizon:new W(0xf8dfb8),sunColor:new W(0xffebc2),sunDir:new V(.55,.36,-.75).normalize()},chibi:{top:new W(1444623),mid:new W(5905684),horizon:new W(0xd9571e),sunColor:new W(0xff9b3d),sunDir:new V(-.3,.16,-.94).normalize()},palace:{top:new W(1907244),mid:new W(6896439),horizon:new W(0xe69f60),sunColor:new W(0xffd28a),sunDir:new V(.2,.24,-.95).normalize()},pass:{top:new W(2899535),mid:new W(7243156),horizon:new W(0xd6cfc2),sunColor:new W(0xffe9c4),sunDir:new V(.5,.3,-.8).normalize()}},n=t[e]||t.day,r=new ef({side:1,depthWrite:!1,uniforms:{uTopColor:{value:n.top},uMidColor:{value:n.mid},uHorizonColor:{value:n.horizon},uSunColor:{value:n.sunColor},uSunDir:{value:n.sunDir},uTime:{value:0}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uTime;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);

        vec3 sky = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
        sky = mix(sky, uTopColor, smoothstep(0.24, 0.85, h));

        float sunAmt = max(dot(d, uSunDir), 0.0);
        sky += uSunColor * pow(sunAmt, 8.0) * 0.36;
        sky += uSunColor * pow(sunAmt, 150.0) * 1.5;

        if (d.y > 0.025) {
          vec2 uv = d.xz / (d.y + 0.22) * 1.6 + vec2(uTime * 0.015, uTime * 0.006);
          float c = noise(uv) * 0.55 + noise(uv * 2.3 + 4.2) * 0.3 + noise(uv * 5.1) * 0.15;
          float cloudMask = smoothstep(0.50, 0.78, c) * smoothstep(0.025, 0.22, d.y) * (1.0 - smoothstep(0.65, 0.98, d.y));
          vec3 cloudCol = mix(uHorizonColor * 1.08, uSunColor * 1.18, pow(sunAmt, 3.0));
          sky = mix(sky, cloudCol, cloudMask * 0.58);
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),i=new K(new _d(150,40,24),r);return i.renderOrder=-10,i}function n2(e=1459804,t=2918051,n=0xfff0cc){return new ef({transparent:!0,uniforms:{uTime:{value:0},uDeepColor:{value:new W(e)},uShallowColor:{value:new W(t)},uSunColor:{value:new W(n)}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(pos.x * 0.7 + uTime * 1.8) * 0.048 + cos(pos.z * 0.65 + uTime * 1.4) * 0.042;
        pos.y += wave;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSunColor;
      varying vec3 vWorldPos;
      varying vec2 vUv;

      void main() {
        vec2 p = vWorldPos.xz;
        float r1 = sin(p.x * 1.8 + uTime * 2.1 + sin(p.y * 1.4)) * 0.5 + 0.5;
        float r2 = cos(p.y * 2.3 - uTime * 1.7 + cos(p.x * 1.6)) * 0.5 + 0.5;
        float r3 = sin((p.x + p.y) * 3.6 - uTime * 2.5) * 0.5 + 0.5;
        float ripple = r1 * 0.45 + r2 * 0.35 + r3 * 0.2;

        vec3 base = mix(uDeepColor, uShallowColor, ripple * 0.68 + 0.14);

        float sparkle = pow(max(0.0, sin(p.x * 3.3 + p.y * 2.8 + uTime * 2.8) * cos(p.x * 2.3 - p.y * 3.5 - uTime * 2.2)), 6.0);
        vec3 col = base + uSunColor * sparkle * 0.95;

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, vec3(0.0, 1.0, 0.0)), 0.0), 2.6);
        col = mix(col, uSunColor * 0.78 + uShallowColor * 0.42, fresnel * 0.48);

        gl_FragColor = vec4(col, 0.9);
      }
    `})}function r2(e,t,n,r,i,a){let o=new U,s=new hd(e,t,fy?16:10,fy?16:10);s.rotateX(-Math.PI/2);let c=s.attributes.position,l=e*.5,u=t*.5,d=Math.max(0,(e-t)*.36);for(let e=0;e<c.count;e++){let t=c.getX(e),r=c.getZ(e),i=Math.max(0,Math.abs(t)-d)/Math.max(.01,l-d),a=Math.abs(r)/u,o=(1-Math.min(1,Math.max(i,a)))**1.52*n,s=(Math.abs(t)/l*(Math.abs(r)/u))**2.1;o+=s*n*.38,c.setY(e,o)}s.computeVertexNormals();let f=new K(s,r);f.castShadow=!0,f.receiveShadow=!0,o.add(f);let p=new K(new q(e*.94,.14,t*.94),a);if(p.position.y=-.06,o.add(p),e>=3.2){let n=new K(new q(e*.84,.18,t*.84),a);n.position.y=-.2,o.add(n);let r=Math.min(7,Math.max(3,Math.floor(e/1.8)));for(let n=0;n<r;n++){let a=(n/(r-1)-.5)*(e*.74);[-1,1].forEach(e=>{let n=new K(new q(.24,.22,.32),i);n.position.set(a,-.18,e*t*.43),o.add(n)})}}let m=Math.max(.7,d*2.06),h=new K(new q(m,.22,.2),i);return h.position.y=n+.06,o.add(h),[-1,1].forEach(e=>{let t=new K(new yd(new bl([new V(m*.5*e,n+.08,0),new V(e*(m*.5+.14),n+.28,0),new V(e*(m*.5+.04),n+.48,0)]),8,.075,6,!1),i);o.add(t)}),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([t,r])=>{let a=new K(new cl(.095,.32,5),i);if(a.position.set(t*l*.98,n*.42,r*u*.98),a.rotation.z=-t*.42,a.rotation.x=r*.42,o.add(a),e>=4){let e=new K(new cl(.065,.15,6),i);e.position.set(t*l*.95,n*.18,r*u*.95),o.add(e)}}),o}function i2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ho;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Ta(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function o2(e){if(!e.isMesh||e.isInstancedMesh||e.isSkinnedMesh||e.isBatchedMesh||Array.isArray(e.material)||e.material.transparent||e.material.vertexColors||e.userData.noMerge||e.renderOrder!==0||e.children.length>0)return!1;let t=e.geometry;return!!(t?.attributes.position&&t.attributes.normal&&!Object.keys(t.morphAttributes).length)}function s2(e,t){let n=new ho,r=e.attributes.position.count;n.setAttribute(`position`,e.attributes.position.clone()),n.setAttribute(`normal`,e.attributes.normal.clone()),n.setAttribute(`uv`,e.attributes.uv?e.attributes.uv.clone():new G(r*2,2));let i=e.index?Array.from(e.index.array):Array.from({length:r},(e,t)=>t);if(t.determinant()<0)for(let e=0;e<i.length;e+=3)[i[e+1],i[e+2]]=[i[e+2],i[e+1]];return n.setIndex(i),n.applyMatrix4(t),n}function c2(e,t=[]){let n=new Set(t);n.delete(e),e.updateMatrixWorld(!0);for(let t of[e,...n]){let e=t.matrixWorld.clone().invert(),r=new Map,i=e=>{for(let t of e.children)if(!(n.has(t)||!t.visible||t.userData.noMerge)){if(o2(t)){let e=`${t.material.id}|${t.castShadow}|${t.receiveShadow}`;r.has(e)||r.set(e,[]),r.get(e).push(t)}i(t)}};i(t);for(let n of r.values()){if(n.length<2)continue;let r=n.map(t=>s2(t.geometry,e.clone().multiply(t.matrixWorld))),i=new K(i2(r),n[0].material);i.castShadow=n[0].castShadow,i.receiveShadow=n[0].receiveShadow,r.forEach(e=>e.dispose()),n.forEach(e=>{e.removeFromParent(),e.geometry.dispose()}),t.add(i)}}return e}function l2(e){e.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.isSprite||e.geometry?.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t)e.userData.ownsMap&&e.map?.dispose(),e.dispose();e.isLight&&e.dispose?.()})}var u2=new Map;function d2(e,t){t.removeFromParent(),u2.has(e)||u2.set(e,[]),u2.get(e).push(t)}var f2={liubei:{name:`仁德雙龍無雙斬`,desc:`雙股劍化作青金雙龍橫掃全體敵軍，並激勵我軍恢復 20% 兵力！`,target:`all_enemies`,power:2.35,vfx:`slash_gold`,teamHealPct:.2},guanyu:{name:`青龍偃月・武聖絕斬`,desc:`青龍刀氣衝霄而起，對單一敵將施展毀滅級破甲斬擊！`,target:`single_enemy`,power:3.45,vfx:`musou_jade`},zhangfei:{name:`長坂橋・萬人敵咆哮`,desc:`狂雷怒吼震碎敵陣！對全體造成重創並高機率令敵軍陷入混亂！`,target:`all_enemies`,power:2.45,vfx:`thunder`,confuseChance:.65},jianyong:{name:`涿郡奇策・連環烈火`,desc:`號令火矢齊發，焚燒敵軍全體並回復我軍 10 點謀略！`,target:`all_enemies`,power:2,vfx:`fire`,spGain:10},zhaoyun:{name:`常山七進・銀龍亂舞`,desc:`白銀槍影如暴雨疾馳，貫穿敵軍陣線造成暴烈傷害！`,target:`all_enemies`,power:2.75,vfx:`musou_silver`},xushu:{name:`八門金鎖・劍氣縱橫`,desc:`識破敵軍破綻，釋放鋒銳劍陣重創敵將全體！`,target:`all_enemies`,power:2.4,vfx:`slash_gold`},zhugeliang:{name:`臥龍借東風・八陣天雷`,desc:`羽扇輕揮召喚八卦奇陣，天火神雷席捲全場！`,target:`all_enemies`,power:2.95,vfx:`thunder`},sunshangxiang:{name:`弓腰姬・流星烈炎舞`,desc:`騰空連射赤焰箭雨，華麗貫穿全體敵陣！`,target:`all_enemies`,power:2.6,vfx:`fire`},huangzhong:{name:`定軍神射・百步穿楊`,desc:`滿月雕弓射出金虹貫日之箭，一擊重創主將！`,target:`single_enemy`,power:3.4,vfx:`slash_gold`},weiyan:{name:`狂骨猛襲・子午斷空斬`,desc:`旋風般猛砍敵陣，造成猛烈全體物理斬擊！`,target:`all_enemies`,power:2.65,vfx:`fire`},pangtong:{name:`鳳雛連環・赤焰焚天`,desc:`鐵索連環火勢衝天，對全體造成極致烈焰傷害！`,target:`all_enemies`,power:2.85,vfx:`fire`},machao:{name:`西涼錦騎・神威無雙刺`,desc:`金色槍芒如奔雷突進，以雷霆之勢擊潰敵方主將！`,target:`single_enemy`,power:3.55,vfx:`musou_silver`},jiangwei:{name:`麒麟繼志・星落破軍槍`,desc:`文武雙全的麒麟槍勢，引發星辰雷光席捲全體！`,target:`all_enemies`,power:2.85,vfx:`thunder`},lvbu:{name:`鬼神無雙・方天滅世斬`,desc:`天下無雙的鬼神霸氣橫掃千軍，對全體敵陣造成毀天滅地斬擊！`,target:`all_enemies`,power:3.2,vfx:`fire`},xiahoudun:{name:`拔矢啖睛・蒼狼烈破斬`,desc:`獨眼蒼狼狂猛突進，對單一敵將施展破山重斬！`,target:`single_enemy`,power:3.45,vfx:`musou_silver`},zhangliao:{name:`威震逍遙・疾風破陣斬`,desc:`五子良將之首疾馳突襲，刀芒席捲全體敵軍！`,target:`all_enemies`,power:2.85,vfx:`musou_silver`},ganning:{name:`百騎劫營・錦帆怒濤斬`,desc:`錦帆鈴響如怒濤狂瀾，連環猛斬橫掃全場！`,target:`all_enemies`,power:2.9,vfx:`water`},luxun:{name:`夷陵火海・紅蓮焚天陣`,desc:`江東神策引動漫天紅蓮業火，焚盡全體敵軍！`,target:`all_enemies`,power:3,vfx:`fire`},simayi:{name:`狼顧天下・奇門星落雷`,desc:`塚虎鬼才召喚暗夜雷霆與隕星轟擊全場並震懾敵心！`,target:`all_enemies`,power:3.05,vfx:`thunder`,confuseChance:.5}};function p2(e){return f2[e]||{name:`無雙亂舞`,desc:`爆發全身鬥氣，橫掃敵軍陣線！`,target:`all_enemies`,power:2.3,vfx:`slash_gold`}}var m2={lvbu:{name:`赤兔馬`,coat:0x9e1f18,mane:3869191,saddle:0xd4af37,glow:0xff451f},guanyu:{name:`赤兔戰馬`,coat:9380892,mane:2362120,saddle:1993530,glow:0},zhaoyun:{name:`照夜玉獅子`,coat:0xb9bdc2,mane:0xc6c8ca,saddle:2450411,glow:0},machao:{name:`西涼白龍駒`,coat:0xb6b7b9,mane:0xc3c3c0,saddle:0xd4af37,glow:0},machao_boss:{name:`西涼白龍駒`,coat:0xb6b7b9,mane:0xc3c3c0,saddle:0xd4af37,glow:0},zhangfei:{name:`烏騅踏雪`,coat:1841952,mane:723725,saddle:9380900,glow:0},liubei:{name:`的盧神駒`,coat:0xb8b0a1,mane:9866362,saddle:2981190,glow:0},caocao_chibi:{name:`絕影神駒`,coat:2301736,mane:1118229,saddle:1981066,glow:0},caocao_final:{name:`爪黃飛電`,coat:0xd9a74a,mane:0xcdbd8a,saddle:1981066,glow:0},huaxiong:{name:`西涼戰馬`,coat:5516318,mane:1839372,saddle:8330525,glow:0},xiliang_cav:{name:`西涼鐵騎`,coat:6042402,mane:2036493,saddle:8330525,glow:0},wei_elite:{name:`虎豹騎戰馬`,coat:2499627,mane:1184278,saddle:1920728,glow:0},zhangliao:{name:`雁門駿馬`,coat:4666149,mane:1708556,saddle:1982639,glow:0},xiahoudun:{name:`蒼狼戰馬`,coat:3878182,mane:1511952,saddle:1981066,glow:0}};function h2(e){return!!m2[e]}function g2(e,t,n=0){let r=e?.userData?.riderMesh||e,i=r?.userData?.capeMesh;if(i&&i.userData.basePos){let e=i.geometry.attributes.position,a=i.userData.basePos,o=r.id*.37,s=.088+n*.13,c=4.3+n*4.6;for(let r=0;r<e.count;r++){let i=a[r*3],l=a[r*3+1],u=a[r*3+2],d=Math.max(0,Math.min(1,(.58-l)/1.16)),f=Math.sin(t*c-d*4.4+i*2.8+o)*s*d+Math.cos(c*.65*t+i*4.1)*(s*.25)*d;e.setZ(r,u-n*.3*d+f)}e.needsUpdate=!0,i.geometry.computeVertexNormals()}r?.userData?.beardGroup&&(r.userData.beardGroup.rotation.x=Math.sin(t*3.8+r.id)*(.04+n*.06)),r?.userData?.plumeGroup&&(r.userData.plumeGroup.rotation.x=-n*.12+Math.sin(t*5.2+r.id)*(.05+n*.08)),e?.userData?.horse&&_2(e.userData.horse,t,n)}function _2(e,t,n=0){if(!e||!e.userData)return;let r=e.userData,i=n>.45,a=e.id*.29;if(i){let e=t*(11.5+n*2.5)+a,i=Math.sin(e),o=Math.sin(e+.65),s=Math.sin(e+Math.PI+.2),c=Math.sin(e+Math.PI+.85);r.frontLeft&&(r.frontLeft.rotation.x=i*.68,r.frontLeftKnee.rotation.x=Math.max(0,-i)*.75),r.frontRight&&(r.frontRight.rotation.x=o*.68,r.frontRightKnee.rotation.x=Math.max(0,-o)*.75),r.hindLeft&&(r.hindLeft.rotation.x=s*.64,r.hindLeftKnee.rotation.x=-Math.max(0,s)*.65),r.hindRight&&(r.hindRight.rotation.x=c*.64,r.hindRightKnee.rotation.x=-Math.max(0,c)*.65),r.bodyPivot&&(r.bodyPivot.position.y=Math.abs(Math.sin(e))*.085,r.bodyPivot.rotation.x=Math.cos(e)*.065),r.neckPivot&&(r.neckPivot.rotation.x=.34+Math.sin(e-.5)*.11),r.tailPivot&&(r.tailPivot.rotation.x=.58+Math.sin(e*1.3)*.22,r.tailPivot.rotation.z=Math.cos(e*.8)*.14)}else{let e=t*2.4+a;r.frontLeft&&(r.frontLeft.rotation.x=0,r.frontLeftKnee.rotation.x=0,r.frontRight.rotation.x=Math.sin(e*.7)>.88?-.18:0,r.frontRightKnee.rotation.x=Math.sin(e*.7)>.88?.32:0,r.hindLeft.rotation.x=.04,r.hindLeftKnee.rotation.x=0,r.hindRight.rotation.x=-.03,r.hindRightKnee.rotation.x=0),r.bodyPivot&&(r.bodyPivot.position.y=Math.sin(e)*.018,r.bodyPivot.rotation.x=0),r.neckPivot&&(r.neckPivot.rotation.x=.28+Math.sin(e*.85)*.045),r.tailPivot&&(r.tailPivot.rotation.x=.26+Math.sin(e*1.4)*.08,r.tailPivot.rotation.z=Math.sin(e*1.1)*.12)}}function v2(e,t){let n=new Set(t.filter(Boolean));for(let t of[e,...n]){let e=new Map,r=t=>{for(let i of t.children)n.has(i)||(i.isMesh&&!i.material.transparent&&(e.has(i.material)||e.set(i.material,[]),e.get(i.material).push(i)),r(i))};r(t);for(let t of e.values()){let e=t.some(e=>e.castShadow),n=t.some(e=>e.receiveShadow);t.forEach(t=>{t.castShadow=e,t.receiveShadow=n})}}return c2(e,n)}function y2(e){let t=new W(e),n=[e>>16&255,e>>8&255,e&255],r=t.r*.2126+t.g*.7152+t.b*.0722;return r>.5&&Math.max(...n)-Math.min(...n)<32&&t.multiplyScalar(.5/r),t}function b2(e){let{leftLeg:t,rightLeg:n}=e.userData;t&&(t.rotation.z=-.52,t.rotation.x=-.34),n&&(n.rotation.z=.52,n.rotation.x=-.34)}function x2(e=`guanyu`){let t=(typeof e==`string`?m2[e]:e)||{coat:7224102,mane:1839629,saddle:9381922,glow:0},n=function(){if(dy.has(`horse_coat`))return dy.get(`horse_coat`);let e=my,t=hy(e,e),n=hy(e,e),r=t.getContext(`2d`),i=n.getContext(`2d`);r.fillStyle=`#808080`,r.fillRect(0,0,e,e),i.fillStyle=`#6e6e6e`,i.fillRect(0,0,e,e);for(let t=0;t<4200;t++){let n=(Math.sin(t*17.31)*.5+.5)*e,a=(Math.cos(t*53.79)*.5+.5)*e,o=104+t%48;r.strokeStyle=`rgb(${o},${o},${o})`,r.lineWidth=1.2,r.beginPath(),r.moveTo(n,a),r.lineTo(n+10,a+3),r.stroke();let s=70+t%55;i.strokeStyle=`rgb(${s},${s},${s})`,i.beginPath(),i.moveTo(n,a),i.lineTo(n+10,a+3),i.stroke()}let a={normalMap:yy(t,1.35,{repeatX:3,repeatY:2}),roughnessMap:gy(n,{repeatX:3,repeatY:2,srgb:!1})};return dy.set(`horse_coat`,a),a}(),r=by(),i=new Y({color:t.coat,normalMap:n.normalMap,normalScale:new B(.85,.85),roughnessMap:n.roughnessMap,roughness:1,metalness:.02,emissive:t.glow||0,emissiveIntensity:t.glow?.14:0}),a=new Y({color:t.mane,roughness:.68,metalness:.08}),o=new Y({color:1841431,roughness:.36,metalness:.35}),s=new Y({color:t.saddle,map:r.map,normalMap:r.normalMap,roughness:.5,metalness:.15,side:2}),c=new Y({color:3874578,roughness:.58,metalness:.1}),l=new Y({color:0xf0c75e,roughness:.18,metalness:.94}),u=new U,d=new U;u.add(d);let f=new K(new sl(.85,28),new bs({color:328708,transparent:!0,opacity:.38,depthWrite:!1}));f.scale.set(.82,1.38,1),f.rotation.x=-Math.PI/2,f.position.y=.02,u.add(f);let p=new K(new ol(.32,.76,10,18),i);p.rotation.x=Math.PI/2,p.scale.set(.94,1,1.06),p.position.set(0,1.06,-.02),p.castShadow=!0,p.receiveShadow=!0,d.add(p);let m=new K(new _d(.345,16,14),i);m.scale.set(.92,1.04,1.08),m.position.set(0,1.09,.44),m.castShadow=!0,d.add(m);let h=new K(new _d(.34,16,14),i);h.scale.set(.94,1.02,1.08),h.position.set(0,1.1,-.46),h.castShadow=!0,d.add(h);let g=new K(new J(.355,.365,.58,16,1,!0,-Math.PI*.62,Math.PI*1.24),s);g.rotation.z=Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,1.09,.02),d.add(g);let _=new K(new q(.42,.1,.44),c);_.position.set(0,1.38,.02);let v=new K(new J(.06,.14,.18,10),l);v.position.set(0,1.47,.22),v.rotation.x=.25;let y=new K(new J(.09,.16,.16,10),l);y.position.set(0,1.46,-.19),y.rotation.x=-.28,d.add(_,v,y),[-1,1].forEach(e=>{let t=new K(new q(.025,.46,.04),c);t.position.set(e*.34,1.12,.04);let n=new K(new vd(.06,.014,6,12),l);n.rotation.y=Math.PI/2,n.position.set(e*.35,.86,.04),d.add(t,n)});let b=new K(new vd(.35,.024,8,18,Math.PI*1.1),c);b.rotation.x=Math.PI*.54,b.rotation.z=-Math.PI*.05,b.position.set(0,1.1,.45);let x=new K(new _d(.065,10,10),l);x.position.set(0,.98,.79);let S=new K(new cl(.055,.2,8),new Y({color:0xdc2626,roughness:.5}));S.rotation.x=Math.PI,S.position.set(0,.84,.79),d.add(b,x,S);let C=new U;C.position.set(0,1.24,.54),C.rotation.x=.28,d.add(C);let w=new K(new J(.155,.255,.64,14),i);w.position.set(0,.28,.06),w.scale.set(.84,1,1.12),w.castShadow=!0,C.add(w);for(let e=0;e<6;e++){let t=new K(new cl(.065,.24,6),a);t.position.set(.03,.08+e*.095,-.11+e*.012),t.rotation.x=-2.2,t.rotation.z=.22,C.add(t)}let T=new U;T.position.set(0,.58,.14),T.rotation.x=.42,C.add(T);let E=new K(new _d(.165,14,12),i);E.scale.set(.84,.95,1.15),T.add(E);let D=new K(new J(.082,.132,.36,12),i);D.rotation.x=Math.PI/2+.15,D.scale.set(.84,1,.94),D.position.set(0,-.06,.22),D.castShadow=!0,T.add(D);let O=new K(new _d(.082,10,10),i);O.scale.set(.88,.82,.9),O.position.set(0,-.09,.38),T.add(O);let ee=new Y({color:1182986,roughness:.12});[-1,1].forEach(e=>{let t=new K(new _d(.028,8,8),ee);t.position.set(e*.128,.03,.08);let n=new K(new cl(.042,.17,6),i);n.position.set(e*.085,.19,-.04),n.rotation.z=-e*.22,n.rotation.x=.18,T.add(t,n)});let k=new K(new cl(.065,.28,4),l);k.rotation.x=Math.PI/2+.12,k.scale.set(1.1,1,.35),k.position.set(0,.02,.22);let A=new K(new vd(.032,.008,6,10),l);A.rotation.y=Math.PI/2,A.position.set(-.088,-.09,.33);let te=A.clone();te.position.x=.088,T.add(k,A,te),[-1,1].forEach(e=>{let t=new K(new yd(new bl([new V(e*.09,.5,.44),new V(e*.16,.25,.18),new V(e*.11,.16,-.22)]),8,.011,5,!1),c);C.add(t)});let j=new U;j.position.set(0,1.2,-.76),j.rotation.x=.26,d.add(j),[-.03,0,.03].forEach((e,t)=>{let n=new K(new yd(new bl([new V(e,0,0),new V(e*1.6,-.24,-.16),new V(e*2.1,-.56,-.22-t*.03),new V(e*1.5,-.82,-.15)]),10,.048-t*.006,7,!1),a);n.castShadow=!0,j.add(n)});let M=(e,t,n)=>{let r=new U;r.position.set(e,.96,t);let a=n?.44:.42,s=new K(new J(n?.115:.098,.068,a,10),i);s.position.y=-a*.5,s.castShadow=!0,r.add(s);let c=new K(new _d(.068,8,8),i);c.position.y=-a,r.add(c);let l=new U;l.position.y=-a,r.add(l);let u=new K(new J(.056,.046,.42,10),i);u.position.y=-.21,u.castShadow=!0,l.add(u);let f=new K(new J(.054,.074,.11,10),o);return f.position.set(0,-.42-.045,.018),l.add(f),d.add(r),{hip:r,kneePivot:l}},ne=M(-.2,.44,!1),re=M(.2,.44,!1),N=M(-.21,-.45,!0),P=M(.21,-.45,!0);return u.userData={bodyPivot:d,neckPivot:C,tailPivot:j,frontLeft:ne.hip,frontLeftKnee:ne.kneePivot,frontRight:re.hip,frontRightKnee:re.kneePivot,hindLeft:N.hip,hindLeftKnee:N.kneePivot,hindRight:P.hip,hindRightKnee:P.kneePivot},v2(u,Object.values(u.userData))}function S2(e,t=`guanyu`){let n=new U,r=x2(t);n.add(r);for(let t of e.children)t.geometry?.type===`CircleGeometry`&&(t.visible=!1);return e.scale.setScalar(.92),e.position.set(0,.72,.02),b2(e),e.userData.bossAura&&(e.userData.bossAura.position.y=-.74,e.userData.bossAura.scale.setScalar(1.32)),r.userData.bodyPivot.add(e),n.userData={isMounted:!0,horse:r,riderMesh:e,body:e.userData.body,weapon:e.userData.weapon,weaponTipLocal:e.userData.weaponTipLocal,cape:e.userData.cape,capeMesh:e.userData.capeMesh,leftArm:e.userData.leftArm,rightArm:e.userData.rightArm,head:e.userData.head,bossAura:e.userData.bossAura},n}function C2(e={},t=`sword`,n={}){let{armor:r=2981190,cape:i=0xb93227,skin:a=1578e4,helmet:o=0xd4af37,plume:s=0xc0392b,beard:c=!1}=e,l=n.id||``,u=n.scale||1,d=!!n.isBoss,f=!!n.mounted,p=l===`sunshangxiang`,m=l===`huangzhong`||l===`huangzhong_boss`||l===`zhangjiao`,h=l===`zhangfei`||l===`lvbu`||l===`huaxiong`||l===`dianwei`||l===`xuchu`||l===`weiyan`||l===`weiyan_boss`||l===`dongzhuo`||l===`ganning`,g=t===`fan`||l===`zhugeliang`||l===`pangtong`||l===`simayi_changan`||l===`simayi_final`||l===`zhangjiao`||l===`jianyong`||l===`luxun`,_=function(){if(dy.has(`armor_1k`))return dy.get(`armor_1k`);let e=py,t=hy(e,e),n=hy(e,e),r=hy(e,e),i=t.getContext(`2d`),a=n.getContext(`2d`),o=r.getContext(`2d`);i.fillStyle=`#7a787e`,i.fillRect(0,0,e,e),a.fillStyle=`#181818`,a.fillRect(0,0,e,e),o.fillStyle=`#b8b8b8`,o.fillRect(0,0,e,e);let s=e/12,c=e/14,l=s*.12,u=s*.42;for(let t=-1;t<=14;t++)for(let n=-1;n<=12;n++){let r=n*s+(t%2==0?0:s*.5),d=t*c,f=i.createLinearGradient(r,d,r+s*.3,d+c*1.15);f.addColorStop(0,`#ffffff`),f.addColorStop(.28,`#e6e4e0`),f.addColorStop(.68,`#bcb8b0`),f.addColorStop(1,`#58534c`),i.fillStyle=f,i.beginPath(),i.roundRect(r+s*.05,d+c*.05,s*.9,c*1.04,[l,l,u,u]),i.fill(),i.strokeStyle=`rgba(255, 232, 165, 0.58)`,i.lineWidth=Math.max(1.5,e/360),i.stroke(),i.strokeStyle=`rgba(255, 255, 255, 0.34)`,i.beginPath(),i.moveTo(r+s*.5,d+c*.2),i.lineTo(r+s*.5,d+c*.78),i.moveTo(r+s*.26,d+c*.52),i.lineTo(r+s*.5,d+c*.32),i.lineTo(r+s*.74,d+c*.52),i.stroke(),i.fillStyle=`#ffe08c`,i.beginPath(),i.arc(r+s*.28,d+c*.24,s*.055,0,Math.PI*2),i.arc(r+s*.72,d+c*.24,s*.055,0,Math.PI*2),i.fill();let p=a.createLinearGradient(r,d,r,d+c*1.02);p.addColorStop(0,`#f0f0f0`),p.addColorStop(.55,`#c4c4c4`),p.addColorStop(.88,`#767676`),p.addColorStop(1,`#1a1a1a`),a.fillStyle=p,a.beginPath(),a.roundRect(r+s*.06,d+c*.06,s*.88,c*.98,[l,l,u,u]),a.fill(),a.strokeStyle=`#ffffff`,a.lineWidth=Math.max(2,e/280),a.beginPath(),a.moveTo(r+s*.5,d+c*.2),a.lineTo(r+s*.5,d+c*.78),a.stroke(),a.fillStyle=`#ffffff`,a.beginPath(),a.arc(r+s*.28,d+c*.24,s*.06,0,Math.PI*2),a.arc(r+s*.72,d+c*.24,s*.06,0,Math.PI*2),a.fill();let m=o.createRadialGradient(r+s*.5,d+c*.45,s*.05,r+s*.5,d+c*.5,s*.55);m.addColorStop(0,`#2a2a2a`),m.addColorStop(.7,`#4a4a4a`),m.addColorStop(1,`#9a9a9a`),o.fillStyle=m,o.beginPath(),o.roundRect(r+s*.08,d+c*.08,s*.84,c*.9,[l,l,u,u]),o.fill()}i.strokeStyle=`rgba(255,255,255,0.06)`,i.lineWidth=1;for(let t=0;t<420;t++){let n=(Math.sin(t*37.3)*.5+.5)*e,r=(Math.cos(t*91.7)*.5+.5)*e;i.beginPath(),i.moveTo(n,r),i.lineTo(n+18,r+4),i.stroke()}let d=yy(n,3.1,{repeatX:2,repeatY:2}),f=gy(n,{repeatX:2,repeatY:2,srgb:!1}),p={map:gy(t,{repeatX:2,repeatY:2,srgb:!0}),normalMap:d,bumpMap:f,roughnessMap:gy(r,{repeatX:2,repeatY:2,srgb:!1})};return dy.set(`armor_1k`,p),p}(),v=by(),y=new U,b=new U;y.add(b);let x=new Y({color:y2(r),map:g?v.map:_.map,normalMap:g?v.normalMap:_.normalMap,normalScale:new B(g?.8:1.25,g?.8:1.25),roughnessMap:g?v.roughnessMap:_.roughnessMap,roughness:g?.54:.3,metalness:g?.15:.72}),S=new Y({color:1974310,map:v.map,normalMap:v.normalMap,normalScale:new B(.55,.55),roughness:.7,metalness:.2}),C=new Y({color:0xf0c75e,roughness:.18,metalness:.94}),w=new Y({color:y2(i),map:v.map,normalMap:v.normalMap,normalScale:new B(.85,.85),roughnessMap:v.roughnessMap,roughness:.55,metalness:.14,side:2}),T=new Y({color:a,roughness:.52,metalness:.02}),E=new Y({color:m?0xbcc1c8:1381142,roughness:.58,metalness:.14}),D=new Y({color:y2(s),roughness:.38,emissive:y2(s),emissiveIntensity:.28}),O=new K(new sl(.56,28),new bs({color:328708,transparent:!0,opacity:.38,depthWrite:!1}));O.rotation.x=-Math.PI/2,O.position.y=.02,y.add(O);let ee=e=>{let t=new U;t.position.set(e*.145,.78,0);let n=new K(new ol(.088,.22,8,14),S);n.position.y=-.18,n.castShadow=!0;let r=new K(new J(.108,.09,.24,14,1,!0,-Math.PI*.65,Math.PI*1.3),x);r.position.y=-.16;let i=new K(new md(.082,1),C);i.scale.set(.95,1.15,.75),i.position.set(0,-.37,.062);let a=new K(new pd([new B(.064,-.17),new B(.072,-.06),new B(.088,.08),new B(.08,.17)],14),x);a.position.y=-.54,a.castShadow=!0;let o=new K(new ol(.066,.13,8,12),S);o.rotation.x=Math.PI/2,o.position.set(0,-.71,.052);let s=new K(new _d(.068,10,10),C);return s.scale.set(1,.76,1.22),s.position.set(0,-.72,.128),t.add(n,r,i,a,o,s),t},k=ee(-1),A=ee(1);b.add(k,A);let te=new K(new J(.185,.22,.18,16),S);te.position.y=.84,b.add(te);let j=new K(new vd(.215,.048,10,24),w);j.rotation.x=Math.PI/2,j.position.y=.87,b.add(j);let M=new K(new md(.088,1),C);M.scale.set(1.25,.92,.58),M.position.set(0,.87,.235),b.add(M);let ne=g?.64:.48,re=new K(new q(.25,ne,.032),w);re.position.set(0,.84-ne*.5,.198),re.rotation.x=-.14,re.castShadow=!0,b.add(re);let N=new Y({color:4120732,emissive:1477212,emissiveIntensity:.42,roughness:.14,metalness:.2}),P=new K(new vd(.046,.015,8,16),N);P.position.set(.165,.72,.195),b.add(P),[-1,1].forEach(e=>{let t=new K(new q(.062,g?.56:.36,.29),x);t.position.set(e*.248,.68,0),t.rotation.z=e*.19;let n=new K(new q(.07,.046,.3),C);n.position.set(e*.28,g?.42:.52,0),b.add(t,n)});let ie=p?.205:g?.228:.288,ae=p?.146:.184,oe=new K(new pd([new B(ae*1.04,0),new B(ae,.12),new B((ae+ie)*.52,.28),new B(ie*1.03,.44),new B(ie*.88,.54)],20),x);oe.position.y=.91,oe.scale.set(1.14,1,.79),oe.castShadow=!0,oe.receiveShadow=!0,b.add(oe);let se=new K(new _d(ie*.86,18,12,0,Math.PI,.18,Math.PI*.62),x);se.position.set(0,1.24,.055),se.scale.set(1.14,.76,.86),b.add(se);let ce=new K(new vd(.116,.024,10,22),C);ce.position.set(0,1.24,.238);let le=new K(new _d(.096,16,12),C);le.scale.set(1,1,.36),le.position.set(0,1.24,.228),b.add(ce,le);let ue=new K(new J(.175,.192,.115,16,1,!0,Math.PI*.24,Math.PI*1.52),C);ue.position.set(0,1.44,-.02),ue.rotation.y=Math.PI,b.add(ue),[-1,1].forEach(e=>{let t=new U;t.position.set(e*(ie+.082),1.4,0);let n=new K(new _d(g?.138:.194,18,12,0,Math.PI*2,0,Math.PI*.58),x);n.scale.set(1.24,.84,1.1),n.rotation.z=-e*.38,n.castShadow=!0;let r=new K(new vd(g?.132:.178,.024,10,20),C);if(r.rotation.x=Math.PI/2,r.rotation.y=e*.38,r.position.y=.015,t.add(n,r),!g){let n=new K(new md(.068,1),C);n.scale.set(.85,.9,1.25),n.position.set(e*.08,.05,.08),t.add(n);let r=new K(new q(.185,.046,.25),x);r.position.set(e*.095,-.095,0),r.rotation.z=-e*.55;let i=new K(new yd(new bl([new V(e*.06,.06,0),new V(e*.23,.19,-.04),new V(e*.3,.31,-.09)]),10,.032,8,!1),C);t.add(r,i)}b.add(t)});let de=new U;de.position.set(0,1.42,-.175);let fe=new hd(.7,1.16,12,16),pe=fe.attributes.position;for(let e=0;e<pe.count;e++){let t=(.58-pe.getY(e))/1.16;pe.setX(e,pe.getX(e)*(.68+t*.64)),pe.setZ(e,-t*.26)}fe.computeVertexNormals();let me=new K(fe,w);me.position.y=-.58,me.castShadow=!0,me.userData.basePos=new Float32Array(pe.array),me.userData.noMerge=!0,de.add(me),b.add(de);let he=e=>{let t=new U;t.position.set(e*(ie+.1),1.36,0);let n=new K(new ol(.068,.2,8,12),x);n.position.y=-.15,n.castShadow=!0;let r=new K(new _d(.072,10,10),C);r.position.y=-.29;let i=new K(new pd([new B(.052,-.14),new B(.06,0),new B(.072,.14)],12),C);i.position.y=-.44;let a=new U;a.position.y=-.6;let o=new K(new _d(.056,10,10),T);o.scale.set(.92,1.05,1.08);let s=new K(new ol(.032,.055,6,8),T);s.rotation.z=Math.PI/2,s.position.set(0,-.02,.042);let c=new K(new ol(.02,.038,5,6),T);return c.position.set(-e*.042,.005,.035),c.rotation.z=e*.5,a.add(o,s,c),t.add(n,r,i,a),t},ge=he(-1),_e=he(1);_e.rotation.x=-.46,ge.rotation.x=.14,b.add(ge,_e);let ve=new U;ve.position.set(0,1.66,0),b.add(ve);let ye=new K(new J(.072,.088,.15,12),T);ye.position.y=-.12,ve.add(ye);let be=new Y({map:Ey({skinHex:a,isFemale:p,isFierce:h,isOld:m,hasBeard:c}),roughness:.46,metalness:.02}),xe=new K(new _d(.19,32,24),be);xe.scale.set(.92,1.1,.96),xe.rotation.y=-Math.PI/2,xe.castShadow=!0,ve.add(xe);let Se=new K(new cl(.024,.072,5),T);Se.scale.set(.85,1,1.15),Se.rotation.x=.24,Se.position.set(0,-.012,.184),ve.add(Se),[-1,1].forEach(e=>{let t=new K(new _d(.036,8,8),T);t.scale.set(.45,1.05,.72),t.position.set(e*.172,-.01,-.01),ve.add(t)});let Ce=new K(new _d(.205,20,14,0,Math.PI*2,0,Math.PI*.62),E);if(Ce.position.set(0,.035,-.025),Ce.rotation.x=-.28,ve.add(Ce),[-1,1].forEach(e=>{let t=new K(new yd(new bl([new V(e*.155,.04,.03),new V(e*.168,-.08,.045),new V(e*.148,-.2,.06)]),8,.022,6,!1),E);ve.add(t)}),c){let e=new U;if(ve.add(e),y.userData.beardGroup=e,l===`guanyu`||l===`zhangjiao`)[-.048,0,.048].forEach((t,n)=>{let r=n===1?.48:.41,i=new K(new yd(new bl([new V(t,-.11,.155),new V(t*1.15,-.26,.175),new V(t*.9,-.11-r,.145)]),10,n===1?.032:.024,7,!1),E);e.add(i)});else if(l===`zhangfei`||l===`dongzhuo`)for(let t=-3;t<=3;t++){let n=new K(new cl(.034,.21,6),E);n.rotation.x=Math.PI-.25,n.rotation.z=t*.26,n.position.set(t*.034,-.16+Math.abs(t)*.015,.14-Math.abs(t)*.012),e.add(n)}else[-.03,0,.03].forEach((t,n)=>{let r=new K(new cl(n===1?.048:.032,n===1?.24:.18,8),E);r.rotation.x=Math.PI-.12,r.position.set(t,-.2,.15),e.add(r)})}let we=new Y({color:y2(o),map:_.map,normalMap:_.normalMap,normalScale:new B(.85,.85),roughness:.2,metalness:.82}),Te=new U;if(ve.add(Te),y.userData.plumeGroup=Te,p){let e=new K(new vd(.186,.022,8,22),w);e.rotation.x=Math.PI/2-.15,e.position.y=.09;let t=new K(new md(.046,1),C);t.scale.set(1.2,.9,.55),t.position.set(0,.12,.185);let n=new K(new _d(.095,14,12),E);n.scale.set(.9,1.18,.9),n.position.set(0,.23,-.05);let r=new K(new J(.009,.009,.34,8),C);r.rotation.z=Math.PI/2-.18,r.position.set(0,.24,-.05);let i=new K(new md(.038,0),D);i.position.set(.17,.27,-.05),ve.add(e,t,n,r,i)}else if(l===`zhugeliang`||l===`pangtong`||l===`simayi_changan`||l===`simayi_final`||l===`jianyong`||l===`xushu`||l===`luxun`){let e=new K(new pd([new B(.182,0),new B(.176,.08),new B(.158,.19),new B(.132,.28),new B(0,.3)],16),we);e.position.y=.085;let t=new K(new vd(.182,.024,8,20),C);t.rotation.x=Math.PI/2,t.position.y=.11;let n=new K(new md(.045,0),N);n.position.set(0,.16,.175),ve.add(e,t,n)}else if(l===`lvbu`){let e=new K(new pd([new B(.188,0),new B(.195,.06),new B(.152,.18),new B(.165,.24),new B(0,.25)],14),C);e.position.y=.095,ve.add(e),[-1,1].forEach(e=>{let t=new bl([new V(e*.07,.28,-.02),new V(e*.28,.68,-.2),new V(e*.48,.64,-.58),new V(e*.58,.32,-.96)]),n=new K(new yd(t,24,.024,8,!1),D),r=new K(new yd(t,24,.011,6,!1),C);r.position.y=.012,Te.add(n,r)})}else if(l===`guanyu`){let e=new K(new J(.18,.192,.16,18),we);e.position.y=.155;let t=new K(new _d(.18,16,10,0,Math.PI*2,0,Math.PI*.48),we);t.position.y=.23;let n=new K(new vd(.19,.026,10,22),C);n.rotation.x=Math.PI/2,n.position.y=.11;let r=new K(new q(.062,.44,.022),w);r.position.set(-.045,-.02,-.21),r.rotation.x=.38;let i=r.clone();i.position.x=.045,ve.add(e,t,n),Te.add(r,i)}else{let e=new K(new _d(.214,20,14,0,Math.PI*2,0,Math.PI*.56),we);e.position.y=.055,e.castShadow=!0;let t=new K(new vd(.21,.024,10,22),C);t.rotation.x=Math.PI/2,t.position.y=.06,[-1,1].forEach(e=>{let t=new K(new q(.032,.16,.12),we);t.position.set(e*.192,-.02,-.01),t.rotation.z=e*.16,ve.add(t);let n=new K(new cl(.036,.24,5),C);n.position.set(e*.068,.2,.185),n.rotation.z=-e*.45,ve.add(n)});let n=new K(new J(.025,.055,.09,10),C);n.position.y=.27,ve.add(e,t,n);let r=new K(new yd(new bl([new V(0,.3,0),new V(0,.46,-.15),new V(0,.26,-.44)]),16,.048,10,!1),D);Te.add(r)}let Ee=new U;Ee.position.set(0,-.6,.06),_e.add(Ee);let et=new Y({color:5188372,roughness:.58,metalness:.08}),tt=new Y({color:0xaab5c1,roughness:.52,metalness:.92,emissive:3889528,emissiveIntensity:.08}),nt=new Y({color:2896445,roughness:.28,metalness:.88}),rt=new V(0,1.9,0);if(t===`guandao`){let e=new K(new J(.028,.033,2.28,14),et);e.position.y=.5;let t=new K(new cl(.042,.16,10),C);t.rotation.x=Math.PI,t.position.y=-.7;let n=new K(new vd(.038,.012,8,14),C);if(n.rotation.x=Math.PI/2,n.position.y=.92,Ee.add(e,t,n),l===`lvbu`){let e=new K(new md(.088,1),C);e.position.y=1.58;let t=new su;t.moveTo(0,0),t.lineTo(.058,.14),t.lineTo(0,.66),t.lineTo(-.058,.14),t.closePath();let n=new K(new dd(t,{depth:.022,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}),tt);n.position.set(0,1.62,-.011);let r=new su;r.moveTo(.05,.04),r.quadraticCurveTo(.32,.1,.34,.36),r.quadraticCurveTo(.32,.62,.05,.68),r.quadraticCurveTo(.2,.52,.2,.36),r.quadraticCurveTo(.2,.2,.05,.04);let i=new dd(r,{depth:.018,bevelEnabled:!0,bevelThickness:.009,bevelSize:.008,bevelSegments:2});[-1,1].forEach(e=>{let t=new K(i,tt);t.scale.x=e,t.position.set(0,1.48,-.009);let n=new K(new q(.16,.036,.036),C);n.position.set(e*.09,1.72,0);let r=n.clone();r.position.y=1.92,Ee.add(t,n,r)});let a=new K(new cl(.075,.32,10),D);a.position.set(0,1.42,0),a.rotation.x=Math.PI,Ee.add(e,n,a),rt.set(0,2.28,0)}else{let e=new K(new md(.092,1),C);e.scale.set(.95,1.25,1.35),e.position.y=1.54;let t=new su;t.moveTo(-.03,0),t.quadraticCurveTo(.28,.16,.32,.56),t.quadraticCurveTo(.33,.78,.08,.96),t.lineTo(-.05,.72),t.lineTo(-.02,.64),t.lineTo(-.055,.52),t.lineTo(-.035,0),t.closePath();let n=new K(new dd(t,{depth:.022,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:2}),tt);n.position.set(0,1.56,-.011),n.rotation.y=Math.PI/2;let r=new K(new q(.034,.62,.044),C);r.position.set(0,1.88,-.035);let i=new K(new cl(.068,.3,10),D);i.position.set(0,1.42,-.095),i.rotation.x=Math.PI,Ee.add(e,n,r,i),rt.set(0,2.48,0)}Ee.rotation.x=.72}else if(t===`spear`){let e=new K(new J(.026,.03,2.46,14),et);e.position.y=.58;let t=new K(new cl(.038,.15,10),C),n;if(t.rotation.x=Math.PI,t.position.y=-.7,l===`zhangfei`){let e=new su;e.moveTo(-.038,0),e.bezierCurveTo(-.095,.14,.055,.28,-.065,.44),e.bezierCurveTo(-.115,.56,.045,.68,0,.84),e.bezierCurveTo(.095,.68,-.045,.56,.065,.44),e.bezierCurveTo(.125,.28,-.025,.14,.038,0),e.closePath(),n=new K(new dd(e,{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:2}),tt),n.position.set(0,1.76,-.01),rt.set(0,2.58,0)}else{let e=new su;e.moveTo(0,0),e.lineTo(.072,.15),e.lineTo(0,.68),e.lineTo(-.072,.15),e.closePath(),n=new K(new dd(e,{depth:.022,bevelEnabled:!0,bevelThickness:.014,bevelSize:.01,bevelSegments:2}),tt),n.position.set(0,1.78,-.011),rt.set(0,2.45,0)}let r=new K(new md(.076,1),C);r.position.y=1.74;let i=new K(new cl(.086,.32,10),D);i.position.y=1.58,i.rotation.x=Math.PI,Ee.add(e,t,n,r,i),Ee.rotation.x=.74}else if(t===`fan`){let e=new U,t=l===`pangtong`,n=new Y({color:t?0xf7a928:0xcecbbf,emissive:l===`zhugeliang`?3900150:t?0xea580c:0,emissiveIntensity:t?.2:l===`zhugeliang`?.1:0,roughness:.32,side:2}),r=new su;r.moveTo(0,0),r.quadraticCurveTo(.044,.16,.036,.38),r.quadraticCurveTo(0,.48,-.036,.38),r.quadraticCurveTo(-.044,.16,0,0);let i=new dd(r,{depth:.005,bevelEnabled:!1});for(let t=-5;t<=5;t++){let r=new U,a=new K(i,n),o=new K(new J(.003,.005,.38,5),C);o.position.set(0,.19,.004),r.add(a,o),r.position.set(0,.11,t*.002),r.rotation.z=-t*.135,e.add(r)}let a=new K(new md(.052,1),C);a.scale.set(1.3,.7,.5),a.position.y=.11;let o=new K(new J(.02,.024,.26,10),N),s=new K(new cl(.03,.16,8),D);s.rotation.x=Math.PI,s.position.y=-.2,e.add(a,o,s),e.rotation.x=.55,Ee.add(e),rt.set(0,.65,0)}else if(t===`bow`){let e=new K(new yd(new bl([new V(0,-.52,-.06),new V(0,-.36,.18),new V(0,-.14,.24),new V(0,0,.16),new V(0,.14,.24),new V(0,.36,.18),new V(0,.52,-.06)]),24,.028,10,!1),C);e.position.set(0,.12,.06);let t=new K(new J(.038,.038,.22,10),nt);t.position.set(0,.12,.22);let n=new K(new J(.006,.006,1.04,6),tt);n.position.set(0,.12,0);let r=new K(new J(.009,.009,.76,6),et);r.rotation.x=Math.PI/2,r.position.set(0,.12,.24);let i=new K(new cl(.028,.11,4),tt);i.rotation.x=Math.PI/2,i.position.set(0,.12,.65),Ee.add(e,t,n,r,i);let a=new K(new J(.085,.07,.58,12),nt);a.position.set(.18,1.24,-.24),a.rotation.z=-.32;for(let e=-1;e<=1;e++){let t=new K(new cl(.022,.12,4),D);t.position.set(.24+e*.025,1.56,-.24),b.add(t)}b.add(a),rt.set(0,.15,.68)}else if(t===`dual_sword`){let e=e=>{let t=new U,n=new K(new md(.044,1),e);n.position.y=-.13;let r=new K(new J(.022,.024,.22,10),et),i=new su;i.moveTo(0,-.02),i.quadraticCurveTo(.14,.02,.16,.08),i.quadraticCurveTo(.06,.04,0,.05),i.quadraticCurveTo(-.06,.04,-.16,.08),i.quadraticCurveTo(-.14,.02,0,-.02);let a=new K(new dd(i,{depth:.036,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008}),e);a.position.set(0,.11,-.018);let o=new su;o.moveTo(-.036,0),o.lineTo(.036,0),o.lineTo(.028,1.06),o.lineTo(0,1.26),o.lineTo(-.028,1.06),o.closePath();let s=new K(new dd(o,{depth:.014,bevelEnabled:!0,bevelThickness:.01,bevelSize:.008,bevelSegments:2}),tt);return s.position.set(0,.14,-.007),t.add(n,r,a,s),t.rotation.x=.78,t};Ee.add(e(C));let t=e(N);t.position.set(0,-.6,.06),ge.rotation.x=-.38,ge.add(t);let n=new K(new q(.075,.92,.045),nt);n.position.set(-.26,.62,-.06),n.rotation.x=.55,b.add(n),rt.set(0,1.45,0)}else if(t===`blade`){let e=new K(new vd(.046,.013,8,16),C);e.position.y=-.16;let t=new K(new J(.024,.026,.24,10),et),n=new K(new q(.18,.048,.085),C);n.position.y=.13;let r=new su;r.moveTo(-.038,0),r.quadraticCurveTo(.06,.45,.095,.98),r.lineTo(.01,1.24),r.quadraticCurveTo(-.045,.65,-.042,0),r.closePath();let i=new K(new dd(r,{depth:.018,bevelEnabled:!0,bevelThickness:.011,bevelSize:.009,bevelSegments:2}),tt);i.position.set(0,.15,-.009),i.rotation.y=Math.PI/2,Ee.add(e,t,n,i),Ee.rotation.x=.78,rt.set(0,1.42,0)}else{let e=new K(new md(.05,1),C);e.position.y=-.15;let t=new K(new J(.024,.026,.24,10),et),n=new su;n.moveTo(0,-.025),n.quadraticCurveTo(.16,.02,.18,.085),n.quadraticCurveTo(.07,.045,0,.06),n.quadraticCurveTo(-.07,.045,-.18,.085),n.quadraticCurveTo(-.16,.02,0,-.025);let r=new K(new dd(n,{depth:.04,bevelEnabled:!0,bevelThickness:.01,bevelSize:.01}),C);r.position.set(0,.12,-.02);let i=new su;i.moveTo(-.045,0),i.lineTo(.045,0),i.lineTo(.034,1.12),i.lineTo(0,1.34),i.lineTo(-.034,1.12),i.closePath();let a=new K(new dd(i,{depth:.016,bevelEnabled:!0,bevelThickness:.011,bevelSize:.009,bevelSegments:2}),tt);a.position.set(0,.15,-.008),Ee.add(e,t,r,a),Ee.rotation.x=.78,rt.set(0,1.5,0)}if(d){let e=new K(new J(.028,.03,2.65,10),et);e.position.set(-.28,1.32,-.3);let t=new K(new hd(.68,1.12),new Y({color:i,map:v.map,normalMap:v.normalMap,emissive:i,emissiveIntensity:.42,side:2}));t.position.set(-.28,2.08,-.64),t.rotation.y=Math.PI/2,b.add(e,t);let n=new K(new gd(.62,.78,36),new bs({color:0xffc13b,transparent:!0,opacity:.86,side:2}));n.rotation.x=-Math.PI/2,n.position.y=.04,y.add(n),y.userData.bossAura=n}if(y.scale.setScalar(u*(d?1.15:1)),y.userData.body=b,y.userData.weapon=Ee,y.userData.weaponTipLocal=rt,y.userData.cape=de,y.userData.capeMesh=me,y.userData.leftLeg=k,y.userData.rightLeg=A,y.userData.leftArm=ge,y.userData.rightArm=_e,y.userData.head=ve,f&&b2(y),v2(y,Object.values(y.userData).filter(e=>e?.isObject3D&&(!f||e!==k&&e!==A))),f){let e=S2(y,l);return e.scale.setScalar(u*(d?1.12:1)),e}return y}function w2(e=`villager`){let t={inn:{armor:9391655,cape:0xd9a24c,helmet:3876892,plume:0xe6c15c,weapon:`fan`,skin:0xf2ccb0},blacksmith:{armor:4140584,cape:0x992b24,helmet:2498848,plume:0xf97316,weapon:`blade`,skin:0xdba882,beard:!0},merchant:{armor:2911836,cape:0xd4af37,helmet:2314050,plume:8843180,weapon:`fan`,skin:0xf0cba8},governor:{armor:9381922,cape:0xd9b35c,helmet:2236454,plume:0xfacc15,weapon:`sword`,skin:0xf2ccb0,beard:!0},guard:{armor:2778688,cape:1787691,helmet:9741240,plume:0xdc2626,weapon:`spear`,skin:0xe8be98},villager:{armor:6056819,cape:4674921,helmet:3880240,plume:0xcbd5e1,weapon:`fan`,skin:0xefd0b4}},n=t[e]||t.villager,r=C2({armor:n.armor,cape:n.cape,skin:n.skin,helmet:n.helmet,plume:n.plume,beard:!!n.beard},n.weapon,{scale:.94});return(e===`villager`||e===`inn`||e===`merchant`)&&r.userData.weapon&&(r.userData.weapon.visible=!1),r}var T2=e=>new B(e,e),E2={zhuojun:[{id:`zhuojun_1`,x:-16.5,z:13.5,gold:180,item:`chixin_dan`,itemQty:2,label:`桃園藏金（180 金 + 赤心丹×2）`},{id:`zhuojun_2`,x:16.5,z:-13.5,gold:120,item:`zhifu_dan`,itemQty:2,label:`義軍秘囊（120 金 + 智復丹×2）`}],guangzong:[{id:`guangzong_1`,x:-16.5,z:-13.5,gold:320,item:`yinxian_dan`,itemQty:1,label:`黃巾糧庫（320 金 + 銀仙丹×1）`},{id:`guangzong_2`,x:16.5,z:13.5,gold:240,item:`zhaohun_dan`,itemQty:1,label:`軍醫藥箱（240 金 + 招魂丹×1）`}],hulaoguan:[{id:`hulaoguan_1`,x:-16,z:13,gold:480,item:`yinxian_dan`,itemQty:2,label:`關隘軍餉（480 金 + 銀仙丹×2）`},{id:`hulaoguan_2`,x:16,z:-13,gold:400,item:`yeying_zhang`,itemQty:1,label:`虎牢營帳（400 金 + 野營帳×1）`}],luoyang:[{id:`luoyang_1`,x:-16.5,z:-14,gold:750,item:`jinxian_dan`,itemQty:1,label:`皇宮密庫（750 金 + 金仙丹×1）`},{id:`luoyang_2`,x:16.5,z:13,gold:520,item:`zhifu_dan`,itemQty:2,label:`太學竹簡（520 金 + 智復丹×2）`}]};function e4(e,t=`#23140f`,n=`#e6bd64`){let r=document.createElement(`canvas`);r.width=256,r.height=76;let i=r.getContext(`2d`);i.fillStyle=t,i.strokeStyle=n,i.lineWidth=4,i.beginPath(),i.roundRect(8,8,240,60,10),i.fill(),i.stroke(),i.fillStyle=`#fff5dc`,i.font=`bold 28px "Noto Serif TC", serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,128,39);let a=new nl(r);a.colorSpace=pt;let o=new ps(new Eo({map:a,transparent:!0}));return o.material.userData.ownsMap=!0,o.scale.set(3.4,1,1),o}function t4(e,t=`#9c261f`){let n=document.createElement(`canvas`);n.width=64,n.height=160;let r=n.getContext(`2d`);r.fillStyle=t,r.fillRect(0,0,64,160),r.strokeStyle=`#e5bd64`,r.lineWidth=4,r.strokeRect(4,4,56,152),r.fillStyle=`#fff6df`,r.font=`bold 34px "Noto Serif TC", serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,32,74);let i=new nl(n);return i.colorSpace=pt,i}var n4=class{constructor(e){this.scene=e,this.root=new U,this.scene.add(this.root),this.colliders=[],this.interactables=[],this.lanterns=[],this.banners=[],this.strollers=[],this.petals=[],this.petalMesh=null,this.sharedMats=new Map,this.forgeLight=null,this.skyDome=null,this.playerPos={x:0,z:10.6},this.playerMeshes=[],this.pathHistory=[],this.chestMeshes=new Map,this.currentLoc=null}buildTown(e,t){this.clear(),this.currentLoc=e;let n=e.type===`capital`,r=e.id===`zhuojun`,i=e.id===`chengdu`||e.id===`changsha`||e.id===`jianye`||e.id===`wolonggang`;this.skyDome=t2(n?`palace`:`town`),this.root.add(this.skyDome),this.scene.fog=new _i(n?0xcca482:0xc9d7db,.0115);let a=Sy(9,9),o=Sy(3,14),s=Cy(8,2),c=xy(4,3),l=function(){if(dy.has(`plaster_1k`))return dy.get(`plaster_1k`);let e=my,t=hy(e,e),n=hy(e,e),r=t.getContext(`2d`),i=n.getContext(`2d`);r.fillStyle=`#e8decb`,r.fillRect(0,0,e,e),i.fillStyle=`#929292`,i.fillRect(0,0,e,e);for(let t=0;t<1100;t++){let n=(Math.sin(t*12.7)*.5+.5)*e,a=(Math.cos(t*43.3)*.5+.5)*e;r.fillStyle=t%2==0?`rgba(120, 104, 82, 0.08)`:`rgba(255, 252, 244, 0.1)`,r.fillRect(n,a,10,8),i.fillStyle=t%2==0?`#808080`:`#a8a8a8`,i.fillRect(n,a,8,8)}let a=Math.floor(e*.07),o=Math.floor(e*.14);r.fillStyle=`#5c2419`,r.fillRect(0,0,e,a),r.fillRect(0,e-o,e,o),r.fillStyle=`#e0b658`,r.fillRect(0,a,e,Math.max(4,e/72)),r.fillRect(0,e-o-Math.max(3,e/96),e,Math.max(3,e/96)),i.fillStyle=`#e6e6e6`,i.fillRect(0,0,e,a),i.fillRect(0,e-o,e,o);let s=yy(n,2.2,{repeatX:2,repeatY:1}),c={map:gy(t,{repeatX:2,repeatY:1,srgb:!0}),normalMap:s,bumpMap:gy(n,{repeatX:2,repeatY:1,srgb:!1})};return dy.set(`plaster_1k`,c),c}(),u=new Y({color:0xebc25c,roughness:.22,metalness:.88}),d=new Y({color:3875094,roughness:.72,metalness:.05}),f=new Y({color:9380379,roughness:.36,metalness:.14}),p=new Y({color:0xe6dfd0,roughness:.42,metalness:.08}),m=new Y({color:n?0xd9a132:6040356,map:c.map,normalMap:c.normalMap,normalScale:T2(.9),roughnessMap:c.roughnessMap,roughness:n?.65:.95,metalness:n?.38:.16}),h=new Y({color:0x999286,map:s.map,normalMap:s.normalMap,normalScale:T2(1),roughnessMap:s.roughnessMap,roughness:1.2}),g=new Y({map:l.map,normalMap:l.normalMap,normalScale:T2(.6),roughness:.78}),_=new Y({color:n?7035992:5796221,roughness:.96,flatShading:!0});for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=56+e%3*14,r=18+e*7%15,i=new K(new cl(14+e*5%10,r,7),_);i.position.set(Math.cos(t)*n,r*.42-2,Math.sin(t)*n),i.rotation.y=e*1.1,this.root.add(i)}let v=new K(new hd(54,54),new Y({color:0xb0a998,map:a.map,normalMap:a.normalMap,normalScale:T2(.9),roughnessMap:a.roughnessMap,roughness:.78}));v.rotation.x=-Math.PI/2,v.receiveShadow=!0,this.root.add(v);let y=new Y({color:0xd8d0be,map:o.map,normalMap:o.normalMap,normalScale:T2(1),roughnessMap:o.roughnessMap,roughness:.62,metalness:.06}),b=new K(new hd(7.2,38),y);b.rotation.x=-Math.PI/2,b.position.set(0,.025,2),b.receiveShadow=!0,this.root.add(b);let x=new K(new hd(36,5.2),y);x.rotation.x=-Math.PI/2,x.position.set(0,.025,1.2),x.receiveShadow=!0,this.root.add(x);let S=new K(new J(5.8,6.1,.09,8),new Y({color:0xe2d9c5,map:a.map,normalMap:a.normalMap,normalScale:T2(.7),roughnessMap:a.roughnessMap,roughness:1.15}));S.position.set(0,.04,1.2),S.receiveShadow=!0,this.root.add(S);let C=new mp(0xffb86c,2.2,26);C.position.set(0,5.2,2.5),this.root.add(C),this._buildPerimeterWalls(h,m,u,d),this._buildArchway(0,7.6,`${e.name}大街`,m,f,u,d);let w=new Y({color:n?0xe0a62f:8201502,map:c.map,normalMap:c.normalMap,normalScale:T2(.9),roughnessMap:c.roughnessMap,roughness:.65,metalness:.4});this._buildPavilion({x:0,z:-14.8,w:11.8,d:6.4,h:4.3,roofMat:w,plasterMat:g,pillarMat:f,marbleMat:p,goldMat:u,darkWoodMat:d,label:`${e.name}・太守府`,bannerChar:`漢`,twoStory:!0,hasSteps:!0,hasLions:!0}),this._addNPCInteractable({id:`npc_governor`,role:`governor`,x:0,z:-9.8,rotY:0,actionType:`hall`,label:`與太守交談（役所情報／存檔）`,sublabel:`打聽軍情・紀錄進度`}),this._buildPavilion({x:-12.2,z:6.5,w:7.4,d:5.8,h:3.6,roofMat:m,plasterMat:g,pillarMat:f,marbleMat:p,goldMat:u,darkWoodMat:d,label:`大漢客棧・宿屋`,bannerChar:`酒`,twoStory:!0,warmWindows:!0}),this._addNPCInteractable({id:`npc_inn`,role:`inn`,x:-7.2,z:6.5,rotY:Math.PI/2,actionType:`inn`,label:`客棧掌櫃（宿屋休整）`,sublabel:`恢復全軍兵力與謀略（${e.innCost} 金）`});let T=new Y({color:4541010,map:c.map,normalMap:c.normalMap,normalScale:T2(.9),roughnessMap:c.roughnessMap,roughness:1.1,metalness:.24});this._buildPavilion({x:-12.2,z:-5.5,w:7.2,d:5.4,h:3.1,roofMat:T,plasterMat:g,pillarMat:f,marbleMat:p,goldMat:u,darkWoodMat:d,label:`百煉武防工坊`,bannerChar:`兵`,hasForge:!0}),this._addNPCInteractable({id:`npc_blacksmith`,role:`blacksmith`,x:-7.2,z:-5.5,rotY:Math.PI/2,actionType:`equip`,label:`歐冶鐵匠（武防工坊）`,sublabel:`鑄造購買神兵利器與戰鎧`});let E=new Y({color:2513989,map:c.map,normalMap:c.normalMap,normalScale:T2(.9),roughnessMap:c.roughnessMap,roughness:.75,metalness:.25});this._buildPavilion({x:12.2,z:6.5,w:7.2,d:5.4,h:3.1,roofMat:E,plasterMat:g,pillarMat:f,marbleMat:p,goldMat:u,darkWoodMat:d,label:`回春軍資藥鋪`,bannerChar:`藥`,warmWindows:!0}),this._addNPCInteractable({id:`npc_merchant`,role:`merchant`,x:7.2,z:6.5,rotY:-Math.PI/2,actionType:`items`,label:`華佗藥商（軍資藥鋪）`,sublabel:`採購丹藥、招魂丹與野營帳`}),this._buildBarracksYard(12.2,-5.5,t,u,d),this._addNPCInteractable({id:`npc_barracks`,role:`guard`,x:7.2,z:-5.5,rotY:-Math.PI/2,actionType:`barracks`,label:`點將校尉（編所點將）`,sublabel:`更換出陣名將・任命軍師`});let D=new K(new gd(1.1,1.5,28),new bs({color:0xffd24d,transparent:!0,opacity:.85,side:2,forceSinglePass:!0}));D.rotation.x=-Math.PI/2,D.position.set(0,.05,17.6),this.root.add(D);let O=e4(`南門・出城`,`#4f1814`,`#facc15`);O.position.set(0,3.3,17.8),this.root.add(O),this.interactables.push({id:`gate_exit`,type:`exit`,label:`離開【${e.name}】前往神州大地`,sublabel:`返回 3D 大地圖`,x:0,z:17.6,radius:2.8}),[-2.8,2.8].forEach(e=>{let t=w2(`guard`);t.position.set(e,0,16.6),t.rotation.y=Math.PI,t.userData.noMerge=!0,this.root.add(t)}),this._populateDecorations(r,i,d,f,u),this._spawnStrollers(e),this._spawnTreasureChests(e,t,u),c2(this.root,[...this.lanterns.map(e=>e.group),...this.banners.map(e=>e.mesh),...[...this.chestMeshes.values()].map(e=>e.lidPivot)]),this.playerPos={x:0,z:10.6},this.syncTownParty(t.getActiveParty())}_buildPerimeterWalls(e,t,n,r){let i=new K(new q(42,4.8,2),e);i.position.set(0,2.4,-20.5),i.receiveShadow=!0;let a=new K(new q(2,4.8,42),e);a.position.set(-20.5,2.4,0);let o=new K(new q(2,4.8,42),e);o.position.set(20.5,2.4,0),this.root.add(i,a,o);for(let t=-18;t<=18;t+=2.4){let n=new K(new q(1.3,.85,.6),e);n.position.set(t,5.2,-19.8);let r=new K(new q(.6,.85,1.3),e);r.position.set(-19.8,5.2,t);let i=r.clone();i.position.x=19.8,this.root.add(n,r,i)}let s=new K(new q(16.5,3.6,1.8),e);s.position.set(-12.2,1.8,21.4);let c=new K(new q(16.5,3.6,1.8),e);c.position.set(12.2,1.8,21.4);let l=new K(new q(9.2,1.2,2.2),e);l.position.set(0,3.7,21.4);let u=r2(10.6,4,1.8,t,n,r);u.position.set(0,4.35,21.4),this.root.add(s,c,l,u),[[-20,-20],[20,-20],[-20,20.5],[20,20.5]].forEach(([i,a])=>{let o=new K(new q(3.8,6.2,3.8),e);o.position.set(i,3.1,a);let s=r2(5.4,5.4,2.2,t,n,r);s.position.set(i,6.25,a),this.root.add(o,s)})}_buildArchway(e,t,n,r,i,a,o){let s=new U;s.position.set(e,0,t);let c=this._sharedMat(`plinth`,{color:0xcbc2b0,roughness:.65});[-3.8,3.8].forEach(e=>{let t=new K(new J(.42,.5,.55,8),c);t.position.set(e,.28,0);let n=new K(new J(.22,.26,4.6,12),i);n.position.set(e,2.5,0),n.castShadow=!0,s.add(t,n)});let l=new K(new q(8.6,.36,.45),i);l.position.set(0,4.2,0);let u=new K(new q(8.8,.24,.52),a);u.position.set(0,4.62,0);let d=new K(new q(3.1,.9,.2),a);d.position.set(0,4.45,.24);let f=r2(10.2,2.2,1.35,r,a,o);f.position.set(0,4.82,0),s.add(l,u,d,f);let p=e4(n,`#28130e`,`#ebc25c`);p.position.set(0,6.6,0),s.add(p),this._addLantern(e-3.1,3.6,t+.45),this._addLantern(e+3.1,3.6,t+.45),this.root.add(s)}_buildPavilion({x:e,z:t,w:n,d:r,h:i,roofMat:a,plasterMat:o,pillarMat:s,marbleMat:c,goldMat:l,darkWoodMat:u,label:d,bannerChar:f=null,twoStory:p=!1,warmWindows:m=!1,hasForge:h=!1,hasSteps:g=!1,hasLions:_=!1}){let v=new U;v.position.set(e,0,t);let y=new K(new q(n+1.2,.58,r+1.2),c);y.position.y=.29,y.receiveShadow=!0,v.add(y);let b=new K(new q(n,i,r),o);b.position.y=.58+i/2,b.castShadow=!0,b.receiveShadow=!0,v.add(b);let x=[-n/2+.12,0,n/2-.12],S=[-r/2+.12,r/2-.12];for(let e of x)for(let t of S){if(e===0&&t>0&&g)continue;let n=new K(new J(.24,.28,.22,8),c);n.position.set(e,.68,t);let r=new K(new J(.16,.18,i,10),s);r.position.set(e,.58+i/2,t),r.castShadow=!0,v.add(n,r)}let C=this._sharedMat(`door`,{color:4528660,roughness:.6}),w=e===0,T=new K(new q(w?2.2:.16,2.35,w?.16:2),C);if(T.position.set(w?0:e<0?n/2+.04:-n/2-.04,.58+1.18,w?r/2+.04:0),v.add(T),m){let e=this._sharedMat(`window`,{color:0xffe4a0,emissive:0xffa838,emissiveIntensity:1.25}),t=new K(new q(n+.08,.9,r*.48),e);t.position.y=2.05,v.add(t)}let E=r2(n+2.3,r+2.1,2.1,a,l,u);if(E.position.y=.58+i,v.add(E),p){let e=n*.58,t=r*.56,c=i*.48,d=new K(new q(e,c,t),o);d.position.y=.58+i+1.35+c*.35,d.castShadow=!0;let f=new K(new q(e+.45,.42,t+.45),s);f.position.y=.58+i+1.32;let p=r2(e+2.1,t+1.9,1.75,a,l,u);p.position.y=.58+i+1.35+c*.82,v.add(d,f,p)}if(g)for(let e=0;e<3;e++){let t=new K(new q(4,.2,.55),c);t.position.set(0,.1+(2-e)*.18,r/2+.6+e*.45),v.add(t)}if(_&&[-2.8,2.8].forEach(e=>{let t=new K(new q(.95,.85,.95),c);t.position.set(e,.42,r/2+1.5);let n=new K(new ul(.45,1),c);n.scale.set(.9,1.15,1.05),n.position.set(e,1.25,r/2+1.5);let i=new K(new _d(.32,10,8),c);i.position.set(e,1.72,r/2+1.68),v.add(t,n,i)}),h){let e=new K(new J(.68,.9,1.2,10),this._sharedMat(`furnace`,{color:3485741,roughness:.92}));e.position.set(n/2+1.15,.6,1.25);let t=new K(new _d(.48,10,10),new bs({color:0xff8024}));t.position.set(n/2+1.15,1.12,1.25);let r=new mp(0xff7426,3.6,12);r.position.set(n/2+1.25,1.8,1.25),this.forgeLight=r,v.add(e,t,r)}if(f){let i=new K(new J(.04,.04,3.8,6),u),a=w?4.4:e<0?n/2+1.2:-n/2-1.2,o=w?r/2+1:-1.9;i.position.set(a,1.9,o);let s=t4(f,f===`藥`?`#1f5e43`:`#9c261f`),c=new K(new hd(.76,1.8),new Y({map:s,side:2,roughness:.55}));c.position.set(a+(w||e<0?.42:-.42),2.75,o),c.material.userData.ownsMap=!0,v.add(i,c),this.banners.push({mesh:c,phase:e+t})}let D=e4(d);D.position.set(0,p?i+5.1:i+3.4,0),v.add(D),this._addLantern(e+(e<0?n/2+.65:e>0?-n/2-.65:-2.2),2.8,t+(e===0?r/2+.7:-1.5)),this._addLantern(e+(e<0?n/2+.65:e>0?-n/2-.65:2.2),2.8,t+(e===0?r/2+.7:1.5)),this.root.add(v),this.colliders.push({minX:e-n/2-.7,maxX:e+n/2+.7,minZ:t-r/2-.7,maxZ:t+r/2+.7})}_buildBarracksYard(e,t,n,r,i){let a=new U;a.position.set(e,0,t);let o=by(),s=new K(new hd(8.8,7.6),new Y({color:0xa68c65,roughness:.94}));s.rotation.x=-Math.PI/2,s.position.y=.04,s.receiveShadow=!0,a.add(s);let c=new Y({color:2523214,map:o.map,normalMap:o.normalMap,normalScale:T2(.8),roughnessMap:o.roughnessMap,side:2,roughness:1});[[-4.1,-3.4],[4.1,-3.4],[4.1,3.4],[-4.1,3.4]].forEach(([e,t])=>{let n=new K(new J(.06,.075,4,8),i);n.position.set(e,2,t);let o=new K(new _d(.11,8,8),r);o.position.set(e,4.05,t);let s=new K(new hd(1.2,.78),c);s.position.set(e+.6,3.4,t),a.add(n,o,s),this.banners.push({mesh:s,phase:e+t})});let l=new K(new J(.62,.62,.75,16),new Y({color:9380894,roughness:.45}));l.rotation.z=Math.PI/2,l.position.set(2.2,1.05,1.6);let u=new K(new J(.56,.56,.78,16),new Y({color:0xe6d3ae,roughness:.75}));u.rotation.z=Math.PI/2,u.position.set(2.2,1.05,1.6),a.add(l,u),n.getReserveGenerals().slice(0,3).forEach((e,t)=>{let n=C2(e.appearance,e.weaponType,{id:e.id,scale:.94});n.position.set(-1.3+t*1.45,0,-1.6),n.userData.noMerge=!0,a.add(n)});let d=e4(`點將編所・校場`,`#193020`,`#7ee8a9`);d.position.set(0,4.6,0),a.add(d),this.root.add(a),this.colliders.push({minX:e-3.9,maxX:e+4.3,minZ:t-3.5,maxZ:t+3.5})}_addLantern(e,t,n){let r=new U;r.position.set(e,t,n);let i=new K(new _d(.26,12,10),this._sharedMat(`lanternBulb`,{color:0xff4526,emissive:0xff6b24,emissiveIntensity:1.55}));i.scale.set(.95,1.28,.95);let a=new K(new J(.14,.14,.08,8),this._sharedMat(`lanternCap`,{color:0xe6bc55,metalness:.8,roughness:.25}));a.position.y=.3;let o=new K(new cl(.05,.26,6),this._sharedMat(`lanternTassel`,{color:0xe6392e},bs));o.position.y=-.42,o.rotation.x=Math.PI,r.add(i,a,o),this.root.add(r),this.lanterns.push({group:r,phase:e+n})}_populateDecorations(e,t,n,r,i){let a=[[-16.5,14.8],[-5.4,14.5],[5.4,14.5],[16.5,14.8],[-16.8,.8],[16.8,.8],[-16.2,-14.8],[16.2,-14.8],[-7.2,-14.5],[7.2,-14.5]],o=new Y({color:e?0xf5a8be:t?3902542:3107638,roughness:.72,flatShading:!0});a.forEach(([e,r],i)=>{let a=new U;if(a.position.set(e,0,r),t)for(let e=0;e<5;e++){let t=new K(new J(.075,.1,3.8+e%2*.9,6),this._sharedMat(`bamboo`,{color:4891482,roughness:.55}));t.position.set((e-2)*.26,1.9,(e%2-.5)*.34),t.rotation.z=(e-2)*.04,a.add(t)}else{let e=new K(new J(.16,.3,2,8),n);e.position.y=1,e.rotation.z=Math.sin(i)*.08,e.castShadow=!0,a.add(e),[[0,2.75,0,1.15],[-.75,2.35,.45,.85],[.78,2.45,-.35,.9],[.15,2.25,.72,.78]].forEach(([e,t,n,r])=>{let i=new K(new ul(r,1),o);i.position.set(e,t,n),i.castShadow=!0,a.add(i)})}this.root.add(a)});let s=new bs({color:e?0xffc4d6:0xffe8a8,side:2,transparent:!0,opacity:.88,forceSinglePass:!0});this.petalMesh=new xc(new hd(.15,.11),s,42),this.petalMesh.frustumCulled=!1;for(let e=0;e<42;e++){let t=new li;t.position.set((Math.random()-.5)*34,.8+Math.random()*6.5,(Math.random()-.5)*34),t.updateMatrix(),this.petalMesh.setMatrixAt(e,t.matrix),this.petals.push({dummy:t,speed:.38+Math.random()*.55,sway:Math.random()*6})}this.root.add(this.petalMesh);let c=by();[[-5.8,1.2],[5.8,1.2]].forEach(([e,t],i)=>{let a=new U;a.position.set(e,0,t);let o=new K(new q(2.05,.85,1.15),n);o.position.y=.42,o.castShadow=!0;let s=new K(new q(2.38,.14,1.58),new Y({color:i===0?0xb53026:2514826,map:c.map,normalMap:c.normalMap,normalScale:T2(.8),roughnessMap:c.roughnessMap,roughness:1}));s.position.y=2.15,s.rotation.x=.12,s.castShadow=!0,[[-.95,-.52],[.95,-.52],[-.95,.52],[.95,.52]].forEach(([e,t])=>{let n=new K(new J(.055,.06,2.15,6),r);n.position.set(e,1.07,t),a.add(n)}),[-.55,.1,.62].forEach(e=>{let t=new K(new _d(.18,10,8),this._sharedMat(`jar`,{color:0xb06c3b,roughness:.35,metalness:.12}));t.scale.set(.85,1.15,.85),t.position.set(e,1.02,.1),a.add(t)}),a.add(o,s),this.root.add(a)})}_addNPCInteractable({id:e,role:t,x:n,z:r,rotY:i,actionType:a,label:o,sublabel:s}){let c=w2(t);c.position.set(n,0,r),c.rotation.y=i,c.userData.noMerge=!0,this.root.add(c);let l=new K(new gd(.58,.72,24),new bs({color:0xebc25c,transparent:!0,opacity:.62,side:2,forceSinglePass:!0}));l.rotation.x=-Math.PI/2,l.position.set(n,.04,r),this.root.add(l),this.interactables.push({id:e,type:a,label:o,sublabel:s,x:n,z:r,radius:2.35,mesh:c})}_spawnStrollers(e){let t=[`城中百姓：「歡迎劉皇叔光臨${e.name}！城裡巷弄常藏有秘寶木箱，不妨四處逛逛！」`,`行腳商人：「聽說軍師的智力越高，在【策略・陣型】中能領悟的陣型與神雷策略就越強大！」`,`老兵：「戰鬥中累積滿無雙值，就能施放三國無雙奧義，一舉逆轉戰局！」`];[{ax:-2.2,az:12,bx:-2.2,bz:-4,quote:t[0]},{ax:2.3,az:-6,bx:2.3,bz:11,quote:t[1]},{ax:-6,az:1.2,bx:6,bz:1.2,quote:t[2]}].forEach((e,t)=>{let n=w2(`villager`);n.position.set(e.ax,0,e.az),n.userData.noMerge=!0,this.root.add(n),this.strollers.push({mesh:n,...e,t:t*.33,dir:1}),this.interactables.push({id:`stroller_${t}`,type:`chat`,label:`與城民交談`,sublabel:`打聽三國傳聞`,x:e.ax,z:e.az,radius:2,quote:e.quote,strollerIdx:t})})}_spawnTreasureChests(e,t,n){let r=function(e){if(E2[e.id])return E2[e.id];let t=(e.shopTier||1)*320;return[{id:`${e.id}_1`,x:-16.5,z:13.5,gold:t,item:`yinxian_dan`,itemQty:2,label:`${e.name}秘庫（${t} 金 + 銀仙丹×2）`},{id:`${e.id}_2`,x:16.5,z:-13.5,gold:Math.floor(t*.8),item:`jinxian_dan`,itemQty:1,label:`${e.name}軍資箱（${Math.floor(t*.8)} 金 + 金仙丹×1）`}]}(e),i=new Y({color:7026712,roughness:.62});r.forEach(e=>{let r=!!(t.openedChests&&t.openedChests[e.id]),a=new U;a.position.set(e.x,0,e.z);let o=new K(new q(.95,.56,.65),i);o.position.y=.28,o.castShadow=!0;let s=new K(new q(1,.1,.7),n);s.position.y=.54;let c=new U;c.position.set(0,.56,-.32);let l=new K(new q(.96,.22,.66),i);l.position.set(0,.1,.32);let u=new K(new q(.16,.18,.08),n);u.position.set(0,.02,.66),c.add(l,u),r&&(c.rotation.x=-1.25);let d=new K(new gd(.62,.78,22),new bs({color:0xffd54f,transparent:!0,opacity:r?0:.9,side:2,forceSinglePass:!0}));d.rotation.x=-Math.PI/2,d.position.y=.04,a.add(o,s,c,d),this.root.add(a),this.chestMeshes.set(e.id,{group:a,lidPivot:c,glow:d}),r||this.interactables.push({id:`chest_${e.id}`,type:`chest`,label:`開啟城中寶箱！`,sublabel:`探索獲得隱藏軍資`,x:e.x,z:e.z,radius:2.1,chestData:e})})}markChestOpened(e){let t=this.chestMeshes.get(e);t&&(t.lidPivot.rotation.x=-1.25,t.glow.material.opacity=0),this.interactables=this.interactables.filter(t=>t.id!==`chest_${e}`)}syncTownParty(e){for(let e of this.playerMeshes)d2(this.scene,e);this.playerMeshes=[],e.slice(0,3).forEach((e,t)=>{let n=C2(e.appearance,e.weaponType,{id:e.id,scale:.96});n.position.set(this.playerPos.x,0,this.playerPos.z+t*1.15),this.root.add(n),this.playerMeshes.push(n)}),this.pathHistory=[];for(let e=0;e<50;e++)this.pathHistory.push({x:this.playerPos.x,z:this.playerPos.z+e*.08,rotY:Math.PI})}isTownWalkable(e,t){if(e<-18.6||e>18.6||t<-18.6||t>18.8)return!1;for(let n of this.colliders)if(e>n.minX&&e<n.maxX&&t>n.minZ&&t<n.maxZ)return!1;return!0}findNearbyInteractable(){let e=null,t=1/0;for(let n of this.interactables){let r=Math.hypot(this.playerPos.x-n.x,this.playerPos.z-n.z);r<=n.radius&&r<t&&(t=r,e=n)}return e}update(e,t,n,r,i){this.skyDome?.material?.uniforms?.uTime&&(this.skyDome.material.uniforms.uTime.value=t);let a=this.pathHistory[0];(!a||Math.hypot(this.playerPos.x-a.x,this.playerPos.z-a.z)>.14)&&(this.pathHistory.unshift({x:this.playerPos.x,z:this.playerPos.z,rotY:r}),this.pathHistory.length>60&&this.pathHistory.pop()),this.playerMeshes.forEach((e,i)=>{let a=Math.min(i*9,this.pathHistory.length-1),o=this.pathHistory[a]||{x:this.playerPos.x,z:this.playerPos.z,rotY:r};e.position.x=dn.lerp(e.position.x,o.x,.35),e.position.z=dn.lerp(e.position.z,o.z,.35),e.rotation.y=o.rotY;let s=n?Math.sin(t*10.5+i*1.1):0;e.position.y=n?Math.abs(s)*.1:0,e.userData.leftLeg&&e.userData.rightLeg&&(e.userData.leftLeg.rotation.x=s*.55,e.userData.rightLeg.rotation.x=-s*.55),e.userData.leftArm&&(e.userData.leftArm.rotation.x=-s*.35),g2(e,t,n?.9:.15)}),this.strollers.forEach((n,r)=>{n.t+=e*.085*n.dir,n.t>=1&&(n.t=1,n.dir=-1),n.t<=0&&(n.t=0,n.dir=1);let i=dn.lerp(n.ax,n.bx,n.t),a=dn.lerp(n.az,n.bz,n.t),o=Math.atan2(i-n.mesh.position.x,a-n.mesh.position.z);if(n.mesh.position.set(i,Math.abs(Math.sin(t*7+r))*.05,a),n.mesh.rotation.y=o,n.mesh.userData.leftLeg&&n.mesh.userData.rightLeg){let e=Math.sin(t*7+r)*.4;n.mesh.userData.leftLeg.rotation.x=e,n.mesh.userData.rightLeg.rotation.x=-e}g2(n.mesh,t,.4);let s=this.interactables.find(e=>e.strollerIdx===r);s&&(s.x=i,s.z=a)}),this.lanterns.forEach(({group:e,phase:n})=>{e.rotation.z=Math.sin(t*2.1+n)*.1}),this.banners.forEach(({mesh:e,phase:n})=>{e.rotation.y=Math.sin(t*3+n)*.18}),this.forgeLight&&(this.forgeLight.intensity=3.2+Math.sin(t*14)*.7),this.petals.forEach((n,r)=>{n.dummy.position.y-=e*n.speed,n.dummy.position.x+=Math.sin(t+n.sway)*e*.45,n.dummy.rotation.x+=e*1.5,n.dummy.rotation.y+=e*1.2,n.dummy.position.y<.1&&(n.dummy.position.y=6.5,n.dummy.position.x=(Math.random()-.5)*34,n.dummy.position.z=(Math.random()-.5)*34),n.dummy.updateMatrix(),this.petalMesh.setMatrixAt(r,n.dummy.matrix)}),this.petalMesh&&(this.petalMesh.instanceMatrix.needsUpdate=!0);let o=dn.clamp(this.playerPos.x*.88,-14,14),s=this.playerPos.z+9.2;i.position.x=dn.lerp(i.position.x,o,.14),i.position.y=dn.lerp(i.position.y,8,.14),i.position.z=dn.lerp(i.position.z,s,.14),i.lookAt(this.playerPos.x,1.45,this.playerPos.z-1.4)}_sharedMat(e,t,n=Y){return this.sharedMats.has(e)||this.sharedMats.set(e,new n(t)),this.sharedMats.get(e)}clear(){for(let e of[...this.root.children])d2(this.scene,e);this.colliders=[],this.interactables=[],this.lanterns=[],this.banners=[],this.strollers=[],this.petals=[],this.petalMesh=null,this.sharedMats.clear(),this.playerMeshes=[],this.chestMeshes.clear(),this.forgeLight=null,this.skyDome=null}},r4=`
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,i4=`
  uniform sampler2D tDepth;
  uniform float uNear;
  uniform float uFar;

  float rawDepth(ivec2 p) {
    return texelFetch(tDepth, clamp(p, ivec2(0), textureSize(tDepth, 0) - 1), 0).x;
  }

  // 1 / 視空間距離：平面在螢幕座標上呈線性，方便預測鄰點深度
  float invZFrom(float d) {
    return (uFar - d * (uFar - uNear)) / (uNear * uFar);
  }

  float invZAt(ivec2 p) {
    return invZFrom(rawDepth(p));
  }

  // 取兩側差值較小的一側作斜率，避免跨越輪廓
  float slopeAt(ivec2 p, ivec2 stepDir, float center) {
    float a = invZAt(p + stepDir) - center;
    float b = center - invZAt(p - stepDir);
    return abs(a) < abs(b) ? a : b;
  }

  // 與切平面預測值的相對差距越大，權重越低（門檻隨距離等比放寬）
  float depthWeight(float sampleInvZ, float expected, float center) {
    return max(0.0, 1.0 - abs(sampleInvZ - expected) / (center * 0.015));
  }
`,a4=`
  ${i4}
  uniform vec4 uProj; // P00, P11, P20, P21
  uniform float uRadius;
  uniform float uIntensity;
  uniform float uMaxDistance;

  vec3 viewPosAt(ivec2 p) {
    vec2 ndc = (vec2(p) + 0.5) / vec2(textureSize(tDepth, 0)) * 2.0 - 1.0;
    float dist = 1.0 / invZAt(p);
    return vec3((ndc + uProj.zw) / uProj.xy * dist, -dist);
  }

  void main() {
    ivec2 h = ivec2(gl_FragCoord.xy);
    ivec2 p = h * 2;
    float depth = rawDepth(p);
    vec3 vp = viewPosAt(p);
    float dist = -vp.z;
    if (depth >= 0.99999 || dist > uMaxDistance) {
      gl_FragColor = vec4(1.0);
      return;
    }

    // 法線：每軸取深度差較小的一側算切線，方向固定朝 +x / +y
    vec3 l = viewPosAt(p - ivec2(1, 0));
    vec3 r = viewPosAt(p + ivec2(1, 0));
    vec3 d = viewPosAt(p - ivec2(0, 1));
    vec3 u = viewPosAt(p + ivec2(0, 1));
    vec3 ddxP = abs(r.z - vp.z) < abs(vp.z - l.z) ? r - vp : vp - l;
    vec3 ddyP = abs(u.z - vp.z) < abs(vp.z - d.z) ? u - vp : vp - d;
    vec3 normal = normalize(cross(ddxP, ddyP));

    // 4x4 重複圖樣（週期與模糊核寬一致，模糊後可完全抵消）
    ivec2 c = h & 3;
    float pattern = float((c.x * 4 + c.y * 7) & 15);
    float rot = pattern * 0.3926991;
    float jitter = fract(pattern * 0.3125 + 0.125);

    float fullH = float(textureSize(tDepth, 0).y);
    float radiusPx = clamp(uRadius * uProj.y * 0.5 * fullH / dist, 3.0, fullH * 0.08);
    float bias = 0.02 + dist * 0.0015;

    float occlusion = 0.0;
    for (int i = 0; i < SAMPLES; i++) {
      float t = (float(i) + jitter) / float(SAMPLES);
      float ang = float(i) * 2.3999632 + rot;
      vec2 offset = vec2(cos(ang), sin(ang)) * max(1.5, sqrt(t) * radiusPx);
      ivec2 q = p + ivec2(floor(offset + 0.5));
      if (any(lessThan(q, ivec2(0))) || any(greaterThanEqual(q, textureSize(tDepth, 0)))) continue;

      vec3 v = viewPosAt(q) - vp;
      float d2 = dot(v, v);
      float falloff = max(0.0, 1.0 - d2 / (uRadius * uRadius)); // 超出半徑不計，避免光暈
      occlusion += max(0.0, dot(v, normal) - bias) / sqrt(d2 + 0.0001) * falloff;
    }

    float fade = 1.0 - smoothstep(uMaxDistance * 0.55, uMaxDistance, dist);
    // 6.5 為取樣公式的內部校正係數（乘在建構子的 intensity 上）
    float ao = 1.0 - occlusion / float(SAMPLES) * uIntensity * 6.5 * fade;
    gl_FragColor = vec4(clamp(ao, 0.32, 1.0));
  }
`,o4=`
  ${i4}
  uniform sampler2D tAO;
  uniform ivec2 uDirection;

  void main() {
    ivec2 h = ivec2(gl_FragCoord.xy);
    ivec2 p = h * 2;
    float center = invZAt(p);
    float slope = slopeAt(p, uDirection * 2, center);
    ivec2 maxH = textureSize(tAO, 0) - 1;

    float sum = 0.0;
    float wsum = 0.0;
    for (int i = -2; i <= 2; i++) {
      ivec2 q = clamp(h + uDirection * i, ivec2(0), maxH);
      // 兩端半權重：有效寬度為 4
      float w = (i == -2 || i == 2 ? 0.5 : 1.0) * depthWeight(invZAt(q * 2), center + slope * float(i), center);
      sum += texelFetch(tAO, q, 0).r * w;
      wsum += w;
    }
    gl_FragColor = vec4(wsum > 0.0 ? sum / wsum : texelFetch(tAO, h, 0).r);
  }
`,s4=`
  ${i4}
  uniform sampler2D tDiffuse;
  uniform sampler2D tAO;
  uniform float uMaxDistance;

  void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    vec4 color = texelFetch(tDiffuse, p, 0);
    float depth = rawDepth(p);
    float center = invZFrom(depth);

    // 天空與超過最大距離的像素原樣輸出
    if (depth >= 0.99999 || center * uMaxDistance < 1.0) {
      gl_FragColor = color;
      return;
    }

    vec2 grad = vec2(slopeAt(p, ivec2(1, 0), center), slopeAt(p, ivec2(0, 1), center));
    ivec2 base = p >> 1;
    ivec2 maxH = textureSize(tAO, 0) - 1;
    vec2 f = vec2(p & 1) * 0.5;

    float sum = 0.0;
    float wsum = 0.0;
    for (int y = 0; y < 2; y++) {
      for (int x = 0; x < 2; x++) {
        ivec2 q = min(base + ivec2(x, y), maxH);
        float bilinear = (x == 0 ? 1.0 - f.x : f.x) * (y == 0 ? 1.0 - f.y : f.y);
        float w = bilinear * depthWeight(invZAt(q * 2), center + dot(grad, vec2(q * 2 - p)), center);
        sum += texelFetch(tAO, q, 0).r * w;
        wsum += w;
      }
    }
    // 找不到深度相符的樣本（細長物、輪廓）時退回不遮蔽，避免黑邊
    float ao = (sum + 0.001) / (wsum + 0.001);

    // 亮部（bloom 來源）逐漸取消 AO
    float luma = dot(color.rgb, vec3(0.2126, 0.7152, 0.0722));
    ao = mix(ao, 1.0, smoothstep(0.85, 1.15, luma));

    gl_FragColor = vec4(color.rgb * ao, color.a);
  }
`,c4=class extends fv{constructor(e,{radius:t=.6,intensity:n=1.15,samples:r=12,maxDistance:i=70}={}){super(),this.camera=e,this.needsSwap=!0;let a={tDepth:{value:null},uNear:{value:.5},uFar:{value:250}},o=(e,t,n={})=>new ef({defines:n,depthTest:!1,depthWrite:!1,uniforms:{...a,...t},vertexShader:r4,fragmentShader:e});this.depthUniforms=a,this.aoMaterial=o(a4,{uProj:{value:new nr(1,1,0,0)},uRadius:{value:t},uIntensity:{value:n},uMaxDistance:{value:i}},{SAMPLES:r}),this.blurMaterial=o(o4,{tAO:{value:null},uDirection:{value:new Int32Array([1,0])}}),this.compositeMaterial=o(s4,{tDiffuse:{value:null},tAO:{value:null},uMaxDistance:{value:i}});let s={format:D,minFilter:Tl,magFilter:Tl,depthBuffer:!1};this.aoTarget=new ir(1,1,s),this.blurTarget=new ir(1,1,s),this.fsQuad=new hv(this.aoMaterial)}setSize(e,t){let n=Math.max(1,Math.ceil(e/2)),r=Math.max(1,Math.ceil(t/2));this.aoTarget.setSize(n,r),this.blurTarget.setSize(n,r)}_draw(e,t,n){this.fsQuad.material=t,e.setRenderTarget(n),this.fsQuad.render(e)}render(e,t,n){let r=e.getRenderTarget(),i=e.autoClear;e.autoClear=!1,this.setSize(n.width,n.height);let a=this.camera,o=a.projectionMatrix.elements;this.depthUniforms.tDepth.value=n.depthTexture,this.depthUniforms.uNear.value=a.near,this.depthUniforms.uFar.value=a.far,this.aoMaterial.uniforms.uProj.value.set(o[0],o[5],o[8],o[9]),this._draw(e,this.aoMaterial,this.aoTarget);let s=this.blurMaterial.uniforms;s.tAO.value=this.aoTarget.texture,s.uDirection.value.set([1,0]),this._draw(e,this.blurMaterial,this.blurTarget),s.tAO.value=this.blurTarget.texture,s.uDirection.value.set([0,1]),this._draw(e,this.blurMaterial,this.aoTarget);let c=this.compositeMaterial.uniforms;c.tDiffuse.value=n.texture,c.tAO.value=this.aoTarget.texture;let l=this.renderToScreen?null:t;this.clear&&(e.setRenderTarget(l),e.clear()),this._draw(e,this.compositeMaterial,l),e.autoClear=i,e.setRenderTarget(r)}dispose(){this.aoMaterial.dispose(),this.blurMaterial.dispose(),this.compositeMaterial.dispose(),this.aoTarget.dispose(),this.blurTarget.dispose(),this.fsQuad.dispose()}};function l4(e,t,n=`wind`,r=1){return e.onBeforeCompile=e=>{e.uniforms.uAnimTime=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uAnimTime;`).replace(`#include <begin_vertex>`,n===`wind`?`#include <begin_vertex>
            #ifdef USE_INSTANCING
              vec3 instPos = instanceMatrix[3].xyz;
            #else
              vec3 instPos = vec3(0.0);
            #endif
            float hW = max(0.0, position.y + 0.5);
            float gust = sin(uAnimTime * 1.7 + instPos.x * 0.63 + instPos.z * 0.41) * 0.6
                       + sin(uAnimTime * 3.1 + instPos.z * 1.3) * 0.25;
            transformed.x += gust * 0.05 * ${r.toFixed(3)} * hW;
            transformed.z += cos(uAnimTime * 1.3 + instPos.x * 0.9) * 0.025 * ${r.toFixed(3)} * hW;`:`#include <begin_vertex>
            #ifdef USE_INSTANCING
              vec3 instPos = instanceMatrix[3].xyz;
            #else
              vec3 instPos = vec3(0.0);
            #endif
            float ph = instPos.x * 1.73 + instPos.z * 2.31;
            transformed.y += abs(sin(uAnimTime * 2.6 + ph)) * 0.045 * ${r.toFixed(3)};
            transformed.x += sin(uAnimTime * 1.3 + ph) * 0.02 * ${r.toFixed(3)} * max(0.0, position.y);`)},e.customProgramCacheKey=()=>`instanced_${n}_${r}`,e}function u4(e,t){let n=new Float32Array(e.attributes.position.count*3).fill(t);return e.setAttribute(`color`,new Ta(n,3)),e}function d4(e){let t=i2(e);return e.forEach(e=>e.dispose()),t}function f4(e){e.traverse(e=>{e.geometry?.type===`RingGeometry`&&e.material?.transparent&&(e.material.depthWrite=!1)})}function p4(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=72;let r=n.getContext(`2d`);r.fillStyle=`rgba(18, 13, 10, 0.88)`,r.strokeStyle=`#d9b35c`,r.lineWidth=3,r.beginPath(),r.roundRect(10,10,236,52,12),r.fill(),r.stroke(),r.fillStyle=t,r.beginPath(),r.arc(36,36,10,0,Math.PI*2),r.fill(),r.strokeStyle=`#fff5dc`,r.lineWidth=2,r.stroke(),r.fillStyle=`#fff3d6`,r.font=`bold 28px "Noto Serif TC", serif`,r.textAlign=`left`,r.textBaseline=`middle`,r.fillText(e,58,37);let i=new nl(n);i.colorSpace=pt;let a=new ps(new Eo({map:i,transparent:!0,depthTest:!1}));return a.scale.set(3.5,.98,1),a.renderOrder=10,a}var m4=class{constructor(e){this.canvas=e,this.mode=`overworld`,this.timer=new Sp,this.renderer=new cv({canvas:e,antialias:!0,powerPreference:`high-performance`});let t=this.renderer.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=n?String(t.getParameter(n.UNMASKED_RENDERER_WEBGL)):``,i=/SwiftShader|llvmpipe|Software/i.test(r),a=window.innerWidth<=820;this.isDesktopGPU=!a&&!i,this.shadowRes=this.isDesktopGPU?4096:1024,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1:a?1.65:2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.06;let o=new hh(this.renderer);this.envTexture=o.fromScene(new lv,.04).texture,o.dispose(),this.raycaster=new cm,this.mouseNDC=new B,this.groundPlane=new Co(new V(0,1,0),0);let s=window.innerWidth/window.innerHeight;this.overworldScene=new vi,this.overworldScene.environment=this.envTexture,this.overworldScene.environmentIntensity=.65,this.overworldCamera=new fp(44,s,.5,420),this.townScene=new vi,this.townScene.environment=this.envTexture,this.townScene.environmentIntensity=.72,this.townCamera=new fp(46,s,.4,240),this.battleScene=new vi,this.battleScene.environment=this.envTexture,this.battleScene.environmentIntensity=.6,this.battleCamera=new fp(42,s,.5,240);let c=this.renderer.getPixelRatio(),l=Math.floor(window.innerWidth*c),u=Math.floor(window.innerHeight*c),d=new ir(l,u,{type:g,samples:this.isDesktopGPU?4:0});d.depthTexture=new rl(l,u),d.texture.name=`EffectComposer.rt1`,this.composer=new yv(this.renderer,d),this.renderPass=new bv(this.overworldScene,this.overworldCamera),this.ssaoPass=new c4(this.overworldCamera,{radius:.55,intensity:1.2,samples:this.isDesktopGPU?16:8,maxDistance:60}),this.ssaoPass.enabled=this.isDesktopGPU,this.bloomPass=new Sv(new B(window.innerWidth,window.innerHeight),.26,.4,1.18),this.outputPass=new wv,this.composer.addPass(this.renderPass),this.composer.addPass(this.ssaoPass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.instancedTime={value:0},this.ribbons=[],this.cityObjects=new Map,this.partyMeshes=[],this.pathHistory=[],this.battleUnitMeshes=new Map,this.particles=[],this.shockwaves=[],this.slashArcs=[],this.clouds=[],this.battleEmbers=[],this.clickRing=null,this.questBeacon=null,this.cameraShake=0,this.overworldZoom=1,this.overworldSun=null,this.musouZoomTimer=0,this.musouFocusPos=new V(0,1.2,0),this.battleBaseCamPos=new V(0,3.8,10.6),this.battleLookAt=new V(0,1.55,-.4),this.overworldGround=null,this.waterMat=null,this.overworldSky=null,this.battleSky=null,this.battleWaterMat=null,this.battleEnvGroup=null,this.battleActiveRing=null,this._initOverworld(),this._initTownScene(),this._initBattleScene(),this.onResize(),window.addEventListener(`resize`,()=>this.onResize())}setOverworldZoom(e){return this.overworldZoom=dn.clamp(e,.72,2.25),this.overworldZoom}adjustOverworldZoom(e){return this.setOverworldZoom(this.overworldZoom+e)}onResize(){let e=window.innerWidth,t=window.innerHeight,n=e/t,r=n<.85;this.renderer.setSize(e,t),this.composer.setSize(e,t),this.bloomPass.resolution.set(e,t),this.battleBaseCamPos.set(0,r?5.2:3.7,r?14.4:10.6),[this.overworldCamera,this.townCamera,this.battleCamera].forEach(e=>{e.aspect=n,e.fov=r?52:44,e.updateProjectionMatrix()})}_initOverworld(){let e=this.overworldScene;this.overworldSky=t2(`day`),this.overworldSky.scale.setScalar(2.1),e.add(this.overworldSky),e.fog=new _i(0xc4d8de,.0052);let t=new ep(0xfff4dc,3889468,.85);e.add(t);let n=new _p(0xffeed0,1.65);n.position.set(28,44,22),n.castShadow=!0,n.shadow.mapSize.width=this.shadowRes,n.shadow.mapSize.height=this.shadowRes,n.shadow.normalBias=.02,n.shadow.camera.near=5,n.shadow.camera.far=160,n.shadow.camera.left=-42,n.shadow.camera.right=42,n.shadow.camera.top=42,n.shadow.camera.bottom=-42,n.shadow.bias=-7e-4,e.add(n),e.add(n.target),this.overworldSun=n;let r=Tv.maxX-Tv.minX+36,i=Tv.maxZ-Tv.minZ+36,a=new hd(r,i,210,172);a.rotateX(-Math.PI/2);let o=a.attributes.position,s=[],c=new W(6131012),l=new W(7117902),u=new W(4156982),d=new W(0xc2a576),f=new W(6577750),p=new W(2315875),m=new W(1458775);for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e),r=cy(t,n),i=0,a=c;r===`water`?(i=-1.15,a=m):r===`river`?(i=-.72,a=p):r===`road`?(i=.08,a=d):r===`forest`?(i=.16+Math.sin(t*.35)*Math.cos(n*.35)*.1,a=u):r===`mountain`?(i=1.05+(Math.abs(Math.sin(t*.35)*Math.cos(n*.35))+Math.abs(Math.sin(t*.8+n*.65))*.4)*1.45,a=f):(i=.1+Math.sin(t*.22+n*.18)*.09,a=Math.floor(t*.6)+Math.floor(n*.6)&1?c:l),o.setY(e,i),s.push(a.r,a.g,a.b)}a.setAttribute(`color`,new G(s,3)),a.computeVertexNormals();let h=new K(a,new Y({vertexColors:!0,normalMap:wy(42).userData.normalMap,normalScale:new B(.9,.9),roughness:.9,metalness:.02}));h.receiveShadow=!0,e.add(h),this.overworldGround=h;let g=new hd(r+80,i+80,64,64);g.rotateX(-Math.PI/2),this.waterMat=n2(1460835,3116459,0xfff0cc);let _=new K(g,this.waterMat);_.position.y=-.22,e.add(_);let v=new Y({color:0xfff9ee,roughness:1,transparent:!0,opacity:.48,depthWrite:!1});this.cloudMat=v;for(let t=0;t<28;t++){let t=new U;for(let e=0;e<3;e++){let n=new K(new ul(2.4+e%2*.9,1),v);n.scale.set(1.6,.45,1),n.position.set((e-1)*2.4,e%2*.3,(e%2-.5)*.8),t.add(n)}t.position.set((Math.random()-.5)*140,14.5+Math.random()*3.5,(Math.random()-.5)*112),e.add(t),this.clouds.push({group:t,speed:.35+Math.random()*.38})}this._populateOverworldProps(),this._buildRoadBridges(),this._buildLocations();let y=new U,b=new K(new J(.4,1.35,11.5,16,1,!0),new bs({color:0xffd54f,transparent:!0,opacity:.34,side:2,depthWrite:!1}));b.position.y=5.75;let x=new K(new gd(1.5,1.95,28),new bs({color:0xffe46b,transparent:!0,opacity:.92,side:2,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=.22,y.add(b,x),e.add(y),this.questBeacon=y,this.clickRing=new K(new gd(.35,.62,24),new bs({color:0xfff08a,transparent:!0,opacity:0,side:2,depthWrite:!1})),this.clickRing.rotation.x=-Math.PI/2,this.clickRing.position.y=.2,e.add(this.clickRing)}_buildRoadBridges(){let e=this.overworldScene,t=function(){let e=[];for(let[t,n,r,i]of ay){let a=Math.atan2(r-t,i-n);for(let o of[oy,sy]){let s=null;for(let c=0;c<=40;c++){let l=c/40,u=t+(r-t)*l,d=n+(i-n)*l-o(u);if(s!==null&&(s<=0&&d>=0||s>=0&&d<=0)){u>-54&&u<56&&e.push({x:u,z:o(u),angle:a});break}s=d}}}return e}(),n=new Y({color:0xc9beab,roughness:.85}),r=new Y({color:9381922,roughness:.65}),i=new Y({color:0xe6bc55,roughness:.25,metalness:.8});for(let a of t){let t=new U;t.position.set(a.x,.12,a.z),t.rotation.y=a.angle;let o=new K(new q(2.6,.32,6.2),n);o.position.y=.14,o.receiveShadow=!0,o.castShadow=!0,t.add(o);for(let e of[-1.22,1.22]){let a=new K(new q(.14,.42,6),r);a.position.set(e,.46,0),t.add(a);for(let r of[-2.8,0,2.8]){let a=new K(new J(.09,.1,.68,6),n);a.position.set(e,.56,r);let o=new K(new _d(.11,6,6),i);o.position.set(e,.94,r),t.add(a,o)}}e.add(t)}}_populateOverworldProps(){let e=this.overworldScene,t=[],n=[];for(let e=Tv.minX+2;e<=Tv.maxX-2;e+=2.55)for(let r=Tv.minZ+2;r<=Tv.maxZ-2;r+=2.55){let i=e+Math.sin(e*12.98+r*78.23)*.72,a=r+Math.cos(e*39.42+r*11.17)*.72,o=cy(i,a);o===`forest`?t.push({x:i,z:a,s:.95+Math.abs(Math.sin(i+a))*.65}):o===`mountain`&&n.push({x:i,z:a,s:1.35+Math.abs(Math.cos(i*.7-a))*1.45})}let r=new li;if(t.length>0){let n=new xc(new J(.07,.12,.6,7),new Y({color:4861721,roughness:.9}),t.length),i=l4(new Y({color:2052393,roughness:.82,flatShading:!0}),this.instancedTime,`wind`,1),a=l4(new Y({color:2910773,roughness:.8,flatShading:!0}),this.instancedTime,`wind`,1.3),o=l4(new Y({color:4031043,roughness:.76,flatShading:!0}),this.instancedTime,`wind`,1.6),s=new xc(new cl(.52,.72,9),i,t.length),c=new xc(new cl(.42,.64,9),a,t.length),l=new xc(new cl(.28,.56,9),o,t.length);s.castShadow=!0,c.castShadow=!0,t.forEach((e,t)=>{r.position.set(e.x,.36,e.z),r.scale.setScalar(e.s),r.rotation.y=e.x*1.7,r.updateMatrix(),n.setMatrixAt(t,r.matrix),r.position.set(e.x,.36+.42*e.s,e.z),r.updateMatrix(),s.setMatrixAt(t,r.matrix),r.position.set(e.x,.36+.78*e.s,e.z),r.updateMatrix(),c.setMatrixAt(t,r.matrix),r.position.set(e.x,.36+1.1*e.s,e.z),r.updateMatrix(),l.setMatrixAt(t,r.matrix)}),e.add(n,s,c,l)}if(n.length>0){let t=new cl(1.45,3.1,6),i=new Y({color:6117972,roughness:.92,flatShading:!0}),a=new cl(.57855,3.1*.38,6);a.translate(0,.981,0);let o=new Y({color:0xaab4c0,roughness:.82,flatShading:!0}),s=new xc(t,i,n.length),c=new xc(a,o,n.length);s.castShadow=!0,s.receiveShadow=!0,n.forEach((e,t)=>{r.position.set(e.x,1.05+.45*e.s,e.z),r.scale.set(e.s*1.02,e.s*1.18,e.s*1.02),r.rotation.y=(e.x+e.z)*.8,r.updateMatrix(),s.setMatrixAt(t,r.matrix),c.setMatrixAt(t,r.matrix)}),e.add(s,c)}}_buildLocations(){let e=this.overworldScene,t=Cy(2,1),n=xy(2,2),r=new Y({color:0xbcb3a3,map:t.map,normalMap:t.normalMap,normalScale:new B(1,1),roughnessMap:t.roughnessMap,roughness:1.15}),i=new Y({color:9381922,map:n.map,normalMap:n.normalMap,normalScale:new B(.9,.9),roughnessMap:n.roughnessMap,roughness:1.35,metalness:.2}),a=new Y({color:0xd9a12b,map:n.map,normalMap:n.normalMap,normalScale:new B(.9,.9),roughnessMap:n.roughnessMap,roughness:.95,metalness:.45}),o=new Y({color:0xe6bc55,roughness:.22,metalness:.85}),s=new Y({color:4334872,roughness:.75}),c=new Y({color:0xb89c62,roughness:.95}),l=by();for(let t of ty){let n=new U;n.position.set(t.x,.1,t.z);let u=ey[t.initialOwner]||ey.neutral;if(t.type===`shrine`){let e=new K(new q(1.5,.68,1.2),s);e.position.y=.34;let t=r2(2.2,1.9,.85,c,s,s);t.position.y=.68,n.add(e,t)}else if(t.type===`pass`){let e=new K(new q(2.6,.9,.85),r);e.position.y=.45;let t=new K(new q(.7,.62,.9),new Y({color:2168852}));t.position.y=.31;let a=new K(new q(.75,1.4,.75),r);a.position.set(-.95,.7,0);let c=a.clone();c.position.x=.95;let l=r2(1.15,1.15,.55,i,o,s);l.position.set(-.95,1.4,0);let u=r2(1.15,1.15,.55,i,o,s);u.position.set(.95,1.4,0),n.add(e,t,a,c,l,u)}else{let e=t.type===`capital`,c=e?1.28:1.02,l=new K(new q(2.2*c,.82,1.95*c),r);l.position.y=.41,l.castShadow=!0;let u=new K(new q(.58*c,.56,2*c),new Y({color:2103059}));u.position.y=.28;let d=new K(new q(1.22*c,.92*c,1.12*c),new Y({color:0xe3d8c5,roughness:.75}));d.position.y=.82+.44*c,d.castShadow=!0;let f=r2(1.85*c,1.65*c,.88*c,e?a:i,o,s);f.position.y=.82+.9*c,n.add(l,u,d,f)}let d=new K(new J(.04,.04,2.45,6),s);d.position.set(1.18,1.22,.65);let f=new Y({color:u.num,map:l.map,emissive:u.num,emissiveIntensity:.35,side:2}),p=new K(new hd(.92,.56),f);p.position.set(1.64,2.12,.65),n.add(d,p);let m=p4(t.name,u.hex);m.position.set(0,3.25,0),n.add(m),e.add(n),this.cityObjects.set(t.id,{group:n,flag:p,flagMat:f,label:m,loc:t})}}updateCityOwner(e,t){let n=this.cityObjects.get(e);if(!n)return;let r=ey[t]||ey.neutral;n.flagMat.color.setHex(r.num),n.flagMat.emissive.setHex(r.num),n.group.remove(n.label),n.label.material.map.dispose(),n.label.material.dispose();let i=p4(n.loc.name,r.hex);i.position.set(0,3.25,0),n.group.add(i),n.label=i}setQuestTarget(e){let t=this.cityObjects.get(e);t&&this.questBeacon&&(this.questBeacon.visible=!0,this.questBeacon.position.set(t.loc.x,.1,t.loc.z))}hideQuestTarget(){this.questBeacon&&(this.questBeacon.visible=!1)}syncOverworldParty(e,t){for(let e of this.partyMeshes)d2(this.overworldScene,e);this.partyMeshes=[],e.forEach((e,n)=>{let r=C2(e.appearance,e.weaponType,{id:e.id,scale:.72,mounted:this.isDesktopGPU&&h2(e.id)});r.position.set(t.x,.12,t.z+n*.95),f4(r),this.overworldScene.add(r),this.partyMeshes.push(r)}),this.pathHistory=[];for(let e=0;e<80;e++)this.pathHistory.push({x:t.x,z:t.z+e*.08,rotY:0})}updateOverworldPartyTransform(e,t,n){if(this.partyMeshes.length===0)return;let r=this.pathHistory[0];(!r||Math.hypot(e.x-r.x,e.z-r.z)>.12)&&(this.pathHistory.unshift({x:e.x,z:e.z,rotY:n}),this.pathHistory.length>90&&this.pathHistory.pop());let i=this.timer.getElapsed();this.partyMeshes.forEach((r,a)=>{let o=Math.min(a*8,this.pathHistory.length-1),s=this.pathHistory[o]||{x:e.x,z:e.z,rotY:n};r.position.x=dn.lerp(r.position.x,s.x,.35),r.position.z=dn.lerp(r.position.z,s.z,.35),r.rotation.y=s.rotY;let c=t?Math.sin(i*11+a*1.1):0;r.position.y=.12+(t?Math.abs(c)*.11:0),r.userData.leftLeg&&r.userData.rightLeg&&(r.userData.leftLeg.rotation.x=c*.55,r.userData.rightLeg.rotation.x=-c*.55),g2(r,i,t?.95:.2)});let a=this.overworldZoom||1,o=e.x,s=13.8*a,c=e.z+13.4*a;this.overworldCamera.position.x=dn.lerp(this.overworldCamera.position.x,o,.12),this.overworldCamera.position.y=dn.lerp(this.overworldCamera.position.y,s,.12),this.overworldCamera.position.z=dn.lerp(this.overworldCamera.position.z,c,.12),this.overworldCamera.lookAt(dn.lerp(this.overworldCamera.position.x,e.x,.5),.5,e.z-.8*a),this.overworldSun&&(this.overworldSun.position.set(e.x+28,44,e.z+22),this.overworldSun.target.position.set(e.x,0,e.z))}snapOverworldCamera(e){let t=this.overworldZoom||1;this.overworldCamera.position.set(e.x,13.8*t,e.z+13.4*t),this.overworldCamera.lookAt(e.x,.5,e.z-.8*t),this.overworldSun&&(this.overworldSun.position.set(e.x+28,44,e.z+22),this.overworldSun.target.position.set(e.x,0,e.z))}showClickIndicator(e,t){this.clickRing&&(this.clickRing.position.set(e,.2,t),this.clickRing.scale.setScalar(.6),this.clickRing.material.opacity=.95)}raycastOverworld(e,t){if(this.mode!==`overworld`||!this.overworldGround)return null;let n=this.canvas.getBoundingClientRect();this.mouseNDC.x=(e-n.left)/n.width*2-1,this.mouseNDC.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.mouseNDC,this.overworldCamera);let r=this.raycaster.intersectObject(this.overworldGround);return r.length>0?{x:r[0].point.x,z:r[0].point.z}:null}_initTownScene(){let e=this.townScene,t=new ep(0xfff2d8,4537652,.92);e.add(t);let n=new _p(0xffe7bd,1.72);n.position.set(18,30,16),n.castShadow=!0,n.shadow.mapSize.width=this.isDesktopGPU?2048:1024,n.shadow.mapSize.height=this.isDesktopGPU?2048:1024,n.shadow.normalBias=.02,n.shadow.camera.left=-26,n.shadow.camera.right=26,n.shadow.camera.top=26,n.shadow.camera.bottom=-26,n.shadow.bias=-6e-4,e.add(n),this.townBuilder=new n4(e)}enterTown(e,t){this.mode=`town`,this.townBuilder.buildTown(e,t),this.townCamera.position.set(0,8.2,19.8),this.townCamera.lookAt(0,1.45,9.2),this.onResize()}exitTown(){this.mode=`overworld`}raycastTown(e,t){if(this.mode!==`town`)return null;let n=this.canvas.getBoundingClientRect();this.mouseNDC.x=(e-n.left)/n.width*2-1,this.mouseNDC.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.mouseNDC,this.townCamera);let r=new V;return this.raycaster.ray.intersectPlane(this.groundPlane,r)?{x:r.x,z:r.z}:null}_initBattleScene(){let e=this.battleScene;e.fog=new _i(3819604,.018),this.battleHemi=new ep(0xffeec8,2894128,.45),e.add(this.battleHemi),this.battleSun=new _p(0xffebd0,2.3),this.battleSun.position.set(10,18,12),this.battleSun.castShadow=!0,this.battleSun.shadow.mapSize.width=this.shadowRes,this.battleSun.shadow.mapSize.height=this.shadowRes,this.battleSun.shadow.bias=-6e-4,this.battleSun.shadow.normalBias=.02,this.battleSun.shadow.camera.left=-16,this.battleSun.shadow.camera.right=16,this.battleSun.shadow.camera.top=16,this.battleSun.shadow.camera.bottom=-16,this.battleSun.shadow.camera.near=1,this.battleSun.shadow.camera.far=60,e.add(this.battleSun),this.battleRim=new _p(0x9bc7ff,1.05),this.battleRim.position.set(-10,10,-12),e.add(this.battleRim),this.battleEnvGroup=new U,e.add(this.battleEnvGroup),this.battleActiveRing=new K(new gd(.68,.88,32),new bs({color:4906624,transparent:!0,opacity:.95,side:2,depthWrite:!1})),this.battleActiveRing.rotation.x=-Math.PI/2,this.battleActiveRing.position.y=.06,this.battleActiveRing.visible=!1,e.add(this.battleActiveRing),this.duelRing=new U;let t=new K(new gd(2.55,2.78,48),new bs({color:0xfacc15,transparent:!0,opacity:.88,side:2,depthWrite:!1}));t.rotation.x=-Math.PI/2;let n=new K(new gd(1.85,1.94,48),new bs({color:0xff8c24,transparent:!0,opacity:.65,side:2,depthWrite:!1}));n.rotation.x=-Math.PI/2,this.duelRing.add(t,n),this.duelRing.position.y=.05,this.duelRing.visible=!1,e.add(this.duelRing),this.duelState=null,this.siegeProp=null}setupBattleArena(e,t,n,r=null){this.mode=`battle`;let i=this.battleScene;this._clearBattleEffects();for(let e of[...this.battleEnvGroup.children])d2(i,e);this.battleSky=null,this.siegeProp=null,this.duelState=null,this.duelRing.visible=!1;for(let e of this.battleUnitMeshes.values())d2(i,e.mesh);this.battleUnitMeshes.clear(),this.battleEmbers=[],this.battleWaterMat=null,this.musouZoomTimer=0;let a=e===`chibi`?`chibi`:e===`palace`?`palace`:e===`pass`?`pass`:`day`;this.battleSky=t2(a),this.battleEnvGroup.add(this.battleSky);let o=Sy(7,5),s=Cy(8,2),c=xy(5,2),l=wy(12),u=new Y({color:0xebc25c,roughness:.22,metalness:.9}),d=new Y({color:4334872,roughness:.72});if(e===`chibi`?(i.fog=new _i(3872785,.018),this.battleSun.color.setHex(0xff9c54),this.battleRim.color.setHex(0xff6b26)):e===`palace`?(i.fog=new _i(3876390,.015),this.battleSun.color.setHex(0xffdfa8),this.battleRim.color.setHex(0xfacc15)):(i.fog=new _i(0x9fb5be,.013),this.battleSun.color.setHex(0xffeed0),this.battleRim.color.setHex(9684477)),e===`chibi`){this.battleWaterMat=n2(794158,2507860,0xff8c38);let e=new K(new hd(110,90,48,48),this.battleWaterMat);e.rotation.x=-Math.PI/2,e.position.y=-.35,this.battleEnvGroup.add(e);let t=new K(new q(17.5,.55,11.5),new Y({color:6043936,normalMap:l.userData.normalMap,normalScale:new B(.8,.8),roughness:.8}));t.position.y=-.22,t.receiveShadow=!0,this.battleEnvGroup.add(t);let n=new K(new J(.18,.24,9.5,10),d);n.position.set(0,4.5,-5.8);let r=new K(new hd(5.5,4.6),new Y({color:0xd9c7a3,emissive:0xff5a1f,emissiveIntensity:.45,side:2}));r.position.set(0,5.4,-5.5),this.battleEnvGroup.add(n,r);let i=new mp(0xff7426,4.5,28);i.position.set(0,4.5,-4),this.battleEnvGroup.add(i);for(let[e,t]of[[-7.2,-4.6],[7.2,-4.6],[-7.2,4.2],[7.2,4.2]]){let n=new K(new J(.42,.28,.85,8),new Y({color:2827297,metalness:.6}));n.position.set(e,.42,t);let r=new K(new cl(.48,1.45,7),new bs({color:0xff8c24}));r.position.set(e,1.4,t),this.battleEnvGroup.add(n,r)}let a=new bs({color:0xff9b38});for(let e=0;e<45;e++){let e=new K(new md(.08,0),a);e.position.set((Math.random()-.5)*20,Math.random()*6,(Math.random()-.5)*14),this.battleEnvGroup.add(e),this.battleEmbers.push({mesh:e,vy:1+Math.random()*1.4,phase:Math.random()*6})}}else if(e===`palace`){let e=new K(new hd(42,32),new Y({color:0xd8cfc0,map:o.map,normalMap:o.normalMap,normalScale:new B(1,1),roughnessMap:o.roughnessMap,roughness:.5}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.battleEnvGroup.add(e);let t=new K(new q(26,5.4,2.2),new Y({color:9184028,roughness:.55}));t.position.set(0,2.7,-9.2);let n=r2(29,5.8,3.2,new Y({color:0xe3a832,map:c.map,normalMap:c.normalMap,normalScale:new B(1,1),roughnessMap:c.roughnessMap,roughness:.9,metalness:.5}),u,d);n.position.set(0,5.45,-9.2),this.battleEnvGroup.add(t,n),[-6.5,6.5].forEach(e=>{let t=new K(new J(.45,.35,1,10),u);t.position.set(e,.5,-6.5);let n=new K(new cl(.42,1.15,7),new bs({color:0xff9e2c}));n.position.set(e,1.45,-6.5),this.battleEnvGroup.add(t,n)})}else{let t=Ty(e),n=new K(new hd(70,56),new Y({map:t.map,normalMap:t.normalMap,normalScale:new B(1.1,1.1),roughnessMap:t.roughnessMap,roughness:.9}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.battleEnvGroup.add(n);let r=new Y({color:5202283,roughness:.96,flatShading:!0});for(let e=-3;e<=3;e++){let t=11+Math.abs(Math.sin(e*1.7))*10,n=new K(new cl(8.5+e%2*3,t,6),r);n.position.set(e*9.2,t*.44-1.5,-24-Math.abs(e)*2.5),n.rotation.y=e*.9,this.battleEnvGroup.add(n)}let i=new Y({color:7038557,roughness:.92,flatShading:!0});[[-8.5,-5.5],[8.5,-5.8],[-9.2,3.6],[9,3.8]].forEach(([e,t],n)=>{let r=new K(new ul(.8+n%2*.45,0),i);r.scale.set(1.3,.72,1),r.position.set(e,.35,t),r.rotation.y=n*1.4,r.castShadow=!0,this.battleEnvGroup.add(r)});let a=by();if([[-6.8,-4.5,0xc97b1c],[-7.6,3.2,0xb83327],[6.8,-4.5,2784586],[7.6,3.2,2784586]].forEach(([e,t,n])=>{let r=new K(new J(.05,.06,4.2,6),d);r.position.set(e,2.1,t);let i=new K(new hd(1.15,1.85),new Y({color:n,map:a.map,side:2,roughness:.55}));i.position.set(e+(e<0?.58:-.58),3.1,t),this.battleEnvGroup.add(r,i)}),e===`pass`||e===`city`){let e=new Y({color:9340538,map:s.map,normalMap:s.normalMap,normalScale:new B(1.2,1.2),roughnessMap:s.roughnessMap,roughness:1.15}),t=new K(new q(30,5.2,2.2),e);t.position.set(0,2.6,-10);let n=r2(12.2,4.6,2.3,new Y({color:7218976,map:c.map,normalMap:c.normalMap,normalScale:new B(1,1),roughnessMap:c.roughnessMap,roughness:1.35}),u,d);n.position.set(0,5.25,-10),this.battleEnvGroup.add(t,n)}else{let e=new Y({color:2380330,roughness:.85,flatShading:!0}),t=new Y({color:3369784,roughness:.8,flatShading:!0});[[-13,-9.5,1.2],[-9.2,-11.2,1.45],[-4.5,-10.4,1.1],[4.8,-10.8,1.35],[9.5,-9.8,1.25],[13.2,-11,1.4]].forEach(([n,r,i])=>{let a=new K(new J(.16*i,.25*i,1.5*i,6),d);a.position.set(n,.75*i,r);let o=new K(new ul(1.15*i,1),e);o.position.set(n,2.2*i,r);let s=new K(new ul(.88*i,1),t);s.position.set(n+.45*i,2.75*i,r+.25),this.battleEnvGroup.add(a,o,s)})}}if(e!==`chibi`){let e=t[0]?.appearance?.armor??2981190,r=n[0]?.appearance?.armor??9203750;this._spawnArmyRanks(1,e,t[0]?.appearance?.plume??0xc0392b),this._spawnArmyRanks(-1,r,n[0]?.appearance?.plume??0xfacc15)}let f=t.length;t.forEach((e,t)=>{let n=(t-(f-1)/2)*1.9,r=3.8+t%2*.65,a=C2(e.appearance,e.weaponType,{id:e.id,scale:1.08,mounted:this.isDesktopGPU&&h2(e.id)});a.position.set(r,0,n),a.rotation.y=-Math.PI/2,f4(a),i.add(a),this.battleUnitMeshes.set(e.uid,{mesh:a,homePos:new V(r,0,n),side:`player`,anim:null})});let p=n.length;n.forEach((e,t)=>{let n=(t-(p-1)/2)*2,r=-3.8-t%2*.65,a=C2(e.appearance,e.weaponType,{id:e.id,scale:1.08,isBoss:!!e.isBoss,mounted:this.isDesktopGPU&&h2(e.id)});a.position.set(r,0,n),a.rotation.y=Math.PI/2,f4(a),i.add(a),this.battleUnitMeshes.set(e.uid,{mesh:a,homePos:new V(r,0,n),side:`enemy`,anim:null})}),r&&this._spawnSiegeEngine(r,d,u),e!==`chibi`&&this._spawnBattleWeather(e),this.onResize(),this.battleCamera.position.copy(this.battleBaseCamPos),this.battleCamera.lookAt(this.battleLookAt)}_spawnBattleWeather(e){let t=e===`pass`?{color:0xf1f5f9,count:44,vy:-1.6,vx:-1.4,size:.085}:e===`forest`?{color:0xe6a13c,count:34,vy:-.95,vx:-.8,size:.11}:e===`palace`?{color:0xffe082,count:30,vy:.65,vx:.25,size:.07}:{color:0xfef3c7,count:28,vy:-.45,vx:-.65,size:.07},n=new bs({color:t.color,transparent:!0,opacity:.82}),r=new md(t.size,0);for(let e=0;e<t.count;e++){let e=new K(r,n);e.position.set((Math.random()-.5)*24,.3+Math.random()*6.8,(Math.random()-.5)*16),this.battleEnvGroup.add(e),this.battleEmbers.push({mesh:e,vy:t.vy*(.8+Math.random()*.45),vx:t.vx,phase:Math.random()*6.28})}}_spawnSiegeEngine(e,t,n){let r=new U;r.position.set(6.5,0,2.9),r.rotation.y=-Math.PI/2;let i=new Y({color:4146252,roughness:.35,metalness:.82}),a=new K(new q(1.5,.24,2.2),t);a.position.y=.44,a.castShadow=!0,r.add(a),[[-.82,-.75],[.82,-.75],[-.82,.75],[.82,.75]].forEach(([e,i])=>{let a=new K(new J(.42,.42,.14,14),t);a.rotation.z=Math.PI/2,a.position.set(e,.42,i);let o=new K(new J(.14,.14,.18,10),n);o.rotation.z=Math.PI/2,o.position.set(e,.42,i),r.add(a,o)});let o=null;if(e===`pili_che`){[-.55,.55].forEach(e=>{let n=new K(new q(.18,1.45,.22),t);n.position.set(e,1.15,.1),r.add(n)});let e=new K(new J(.08,.08,1.35,8),i);e.rotation.z=Math.PI/2,e.position.set(0,1.65,.1),r.add(e),(o=new U).position.set(0,1.65,.1);let n=new K(new q(.16,.16,2.45),t);n.position.set(0,0,-.55);let a=new K(new J(.32,.2,.2,10),i);a.position.set(0,.1,-1.65);let s=new K(new ul(.28,0),new bs({color:0xff7b24}));s.position.set(0,.3,-1.65),o.add(n,a,s),o.rotation.x=-.35,r.add(o)}else if(e===`zhuge_nu`){let e=new K(new J(.2,.26,.95,10),t);e.position.y=.92,o=new U,o.position.y=1.4;let i=new K(new q(.62,.45,1.55),t),a=new K(new vd(.95,.07,8,18,Math.PI*.85),n);a.rotation.x=Math.PI/2,a.rotation.z=Math.PI*.075,a.position.set(0,0,.42);for(let e=-2;e<=2;e++){let t=new K(new cl(.045,.9,5),n);t.rotation.x=Math.PI/2,t.position.set(e*.11,.26,.55),o.add(t)}o.add(i,a),r.add(e,o)}else{let e=new K(new q(1.1,.88,1.65),t);e.position.y=.96;let a=new K(new q(.62,.55,.58),n);a.position.set(0,1.28,1.02),[-1,1].forEach(e=>{let t=new K(new cl(.07,.38,6),i);t.position.set(e*.34,1.62,1.05),t.rotation.z=-e*.45,r.add(t)}),o=a,r.add(e,a)}this.battleEnvGroup.add(r),this.siegeProp={group:r,armPivot:o,anim:0,type:e}}playSiegeStrikeAnim(e){this.siegeProp&&(this.siegeProp.anim=.75),this.triggerShake(.42);let t=new V(5.8,2.2,2.6);this.spawnVFX(e===`pili_che`?`fire`:e===`zhuge_nu`?`slash_gold`:`heal`,t)}enterDuelMode(e,t){let n=this.battleUnitMeshes.get(e),r=this.battleUnitMeshes.get(t);n&&r&&(this.battleActiveRing.visible=!1,this.duelRing.visible=!0,this.duelState={playerUid:e,enemyUid:t,pSavedPos:n.homePos.clone(),eSavedPos:r.homePos.clone()},n.homePos.set(1.65,0,.35),r.homePos.set(-1.65,0,.35),n.mesh.position.copy(n.homePos),r.mesh.position.copy(r.homePos),n.mesh.rotation.y=-Math.PI/2,r.mesh.rotation.y=Math.PI/2,this.triggerShake(.22))}playDuelClashAnim(e,t,n){let r=this.battleUnitMeshes.get(e),i=this.battleUnitMeshes.get(t);if(!r||!i)return;let a=n===`finisher`;r.anim={type:a?`musou`:`lunge`,elapsed:0,duration:a?.78:.46,strikePos:new V(.42,0,.35)},i.anim={type:`lunge`,elapsed:0,duration:.46,strikePos:new V(-.42,0,.35)};let o=new V(0,1.25,.35),s=n===`enemy_win`?0xff5a36:a?3469480:0xffd54f;this.spawnSlashArc(o,s),this.spawnShockwave(new V(0,0,.35),s),this.spawnVFX(a?`slash_gold`:`slash`,o),this.triggerShake(a?.48:.3)}exitDuelMode(){if(!this.duelState)return;let e=this.battleUnitMeshes.get(this.duelState.playerUid),t=this.battleUnitMeshes.get(this.duelState.enemyUid);e&&(e.homePos.copy(this.duelState.pSavedPos),e.mesh.position.copy(e.homePos),e.mesh.rotation.y=-Math.PI/2),t&&(t.homePos.copy(this.duelState.eSavedPos),t.mesh.position.copy(t.homePos),t.mesh.rotation.y=Math.PI/2),this.duelRing.visible=!1,this.duelState=null}_clearBattleEffects(){for(let e of[this.ribbons,this.slashArcs,this.shockwaves,this.particles]){for(let{mesh:t}of e)d2(this.battleScene,t);e.length=0}}returnToOverworld(){this.exitDuelMode(),this.mode=`overworld`,this.battleActiveRing.visible=!1}_spawnArmyRanks(e,t,n){let r=this.isDesktopGPU?13:6,i=this.isDesktopGPU?5:3,a=r*i,o=l4(new Y({color:0xffffff,roughness:.42,metalness:.55,vertexColors:!0}),this.instancedTime,`march`,1),s=l4(new Y({color:0xe3b892,roughness:.6}),this.instancedTime,`march`,1),c=l4(new Y({color:9080729,roughness:.25,metalness:.85}),this.instancedTime,`march`,1),l=l4(new Y({color:n,roughness:.5,metalness:.2}),this.instancedTime,`march`,1),u=l4(new Y({color:0xd8dee8,roughness:.2,metalness:.9}),this.instancedTime,`march`,1),d=function(){let e=[];for(let t of[-.085,.085]){let n=new J(.068,.052,.46,7);n.translate(t,.25,0);let r=new q(.11,.08,.18);r.translate(t,.04,.035),e.push(u4(n,.3),u4(r,.12))}let t=new J(.15,.225,.3,10);t.translate(0,.5,0);let n=new ol(.16,.3,3,10);return n.translate(0,.8,0),e.push(u4(t,.55),u4(n,1)),d4(e)}(),f=new _d(.12,10,8);f.translate(0,1.18,0);let p=function(){let e=new cl(.15,.22,10);e.translate(0,1.34,0);let t=new J(.132,.165,.15,10,1,!0,Math.PI*.62,Math.PI*.76);return t.translate(0,1.165,0),d4([e,t])}(),m=new q(.36,.5,.05);m.translate(.14,.7,.22);let h=new J(.014,.014,2.2,5);h.translate(-.24,1.13,.06);let g=new xc(d,o,a),_=new xc(f,s,a),v=new xc(p,c,a),y=new xc(m,l,a),b=new xc(h,u,a);g.castShadow=!0,y.castShadow=!0;let x=new li,S=new W(t),C=new W,w=0;for(let t=0;t<i;t++)for(let n=0;n<r;n++){let r=Math.sin(t*12.9+n*7.3)*.12,i=Math.cos(t*5.1+n*9.7)*.1,a=e*(3+n*.72+t%2*.36+r),o=-4.7-t*.85+i;x.position.set(a,-.02,o),x.rotation.set(0,e>0?-Math.PI/2:Math.PI/2,0),x.scale.setScalar(.92+Math.abs(Math.sin(n*3.1+t))*.14),x.updateMatrix();for(let e of[g,_,v,y,b])e.setMatrixAt(w,x.matrix);C.copy(S).offsetHSL(0,0,Math.sin(w*2.7)*.5*.08),g.setColorAt(w,C),w++}g.instanceColor.needsUpdate=!0,this.battleEnvGroup.add(g,_,v,y,b)}spawnRibbonSlash(e,t=0xffdf78,{radius:n=1.25,width:r=.7,arc:i=Math.PI*1.15,tilt:a=null}={}){let o=[],s=[],c=[],l=n-r;for(let e=0;e<=40;e++){let t=e/40,r=-i/2+t*i,a=Math.cos(r),u=Math.sin(r);if(o.push(a*l,u*l,0,a*n,u*n,0),s.push(t,0,t,1),e<40){let t=e*2;c.push(t,t+1,t+2,t+1,t+3,t+2)}}let u=new ho;u.setAttribute(`position`,new G(o,3)),u.setAttribute(`uv`,new G(s,2)),u.setIndex(c);let d=new K(u,e2(t,0xffffff));d.position.copy(e),a?d.rotation.copy(a):d.rotation.set(-.35+Math.random()*.7,Math.random()*Math.PI,Math.random()*Math.PI),d.renderOrder=5,this.battleScene.add(d),this.ribbons.push({mesh:d,life:0,maxLife:.42})}highlightBattleUnit(e){let t=this.battleUnitMeshes.get(e);t?(this.battleActiveRing.visible=!0,this.battleActiveRing.position.set(t.homePos.x,.06,t.homePos.z),this.battleActiveRing.material.color.setHex(t.side===`player`?4906624:0xf87171)):this.battleActiveRing.visible=!1}playAttackAnim(e,t){let n=this.battleUnitMeshes.get(e),r=this.battleUnitMeshes.get(t);if(!n||!r)return;let i=r.homePos.clone(),a=new V().subVectors(n.homePos,i).normalize();n.anim={type:`lunge`,elapsed:0,duration:.48,strikePos:i.add(a.multiplyScalar(1.45))};let o=n.side===`player`?0xffdf78:0xff6b52;this.spawnSlashArc(r.homePos.clone().add(new V(0,1.15,0)),o),this.spawnRibbonSlash(r.homePos.clone().add(new V(0,1.2,0)),o),this.triggerShake(.2)}spawnSlashArc(e,t=0xffe478){let n=new K(new gd(.55,1.35,24,1,-Math.PI*.45,Math.PI*.9),new bs({color:t,transparent:!0,opacity:.96,side:2,depthWrite:!1}));n.position.copy(e),n.rotation.set(Math.random()*.8-.4,Math.random()*.8,Math.random()*Math.PI),this.battleScene.add(n),this.slashArcs.push({mesh:n,life:0,maxLife:.34})}playMusouAnim(e,t=`slash_gold`){let n=this.battleUnitMeshes.get(e);if(!n)return;n.anim={type:`musou`,elapsed:0,duration:.88,strikePos:new V(0,0,n.homePos.z*.4)},this.musouFocusPos.copy(n.homePos).add(new V(0,1.35,0)),this.musouZoomTimer=.88,this.triggerShake(.45);let r=t===`musou_jade`?3469480:t===`musou_silver`?9688575:0xffd54f;this.spawnShockwave(n.homePos.clone(),r),this.spawnSlashArc(n.homePos.clone().add(new V(0,1.2,0)),r);let i=n.homePos.clone().add(new V(0,1.2,0));for(let e=0;e<3;e++)this.spawnRibbonSlash(i,r,{radius:1.6+e*.45,width:.85,arc:Math.PI*1.6,tilt:new _r(-Math.PI/2+(e-1)*.35,0,e*2.1)});this.spawnVFX(t,n.homePos.clone().add(new V(0,1.15,0)))}spawnShockwave(e,t=0xffd54f){let n=new K(new gd(.45,.98,36),new bs({color:t,transparent:!0,opacity:1,side:2,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(e.x,.25,e.z),this.battleScene.add(n),this.shockwaves.push({mesh:n,life:0,maxLife:.68})}playHitAnim(e,t=`slash`){let n=this.battleUnitMeshes.get(e);n&&(n.anim={type:`hurt`,elapsed:0,duration:.36},this.spawnVFX(t,n.homePos.clone().add(new V(0,1.05,0))),t===`fire`||t===`thunder`||t===`stone`||t.startsWith(`musou`)||t===`slash_gold`)&&this.triggerShake(.35)}markUnitDefeated(e,t){let n=this.battleUnitMeshes.get(e);n&&(t?(n.mesh.rotation.z=n.side===`player`?-Math.PI/2.2:Math.PI/2.2,n.mesh.position.y=-.15):(n.mesh.rotation.z=0,n.mesh.position.y=0))}triggerShake(e=.25){this.cameraShake=Math.max(this.cameraShake,e)}spawnVFX(e,t){let n={fire:[0xff6b24,0xffa62b,0xfff066],water:[1358079,6805759,0xe8f9ff],thunder:[0xfff48a,7386623,0xffffff],stone:[7893356,0xa8a29e,5722958],heal:[4906624,8843180,0xfef08a],buff:[0xffb72b,0xffe46b,0xffffff],mind:[0xb36bff,0xe2b8ff,8027647],slash:[0xffffff,0xffe670,0xff8a24],slash_gold:[0xffd54f,0xfff59d,0xff8c00],musou_jade:[3469480,1103500,0xfff59d],musou_silver:[0xe8f7ff,7389951,0xffffff]},r=n[e]||n.slash,i=e===`slash`?18:32;for(let n=0;n<i;n++){let i=r[n%r.length],a=e===`stone`?.24:e===`fire`?.22:.17,o=new K(e===`stone`?new ul(a):new md(a,0),new bs({color:i,transparent:!0,opacity:1}));o.position.copy(t),e===`thunder`?(o.position.y+=Math.random()*4.4,o.position.x+=(Math.random()-.5)*.8,o.position.z+=(Math.random()-.5)*.8):e===`stone`&&(o.position.y+=2.8+Math.random()*1.5,o.position.x+=(Math.random()-.5)*1.3,o.position.z+=(Math.random()-.5)*1.3);let s=new V((Math.random()-.5)*5.4,e===`stone`?-6.5:e===`heal`?2.6+Math.random()*2.4:1.6+Math.random()*4.4,(Math.random()-.5)*5.4);this.battleScene.add(o),this.particles.push({mesh:o,vel:s,life:0,maxLife:.6+Math.random()*.35,gravity:e===`heal`||e===`buff`?-1.5:6.2})}}projectBattleUnit(e){let t=this.battleUnitMeshes.get(e);if(!t)return{x:window.innerWidth/2,y:window.innerHeight/2};let n=t.homePos.clone().add(new V(0,2.35,0));return n.project(this.battleCamera),{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight}}render(e=null){this.timer.update();let t=Math.min(this.timer.getDelta(),.05),n=this.timer.getElapsed();if(this.instancedTime.value=n,this.mode===`overworld`){this.overworldSky?.material?.uniforms?.uTime&&(this.overworldSky.material.uniforms.uTime.value=n),this.waterMat?.uniforms?.uTime&&(this.waterMat.uniforms.uTime.value=n);for(let{flag:e}of this.cityObjects.values())e.rotation.y=Math.sin(n*3.5+e.position.x)*.22;let e=dn.smoothstep(this.overworldCamera.position.y,17.5,22);this.cloudMat.opacity=.44*e;for(let n of this.clouds)n.group.visible=e>.01,n.group.position.x+=t*n.speed,n.group.position.x>76&&(n.group.position.x=-76);if(this.questBeacon&&this.questBeacon.visible){this.questBeacon.rotation.y=n*1.2;let e=1+Math.sin(n*3.5)*.14;this.questBeacon.children[1].scale.setScalar(e)}this.clickRing&&this.clickRing.material.opacity>.01&&(this.clickRing.scale.addScalar(t*2.2),this.clickRing.material.opacity=Math.max(0,this.clickRing.material.opacity-t*1.8)),this.renderPass.scene=this.overworldScene,this.renderPass.camera=this.overworldCamera}else if(this.mode===`town`){let r=e?e.moving:!1,i=e?e.angle:Math.PI;this.townBuilder.update(t,n,r,i,this.townCamera),this.renderPass.scene=this.townScene,this.renderPass.camera=this.townCamera}else{this.battleSky?.material?.uniforms?.uTime&&(this.battleSky.material.uniforms.uTime.value=n),this.battleWaterMat?.uniforms?.uTime&&(this.battleWaterMat.uniforms.uTime.value=n);for(let e of this.battleEmbers)e.mesh.position.y+=t*e.vy,e.mesh.position.x+=((e.vx||0)+Math.sin(n*2+e.phase)*.6)*t,e.mesh.rotation.x+=t*1.4,e.mesh.rotation.z+=t*1.1,e.mesh.position.y>7.5&&(e.mesh.position.y=.2),e.mesh.position.y<.1&&(e.mesh.position.y=7.2),e.mesh.position.x<-14&&(e.mesh.position.x=14),e.mesh.position.x>14&&(e.mesh.position.x=-14);if(this.duelRing.visible&&(this.duelRing.rotation.y=n*.85),this.siegeProp&&this.siegeProp.anim>0){this.siegeProp.anim=Math.max(0,this.siegeProp.anim-t);let e=Math.sin(this.siegeProp.anim/.75*Math.PI);this.siegeProp.armPivot&&(this.siegeProp.type===`pili_che`?this.siegeProp.armPivot.rotation.x=-.35+e*1.55:this.siegeProp.armPivot.position.z=-e*.28)}for(let e of this.battleUnitMeshes.values()){let r=e.mesh;if(r.userData.bossAura&&(r.userData.bossAura.rotation.z=n*1.4),g2(r,n,e.anim?1.2:.35),e.anim){e.anim.elapsed+=t;let n=Math.min(1,e.anim.elapsed/e.anim.duration);if(e.anim.type===`lunge`){let t=n<.5?n*2:(1-n)*2;r.position.lerpVectors(e.homePos,e.anim.strikePos,t),r.position.y=Math.sin(t*Math.PI)*.55,r.userData.rightArm&&(r.userData.rightArm.rotation.x=-.46-Math.sin(n*Math.PI*2)*1.65)}else if(e.anim.type===`musou`){let t=n<.55?n/.55:(1-n)/.45;r.position.lerpVectors(e.homePos,e.anim.strikePos,Math.min(1,t)),r.position.y=Math.sin(n*Math.PI)*1.15,r.rotation.y=(e.side===`player`?-Math.PI/2:Math.PI/2)+n*Math.PI*4,r.userData.rightArm&&(r.userData.rightArm.rotation.x=-1.45)}else if(e.anim.type===`hurt`){let t=Math.sin(n*Math.PI)*(e.side===`player`?.5:-.5);r.position.x=e.homePos.x+t}n>=1&&(r.position.copy(e.homePos),r.rotation.y=e.side===`player`?-Math.PI/2:Math.PI/2,r.userData.rightArm&&(r.userData.rightArm.rotation.x=-.46),e.anim=null)}else r.rotation.z===0&&(r.userData.body.position.y=Math.sin(n*3.4+e.homePos.z)*.04)}for(let e=this.slashArcs.length-1;e>=0;e--){let n=this.slashArcs[e];n.life+=t;let r=n.life/n.maxLife;n.mesh.scale.setScalar(1+r*1.8),n.mesh.rotation.z+=t*11,n.mesh.material.opacity=Math.max(0,1-r),r>=1&&(this.battleScene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.slashArcs.splice(e,1))}for(let e=this.ribbons.length-1;e>=0;e--){let r=this.ribbons[e];r.life+=t;let i=r.life/r.maxLife;r.mesh.material.uniforms.uProgress.value=i*1.15,r.mesh.material.uniforms.uTime.value=n,r.mesh.scale.setScalar(1+i*.35),i>=1&&(this.battleScene.remove(r.mesh),r.mesh.geometry.dispose(),r.mesh.material.dispose(),this.ribbons.splice(e,1))}for(let e=this.shockwaves.length-1;e>=0;e--){let n=this.shockwaves[e];n.life+=t;let r=n.life/n.maxLife;n.mesh.scale.setScalar(1+r*8.8),n.mesh.material.opacity=Math.max(0,1-r),r>=1&&(this.battleScene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.shockwaves.splice(e,1))}for(let e=this.particles.length-1;e>=0;e--){let n=this.particles[e];n.life+=t,n.vel.y-=n.gravity*t,n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=t*5,n.mesh.rotation.y+=t*6;let r=1-n.life/n.maxLife;n.mesh.material.opacity=Math.max(0,r),n.mesh.scale.setScalar(Math.max(.01,r)),n.life>=n.maxLife&&(this.battleScene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.particles.splice(e,1))}let e=0,r=0;if(this.cameraShake>.005&&(e=(Math.random()-.5)*this.cameraShake,r=(Math.random()-.5)*this.cameraShake,this.cameraShake=Math.max(0,this.cameraShake-t*1.8)),this.duelState){let t=window.innerWidth/window.innerHeight<.85;this.battleCamera.position.lerp(new V(Math.sin(n*.65)*.9+e,(t?3.4:2.65)+r,(t?7.8:5.7)+Math.cos(n*.5)*.35),.16),this.battleCamera.lookAt(0,1.35,.35)}else this.musouZoomTimer>0?(this.musouZoomTimer=Math.max(0,this.musouZoomTimer-t),this.battleCamera.position.lerp(new V(this.musouFocusPos.x*.4+e,4.1+r,7.5),.16),this.battleCamera.lookAt(this.musouFocusPos.x*.3,1.35,0)):(this.battleCamera.position.lerp(new V(this.battleBaseCamPos.x+Math.sin(n*.45)*.45+e,this.battleBaseCamPos.y+r,this.battleBaseCamPos.z+Math.cos(n*.35)*.3),.12),this.battleCamera.lookAt(this.battleLookAt));this.renderPass.scene=this.battleScene,this.renderPass.camera=this.battleCamera}this.ssaoPass.camera=this.renderPass.camera,this.composer.render(),function(e){let t=u2.get(e);t&&(u2.delete(e),t.forEach(l2))}(this.renderPass.scene)}},h4={liubei:{id:`liubei`,name:`劉備`,courtesy:`玄德`,title:`漢室宗親`,faction:`shu`,str:78,int:80,spd:76,baseTroops:320,troopGrowth:95,weaponType:`dual_sword`,defaultWeapon:`bronze_sword`,defaultArmor:`cloth_armor`,quote:`「弘毅寬厚，知人待士，誓與二弟匡扶漢室！」`,appearance:{armor:2981190,cape:0xd9b35c,skin:1578e4,helmet:0xd4af37,plume:0xc0392b}},guanyu:{id:`guanyu`,name:`關羽`,courtesy:`雲長`,title:`五虎上將・武聖`,faction:`shu`,str:98,int:78,spd:82,baseTroops:360,troopGrowth:108,weaponType:`guandao`,defaultWeapon:`iron_blade`,defaultArmor:`leather_armor`,quote:`「某乃河東關雲長，刀下不斬無名之輩！」`,appearance:{armor:1993530,cape:1462828,skin:0xd96b52,helmet:2255672,plume:0xe6c15c,beard:!0}},zhangfei:{id:`zhangfei`,name:`張飛`,courtesy:`翼德`,title:`五虎上將・萬人敵`,faction:`shu`,str:99,int:42,spd:80,baseTroops:380,troopGrowth:112,weaponType:`spear`,defaultWeapon:`iron_spear`,defaultArmor:`leather_armor`,quote:`「燕人張翼德在此！誰敢與我決一死戰！」`,appearance:{armor:2762539,cape:9380900,skin:0xb07c58,helmet:3880240,plume:0xc0392b,beard:!0}},jianyong:{id:`jianyong`,name:`簡雍`,courtesy:`憲和`,title:`涿郡謀士`,faction:`shu`,str:48,int:82,spd:72,baseTroops:240,troopGrowth:72,weaponType:`fan`,defaultWeapon:`wood_fan`,defaultArmor:`cloth_armor`,quote:`「主公仁德布於四海，雍願效犬馬之勞。」`,appearance:{armor:4549008,cape:3033702,skin:0xf2ccb0,helmet:3426654,plume:0xe8d5a8}},zhaoyun:{id:`zhaoyun`,name:`趙雲`,courtesy:`子龍`,title:`五虎上將・常勝將軍`,faction:`shu`,str:96,int:82,spd:95,baseTroops:350,troopGrowth:105,weaponType:`spear`,defaultWeapon:`steel_spear`,defaultArmor:`chain_armor`,quote:`「吾乃常山趙子龍，百萬軍中取敵首級如探囊取物！」`,appearance:{armor:0xdce4ec,cape:2845872,skin:0xf4cfb0,helmet:0xcbd5e1,plume:0xf8fafc}},xushu:{id:`xushu`,name:`徐庶`,courtesy:`元直`,title:`穎川奇士`,faction:`shu`,str:66,int:92,spd:80,baseTroops:280,troopGrowth:82,weaponType:`sword`,defaultWeapon:`steel_sword`,defaultArmor:`scholar_robe`,quote:`「八門金鎖，一望即破。主公若得臥龍，天下可圖！」`,appearance:{armor:3894892,cape:2575434,skin:0xf0c9a8,helmet:2899536,plume:0xd4af37}},zhugeliang:{id:`zhugeliang`,name:`諸葛亮`,courtesy:`孔明`,title:`臥龍軍師・丞相`,faction:`shu`,str:55,int:100,spd:86,baseTroops:300,troopGrowth:88,weaponType:`fan`,defaultWeapon:`feather_fan`,defaultArmor:`crane_robe`,quote:`「鞠躬盡瘁，死而後已。天下大勢，盡在掌握之中。」`,appearance:{armor:0xf1ece1,cape:3894359,skin:0xf5d4b8,helmet:2237993,plume:0xf5f5f5}},sunshangxiang:{id:`sunshangxiang`,name:`孫尚香`,courtesy:`梟姬`,title:`江東弓腰姬`,faction:`shu`,str:86,int:74,spd:96,baseTroops:300,troopGrowth:90,weaponType:`bow`,defaultWeapon:`flame_bow`,defaultArmor:`crimson_mail`,quote:`「巾幗不讓鬚眉，且看我連珠箭法！」`,appearance:{armor:0xb83333,cape:0xd4af37,skin:0xf7d6bc,helmet:0x992424,plume:0xf1c40f}},huangzhong:{id:`huangzhong`,name:`黃忠`,courtesy:`漢升`,title:`五虎上將・老當益壯`,faction:`shu`,str:95,int:68,spd:84,baseTroops:340,troopGrowth:102,weaponType:`bow`,defaultWeapon:`yangyouji_bow`,defaultArmor:`plate_armor`,quote:`「誰言老夫年邁？百步穿楊，尚能挽雕弓如滿月！」`,appearance:{armor:0xc29338,cape:8138002,skin:0xe3b893,helmet:0xd4af37,plume:0xf8fafc,beard:!0}},weiyan:{id:`weiyan`,name:`魏延`,courtesy:`文長`,title:`征西大將軍`,faction:`shu`,str:93,int:66,spd:88,baseTroops:350,troopGrowth:102,weaponType:`guandao`,defaultWeapon:`tiger_blade`,defaultArmor:`plate_armor`,quote:`「若給我精兵五千，直出子午谷，十日可抵長安！」`,appearance:{armor:7020833,cape:1976635,skin:0xd9a882,helmet:4528666,plume:0xd97706}},pangtong:{id:`pangtong`,name:`龐統`,courtesy:`士元`,title:`鳳雛軍師`,faction:`shu`,str:52,int:98,spd:82,baseTroops:280,troopGrowth:85,weaponType:`fan`,defaultWeapon:`phoenix_fan`,defaultArmor:`crane_robe`,quote:`「臥龍鳳雛，得一可安天下。連環之計已成！」`,appearance:{armor:9385252,cape:0xd97706,skin:0xd8aa84,helmet:6038295,plume:0xf59e0b}},machao:{id:`machao`,name:`馬超`,courtesy:`孟起`,title:`五虎上將・錦馬超`,faction:`shu`,str:97,int:64,spd:94,baseTroops:360,troopGrowth:106,weaponType:`spear`,defaultWeapon:`dragon_spear`,defaultArmor:`dragon_armor`,quote:`「西涼錦馬超在此！定要令曹賊割鬚棄袍！」`,appearance:{armor:0xe2e8f0,cape:0xd4af37,skin:0xf0c9a5,helmet:0xeab308,plume:0xffffff}},jiangwei:{id:`jiangwei`,name:`姜維`,courtesy:`伯約`,title:`天水麒麟兒`,faction:`shu`,str:90,int:93,spd:90,baseTroops:340,troopGrowth:100,weaponType:`spear`,defaultWeapon:`qilin_spear`,defaultArmor:`dragon_armor`,quote:`「承丞相遺志，九伐中原，絕不負炎漢社稷！」`,appearance:{armor:2914939,cape:1916996,skin:0xf2ccb0,helmet:9741240,plume:3715756}},lvbu:{id:`lvbu`,name:`呂布`,courtesy:`奉先`,title:`飛將・天下無雙`,faction:`shu`,str:105,int:45,spd:97,baseTroops:400,troopGrowth:118,weaponType:`guandao`,defaultWeapon:`serpent_spear`,defaultArmor:`dragon_armor`,quote:`「大丈夫生居天地間，既逢劉皇叔大義，布願以方天畫戟掃平天下！」`,appearance:{armor:8330525,cape:0xb91c1c,skin:0xefc39e,helmet:0xd4af37,plume:0xfef08a}},xiahoudun:{id:`xiahoudun`,name:`夏侯惇`,courtesy:`元讓`,title:`獨眼蒼狼猛將`,faction:`shu`,str:95,int:68,spd:85,baseTroops:360,troopGrowth:106,weaponType:`spear`,defaultWeapon:`tiger_blade`,defaultArmor:`plate_armor`,quote:`「父母精血不可棄！今感玄德仁義，願為前驅破敵！」`,appearance:{armor:1981066,cape:1516884,skin:0xd9a882,helmet:4674921,plume:9684477}},zhangliao:{id:`zhangliao`,name:`張遼`,courtesy:`文遠`,title:`五子良將・威震江東`,faction:`shu`,str:96,int:84,spd:92,baseTroops:365,troopGrowth:108,weaponType:`guandao`,defaultWeapon:`green_dragon`,defaultArmor:`dragon_armor`,quote:`「雲長兄昔日救命之恩未報，遼願與諸公並肩作戰！」`,appearance:{armor:1516884,cape:2450411,skin:0xefc7a2,helmet:9741240,plume:0xe2e8f0}},ganning:{id:`ganning`,name:`甘寧`,courtesy:`興霸`,title:`江表虎臣・錦帆賊`,faction:`shu`,str:98,int:76,spd:98,baseTroops:355,troopGrowth:105,weaponType:`blade`,defaultWeapon:`tiger_blade`,defaultArmor:`dragon_armor`,quote:`「百騎劫魏營算什麼！隨我甘興霸衝鋒陷陣！」`,appearance:{armor:0xb91c1c,cape:1579035,skin:0xdba984,helmet:0xd4af37,plume:0xfef08a}},luxun:{id:`luxun`,name:`陸遜`,courtesy:`伯言`,title:`江東神策大都督`,faction:`shu`,str:80,int:99,spd:95,baseTroops:325,troopGrowth:96,weaponType:`fan`,defaultWeapon:`heaven_fan`,defaultArmor:`crane_robe`,quote:`「天下蒼生久苦兵革，遜願以火神奇謀助皇叔早定四海！」`,appearance:{armor:0xdc2626,cape:0xf8fafc,skin:0xf5d4b8,helmet:0xd4af37,plume:0xffffff}},simayi:{id:`simayi`,name:`司馬懿`,courtesy:`仲達`,title:`狼顧鬼才・塚虎`,faction:`shu`,str:84,int:100,spd:93,baseTroops:335,troopGrowth:98,weaponType:`fan`,defaultWeapon:`heaven_fan`,defaultArmor:`crane_robe`,quote:`「臥龍塚虎若聯手，天下何人能擋？善敗者不亡，今順天命歸漢！」`,appearance:{armor:1973067,cape:3223169,skin:0xefd0b4,helmet:6514417,plume:0xc7d2fe,beard:!0}}},g4={lvbu:`lvbu`,xiahoudun:`xiahoudun`,zhangliao:`zhangliao`,ganning:`ganning`,luxun:`luxun`,simayi_changan:`simayi`},_4={yt_soldier:{id:`yt_soldier`,name:`黃巾賊兵`,str:36,int:20,spd:40,troops:140,exp:35,gold:28,weaponType:`blade`,appearance:{armor:9203750,cape:0xc9a227,skin:0xe6bc96,helmet:0xeab308,plume:0xfef08a}},yt_archer:{id:`yt_archer`,name:`黃巾弓手`,str:40,int:28,spd:52,troops:120,exp:42,gold:34,weaponType:`bow`,appearance:{armor:7559966,cape:0xb89624,skin:0xe6bc96,helmet:0xd9a01b,plume:0xfde047}},chengyuanzhi:{id:`chengyuanzhi`,name:`程遠志`,str:62,int:32,spd:50,troops:340,exp:120,gold:120,weaponType:`guandao`,isBoss:!0,appearance:{armor:0x9a7b24,cape:8736014,skin:0xd9a679,helmet:0xeab308,plume:0xfacc15}},zhangliang:{id:`zhangliang`,name:`張梁`,str:70,int:62,spd:58,troops:460,exp:200,gold:210,weaponType:`blade`,skills:[`huoji`],isBoss:!0,appearance:{armor:0xa17c1b,cape:7421714,skin:0xe2b289,helmet:0xfacc15,plume:0xfef08a}},zhangbao:{id:`zhangbao`,name:`張寶`,str:64,int:74,spd:62,troops:480,exp:230,gold:240,weaponType:`fan`,skills:[`huoji`,`luoshi`],isBoss:!0,appearance:{armor:0xb38b1d,cape:8736014,skin:0xe2b289,helmet:0xfde047,plume:0xfef08a}},zhangjiao:{id:`zhangjiao`,name:`張角`,str:68,int:86,spd:68,troops:680,exp:420,gold:480,weaponType:`fan`,skills:[`yanhuo`,`luolei`,`chixin`],isBoss:!0,appearance:{armor:0xd4a017,cape:0xca8a04,skin:0xecc49e,helmet:0xfef08a,plume:0xffffff,beard:!0}},xiliang_cav:{id:`xiliang_cav`,name:`西涼鐵騎`,str:64,int:34,spd:66,troops:280,exp:95,gold:78,weaponType:`spear`,appearance:{armor:4859173,cape:8330525,skin:0xdcb08a,helmet:3873820,plume:0xef4444}},huaxiong:{id:`huaxiong`,name:`華雄`,str:88,int:46,spd:72,troops:820,exp:480,gold:520,weaponType:`guandao`,isBoss:!0,appearance:{armor:6037279,cape:2500134,skin:0xd19871,helmet:8330525,plume:0xdc2626}},lijue:{id:`lijue`,name:`李傕`,str:78,int:50,spd:64,troops:660,exp:360,gold:380,weaponType:`blade`,isBoss:!0,appearance:{armor:4924452,cape:4136221,skin:0xd8a782,helmet:5395035,plume:0xb91c1c}},liru:{id:`liru`,name:`李儒`,str:46,int:88,spd:70,troops:600,exp:400,gold:420,weaponType:`fan`,skills:[`yanhuo`,`yixin`],isBoss:!0,appearance:{armor:3874094,cape:2037281,skin:0xe6c3a5,helmet:2565930,plume:0x991b1b}},lvbu:{id:`lvbu`,name:`呂布`,str:105,int:40,spd:94,troops:1180,exp:850,gold:900,weaponType:`guandao`,isBoss:!0,appearance:{armor:8330525,cape:0xb91c1c,skin:0xefc39e,helmet:0xd4af37,plume:0xfef08a}},dongzhuo:{id:`dongzhuo`,name:`董卓`,str:84,int:72,spd:62,troops:1260,exp:980,gold:1100,weaponType:`blade`,skills:[`huoji`,`luoshi`],isBoss:!0,appearance:{armor:4134165,cape:0x991b1b,skin:0xdba984,helmet:0xb45309,plume:0xdc2626,beard:!0}},yuanshu_guard:{id:`yuanshu_guard`,name:`淮南精兵`,str:76,int:46,spd:70,troops:460,exp:185,gold:155,weaponType:`spear`,appearance:{armor:7032619,cape:0xa16207,skin:0xe8be98,helmet:7877903,plume:0xf59e0b}},jiling:{id:`jiling`,name:`紀靈`,str:86,int:54,spd:74,troops:1120,exp:680,gold:720,weaponType:`guandao`,isBoss:!0,appearance:{armor:7884832,cape:8736014,skin:0xdeb28a,helmet:0xca8a04,plume:0xfde047}},yuanshu:{id:`yuanshu`,name:`袁術`,str:72,int:70,spd:68,troops:1350,exp:950,gold:1200,weaponType:`sword`,skills:[`shuiji`,`chixin`],isBoss:!0,appearance:{armor:0xb45309,cape:0xd97706,skin:0xefc9a5,helmet:0xfacc15,plume:0xfef08a}},wei_vanguard:{id:`wei_vanguard`,name:`曹軍先鋒`,str:84,int:56,spd:76,troops:620,exp:260,gold:210,weaponType:`blade`,appearance:{armor:1981023,cape:1920728,skin:0xe8be98,helmet:3359061,plume:6333946}},xiahoudun:{id:`xiahoudun`,name:`夏侯惇`,str:95,int:66,spd:82,troops:1680,exp:1250,gold:1350,weaponType:`spear`,isBoss:!0,appearance:{armor:1981066,cape:1516884,skin:0xd9a882,helmet:4674921,plume:9684477}},caoren:{id:`caoren`,name:`曹仁`,str:88,int:74,spd:74,troops:1580,exp:1120,gold:1180,weaponType:`blade`,skills:[`mianji`],isBoss:!0,appearance:{armor:1982639,cape:1976635,skin:0xe3b690,helmet:6583435,plume:0xbfdbfe}},wei_marine:{id:`wei_marine`,name:`曹軍水師`,str:88,int:62,spd:78,troops:780,exp:360,gold:290,weaponType:`spear`,appearance:{armor:1914199,cape:2450411,skin:0xe6bc96,helmet:1976635,plume:3718648}},caimao:{id:`caimao`,name:`蔡瑁`,str:80,int:76,spd:76,troops:1750,exp:1350,gold:1400,weaponType:`sword`,skills:[`shuilong`],isBoss:!0,appearance:{armor:1982639,cape:988970,skin:0xe5bb95,helmet:3359061,plume:6333946}},zhangliao:{id:`zhangliao`,name:`張遼`,str:96,int:82,spd:90,troops:2150,exp:1800,gold:1900,weaponType:`guandao`,skills:[`huoji`],isBoss:!0,appearance:{armor:1516884,cape:2450411,skin:0xefc7a2,helmet:9741240,plume:0xe2e8f0}},caocao_chibi:{id:`caocao_chibi`,name:`曹操`,str:88,int:96,spd:88,troops:2650,exp:2400,gold:2800,weaponType:`sword`,skills:[`yanhuo`,`shuilong`,`yixin`],isBoss:!0,appearance:{armor:1981066,cape:0x991b1b,skin:0xf0c9a5,helmet:0xd4af37,plume:6333946,beard:!0}},jingnan_guard:{id:`jingnan_guard`,name:`荊南守軍`,str:90,int:64,spd:80,troops:980,exp:460,gold:380,weaponType:`blade`,appearance:{armor:4153874,cape:3560212,skin:0xe3b892,helmet:5078031,plume:0xbef264}},hanxuan:{id:`hanxuan`,name:`韓玄`,str:76,int:66,spd:72,troops:2100,exp:1700,gold:1800,weaponType:`sword`,skills:[`chixin`],isBoss:!0,appearance:{armor:5722958,cape:7893356,skin:0xe6bc96,helmet:0xa8a29e,plume:0xe7e5e4}},huangzhong_boss:{id:`huangzhong_boss`,name:`黃忠（考驗）`,str:96,int:70,spd:86,troops:2600,exp:2200,gold:2300,weaponType:`bow`,isBoss:!0,appearance:{armor:0xc29338,cape:8138002,skin:0xe3b893,helmet:0xd4af37,plume:0xf8fafc,beard:!0}},weiyan_boss:{id:`weiyan_boss`,name:`魏延（較量）`,str:94,int:68,spd:88,troops:2450,exp:2050,gold:2100,weaponType:`guandao`,isBoss:!0,appearance:{armor:7020833,cape:1976635,skin:0xd9a882,helmet:4528666,plume:0xd97706}},yizhou_guard:{id:`yizhou_guard`,name:`益州蜀兵`,str:94,int:70,spd:84,troops:1220,exp:600,gold:480,weaponType:`spear`,appearance:{armor:5982840,cape:4404572,skin:0xe8be98,helmet:7166602,plume:0xd8b4fe}},zhangren:{id:`zhangren`,name:`張任`,str:94,int:84,spd:88,troops:3100,exp:2800,gold:2900,weaponType:`spear`,skills:[`luoshi`,`yixin`],isBoss:!0,appearance:{armor:4996206,cape:3223169,skin:0xefc7a2,helmet:8490232,plume:0xe0e7ff}},machao_boss:{id:`machao_boss`,name:`馬超（決鬥）`,str:99,int:68,spd:96,troops:3300,exp:3100,gold:3200,weaponType:`spear`,isBoss:!0,appearance:{armor:0xe2e8f0,cape:0xd4af37,skin:0xf0c9a5,helmet:0xeab308,plume:0xffffff}},xiahouyuan:{id:`xiahouyuan`,name:`夏侯淵`,str:96,int:72,spd:94,troops:3450,exp:3300,gold:3400,weaponType:`bow`,skills:[`yanhuo`],isBoss:!0,appearance:{armor:1981066,cape:1976635,skin:0xdeb28a,helmet:6583435,plume:6333946}},zhanghe:{id:`zhanghe`,name:`張郃`,str:95,int:80,spd:90,troops:3350,exp:3100,gold:3200,weaponType:`spear`,skills:[`luoshi`],isBoss:!0,appearance:{armor:1920728,cape:988970,skin:0xefc7a2,helmet:9741240,plume:9684477}},wei_elite:{id:`wei_elite`,name:`虎豹騎精銳`,str:100,int:78,spd:90,troops:1600,exp:820,gold:650,weaponType:`spear`,appearance:{armor:988970,cape:1920728,skin:0xe3b690,helmet:3359061,plume:3718648}},jiangwei_boss:{id:`jiangwei_boss`,name:`姜維（天水）`,str:94,int:94,spd:92,troops:3900,exp:3800,gold:3900,weaponType:`spear`,skills:[`luolei`,`wanfu`],isBoss:!0,appearance:{armor:2914939,cape:1916996,skin:0xf2ccb0,helmet:9741240,plume:3715756}},caozhen:{id:`caozhen`,name:`曹真`,str:95,int:82,spd:86,troops:4100,exp:3900,gold:4e3,weaponType:`guandao`,skills:[`mianji`],isBoss:!0,appearance:{armor:1981066,cape:3223169,skin:0xe8be98,helmet:0xd4af37,plume:6333946}},simayi_changan:{id:`simayi_changan`,name:`司馬懿`,str:84,int:100,spd:92,troops:4800,exp:4800,gold:5200,weaponType:`fan`,skills:[`luolei`,`huoshen`,`yixin`,`wanfu`],isBoss:!0,appearance:{armor:1973067,cape:3223169,skin:0xefd0b4,helmet:6514417,plume:0xc7d2fe,beard:!0}},wu_elite:{id:`wu_elite`,name:`江東解煩軍`,str:102,int:84,spd:94,troops:1950,exp:1020,gold:800,weaponType:`blade`,appearance:{armor:0x991b1b,cape:8330525,skin:0xe8be98,helmet:0xb91c1c,plume:0xfca5a5}},ganning:{id:`ganning`,name:`甘寧`,str:98,int:76,spd:98,troops:4500,exp:4400,gold:4500,weaponType:`blade`,isBoss:!0,appearance:{armor:0xb91c1c,cape:1579035,skin:0xdba984,helmet:0xd4af37,plume:0xfef08a}},luxun:{id:`luxun`,name:`陸遜`,str:84,int:99,spd:96,troops:4900,exp:5200,gold:5400,weaponType:`fan`,skills:[`huoshen`,`yixin`,`wanfu`],isBoss:!0,appearance:{armor:0xdc2626,cape:0xf8fafc,skin:0xf5d4b8,helmet:0xd4af37,plume:0xffffff}},sunquan:{id:`sunquan`,name:`吳帝・孫權`,str:92,int:94,spd:92,troops:5600,exp:6200,gold:6800,weaponType:`sword`,skills:[`shuilong`,`huoshen`,`wanfu`],isBoss:!0,appearance:{armor:0x991b1b,cape:0xd4af37,skin:0xf0c9a5,helmet:0xfacc15,plume:0xfef08a,beard:!0}},dianwei:{id:`dianwei`,name:`典韋`,str:106,int:56,spd:88,troops:5200,exp:5400,gold:5500,weaponType:`guandao`,isBoss:!0,appearance:{armor:1516884,cape:988970,skin:0xc9936a,helmet:3359061,plume:9684477}},xuchu:{id:`xuchu`,name:`許褚`,str:105,int:54,spd:84,troops:5400,exp:5400,gold:5500,weaponType:`guandao`,isBoss:!0,appearance:{armor:1981066,cape:1976635,skin:0xd19b72,helmet:4674921,plume:6333946}},simayi_final:{id:`simayi_final`,name:`司馬懿（太傅）`,str:88,int:102,spd:96,troops:5800,exp:6800,gold:7e3,weaponType:`fan`,skills:[`luolei`,`huoshen`,`yixin`,`wanfu`],isBoss:!0,appearance:{armor:1973067,cape:0xd4af37,skin:0xefd0b4,helmet:8490232,plume:0xffffff,beard:!0}},caocao_final:{id:`caocao_final`,name:`魏王・曹操`,str:98,int:102,spd:96,troops:6800,exp:9999,gold:1e4,weaponType:`sword`,skills:[`huoshen`,`luolei`,`shuilong`,`wanfu`],isBoss:!0,appearance:{armor:988970,cape:0xd4af37,skin:0xf0c9a5,helmet:0xfacc15,plume:6333946,beard:!0}}},v4={bronze_sword:{id:`bronze_sword`,name:`青銅劍`,atk:14,intBonus:0,price:80,tier:1},wood_fan:{id:`wood_fan`,name:`竹羽扇`,atk:8,intBonus:6,price:90,tier:1},iron_blade:{id:`iron_blade`,name:`鐵大刀`,atk:24,intBonus:0,price:180,tier:1},iron_spear:{id:`iron_spear`,name:`精鐵矛`,atk:26,intBonus:0,price:200,tier:1},steel_sword:{id:`steel_sword`,name:`百煉鋼劍`,atk:42,intBonus:4,price:460,tier:2},steel_spear:{id:`steel_spear`,name:`銀尖鋼槍`,atk:48,intBonus:0,price:540,tier:2},flame_bow:{id:`flame_bow`,name:`赤羽長弓`,atk:52,intBonus:0,price:620,tier:2},feather_fan:{id:`feather_fan`,name:`白鶴羽扇`,atk:28,intBonus:16,price:700,tier:2},twin_swords:{id:`twin_swords`,name:`雌雄雙股劍`,atk:74,intBonus:8,price:1200,tier:3},tiger_blade:{id:`tiger_blade`,name:`古錠虎頭刀`,atk:82,intBonus:0,price:1350,tier:3},yangyouji_bow:{id:`yangyouji_bow`,name:`養由基寶弓`,atk:88,intBonus:0,price:1550,tier:3},phoenix_fan:{id:`phoenix_fan`,name:`鳳羽寶扇`,atk:44,intBonus:24,price:1600,tier:3},green_dragon:{id:`green_dragon`,name:`青龍偃月刀`,atk:122,intBonus:6,price:2800,tier:4},serpent_spear:{id:`serpent_spear`,name:`丈八蛇矛`,atk:126,intBonus:0,price:2900,tier:4},dragon_spear:{id:`dragon_spear`,name:`龍膽亮銀槍`,atk:124,intBonus:8,price:3e3,tier:4},seven_star_sword:{id:`seven_star_sword`,name:`七星寶劍`,atk:112,intBonus:20,price:3200,tier:4},qilin_spear:{id:`qilin_spear`,name:`麒麟破軍槍`,atk:158,intBonus:14,price:5200,tier:5},heaven_fan:{id:`heaven_fan`,name:`諸葛天機扇`,atk:90,intBonus:36,price:5500,tier:5},imperial_blade:{id:`imperial_blade`,name:`斬蛇赤霄劍`,atk:175,intBonus:18,price:6800,tier:5}},y4={cloth_armor:{id:`cloth_armor`,name:`布衣戰袍`,def:10,price:60,tier:1},leather_armor:{id:`leather_armor`,name:`犀皮輕甲`,def:20,price:160,tier:1},scholar_robe:{id:`scholar_robe`,name:`青衿謀士服`,def:24,intBonus:4,price:280,tier:2},chain_armor:{id:`chain_armor`,name:`玄鐵鎖子甲`,def:38,price:520,tier:2},crimson_mail:{id:`crimson_mail`,name:`朱雀軟甲`,def:46,price:760,tier:2},plate_armor:{id:`plate_armor`,name:`明光連環鎧`,def:64,price:1300,tier:3},crane_robe:{id:`crane_robe`,name:`八卦鶴氅`,def:58,intBonus:12,price:1450,tier:3},dragon_armor:{id:`dragon_armor`,name:`黃金龍鱗甲`,def:96,price:2900,tier:4},imperial_armor:{id:`imperial_armor`,name:`炎漢龍紋聖鎧`,def:138,intBonus:10,price:5800,tier:5}},b4={chixin_dan:{id:`chixin_dan`,name:`赤心丹`,price:45,type:`heal_hp`,amount:280,desc:`恢復單一武將 280 兵力`},yinxian_dan:{id:`yinxian_dan`,name:`銀仙丹`,price:160,type:`heal_hp`,amount:950,desc:`恢復單一武將 950 兵力`},jinxian_dan:{id:`jinxian_dan`,name:`金仙丹`,price:420,type:`heal_hp_full`,amount:99999,desc:`完全恢復單一武將全部兵力`},zhifu_dan:{id:`zhifu_dan`,name:`智復丹`,price:140,type:`heal_sp`,amount:40,desc:`恢復全軍謀略點 (SP) 40 點`},zhaohun_dan:{id:`zhaohun_dan`,name:`招魂丹`,price:260,type:`revive`,amount:.6,desc:`重整潰散武將並恢復 60% 兵力`},yeying_zhang:{id:`yeying_zhang`,name:`野營帳`,price:380,type:`camp`,amount:1,desc:`大地圖專用：全軍紮營，完全恢復兵力與謀略點`},quanxiang_shu:{id:`quanxiang_shu`,name:`勸降詔書`,price:680,type:`persuade`,amount:1,desc:`大漢皇叔親筆詔書：擊敗名將（呂布／張遼／夏侯惇／甘寧／陸遜／司馬懿）時自動消耗並 100% 招降入帳！`}},x4={pili_che:{id:`pili_che`,name:`霹靂投石車`,price:450,tier:1,vfx:`fire`,power:1.9,stunChance:.35,desc:`每戰可發射一次烈焰巨石轟炸全體敵軍，並有 35% 機率震懾敵將陷入混亂！`},zhuge_nu:{id:`zhuge_nu`,name:`諸葛元戎連弩`,price:1200,tier:2,vfx:`slash_gold`,power:2.45,stunChance:0,desc:`十矢齊發的破甲神弩！對全體敵陣傾瀉密集金芒弩箭，無視部分防禦造成重創！`},muniu_liuma:{id:`muniu_liuma`,name:`神機木牛流馬`,price:2200,tier:3,vfx:`heal`,power:.35,spRestore:18,desc:`臥龍機關輜重神車：戰場啟動可立即補給全軍 35% 兵力、+18 SP 並提升全員無雙值 +30%！`}};function S4(e){return{weapons:Object.values(v4).filter(t=>t.tier<=e&&t.tier>=Math.max(1,e-1)),armors:Object.values(y4).filter(t=>t.tier<=e&&t.tier>=Math.max(1,e-1)),items:Object.values(b4),siege:Object.values(x4).filter(t=>t.tier<=Math.max(1,e))}}var C4={huoji:{id:`huoji`,name:`火計`,spCost:4,reqInt:60,reqLevel:1,type:`damage`,element:`fire`,target:`single_enemy`,power:1.45,desc:`召喚烈火灼燒單一敵將（森林與赤壁傷害加成）`},shuiji:{id:`shuiji`,name:`水計`,spCost:5,reqInt:65,reqLevel:2,type:`damage`,element:`water`,target:`single_enemy`,power:1.6,desc:`引江水沖擊單一敵將（水域戰場威力大增）`},chixin:{id:`chixin`,name:`赤心計`,spCost:4,reqInt:60,reqLevel:1,type:`heal`,element:`heal`,target:`single_ally`,power:.42,desc:`重整軍心，恢復單一我方武將約 42% 兵力`},luoshi:{id:`luoshi`,name:`落石計`,spCost:7,reqInt:74,reqLevel:4,type:`damage`,element:`stone`,target:`single_enemy`,power:2.05,desc:`自高處滾落巨石重擊敵軍`},yixin:{id:`yixin`,name:`疑心計`,spCost:6,reqInt:78,reqLevel:5,type:`status`,status:`confused`,element:`mind`,target:`single_enemy`,power:.72,desc:`令敵將陷入混亂，兩回合無法正確行動`},mianji:{id:`mianji`,name:`免擊計`,spCost:8,reqInt:76,reqLevel:6,type:`buff`,buff:`shield`,element:`buff`,target:`all_allies`,power:.35,desc:`全軍堅壁防禦，3 回合內所受傷害降低 35%`},yanhuo:{id:`yanhuo`,name:`業火計`,spCost:11,reqInt:84,reqLevel:9,type:`damage`,element:`fire`,target:`all_enemies`,power:1.55,desc:`火燒連營！對全體敵將造成熊熊烈焰傷害`},shuilong:{id:`shuilong`,name:`水龍計`,spCost:12,reqInt:86,reqLevel:11,type:`damage`,element:`water`,target:`all_enemies`,power:1.7,desc:`滔天水龍席捲全體敵軍`},huoshen:{id:`huoshen`,name:`火神計`,spCost:16,reqInt:94,reqLevel:15,type:`damage`,element:`fire`,target:`all_enemies`,power:2.25,desc:`臥龍絕學・天火焚原，對全體敵軍造成毀滅火焰傷害`},luolei:{id:`luolei`,name:`落雷計`,spCost:18,reqInt:96,reqLevel:17,type:`damage`,element:`thunder`,target:`all_enemies`,power:2.5,desc:`呼風喚雨引動九霄神雷，轟擊全體敵將`},wanfu:{id:`wanfu`,name:`完復計`,spCost:14,reqInt:88,reqLevel:12,type:`heal`,element:`heal`,target:`all_allies`,power:.6,desc:`妙手回春，大幅恢復我方全軍 60% 兵力`},ansha:{id:`ansha`,name:`暗殺計`,spCost:15,reqInt:92,reqLevel:14,type:`assassinate`,element:`mind`,target:`single_enemy`,power:.45,desc:`奇兵突襲，對低智敵將有機會一擊擊破（對首領造成重創）`}},w4={sankai:{id:`sankai`,name:`散開陣`,reqInt:0,reqLevel:1,atkMod:1,defMod:1,spdMod:1,stratMod:1,doubleStrike:0,desc:`攻守平衡的基礎陣勢，無明顯弱點。`},heyi:{id:`heyi`,name:`鶴翼陣`,reqInt:70,reqLevel:3,atkMod:1.28,defMod:.88,spdMod:1,stratMod:1.05,doubleStrike:0,desc:`兩翼包抄，全軍攻擊力 +28%，防禦略降 12%。`},yulin:{id:`yulin`,name:`魚鱗陣`,reqInt:78,reqLevel:6,atkMod:.95,defMod:1.32,spdMod:.92,stratMod:1.15,doubleStrike:0,desc:`厚重如鱗，防禦力 +32%，策略威力 +15%。`},baima:{id:`baima`,name:`白馬陣`,reqInt:85,reqLevel:10,atkMod:1.12,defMod:.95,spdMod:1.35,stratMod:1,doubleStrike:.25,desc:`疾風突襲！速度 +35%，且有 25% 機率發動二次連擊！`},bagua:{id:`bagua`,name:`八卦陣`,reqInt:96,reqLevel:14,atkMod:1.22,defMod:1.35,spdMod:1.15,stratMod:1.35,doubleStrike:.18,desc:`諸葛孔明終極奇陣：攻防速策全面大幅提升，固若金湯！`}};function T4(e,t){return Object.values(C4).filter(n=>e>=n.reqInt&&t>=n.reqLevel)}function E4(e,t){return Object.values(w4).filter(n=>e>=n.reqInt&&t>=n.reqLevel)}var e3=`threejssango_save_v1`,t3=[{id:`q_chest_1`,title:`城中尋寶記`,desc:`於 3D 城鎮巷弄中尋獲並開啟至少 1 個隱藏寶箱`,rewardLabel:`450 金 + 雌雄雙股劍（配發劉備）`,check:e=>Object.keys(e.openedChests||{}).length>=1,grant:e=>{e.gold+=450,e.roster.liubei&&(e.roster.liubei.weaponId=`twin_swords`)}},{id:`q_battles_3`,title:`義軍初試啼聲`,desc:`在神州戰場上累積贏得 3 場勝利`,rewardLabel:`650 金 + 勸降詔書 ×1 + 銀仙丹 ×2`,check:e=>(e.battlesWon||0)>=3,grant:e=>{e.gold+=650,e.inventory.quanxiang_shu=(e.inventory.quanxiang_shu||0)+1,e.inventory.yinxian_dan=(e.inventory.yinxian_dan||0)+2}},{id:`q_duel_1`,title:`陣前一騎討立威`,desc:`於首領戰中發起並贏得至少 1 次「一騎討（武將單挑）」`,rewardLabel:`800 金 + 霹靂投石車（自動部署攻城重器）`,check:e=>(e.duelsWon||0)>=1,grant:e=>{e.gold+=800,e.ownedSiege=e.ownedSiege||{},e.ownedSiege.pili_che=!0,e.equippedSiegeId||=`pili_che`}},{id:`q_hulao`,title:`虎牢關戰呂布`,desc:`攻克虎牢關，破除西涼鐵騎防線`,rewardLabel:`1200 金 + 青龍偃月刀（配發關羽）`,check:e=>!!e.completedSteps?.ch2_hulaoguan,grant:e=>{e.gold+=1200,e.roster.guanyu&&(e.roster.guanyu.weaponId=`green_dragon`)}},{id:`q_chibi`,title:`赤壁東風破曹`,desc:`於長江赤壁水寨大破曹操大軍`,rewardLabel:`2200 金 + 黃金龍鱗甲（配發劉備）`,check:e=>!!e.completedSteps?.ch4_chibi,grant:e=>{e.gold+=2200,e.roster.liubei&&(e.roster.liubei.armorId=`dragon_armor`)}},{id:`q_chengdu`,title:`五虎上將齊聚`,desc:`平定益州成都，收服西涼錦馬超`,rewardLabel:`3500 金 + 龍膽亮銀槍（配發趙雲）`,check:e=>!!e.completedSteps?.ch6_chengdu,grant:e=>{e.gold+=3500,e.roster.zhaoyun&&(e.roster.zhaoyun.weaponId=`dragon_spear`)}}],n3=class{constructor(){this.reset()}reset(){this.level=1,this.exp=0,this.gold=320,this.chapter=1,this.completedSteps={},this.openedChests={},this.claimedQuests={},this.ownedSiege={},this.equippedSiegeId=null,this.duelsWon=0,this.unified=!1,this.cityOwners={};for(let e of ty)this.cityOwners[e.id]=e.initialOwner;this.roster={},this.activePartyIds=[],this.tacticianId=`jianyong`,this.formationId=`sankai`,[`liubei`,`guanyu`,`zhangfei`,`jianyong`].forEach(e=>{this.recruitGeneral(e,!0)}),this.maxSp=this.calcMaxSp(),this.sp=this.maxSp,this.inventory={chixin_dan:5,zhifu_dan:2,zhaohun_dan:1,yeying_zhang:1};let e=ty.find(e=>e.id===`zhuojun`);this.playerPos={x:e.x,z:e.z+3.1},this.mapScaleVersion=2,this.lastFriendlyCityId=`zhuojun`,this.stepCounter=0,this.battlesWon=0}calcExpToNext(e=this.level){return Math.floor(110*e**1.55)}calcMaxTroops(e,t=this.level){return Math.floor(e.baseTroops+(t-1)*e.troopGrowth*(1+t*.045))}calcMaxSp(){let e=this.getTactician(),t=e?this.getEffectiveInt(e):60;return Math.floor(24+this.level*5+Math.max(0,t-50)*.7)}recruitGeneral(e,t=!1){if(this.roster[e])return!1;let n=h4[e];if(!n)return!1;let r=this.calcMaxTroops(n,this.level);return this.roster[e]={id:n.id,name:n.name,courtesy:n.courtesy,title:n.title,str:n.str,int:n.int,spd:n.spd,weaponType:n.weaponType,appearance:n.appearance,quote:n.quote,weaponId:n.defaultWeapon,armorId:n.defaultArmor,maxTroops:r,troops:r},(t||this.activePartyIds.length<5)&&!this.activePartyIds.includes(e)&&this.activePartyIds.push(e),(e===`zhugeliang`||e===`xushu`&&this.tacticianId===`jianyong`)&&(this.tacticianId=e,this.maxSp=this.calcMaxSp(),this.sp=this.maxSp),!0}getActiveParty(){return this.activePartyIds.map(e=>this.roster[e]).filter(Boolean)}getReserveGenerals(){return Object.values(this.roster).filter(e=>!this.activePartyIds.includes(e.id))}getTactician(){return this.roster[this.tacticianId]||this.getActiveParty()[0]||null}getEffectiveAtk(e){let t=v4[e.weaponId];return e.str+(t?t.atk:0)+Math.floor(this.level*2.2)}getEffectiveDef(e){let t=y4[e.armorId];return Math.floor(e.str*.35+e.spd*.25)+(t?t.def:0)+Math.floor(this.level*1.8)}getEffectiveInt(e){let t=v4[e.weaponId],n=y4[e.armorId];return e.int+(t?.intBonus||0)+(n?.intBonus||0)}getFormation(){return w4[this.formationId]||w4.sankai}setTactician(e){if(!this.roster[e])return;this.tacticianId=e;let t=this.maxSp;this.maxSp=this.calcMaxSp(),this.sp=Math.min(this.maxSp,this.sp+Math.max(0,this.maxSp-t)),E4(this.getEffectiveInt(this.getTactician()),this.level).some(e=>e.id===this.formationId)||(this.formationId=`sankai`)}swapPartyMember(e,t){let n=this.activePartyIds.indexOf(e);if(n!==-1&&this.roster[t]){if(this.activePartyIds.includes(t)){let r=this.activePartyIds.indexOf(t);this.activePartyIds[n]=t,this.activePartyIds[r]=e}else this.activePartyIds[n]=t}}addPartyMember(e){return this.activePartyIds.length>=5||this.activePartyIds.includes(e)||!this.roster[e]?!1:(this.activePartyIds.push(e),!0)}removePartyMember(e){return this.activePartyIds.length<=1?!1:(this.activePartyIds=this.activePartyIds.filter(t=>t!==e),!0)}fullRestoreParty(){for(let e of Object.values(this.roster))e.troops=e.maxTroops;this.maxSp=this.calcMaxSp(),this.sp=this.maxSp}gainRewards(e,t){this.exp+=e,this.gold+=t,this.battlesWon++;let n=!1;for(;this.exp>=this.calcExpToNext(this.level)&&this.level<50;){this.exp-=this.calcExpToNext(this.level),this.level++,n=!0;for(let e of Object.keys(this.roster)){let t=this.roster[e],n=h4[e],r=t.maxTroops;t.maxTroops=this.calcMaxTroops(n,this.level),t.troops>0&&(t.troops=Math.min(t.maxTroops,t.troops+(t.maxTroops-r)))}this.maxSp=this.calcMaxSp(),this.sp=this.maxSp}return{leveledUp:n,newLevel:this.level}}useConsumable(e,t=null){let n=this.inventory[e]||0,r=b4[e];if(n<=0||!r)return{ok:!1,msg:`道具數量不足！`};if(r.type===`camp`)return this.fullRestoreParty(),this.inventory[e]--,{ok:!0,msg:`紮營休整完畢！全軍兵力與謀略點完全恢復！`};if(r.type===`heal_sp`)return this.sp=Math.min(this.maxSp,this.sp+r.amount),this.inventory[e]--,{ok:!0,msg:`使用【${r.name}】，謀略點恢復 ${r.amount} 點！`};let i=this.roster[t];if(!i)return{ok:!1,msg:`請選擇目標武將！`};if(r.type===`revive`)return i.troops>0?{ok:!1,msg:`${i.name} 尚有兵力，無需使用招魂丹！`}:(i.troops=Math.floor(i.maxTroops*r.amount),this.inventory[e]--,{ok:!0,msg:`${i.name} 重整旗鼓，恢復至 ${i.troops} 兵力！`});if(i.troops<=0)return{ok:!1,msg:`${i.name} 已潰散，請先使用招魂丹！`};if(i.troops>=i.maxTroops)return{ok:!1,msg:`${i.name} 兵力已滿！`};let a=r.type===`heal_hp_full`?i.maxTroops-i.troops:r.amount;return i.troops=Math.min(i.maxTroops,i.troops+a),this.inventory[e]--,{ok:!0,msg:`${i.name} 使用【${r.name}】，兵力恢復至 ${i.troops}！`}}getCurrentChapterData(){return ry.find(e=>e.chapter===this.chapter)||ry[ry.length-1]}getNextTargetLocationId(){if(this.unified)return null;let e=this.getCurrentChapterData();if(e.chapter===1)return this.completedSteps.ch1_guangzong?null:`guangzong`;if(e.subSteps)for(let t of e.subSteps){let n=`ch${e.chapter}_${t.locationId}`;if(!this.completedSteps[n])return t.locationId}return e.targetLocationId}getLiberatedCities(){return ty.filter(e=>this.cityOwners[e.id]===`shu`||e.id===`wolonggang`&&this.completedSteps.ch4_wolonggang)}getUnificationProgress(){let e=ty.filter(e=>e.type!==`shrine`);return{owned:e.filter(e=>this.cityOwners[e.id]===`shu`).length,total:e.length}}claimChest(e){return!e||this.openedChests[e.id]?!1:(this.openedChests[e.id]=!0,e.gold&&(this.gold+=e.gold),e.item&&(this.inventory[e.item]=(this.inventory[e.item]||0)+(e.itemQty||1)),!0)}claimSideQuest(e){if(this.claimedQuests||={},this.claimedQuests[e])return!1;let t=t3.find(t=>t.id===e);return!t||!t.check(this)?!1:(this.claimedQuests[e]=!0,t.grant(this),!0)}save(){try{let e={level:this.level,exp:this.exp,gold:this.gold,chapter:this.chapter,completedSteps:this.completedSteps,openedChests:this.openedChests,claimedQuests:this.claimedQuests,ownedSiege:this.ownedSiege,equippedSiegeId:this.equippedSiegeId,duelsWon:this.duelsWon,unified:this.unified,cityOwners:this.cityOwners,roster:this.roster,activePartyIds:this.activePartyIds,tacticianId:this.tacticianId,formationId:this.formationId,sp:this.sp,maxSp:this.maxSp,inventory:this.inventory,playerPos:this.playerPos,mapScaleVersion:this.mapScaleVersion||2,lastFriendlyCityId:this.lastFriendlyCityId,battlesWon:this.battlesWon};return localStorage.setItem(e3,JSON.stringify(e)),!0}catch{return!1}}hasSave(){try{return!!localStorage.getItem(e3)}catch{return!1}}load(){try{let e=localStorage.getItem(e3);if(!e)return!1;let t=JSON.parse(e);if(Object.assign(this,t),!t.mapScaleVersion||t.mapScaleVersion<2){let e=ty.find(e=>e.id===this.lastFriendlyCityId)||ty[0];this.playerPos=this.playerPos?{x:this.playerPos.x*2.2,z:this.playerPos.z*2.2}:{x:e.x,z:e.z+3.1},this.mapScaleVersion=2}return!0}catch{return!1}}},r3={C3:130.81,D3:146.83,E3:164.81,G3:196,A3:220,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880},i3={overworld:{tempo:205,lead:`guzheng`,drumEvery:8,melody:[`D4`,`E4`,`G4`,`A4`,`C5`,`A4`,`G4`,`E4`,`D4`,`E4`,`G4`,`E4`,`D4`,null,`A3`,null,`E4`,`G4`,`A4`,`C5`,`D5`,`C5`,`A4`,`G4`,`A4`,`G4`,`E4`,`D4`,`E4`,null,null,null],bass:[`D3`,null,`A3`,null,`G3`,null,`D3`,null,`E3`,null,`A3`,null,`D3`,null,`A3`,null]},battle:{tempo:138,lead:`guzheng_fierce`,drumEvery:2,melody:[`A4`,`A4`,`C5`,`D5`,`E5`,`D5`,`C5`,`A4`,`G4`,`A4`,`C5`,`A4`,`G4`,`E4`,`G4`,`A4`,`E5`,`E5`,`G5`,`E5`,`D5`,`C5`,`D5`,`E5`,`C5`,`A4`,`G4`,`E4`,`A4`,null,`E4`,null],bass:[`A3`,`E3`,`A3`,`E3`,`G3`,`D3`,`G3`,`D3`,`C3`,`G3`,`C3`,`G3`,`E3`,`E3`,`A3`,`E3`]},boss:{tempo:118,lead:`guzheng_fierce`,drumEvery:2,melody:[`D5`,`C5`,`A4`,`G4`,`A4`,`C5`,`D5`,`E5`,`G5`,`E5`,`D5`,`C5`,`D5`,null,`A4`,null,`A4`,`C5`,`D5`,`E5`,`D5`,`C5`,`A4`,`G4`,`E4`,`G4`,`A4`,`C5`,`D5`,null,`D5`,null],bass:[`D3`,`D3`,`A3`,`D3`,`G3`,`G3`,`D3`,`G3`,`A3`,`A3`,`E3`,`A3`,`D3`,`A3`,`D3`,`D3`]},victory:{tempo:155,lead:`dizi`,drumEvery:4,melody:[`C5`,`D5`,`E5`,`G5`,`E5`,`G5`,`A5`,null,`G5`,`E5`,`D5`,`C5`,`D5`,`E5`,`C5`,null],bass:[`C3`,`G3`,`C3`,`G3`,`A3`,`E3`,`G3`,`C3`]}},Z=new class{constructor(){this.ctx=null,this.muted=!1,this.currentTrack=null,this.timerId=null,this.step=0}_ensureCtx(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}toggleMute(){if(this.muted=!this.muted,this.muted)this.stopBGM();else if(this.currentTrack){let e=this.currentTrack;this.currentTrack=null,this.playBGM(e)}return this.muted}playBGM(e){if(this.currentTrack===e&&this.timerId||(this.stopBGM(),this.currentTrack=e,this.muted))return;let t=i3[e];t&&(this.step=0,this.timerId=setInterval(()=>{if(this.muted||!this.ctx||this.ctx.state!==`running`)return;let e=t.melody[this.step%t.melody.length],n=t.bass[this.step%t.bass.length],r=t.tempo/1e3*1.35;e&&r3[e]&&(t.lead===`dizi`?this._playDizi(r3[e],r,.055):this._playGuzheng(r3[e],r,t.lead===`guzheng_fierce`?.065:.055)),n&&r3[n]&&this._playGuzheng(r3[n],r*1.1,.048),t.drumEvery&&this.step%t.drumEvery===0&&this._playWarDrum(t.lead===`guzheng_fierce`?.09:.045),this.step++},t.tempo))}stopBGM(){this.timerId&&=(clearInterval(this.timerId),null)}_playGuzheng(e,t,n=.06){if(this.muted||!this.ctx)return;let r=this.ctx.currentTime,i=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),s=this.ctx.createGain();i.type=`triangle`,a.type=`sawtooth`,i.frequency.setValueAtTime(e,r),a.frequency.setValueAtTime(e*2,r),o.type=`lowpass`,o.frequency.setValueAtTime(e*5.2,r),o.frequency.exponentialRampToValueAtTime(e*1.4,r+t),s.gain.setValueAtTime(.001,r),s.gain.linearRampToValueAtTime(n,r+.012),s.gain.exponentialRampToValueAtTime(8e-4,r+t);let c=this.ctx.createGain();c.gain.value=.25,i.connect(o),a.connect(c),c.connect(o),o.connect(s),s.connect(this.ctx.destination),i.start(r),a.start(r),i.stop(r+t+.03),a.stop(r+t+.03)}_playDizi(e,t,n=.055){if(this.muted||!this.ctx)return;let r=this.ctx.currentTime,i=this.ctx.createOscillator(),a=this.ctx.createOscillator(),o=this.ctx.createGain(),s=this.ctx.createGain();i.type=`sine`,i.frequency.setValueAtTime(e,r),a.frequency.value=5.5,o.gain.value=e*.012,a.connect(o),o.connect(i.frequency),s.gain.setValueAtTime(.001,r),s.gain.linearRampToValueAtTime(n,r+.035),s.gain.exponentialRampToValueAtTime(.001,r+t),i.connect(s),s.connect(this.ctx.destination),i.start(r),a.start(r),i.stop(r+t+.03),a.stop(r+t+.03)}_playWarDrum(e=.08){if(this.muted||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),r=this.ctx.createGain();n.type=`sine`,n.frequency.setValueAtTime(128,t),n.frequency.exponentialRampToValueAtTime(42,t+.18),r.gain.setValueAtTime(e,t),r.gain.exponentialRampToValueAtTime(8e-4,t+.22),n.connect(r),r.connect(this.ctx.destination),n.start(t),n.stop(t+.24)}_tone(e,t,n=`triangle`,r=.08,i=null){if(this._ensureCtx(),this.muted||!this.ctx)return;let a=this.ctx.currentTime,o=this.ctx.createOscillator(),s=this.ctx.createGain();o.type=n,o.frequency.setValueAtTime(e,a),i&&o.frequency.exponentialRampToValueAtTime(Math.max(40,i),a+t),s.gain.setValueAtTime(r,a),s.gain.exponentialRampToValueAtTime(8e-4,a+t),o.connect(s),s.connect(this.ctx.destination),o.start(a),o.stop(a+t+.02)}sfx(e){this._ensureCtx(),!this.muted&&this.ctx&&(e===`click`?this._playGuzheng(784,.09,.055):e===`hit`?(this._playWarDrum(.14),this._tone(240,.11,`sawtooth`,.09,65)):e===`crit`?(this._playWarDrum(.18),this._tone(620,.09,`sawtooth`,.11,140),setTimeout(()=>this._playGuzheng(880,.24,.095),55)):e===`magic`?(this._tone(360,.24,`sine`,.085,980),setTimeout(()=>this._playGuzheng(659,.28,.08),85)):e===`heal`?[523.25,659.25,783.99].forEach((e,t)=>{setTimeout(()=>this._playGuzheng(e,.22,.075),t*75)}):e===`levelup`?(this._playWarDrum(.14),[523.25,659.25,783.99,1046.5].forEach((e,t)=>{setTimeout(()=>this._playGuzheng(e,.3,.085),t*105)})):e===`encounter`&&(this._playWarDrum(.16),[330,440,523,659].forEach((e,t)=>{setTimeout(()=>this._playGuzheng(e,.14,.085),t*60)})))}};function a3(e){return new Promise(t=>setTimeout(t,e))}var o3=class{constructor(e,t,n){this.state=e,this.scene3d=t,this.cb=n,this.active=!1,this.isBossBattle=!1,this.env=`plains`,this.title=``,this.playerUnits=[],this.enemyUnits=[],this.pendingCommands=[],this.currentSelectingIdx=0,this.autoAttack=!1,this.partyShieldTurns=0,this.siegeUsed=!1,this.duelUsed=!1,this.activeDuel=null,this._duelResolving=!1,this.phase=`idle`}start({enemies:e,env:t=`plains`,title:n=`遭遇戰`,isBoss:r=!1}){this.active=!0,this.isBossBattle=r,this.env=t,this.title=n,this.autoAttack=!1,this.partyShieldTurns=0,this.siegeUsed=!1,this.duelUsed=!1,this.activeDuel=null,this._duelResolving=!1,this.phase=`selecting`,this.playerUnits=this.state.getActiveParty().map((e,t)=>({uid:`p_${t}_${e.id}`,side:`player`,ref:e,id:e.id,name:e.name,str:e.str,int:this.state.getEffectiveInt(e),spd:e.spd,atk:this.state.getEffectiveAtk(e),def:this.state.getEffectiveDef(e),troops:e.troops,maxTroops:e.maxTroops,musou:45,appearance:e.appearance,weaponType:e.weaponType,confused:0,defending:!1})),this.enemyUnits=e.map((e,t)=>{let n=_4[e]||_4.yt_soldier;return{uid:`e_${t}_${n.id}`,side:`enemy`,id:n.id,name:n.name,str:n.str,int:n.int,spd:n.spd,atk:n.str+Math.floor(n.troops*.015),def:Math.floor(n.str*.55+n.int*.2),troops:n.troops,maxTroops:n.troops,exp:n.exp,gold:n.gold,skills:n.skills||[],isBoss:!!n.isBoss,appearance:n.appearance,weaponType:n.weaponType,confused:0,defending:!1}}),this.scene3d.setupBattleArena(t,this.playerUnits,this.enemyUnits,this.state.equippedSiegeId),this.playerUnits.forEach(e=>{e.troops<=0&&this.scene3d.markUnitDefeated(e.uid,!0)}),this.cb.onDuelUpdate&&this.cb.onDuelUpdate(null),Z.playBGM(r?`boss`:`battle`);let i=this.state.equippedSiegeId&&x4[this.state.equippedSiegeId]?`（【${x4[this.state.equippedSiegeId].name}】已部署就緒！）`:``;this.cb.onLog(`【${n}】開戰！集滿無雙值可釋放奧義，亦可發起「一騎討」單挑！${i}`),this._startCommandPhase()}_startCommandPhase(){if(!this.active)return;if(this.phase=`selecting`,this.pendingCommands=[],this.currentSelectingIdx=this._findNextLivingPlayerIndex(0),this.currentSelectingIdx===-1){this._finishBattle(!1);return}if(this.autoAttack){this._queueAutoAttackCommands();return}let e=this.playerUnits[this.currentSelectingIdx];this.scene3d.highlightBattleUnit(e.uid),this.cb.onUpdateUI()}_findNextLivingPlayerIndex(e){for(let t=e;t<this.playerUnits.length;t++)if(this.playerUnits[t].troops>0)return t;return-1}getSelectingUnit(){return this.phase===`selecting`&&this.playerUnits[this.currentSelectingIdx]||null}submitCommand(e){if(this.phase!==`selecting`)return;let t=this.playerUnits[this.currentSelectingIdx];if(!t)return;if(e.type===`retreat`){this._attemptRetreat();return}this.pendingCommands.push({actor:t,...e});let n=this._findNextLivingPlayerIndex(this.currentSelectingIdx+1);n===-1?this._executeRound():(this.currentSelectingIdx=n,this.scene3d.highlightBattleUnit(this.playerUnits[n].uid),this.cb.onUpdateUI())}triggerAutoAttack(e=!0){this.autoAttack=e,this.autoAttack&&this.phase===`selecting`?this._queueAutoAttackCommands():this.cb.onUpdateUI()}canUseSiege(){return this.active&&this.phase===`selecting`&&!this.autoAttack&&!this.siegeUsed&&!!this.state.equippedSiegeId&&!!x4[this.state.equippedSiegeId]}async triggerSiegeStrike(){if(!this.canUseSiege())return;let e=this.state.equippedSiegeId,t=x4[e];if(this.siegeUsed=!0,this.phase=`executing`,this.cb.onUpdateUI(),this.cb.onLog(`★【攻城重器】啟動【${t.name}】轟擊全軍戰場！`),this.scene3d.playSiegeStrikeAnim(e),Z.sfx(e===`muniu_liuma`?`heal`:`crit`),await a3(580),e===`muniu_liuma`){for(let e of this.playerUnits.filter(e=>e.troops>0)){let n=Math.floor(e.maxTroops*t.power);e.troops=Math.min(e.maxTroops,e.troops+n),e.musou=Math.min(100,(e.musou||0)+30),this.scene3d.playHitAnim(e.uid,`heal`),this.cb.onPopup(e.uid,`+${n} / 無雙+30%`,`heal`)}this.state.sp=Math.min(this.state.maxSp,this.state.sp+(t.spRestore||18)),this.cb.onLog(`【神機木牛流馬】運糧馳援！全軍兵力大增、SP +${t.spRestore||18}、無雙值暴漲！`)}else{let n=this.enemyUnits.filter(e=>e.troops>0);for(let r of n){let n=e===`zhuge_nu`?(this.state.level*34+180)*t.power-r.def*.15:(this.state.level*28+140)*t.power-r.def*.35,i=Math.max(85,Math.floor(n*(.94+Math.random()*.14)));r.troops=Math.max(0,r.troops-i),r.troops<=0&&this.scene3d.markUnitDefeated(r.uid,!0),t.stunChance&&r.troops>0&&Math.random()<t.stunChance&&(r.confused=2),this.scene3d.playHitAnim(r.uid,t.vfx),this.cb.onPopup(r.uid,`重器 -${i}`,`crit`)}this.cb.onLog(`【${t.name}】火力覆蓋敵陣，敵軍陣腳大亂！`)}if(this._syncTroopsBack(),this.cb.onUpdateUI(),await a3(520),!this._checkEnded()){this.phase=`selecting`;let e=this.playerUnits[this.currentSelectingIdx];e&&this.scene3d.highlightBattleUnit(e.uid),this.cb.onUpdateUI()}}_findDuelTarget(){let e=this.enemyUnits.filter(e=>e.troops>0);return e.length===0?null:e.find(e=>e.isBoss)||[...e].sort((e,t)=>t.str-e.str)[0]}canStartDuel(){return this.active&&this.phase===`selecting`&&!this.autoAttack&&!this.duelUsed&&!!this.getSelectingUnit()&&!!this._findDuelTarget()}startDuel(){if(!this.canStartDuel())return;let e=this.getSelectingUnit(),t=this._findDuelTarget();e&&t&&(this.duelUsed=!0,this.phase=`duel`,this._duelResolving=!1,this.activeDuel={player:e,enemy:t,round:1,maxRounds:3,pMomentum:40,pDmgDealt:0,eDmgDealt:0,lastMsg:`${e.name} 拍馬殺入戰圈，向【${t.name}】發起一騎討！請選招式（猛攻克破防・破防克架招・架招克猛攻）`,finished:!1},Z.sfx(`encounter`),this.scene3d.enterDuelMode(e.uid,t.uid),this.cb.onLog(`★【一騎討】${e.name} 與 ${t.name} 展開陣前單挑！`),this.cb.onUpdateUI(),this.cb.onDuelUpdate&&this.cb.onDuelUpdate(this.activeDuel))}async resolveDuelRound(e){if(this.phase!==`duel`||!this.activeDuel||this._duelResolving)return;let t=this.activeDuel;if(e===`finisher`&&t.pMomentum<100)return;this._duelResolving=!0;let n=t.player,r=t.enemy,i={heavy:`猛攻`,break:`破防`,parry:`架招`,finisher:`無雙一閃`},a=[`heavy`,`break`,`parry`],o=a[Math.floor(Math.random()*a.length)],s=`tie`;e===`finisher`?s=`finisher`:e===`heavy`&&o===`break`||e===`break`&&o===`parry`||e===`parry`&&o===`heavy`?s=`player_win`:e!==o&&(s=`enemy_win`),this.scene3d.playDuelClashAnim(n.uid,r.uid,s),Z.sfx(s===`finisher`||s===`player_win`?`crit`:`hit`),await a3(340);let c=Math.max(45,Math.floor(n.atk*1.45+n.str*1.15-r.def*.3)),l=Math.max(30,Math.floor(r.atk*1.05+r.str*.75-n.def*.45));if(s===`finisher`){let e=Math.floor(c*2.55);r.troops=Math.max(0,r.troops-e),t.pDmgDealt+=e,t.pMomentum=0,this.scene3d.playHitAnim(r.uid,`slash_gold`),this.cb.onPopup(r.uid,`一閃 -${e}`,`crit`),t.lastMsg=`★【無雙一閃】${n.name} 斬破 ${r.name} 陣勢，重創 ${e} 兵力！`}else if(s===`player_win`){let a=Math.floor(c*1.48);r.troops=Math.max(0,r.troops-a),t.pDmgDealt+=a,t.pMomentum=Math.min(100,t.pMomentum+45),this.scene3d.playHitAnim(r.uid,`slash_gold`),this.cb.onPopup(r.uid,`破招 -${a}`,`crit`),t.lastMsg=`${n.name}「${i[e]}」克制 ${r.name}「${i[o]}」！重創 ${a} 兵力！`}else if(s===`tie`){let a=Math.floor(c*.78),o=Math.floor(l*.55);r.troops=Math.max(0,r.troops-a),n.troops=Math.max(1,n.troops-o),t.pDmgDealt+=a,t.eDmgDealt+=o,t.pMomentum=Math.min(100,t.pMomentum+30),this.scene3d.playHitAnim(r.uid,`slash`),this.cb.onPopup(r.uid,`-${a}`,`dmg`),this.cb.onPopup(n.uid,`-${o}`,`dmg`),t.lastMsg=`雙方皆出「${i[e]}」兵器相交火星四濺！（敵 -${a} ／ 我 -${o}）`}else{let a=Math.floor(c*.35),s=Math.floor(l*1.05);r.troops=Math.max(0,r.troops-a),n.troops=Math.max(0,n.troops-s),t.pDmgDealt+=a,t.eDmgDealt+=s,t.pMomentum=Math.min(100,t.pMomentum+25),this.scene3d.playHitAnim(n.uid,`slash`),this.cb.onPopup(n.uid,`被破招 -${s}`,`crit`),t.lastMsg=`${r.name}「${i[o]}」反制了我方「${i[e]}」！（我 -${s} ／ 敵 -${a}）`}if(r.troops<=0&&this.scene3d.markUnitDefeated(r.uid,!0),n.troops<=0&&this.scene3d.markUnitDefeated(n.uid,!0),this._syncTroopsBack(),r.troops<=0||n.troops<=0||t.round>=t.maxRounds||e===`finisher`){if(t.finished=!0,r.troops<=0||n.troops>0&&t.pDmgDealt>=t.eDmgDealt){this.state.duelsWon=(this.state.duelsWon||0)+1;for(let e of this.playerUnits.filter(e=>e.troops>0))e.musou=Math.min(100,(e.musou||0)+32);t.lastMsg+=` ★ 單挑大勝！全軍士氣暴漲，全員無雙值 +32%！`,this.cb.onLog(`★【一騎討大勝】${n.name} 陣前立威，全軍無雙鬥氣大幅提升！`),Z.sfx(`levelup`)}else t.lastMsg+=` 單挑收兵！雙方各回本陣續戰！`,this.cb.onLog(`一騎討結束，兩軍重整陣列繼續激戰！`);if(this.cb.onDuelUpdate&&this.cb.onDuelUpdate(t),this.cb.onUpdateUI(),await a3(1150),this.scene3d.exitDuelMode(),this.activeDuel=null,this._duelResolving=!1,this.cb.onDuelUpdate&&this.cb.onDuelUpdate(null),!this._checkEnded()){this.phase=`selecting`,this.playerUnits[this.currentSelectingIdx]?.troops<=0&&(this.currentSelectingIdx=this._findNextLivingPlayerIndex(0));let e=this.playerUnits[this.currentSelectingIdx];e&&this.scene3d.highlightBattleUnit(e.uid),this.cb.onUpdateUI()}}else t.round++,this._duelResolving=!1,this.cb.onDuelUpdate&&this.cb.onDuelUpdate(t),this.cb.onUpdateUI()}_queueAutoAttackCommands(){this.pendingCommands=[];for(let e of this.playerUnits)e.troops>0&&(e.musou>=100?this.pendingCommands.push({actor:e,type:`musou`,autoTarget:!0}):this.pendingCommands.push({actor:e,type:`attack`,autoTarget:!0}));this._executeRound()}async _attemptRetreat(){this.isBossBattle?this.cb.onLog(`此乃關鍵戰役，全軍將士豈可臨陣退縮！（善用無雙奧義與策略反攻）`):(this.phase=`executing`,this.cb.onLog(`鳴金收兵！我軍順利撤離戰場！`),await a3(520),this._syncTroopsBack(),this.active=!1,this.scene3d.returnToOverworld(),this.cb.onBattleEnd({victory:!1,retreated:!0}))}async _executeRound(){this.phase=`executing`,this.scene3d.highlightBattleUnit(null),this.cb.onUpdateUI();let e=this.state.getFormation();this.playerUnits.forEach(e=>e.defending=!1),this.enemyUnits.forEach(e=>e.defending=!1);let t=this.enemyUnits.filter(e=>e.troops>0).map(e=>this._decideEnemyAction(e)),n=[...this.pendingCommands,...t];n.sort((t,n)=>{let r=t.type===`musou`?35:0,i=n.type===`musou`?35:0,a=t.actor.spd*(t.actor.side===`player`?e.spdMod:1)+r+Math.random()*12;return n.actor.spd*(n.actor.side===`player`?e.spdMod:1)+i+Math.random()*12-a});for(let t of n){if(!this.active)return;let n=t.actor;if(!(n.troops<=0)){if(this._checkEnded())return;if(this.scene3d.highlightBattleUnit(n.uid),n.confused>0)n.confused--,this.cb.onLog(`${n.name} 陷入疑心混亂，無法行動！`),this.cb.onPopup(n.uid,`混亂！`,`status`),await a3(500);else if(t.type===`defend`?(n.defending=!0,n.side===`player`&&(n.musou=Math.min(100,n.musou+24)),this.cb.onLog(`${n.name} 舉盾蓄氣固守陣線！（無雙值提升）`),this.cb.onPopup(n.uid,`防禦蓄氣`,`buff`),await a3(380)):t.type===`musou`?await this._execMusouArt(n,t):t.type===`attack`?(await this._execPhysicalAttack(n,t),n.side===`player`&&e.doubleStrike>0&&Math.random()<e.doubleStrike&&!this._checkEnded()&&(this.cb.onLog(`【${e.name}】疾風連擊！${n.name} 趁勢追加一擊！`),await this._execPhysicalAttack(n,{...t,autoTarget:!0}))):t.type===`stratagem`?await this._execStratagem(n,t):t.type===`item`&&await this._execItem(n,t),this._syncTroopsBack(),this.cb.onUpdateUI(),this._checkEnded())return}}this.partyShieldTurns>0&&(this.partyShieldTurns--,this.partyShieldTurns===0&&this.cb.onLog(`我軍【免擊計】防護效果結束。`)),this._checkEnded()||this._startCommandPhase()}async _execMusouArt(e,t){if(e.musou<100){await this._execPhysicalAttack(e,{...t,autoTarget:!0});return}e.musou=0;let n=p2(e.id),r=this.enemyUnits.filter(e=>e.troops>0);if(r.length===0)return;let i=this.state.getFormation();this.cb.onLog(`★【無雙亂舞】${e.name} 爆發鬥氣，施展「${n.name}」！`),this.cb.onPopup(e.uid,`無雙・${n.name}`,`crit`),this.cb.onMusouCutIn&&this.cb.onMusouCutIn(e.id,e.name,n.name),Z.sfx(`crit`),this.scene3d.playMusouAnim(e.uid,n.vfx),await a3(680);let a=n.target===`all_enemies`?r:[r.find(e=>e.uid===t.targetUid)||r[0]];for(let t of a){let r=Math.max(e.atk,e.int*1.45),a=Math.sqrt(Math.max(120,e.troops))*.45,o=Math.max(90,Math.floor(((r*i.atkMod*1.35+a*3)*n.power-t.def*.25)*(.94+Math.random()*.14)));t.troops=Math.max(0,t.troops-o),t.troops<=0&&this.scene3d.markUnitDefeated(t.uid,!0),n.confuseChance&&t.troops>0&&Math.random()<n.confuseChance&&(t.confused=2),this.scene3d.playHitAnim(t.uid,n.vfx),this.cb.onPopup(t.uid,`無雙 -${o}`,`crit`)}if(n.teamHealPct)for(let e of this.playerUnits.filter(e=>e.troops>0)){let t=Math.floor(e.maxTroops*n.teamHealPct);e.troops=Math.min(e.maxTroops,e.troops+t),this.cb.onPopup(e.uid,`+${t}`,`heal`)}n.spGain&&(this.state.sp=Math.min(this.state.maxSp,this.state.sp+n.spGain)),Z.sfx(`magic`),await a3(550)}_decideEnemyAction(e){let t=this.playerUnits.filter(e=>e.troops>0);if(t.length===0)return{actor:e,type:`defend`};if(e.skills&&e.skills.length>0&&Math.random()<.34){let n=e.skills[Math.floor(Math.random()*e.skills.length)],r=C4[n];if(r){if(r.type===`heal`){let t=this.enemyUnits.filter(e=>e.troops>0).sort((e,t)=>e.troops/e.maxTroops-t.troops/t.maxTroops)[0];if(t&&t.troops/t.maxTroops<.65)return{actor:e,type:`stratagem`,skillId:n,targetUid:t.uid}}else return{actor:e,type:`stratagem`,skillId:n,targetUid:t[Math.floor(Math.random()*t.length)].uid}}}return{actor:e,type:`attack`,targetUid:(Math.random()<.35?t.sort((e,t)=>e.troops-t.troops)[0]:t[Math.floor(Math.random()*t.length)]).uid}}async _execPhysicalAttack(e,t){let n=(e.side===`player`?this.enemyUnits:this.playerUnits).filter(e=>e.troops>0);if(n.length===0)return;let r=n.find(e=>e.uid===t.targetUid);(!r||t.autoTarget)&&(r=n[0]);let i=this.state.getFormation(),a=e.side===`player`?i.atkMod:1,o=r.side===`player`?i.defMod:1,s=Math.sqrt(Math.max(100,e.troops))*.42,c=e.atk*a*1.42+s*3.1-r.def*o*.52,l=Math.max(18,Math.floor(c*(.9+Math.random()*.22))),u=Math.random()<(e.side===`player`?.16:.08);u&&(l=Math.floor(l*1.55)),r.defending&&(l=Math.floor(l*.5)),r.side===`player`&&this.partyShieldTurns>0&&(l=Math.floor(l*.65)),this.scene3d.playAttackAnim(e.uid,r.uid),await a3(240),Z.sfx(u?`crit`:`hit`),this.scene3d.playHitAnim(r.uid,u?`slash_gold`:`slash`),r.troops=Math.max(0,r.troops-l),e.side===`player`&&(e.musou=Math.min(100,e.musou+(u?34:26))),r.side===`player`&&r.troops>0&&(r.musou=Math.min(100,r.musou+22)),r.troops<=0&&this.scene3d.markUnitDefeated(r.uid,!0);let d=u?`會心一擊！`:``;this.cb.onLog(`${e.name} 攻擊 ${r.name}！${d}造成 ${l} 兵力損傷！`),this.cb.onPopup(r.uid,u?`會心 -${l}`:`-${l}`,u?`crit`:`dmg`),await a3(360)}async _execStratagem(e,t){let n=C4[t.skillId];if(!n)return;if(e.side===`player`){if(this.state.sp<n.spCost){this.cb.onLog(`謀略點不足！${e.name} 改為普通攻擊。`),await this._execPhysicalAttack(e,{...t,autoTarget:!0});return}this.state.sp-=n.spCost,e.musou=Math.min(100,e.musou+20)}let r=this.state.getFormation(),i=e.side===`player`?r.stratMod:1,a=e.side===`player`?this.playerUnits:this.enemyUnits,o=e.side===`player`?this.enemyUnits:this.playerUnits,s=1;if(n.element===`fire`&&(this.env===`chibi`||this.env===`forest`)&&(s=1.35),n.element===`water`&&this.env===`chibi`&&(s=1.3),this.cb.onLog(`${e.name} 施展策略【${n.name}】！`),Z.sfx(n.type===`heal`||n.type===`buff`?`heal`:`magic`),await a3(250),n.type===`heal`){let e=n.target===`all_allies`?a.filter(e=>e.troops>0):[a.find(e=>e.uid===t.targetUid&&e.troops>0)||a.find(e=>e.troops>0)].filter(Boolean);for(let t of e){let e=Math.floor(t.maxTroops*n.power);t.troops=Math.min(t.maxTroops,t.troops+e),this.scene3d.playHitAnim(t.uid,`heal`),this.cb.onPopup(t.uid,`+${e}`,`heal`)}this.cb.onLog(`我軍士氣大振，兵力獲得恢復！`)}else if(n.type===`buff`){e.side===`player`&&(this.partyShieldTurns=3);for(let e of a.filter(e=>e.troops>0))this.scene3d.playHitAnim(e.uid,`buff`),this.cb.onPopup(e.uid,`免擊護盾`,`buff`)}else if(n.type===`status`){let r=o.find(e=>e.uid===t.targetUid&&e.troops>0)||o.find(e=>e.troops>0);if(r){let t=Math.min(.85,Math.max(.25,n.power+(e.int-r.int)*.008));this.scene3d.playHitAnim(r.uid,`mind`),Math.random()<t?(r.confused=2,this.cb.onLog(`${r.name} 中了【${n.name}】，陷入混亂！`),this.cb.onPopup(r.uid,`疑心混亂！`,`status`)):(this.cb.onLog(`${r.name} 識破了【${n.name}】！`),this.cb.onPopup(r.uid,`識破`,`status`))}}else if(n.type===`assassinate`){let n=o.find(e=>e.uid===t.targetUid&&e.troops>0)||o.find(e=>e.troops>0);if(n){this.scene3d.playHitAnim(n.uid,`mind`);let t=e.int-n.int;if(!n.isBoss&&Math.random()<Math.min(.75,.35+t*.01))n.troops=0,this.scene3d.markUnitDefeated(n.uid,!0),this.cb.onLog(`奇兵暗襲！${n.name} 被一擊擊潰！`),this.cb.onPopup(n.uid,`暗殺擊破！`,`crit`);else{let t=Math.floor((e.int*4.5+this.state.level*22)*i);n.troops=Math.max(0,n.troops-t),n.troops<=0&&this.scene3d.markUnitDefeated(n.uid,!0),this.cb.onLog(`暗襲重創 ${n.name}，造成 ${t} 兵力損傷！`),this.cb.onPopup(n.uid,`-${t}`,`crit`)}}}else{let r=n.target===`all_enemies`?o.filter(e=>e.troops>0):[o.find(e=>e.uid===t.targetUid&&e.troops>0)||o.find(e=>e.troops>0)].filter(Boolean);for(let t of r){let r=e.int*2.6+(e.side===`player`?this.state.level*18:t.maxTroops*.04),a=t.int*.65,o=Math.max(35,Math.floor((r-a)*n.power*i*s*(.92+Math.random()*.18)));t.side===`player`&&this.partyShieldTurns>0&&(o=Math.floor(o*.65)),t.troops=Math.max(0,t.troops-o),t.side===`player`&&t.troops>0&&(t.musou=Math.min(100,t.musou+18)),t.troops<=0&&this.scene3d.markUnitDefeated(t.uid,!0),this.scene3d.playHitAnim(t.uid,n.element),this.cb.onPopup(t.uid,`-${o}`,`magic`)}let a=s>1.05?`（地形相助，威力大增！）`:``;this.cb.onLog(`【${n.name}】席捲敵陣！${a}`)}await a3(460)}async _execItem(e,t){let n=b4[t.itemId];if(!n)return;let r=this.playerUnits.find(e=>e.uid===t.targetUid)||e;this._syncTroopsBack();let i=this.state.useConsumable(t.itemId,r.id);if(i.ok){Z.sfx(`heal`);for(let e of this.playerUnits)e.troops=e.ref.troops,this.scene3d.markUnitDefeated(e.uid,e.troops<=0);this.scene3d.playHitAnim(r.uid,`heal`),this.cb.onLog(i.msg),this.cb.onPopup(r.uid,n.name,`heal`)}else this.cb.onLog(i.msg);await a3(420)}_syncTroopsBack(){for(let e of this.playerUnits)e.ref.troops=Math.max(0,Math.min(e.ref.maxTroops,e.troops))}_checkEnded(){let e=this.enemyUnits.some(e=>e.troops>0),t=this.playerUnits.some(e=>e.troops>0);return e?!t&&(this._finishBattle(!1),!0):(this._finishBattle(!0),!0)}async _finishBattle(e){if(this.phase!==`ended`){if(this.phase=`ended`,this._syncTroopsBack(),e){let e=this.enemyUnits.reduce((e,t)=>e+(t.exp||50),0),t=this.enemyUnits.reduce((e,t)=>e+(t.gold||40),0),n=this.state.gainRewards(e,t);Z.playBGM(`victory`),n.leveledUp&&Z.sfx(`levelup`);let r=null,i=!1;for(let e of this.enemyUnits){let t=g4[e.id];if(t&&!this.state.roster[t]&&h4[t]){let e=(this.state.inventory.quanxiang_shu||0)>0,n=e?1:this.duelUsed?.78:.48;if(Math.random()<n){e&&(this.state.inventory.quanxiang_shu--,i=!0),this.state.recruitGeneral(t,!1),r=t,Z.sfx(`levelup`);break}}}let a=r?` ★ 名將【${h4[r].name}】感佩仁義，歸降加入編所！`:``;this.cb.onLog(`大獲全勝！獲得經驗值 ${e}、軍餉 ${t} 金！`+(n.leveledUp?` ★ 全軍晉升至 Lv.${n.newLevel}！`:``)+a),this.cb.onUpdateUI(),await a3(r?1750:1350),this.active=!1,this.scene3d.returnToOverworld(),this.cb.onBattleEnd({victory:!0,exp:e,gold:t,leveledUp:n.leveledUp,newLevel:n.newLevel,recruitedId:r,usedScroll:i})}else this.cb.onLog(`我軍兵力耗盡，暫且撤回後方城池重整旗鼓……`),this.cb.onUpdateUI(),await a3(1350),this.state.gold=Math.floor(this.state.gold*.75),this.state.fullRestoreParty(),this.active=!1,this.scene3d.returnToOverworld(),this.cb.onBattleEnd({victory:!1,retreated:!1})}}},s3=new Map;function c3(e){return`#`+(e&0xffffff).toString(16).padStart(6,`0`)}function l3(e){let t=String(e||`narrator`);if(s3.has(t))return s3.get(t);let n=h4[t]||_4[t];n||=Object.values(h4).find(e=>t.includes(e.name))||Object.values(_4).find(e=>t.includes(e.name.replace(/（.*）/,``)));let r=document.createElement(`canvas`);r.width=160,r.height=160;let i=r.getContext(`2d`),a=n?.appearance||{armor:9381922,cape:0xd4af37,skin:1578e4,helmet:3877922,plume:0xe6bc55},o=c3(a.armor),s=c3(a.cape),c=c3(a.skin),l=c3(a.helmet),u=c3(a.plume),d=n?.id||``,f=d===`sunshangxiang`,p=d===`huangzhong`||d===`huangzhong_boss`||d===`zhangjiao`,m=d===`zhangfei`||d===`lvbu`||d===`huaxiong`||d===`weiyan`||d===`dianwei`||d===`xuchu`,h=n?.weaponType===`fan`,g=i.createRadialGradient(80,62,12,80,84,96);if(g.addColorStop(0,s),g.addColorStop(.55,`#2b1b15`),g.addColorStop(1,`#120c09`),i.fillStyle=g,i.fillRect(0,0,160,160),i.strokeStyle=`rgba(235, 194, 92, 0.35)`,i.lineWidth=3,i.beginPath(),i.arc(80,74,58,0,Math.PI*2),i.stroke(),!n)i.fillStyle=`#9c261f`,i.beginPath(),i.roundRect(38,38,84,84,10),i.fill(),i.strokeStyle=`#ebc25c`,i.lineWidth=4,i.stroke(),i.fillStyle=`#fff5dc`,i.font=`bold 46px "Noto Serif TC", serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(t.slice(0,1)||`史`,80,82);else{i.fillStyle=s,i.beginPath(),i.moveTo(18,160),i.quadraticCurveTo(32,108,80,106),i.quadraticCurveTo(128,108,142,160),i.closePath(),i.fill(),i.fillStyle=o,i.beginPath(),i.moveTo(24,160),i.quadraticCurveTo(36,114,80,112),i.quadraticCurveTo(124,114,136,160),i.closePath(),i.fill(),i.strokeStyle=`#ebc25c`,i.lineWidth=4,i.beginPath(),i.moveTo(36,130),i.quadraticCurveTo(80,108,124,130),i.stroke(),i.fillStyle=c,i.fillRect(70,96,20,22),i.fillStyle=p?`#dde2e8`:`#181416`,i.beginPath(),i.ellipse(80,72,34,38,0,0,Math.PI*2),i.fill(),i.fillStyle=c,i.beginPath(),i.ellipse(80,74,26,31,0,0,Math.PI*2),i.fill();let e=(e,t)=>{i.fillStyle=`#fff9f0`,i.beginPath(),i.ellipse(e,73,7,f?4.2:3.4,t*-.1,0,Math.PI*2),i.fill(),i.fillStyle=`#1b1412`,i.beginPath(),i.arc(e,73,2.8,0,Math.PI*2),i.fill(),i.fillStyle=`#ffffff`,i.beginPath(),i.arc(e-1,72,1,0,Math.PI*2),i.fill(),i.strokeStyle=p?`#e0e6ed`:`#181310`,i.lineWidth=m?3.5:2.5,i.beginPath(),i.moveTo(e-t*9,m?66:64),i.lineTo(e+t*8,m?60:62),i.stroke()};e(68,-1),e(92,1),i.strokeStyle=`rgba(80, 45, 30, 0.45)`,i.lineWidth=1.6,i.beginPath(),i.moveTo(80,74),i.lineTo(79,85),i.stroke(),i.strokeStyle=f?`#c43e3e`:`#7a4534`,i.lineWidth=f?2.6:2,i.beginPath(),i.moveTo(73,93),i.quadraticCurveTo(80,m?90:95,87,93),i.stroke(),a.beard&&(i.fillStyle=p?`#dde2e8`:`#181416`,i.beginPath(),i.moveTo(58,92),i.quadraticCurveTo(80,d===`guanyu`?148:124,102,92),i.quadraticCurveTo(80,104,58,92),i.fill()),i.fillStyle=l,h?(i.beginPath(),i.roundRect(56,22,48,30,6),i.fill(),i.fillStyle=`#ebc25c`,i.fillRect(54,46,52,6)):(i.beginPath(),i.arc(80,56,30,Math.PI,0),i.fill(),i.strokeStyle=`#ebc25c`,i.lineWidth=3.5,i.beginPath(),i.moveTo(50,54),i.quadraticCurveTo(80,46,110,54),i.stroke(),i.strokeStyle=u,i.lineWidth=5,d===`lvbu`?(i.beginPath(),i.moveTo(74,28),i.quadraticCurveTo(38,6,16,46),i.moveTo(86,28),i.quadraticCurveTo(122,6,144,46)):(i.beginPath(),i.moveTo(80,26),i.quadraticCurveTo(96,10,116,28)),i.stroke())}i.strokeStyle=`#e1b860`,i.lineWidth=5,i.strokeRect(2.5,2.5,155,155);let _=r.toDataURL(`image/png`);return s3.set(t,_),_}var u3=class{constructor(e,t,n,r){this.state=e,this.scene3d=t,this.battle=n,this.handlers=r,this.el={titleScreen:document.getElementById(`title-screen`),btnNewGame:document.getElementById(`btn-new-game`),btnContinue:document.getElementById(`btn-continue-game`),overworldHud:document.getElementById(`overworld-hud`),townHud:document.getElementById(`town-hud`),battleHud:document.getElementById(`battle-hud`),battleTop:document.querySelector(`.battle-top`),battleBottom:document.querySelector(`.battle-bottom`),duelHud:document.getElementById(`duel-hud`),duelEPortrait:document.getElementById(`duel-e-portrait`),duelEName:document.getElementById(`duel-e-name`),duelEStr:document.getElementById(`duel-e-str`),duelEHp:document.getElementById(`duel-e-hp`),duelETroops:document.getElementById(`duel-e-troops`),duelPPortrait:document.getElementById(`duel-p-portrait`),duelPName:document.getElementById(`duel-p-name`),duelPStr:document.getElementById(`duel-p-str`),duelPHp:document.getElementById(`duel-p-hp`),duelPTroops:document.getElementById(`duel-p-troops`),duelRoundBadge:document.getElementById(`duel-round-badge`),duelLog:document.getElementById(`duel-log`),duelMomentumFill:document.getElementById(`duel-momentum-fill`),duelMomentumTxt:document.getElementById(`duel-momentum-txt`),dcmdHeavy:document.getElementById(`dcmd-heavy`),dcmdBreak:document.getElementById(`dcmd-break`),dcmdParry:document.getElementById(`dcmd-parry`),dcmdFinisher:document.getElementById(`dcmd-finisher`),touchControls:document.getElementById(`touch-controls`),btnTouchAction:document.getElementById(`btn-touch-action`),musouCutin:document.getElementById(`musou-cutin`),musouCutinImg:document.getElementById(`musou-cutin-img`),musouCutinHero:document.getElementById(`musou-cutin-hero`),musouCutinArt:document.getElementById(`musou-cutin-art`),chapterCinematic:document.getElementById(`chapter-cinematic`),cinematicYear:document.getElementById(`cinematic-year`),cinematicTitle:document.getElementById(`cinematic-title`),cinematicSub:document.getElementById(`cinematic-sub`),dialogueOverlay:document.getElementById(`dialogue-overlay`),dialoguePortrait:document.getElementById(`dialogue-portrait`),dialogueSpeaker:document.getElementById(`dialogue-speaker`),dialogueProgress:document.getElementById(`dialogue-progress`),dialogueText:document.getElementById(`dialogue-text`),btnDialogueNext:document.getElementById(`btn-dialogue-next`),modalOverlay:document.getElementById(`modal-overlay`),modalTitle:document.getElementById(`modal-title`),modalSubtitle:document.getElementById(`modal-subtitle`),modalTabs:document.getElementById(`modal-tabs`),modalBody:document.getElementById(`modal-body`),btnModalClose:document.getElementById(`btn-modal-close`),popupLayer:document.getElementById(`popup-layer`),toast:document.getElementById(`toast-banner`),endingScreen:document.getElementById(`ending-screen`),endingSummary:document.getElementById(`ending-summary`),endingStats:document.getElementById(`ending-stats`),chapterBadge:document.getElementById(`hud-chapter-badge`),chapterTitle:document.getElementById(`hud-chapter-title`),chapterYear:document.getElementById(`hud-chapter-year`),objective:document.getElementById(`hud-objective`),level:document.getElementById(`hud-level`),gold:document.getElementById(`hud-gold`),sp:document.getElementById(`hud-sp`),territory:document.getElementById(`hud-territory`),expBar:document.getElementById(`hud-exp-bar`),tactician:document.getElementById(`hud-tactician`),formation:document.getElementById(`hud-formation`),regionName:document.getElementById(`hud-region-name`),minimapPanel:document.getElementById(`minimap-panel`),minimapCanvas:document.getElementById(`minimap-canvas`),partyStrip:document.getElementById(`overworld-party-strip`),locPrompt:document.getElementById(`location-prompt`),locPromptName:document.getElementById(`loc-prompt-name`),locPromptDesc:document.getElementById(`loc-prompt-desc`),btnEnterLoc:document.getElementById(`btn-enter-location`),mobChapterBadge:document.getElementById(`mob-chapter-badge`),mobStatsText:document.getElementById(`mob-stats-text`),mobObjectivePill:document.getElementById(`mob-objective-pill`),townHudName:document.getElementById(`town-hud-name`),townHudMeta:document.getElementById(`town-hud-meta`),townPrompt:document.getElementById(`town-interact-prompt`),townPromptLabel:document.getElementById(`town-prompt-label`),townPromptSub:document.getElementById(`town-prompt-sub`),btnTownInteract:document.getElementById(`btn-town-interact`),battleTitle:document.getElementById(`battle-title`),battleEnvBadge:document.getElementById(`battle-env-badge`),battleEnemyBar:document.getElementById(`battle-enemy-bar`),battlePartyList:document.getElementById(`battle-party-list`),battleSpReadout:document.getElementById(`battle-sp-readout`),battleFormReadout:document.getElementById(`battle-form-readout`),battleLog:document.getElementById(`battle-log`),battleActorPrompt:document.getElementById(`battle-actor-prompt`),battleCmdMain:document.getElementById(`battle-commands-main`),battleSubmenu:document.getElementById(`battle-submenu`),bcmdAttack:document.getElementById(`bcmd-attack`),bcmdMusou:document.getElementById(`bcmd-musou`),bcmdStratagem:document.getElementById(`bcmd-stratagem`),bcmdItem:document.getElementById(`bcmd-item`),bcmdDuel:document.getElementById(`bcmd-duel`),bcmdSiege:document.getElementById(`bcmd-siege`),bcmdDefend:document.getElementById(`bcmd-defend`),bcmdAuto:document.getElementById(`bcmd-auto`),bcmdRetreat:document.getElementById(`bcmd-retreat`)},this.dialogueQueue=[],this.dialogueIndex=0,this.dialogueResolve=null,this.nearbyLocation=null,this.nearbyTownInteractable=null,this.minimapBaseCanvas=null,this.worldMapBaseCanvas=null,this.battleTargetingMode=null,this.toastTimer=null,this._prebakeMinimapTerrain(),this._bindEvents(),this._updateTouchControlsVisibility(),window.addEventListener(`resize`,()=>this._updateTouchControlsVisibility())}_isTouchOrMobile(){return window.innerWidth<=900||`ontouchstart`in window&&navigator.maxTouchPoints>0}_updateTouchControlsVisibility(){let e=this._isTouchOrMobile()&&!this.isOverlayBlockingMovement()&&(this.scene3d.mode===`overworld`||this.scene3d.mode===`town`);this.el.touchControls.classList.toggle(`hidden`,!e)}_bindEvents(){this.state.hasSave()&&this.el.btnContinue.classList.remove(`hidden`),this.el.btnNewGame.addEventListener(`click`,()=>{Z.sfx(`click`),this.handlers.onStartNew()}),this.el.btnContinue.addEventListener(`click`,()=>{Z.sfx(`click`),this.handlers.onContinue()});let e=()=>{let e=Z.toggleMute(),t=e?`靜`:`音`;document.getElementById(`btn-mute`).textContent=t,document.getElementById(`btn-mob-mute`).textContent=t,this.showToast(e?`已靜音`:`音效已開啟`)},t=()=>{Z.sfx(`click`),this.state.save(),this.showToast(`軍情進度已儲存！`)},n=()=>{Z.sfx(`click`);let e=this.scene3d.overworldZoom>1.35?1:1.78;this.scene3d.setOverworldZoom(e);let t=e>1.35?`近`:`遠`,n=document.getElementById(`btn-zoom-toggle`),r=document.getElementById(`btn-mob-zoom`);n&&(n.textContent=t),r&&(r.textContent=t),this.showToast(e>1.35?`切換至廣域鳥瞰視角（可用滾輪微調）`:`切換至近景行軍視角`)};document.getElementById(`btn-mute`).addEventListener(`click`,e),document.getElementById(`btn-mob-mute`).addEventListener(`click`,e),document.getElementById(`btn-quick-save`).addEventListener(`click`,t),document.getElementById(`btn-mob-save`).addEventListener(`click`,t),document.getElementById(`btn-zoom-toggle`)?.addEventListener(`click`,n),document.getElementById(`btn-mob-zoom`)?.addEventListener(`click`,n),document.getElementById(`btn-mob-map`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openWorldMapModal()}),document.getElementById(`btn-open-worldmap`)?.addEventListener(`click`,()=>{Z.sfx(`click`),this.openWorldMapModal()}),this.el.btnEnterLoc.addEventListener(`click`,()=>{this.nearbyLocation&&(Z.sfx(`click`),this.handlers.onEnterLocation(this.nearbyLocation))}),document.getElementById(`btn-town-exit`).addEventListener(`click`,()=>{Z.sfx(`click`),this.handlers.onExitTown()}),document.getElementById(`btn-town-party`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openPartyModal()}),this.el.btnTownInteract.addEventListener(`click`,()=>{this.nearbyTownInteractable&&(Z.sfx(`click`),this.handlers.onTownInteract(this.nearbyTownInteractable))}),document.querySelectorAll(`[data-town-walk]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`),this.handlers.onTownQuickWalk(e.dataset.townWalk)})}),this.el.btnTouchAction.addEventListener(`click`,()=>{Z.sfx(`click`),this.scene3d.mode===`town`&&this.nearbyTownInteractable?this.handlers.onTownInteract(this.nearbyTownInteractable):this.scene3d.mode===`overworld`&&this.nearbyLocation&&this.handlers.onEnterLocation(this.nearbyLocation)}),document.getElementById(`btn-menu-worldmap`)?.addEventListener(`click`,()=>{Z.sfx(`click`),this.openWorldMapModal()}),document.getElementById(`btn-menu-party`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openPartyModal()}),document.getElementById(`btn-menu-tactics`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openTacticsModal()}),document.getElementById(`btn-menu-items`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openItemsModal()}),document.getElementById(`btn-menu-travel`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openFastTravelModal()}),document.getElementById(`btn-menu-chronicle`).addEventListener(`click`,()=>{Z.sfx(`click`),this.openChronicleModal()}),this.el.btnModalClose.addEventListener(`click`,()=>{Z.sfx(`click`),this.closeModal()}),this.el.modalOverlay.addEventListener(`click`,e=>{e.target===this.el.modalOverlay&&this.closeModal()}),this.el.btnDialogueNext.addEventListener(`click`,()=>this.advanceDialogue()),this.el.bcmdAttack.addEventListener(`click`,()=>{Z.sfx(`click`),this._beginBattleTargetPick({type:`attack`})}),this.el.bcmdMusou.addEventListener(`click`,()=>{let e=this.battle.getSelectingUnit();!e||e.musou<100||(Z.sfx(`crit`),p2(e.id).target===`all_enemies`?(this.battleTargetingMode=null,this.battle.submitCommand({type:`musou`})):this._beginBattleTargetPick({type:`musou`}))}),this.el.bcmdStratagem.addEventListener(`click`,()=>{Z.sfx(`click`),this._showBattleStratagemMenu()}),this.el.bcmdItem.addEventListener(`click`,()=>{Z.sfx(`click`),this._showBattleItemMenu()}),this.el.bcmdDuel?.addEventListener(`click`,()=>{this.battle.canStartDuel()&&(Z.sfx(`crit`),this.battleTargetingMode=null,this.battle.startDuel())}),this.el.bcmdSiege?.addEventListener(`click`,()=>{this.battle.canUseSiege()&&(Z.sfx(`crit`),this.battleTargetingMode=null,this.battle.triggerSiegeStrike())}),this.el.bcmdDefend.addEventListener(`click`,()=>{Z.sfx(`click`),this.battleTargetingMode=null,this.battle.submitCommand({type:`defend`})}),this.el.bcmdAuto.addEventListener(`click`,()=>{Z.sfx(`click`),this.battleTargetingMode=null,this.battle.triggerAutoAttack(!this.battle.autoAttack)}),this.el.bcmdRetreat.addEventListener(`click`,()=>{Z.sfx(`click`),this.battleTargetingMode=null,this.battle.submitCommand({type:`retreat`})}),this.el.dcmdHeavy?.addEventListener(`click`,()=>this.battle.resolveDuelRound(`heavy`)),this.el.dcmdBreak?.addEventListener(`click`,()=>this.battle.resolveDuelRound(`break`)),this.el.dcmdParry?.addEventListener(`click`,()=>this.battle.resolveDuelRound(`parry`)),this.el.dcmdFinisher?.addEventListener(`click`,()=>this.battle.resolveDuelRound(`finisher`)),document.getElementById(`btn-continue-free`).addEventListener(`click`,()=>{Z.sfx(`click`),this.el.endingScreen.classList.add(`hidden`),this.showOverworldHUD(),Z.playBGM(`overworld`)}),document.getElementById(`btn-restart-campaign`).addEventListener(`click`,()=>{Z.sfx(`click`),this.el.endingScreen.classList.add(`hidden`),this.handlers.onStartNew()}),this.el.minimapCanvas.addEventListener(`click`,()=>{Z.sfx(`click`),this.el.minimapPanel.classList.remove(`mobile-open`),this.openWorldMapModal()})}isModalOpen(){return!this.el.modalOverlay.classList.contains(`hidden`)}isDialogueOpen(){return!this.el.dialogueOverlay.classList.contains(`hidden`)}isTitleOpen(){return!this.el.titleScreen.classList.contains(`hidden`)}isOverlayBlockingMovement(){return this.isTitleOpen()||this.isModalOpen()||this.isDialogueOpen()||!this.el.endingScreen.classList.contains(`hidden`)||this.battle.active}showToast(e){this.el.toast.textContent=e,this.el.toast.classList.remove(`hidden`),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.el.toast.classList.add(`hidden`)},2600)}showOverworldHUD(){this.el.titleScreen.classList.add(`hidden`),this.el.battleHud.classList.add(`hidden`),this.el.townHud.classList.add(`hidden`),this.el.overworldHud.classList.remove(`hidden`),this.refreshOverworldHUD(),this._updateTouchControlsVisibility()}showTownHUD(e){this.el.titleScreen.classList.add(`hidden`),this.el.overworldHud.classList.add(`hidden`),this.el.battleHud.classList.add(`hidden`),this.el.townHud.classList.remove(`hidden`),this.refreshTownHUD(e),this._updateTouchControlsVisibility()}refreshTownHUD(e){if(!e)return;let t=+!!this.state.openedChests?.[`${e.id}_1`],n=+!!this.state.openedChests?.[`${e.id}_2`];this.el.townHudName.textContent=`${e.name}（${e.region}）`,this.el.townHudMeta.textContent=`軍餉 ${this.state.gold} 金 ｜ 城中寶箱 ${t+n}/2`}updateTownInteractable(e){if(this.nearbyTownInteractable=e,!e){this.el.townPrompt.classList.add(`hidden`),this.el.btnTouchAction.classList.add(`hidden`);return}this.el.townPromptLabel.textContent=e.label,this.el.townPromptSub.textContent=e.sublabel||``;let t=e.type===`exit`?`出城`:e.type===`chest`?`開箱`:e.type===`chat`?`交談`:`進入`;this.el.btnTownInteract.textContent=`${t} [Enter]`,this.el.townPrompt.classList.remove(`hidden`),this.el.btnTouchAction.textContent=t,this.el.btnTouchAction.classList.remove(`hidden`)}showBattleHUD(){this.el.overworldHud.classList.add(`hidden`),this.el.townHud.classList.add(`hidden`),this.el.touchControls.classList.add(`hidden`),this.closeModal(),this.el.battleHud.classList.remove(`hidden`),this.battleTargetingMode=null,this.refreshBattleHUD()}refreshOverworldHUD(){let e=this.state.getCurrentChapterData(),t=this.state.getUnificationProgress(),n=this.state.getTactician(),r=this.state.getFormation(),i=this.state.unified?`一統`:`第${e.chapter}章`;this.el.chapterBadge.textContent=i,this.el.chapterTitle.textContent=this.state.unified?`炎漢中興・九州一統`:e.title.replace(/^第.章：/,``),this.el.chapterYear.textContent=e.year;let a=this.state.unified?`四海已定！可自由漫遊神州大地與 3D 城鎮。`:e.objective;this.el.objective.textContent=a,this.el.mobChapterBadge.textContent=i,this.el.mobStatsText.textContent=`Lv.${this.state.level} · ${this.state.gold}金 · SP${this.state.sp}`,this.el.mobObjectivePill.textContent=a,this.el.level.textContent=`Lv.${this.state.level}`,this.el.gold.textContent=`${this.state.gold} 金`,this.el.sp.textContent=`${this.state.sp}/${this.state.maxSp}`,this.el.territory.textContent=`${t.owned}/${t.total}`;let o=Math.min(100,this.state.exp/this.state.calcExpToNext()*100);this.el.expBar.style.width=`${o}%`,this.el.tactician.textContent=n?n.name:`無`,this.el.formation.textContent=r.name;let s=this.state.getActiveParty();this.el.partyStrip.innerHTML=s.map(e=>{let t=Math.max(0,Math.min(100,e.troops/e.maxTroops*100));return`
          <div class="mini-gen-card">
            <div class="mini-gen-top">
              <span class="mini-gen-name">${e.name}</span>
              <span class="mini-gen-troops">${e.troops}/${e.maxTroops}</span>
            </div>
            <div class="hp-bar"><div class="hp-bar-fill ${t<30?`low`:``}" style="width:${t}%"></div></div>
          </div>
        `}).join(``),this.drawMinimap()}updateNearbyLocation(e){if(this.nearbyLocation=e,!e){this.el.locPrompt.classList.add(`hidden`),this.scene3d.mode===`overworld`&&this.el.btnTouchAction.classList.add(`hidden`);return}let t=this.state.cityOwners[e.id],n=t===`shu`,r=e.type===`shrine`,i=this.state.getNextTargetLocationId();this.el.regionName.textContent=`${e.region}・${e.name}`,this.el.locPromptName.textContent=e.name,this.el.locPromptDesc.textContent=n?`進入 3D 實景城鎮漫步（客棧／武防／藥鋪／編所／寶箱）`:r?e.desc:`${(ey[t]||ey.neutral).name} 據守${e.id===i?` ★ 主線戰役`:``}`;let a=n?`進城漫步`:r?`拜訪`:`攻城出戰`;this.el.btnEnterLoc.textContent=`${a} [Enter]`,this.el.locPrompt.classList.remove(`hidden`),this.scene3d.mode===`overworld`&&(this.el.btnTouchAction.textContent=n?`進城`:r?`拜訪`:`攻城`,this.el.btnTouchAction.classList.remove(`hidden`))}_bakeTerrainCanvas(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=r.createImageData(e,t),a={water:[20,62,86],river:[44,134,170],plain:[96,142,74],forest:[58,108,54],road:[188,162,118],mountain:[108,99,88]};for(let n=0;n<t;n++){let r=Tv.minZ+n/t*(Tv.maxZ-Tv.minZ);for(let t=0;t<e;t++){let o=a[cy(Tv.minX+t/e*(Tv.maxX-Tv.minX),r)]||a.plain,s=(n*e+t)*4;i.data[s]=o[0],i.data[s+1]=o[1],i.data[s+2]=o[2],i.data[s+3]=255}}return r.putImageData(i,0,0),n}_prebakeMinimapTerrain(){this.minimapBaseCanvas=this._bakeTerrainCanvas(256,204)}drawMinimap(){let e=this.el.minimapCanvas,t=e.getContext(`2d`),n=e.width,r=e.height;t.drawImage(this.minimapBaseCanvas,0,0,n,r);let i=(e,t)=>({px:(e-Tv.minX)/(Tv.maxX-Tv.minX)*n,py:(t-Tv.minZ)/(Tv.maxZ-Tv.minZ)*r}),a=this.state.getNextTargetLocationId();for(let e of ty){let{px:n,py:r}=i(e.x,e.z),o=(ey[this.state.cityOwners[e.id]]||ey.neutral).hex;e.id===a&&(t.strokeStyle=`#facc15`,t.lineWidth=2.2,t.beginPath(),t.arc(n,r,7.5,0,Math.PI*2),t.stroke()),t.fillStyle=o,t.beginPath(),t.arc(n,r,e.type===`capital`?4.8:3.6,0,Math.PI*2),t.fill(),t.strokeStyle=`#fff5e0`,t.lineWidth=1.2,t.stroke()}let o=i(this.state.playerPos.x,this.state.playerPos.z);t.fillStyle=`#ffffff`,t.beginPath(),t.arc(o.px,o.py,4.2,0,Math.PI*2),t.fill(),t.strokeStyle=`#14100d`,t.lineWidth=1.6,t.stroke()}playDialogue(e){return!e||e.length===0?Promise.resolve():(this.dialogueQueue=e,this.dialogueIndex=0,this.el.dialogueOverlay.classList.remove(`hidden`),this._updateTouchControlsVisibility(),this._renderDialogueLine(),new Promise(e=>{this.dialogueResolve=e}))}_renderDialogueLine(){let e=this.dialogueQueue[this.dialogueIndex];if(!e)return;let t=e.speaker||`旁白`;this.el.dialogueSpeaker.textContent=t,this.el.dialogueProgress.textContent=`${this.dialogueIndex+1} / ${this.dialogueQueue.length}`,this.el.dialogueText.textContent=e.text,this.el.dialoguePortrait&&(this.el.dialoguePortrait.src=l3(t))}showMusouCutIn(e,t,n){if(!this.el.musouCutin)return;this.el.musouCutinImg.src=l3(e||t),this.el.musouCutinHero.textContent=`${t}・無雙亂舞`,this.el.musouCutinArt.textContent=n,this.el.musouCutin.classList.remove(`hidden`);let r=this.el.musouCutin.firstElementChild;r&&(r.style.animation=`none`,r.offsetWidth,r.style.animation=``),clearTimeout(this._cutinTimer),this._cutinTimer=setTimeout(()=>{this.el.musouCutin.classList.add(`hidden`)},1360)}playChapterCinematic(e){return!e||!this.el.chapterCinematic?Promise.resolve():(this.el.cinematicYear.textContent=e.year,this.el.cinematicTitle.textContent=e.title,this.el.cinematicSub.textContent=e.subtitle,this.el.chapterCinematic.classList.remove(`hidden`),this.el.chapterCinematic.style.animation=`none`,this.el.chapterCinematic.offsetWidth,this.el.chapterCinematic.style.animation=``,Z.sfx(`levelup`),new Promise(e=>{let t=()=>{this.el.chapterCinematic.classList.add(`hidden`),this.el.chapterCinematic.removeEventListener(`click`,t),clearTimeout(n),e()};this.el.chapterCinematic.addEventListener(`click`,t);let n=setTimeout(t,2350)}))}advanceDialogue(){if(this.isDialogueOpen()){if(Z.sfx(`click`),this.dialogueIndex++,this.dialogueIndex>=this.dialogueQueue.length){this.el.dialogueOverlay.classList.add(`hidden`),this._updateTouchControlsVisibility();let e=this.dialogueResolve;this.dialogueResolve=null,e&&e()}else this._renderDialogueLine()}}setBattleLog(e){this.el.battleLog.textContent=e}spawnBattlePopup(e,t,n=`dmg`){let r=this.scene3d.projectBattleUnit(e),i=document.createElement(`div`);i.className=`float-popup ${n}`,i.textContent=t,i.style.left=`${r.x}px`,i.style.top=`${r.y}px`,this.el.popupLayer.appendChild(i),setTimeout(()=>i.remove(),1100)}refreshBattleHUD(){let e={plains:`平原會戰`,forest:`密林火攻`,pass:`關隘攻堅`,city:`城下決戰`,chibi:`赤壁火水戰`,palace:`皇城決戰`};this.el.battleTitle.textContent=this.battle.title,this.el.battleEnvBadge.textContent=e[this.battle.env]||`野戰`,this.el.battleSpReadout.textContent=`SP: ${this.state.sp}/${this.state.maxSp}`,this.el.battleFormReadout.textContent=this.state.getFormation().name;let t=this.battleTargetingMode&&(this.battleTargetingMode.type===`attack`||this.battleTargetingMode.type===`musou`||this.battleTargetingMode.targetSide===`enemy`);this.el.battleEnemyBar.innerHTML=this.battle.enemyUnits.map(e=>{let n=Math.max(0,Math.min(100,e.troops/e.maxTroops*100)),r=e.troops<=0;return`
          <div class="enemy-card ${r?`dead`:``} ${t&&!r?`targetable`:``}" data-enemy-uid="${e.uid}">
            <div class="enemy-card-head">
              <span>${e.name}${e.confused>0?`(亂)`:``}</span>
              ${e.isBoss?`<span class="boss-tag">大將</span>`:``}
            </div>
            <div class="hp-bar"><div class="hp-bar-fill enemy" style="width:${n}%"></div></div>
            <div class="enemy-troop-txt">兵力 ${e.troops}/${e.maxTroops}</div>
          </div>
        `}).join(``),this.el.battleEnemyBar.querySelectorAll(`.enemy-card:not(.dead)`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.enemyUid;if(this.battleTargetingMode&&t){Z.sfx(`click`);let e=this.battleTargetingMode;this.battleTargetingMode=null,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.battle.submitCommand({...e,targetUid:n})}else this.battle.phase===`selecting`&&!this.battle.autoAttack&&(Z.sfx(`click`),this.battle.submitCommand({type:`attack`,targetUid:n}))})});let n=this.battle.getSelectingUnit();this.el.battlePartyList.innerHTML=this.battle.playerUnits.map(e=>{let t=Math.max(0,Math.min(100,e.troops/e.maxTroops*100)),r=Math.max(0,Math.min(100,e.musou||0));return`
          <div class="bp-row ${n&&n.uid===e.uid?`active-turn`:``} ${e.troops<=0?`dead`:``}">
            <span class="bp-name">${e.name}${e.confused>0?`(亂)`:``}</span>
            <div>
              <div class="hp-bar"><div class="hp-bar-fill ${t<30?`low`:``}" style="width:${t}%"></div></div>
              <div class="musou-bar"><div class="musou-bar-fill ${r>=100?`full`:``}" style="width:${r}%"></div></div>
            </div>
            <span class="bp-troops">${e.troops}/${e.maxTroops}</span>
          </div>
        `}).join(``),this.el.bcmdAuto.classList.toggle(`active`,this.battle.autoAttack),this.el.bcmdAuto.textContent=this.battle.autoAttack?`停總攻`:`總攻擊`;let r=this.battle.phase===`selecting`&&!this.battle.autoAttack;if([this.el.bcmdAttack,this.el.bcmdStratagem,this.el.bcmdItem,this.el.bcmdDefend,this.el.bcmdRetreat].forEach(e=>e.disabled=!r),this.el.bcmdDuel){let e=this.battle.canStartDuel();this.el.bcmdDuel.disabled=!e,this.el.bcmdDuel.textContent=this.battle.duelUsed?`已單挑`:`一騎討`}if(this.el.bcmdSiege){let e=this.battle.canUseSiege(),t=this.state.equippedSiegeId?x4[this.state.equippedSiegeId]:null;this.el.bcmdSiege.disabled=!e,this.el.bcmdSiege.textContent=t?this.battle.siegeUsed?`重器已發`:t.name.slice(0,4):`無攻城器`}if(n){let e=Math.floor(n.musou||0),t=p2(n.id),i=r&&e>=100;this.el.bcmdMusou.disabled=!i,this.el.bcmdMusou.classList.toggle(`ready`,i),this.el.bcmdMusou.textContent=i?`★ ${t.name.slice(0,4)}`:`無雙 (${e}%)`}else this.el.bcmdMusou.disabled=!0,this.el.bcmdMusou.classList.remove(`ready`);this.battle.autoAttack?(this.el.battleActorPrompt.textContent=`★ 全軍總攻擊進行中（集滿無雙將自動施放奧義！）`,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`)):n&&!this.battleTargetingMode?(this.el.battleActorPrompt.textContent=`輪到【${n.name}】下令（點敵將快攻／可發起一騎討）`,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`)):n||(this.el.battleActorPrompt.textContent=this.battle.phase===`duel`?`陣前一騎討進行中！`:`武將交鋒中……`,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`))}updateDuelHUD(e){if(!this.el.duelHud)return;if(!e){this.el.duelHud.classList.add(`hidden`),this.el.battleTop?.classList.remove(`hidden`),this.el.battleBottom?.classList.remove(`hidden`);return}this.el.battleTop?.classList.add(`hidden`),this.el.battleBottom?.classList.add(`hidden`),this.el.duelHud.classList.remove(`hidden`);let{player:t,enemy:n}=e;this.el.duelEPortrait.src=l3(n.id||n.name),this.el.duelEName.textContent=n.name,this.el.duelEStr.textContent=`武 ${n.str}`,this.el.duelEHp.style.width=`${Math.max(0,Math.min(100,n.troops/n.maxTroops*100))}%`,this.el.duelETroops.textContent=`${n.troops} / ${n.maxTroops}`,this.el.duelPPortrait.src=l3(t.id||t.name),this.el.duelPName.textContent=t.name,this.el.duelPStr.textContent=`武 ${t.str}`,this.el.duelPHp.style.width=`${Math.max(0,Math.min(100,t.troops/t.maxTroops*100))}%`,this.el.duelPTroops.textContent=`${t.troops} / ${t.maxTroops}`,this.el.duelRoundBadge.textContent=`第 ${Math.min(e.round,e.maxRounds)} / ${e.maxRounds} 合`,this.el.duelLog.textContent=e.lastMsg||``;let r=Math.floor(e.pMomentum||0);this.el.duelMomentumFill.style.width=`${r}%`,this.el.duelMomentumTxt.textContent=`${r}%`;let i=e.finished||this.battle._duelResolving;this.el.dcmdHeavy.disabled=i,this.el.dcmdBreak.disabled=i,this.el.dcmdParry.disabled=i;let a=!i&&r>=100;this.el.dcmdFinisher.disabled=!a,this.el.dcmdFinisher.classList.toggle(`ready`,a)}_beginBattleTargetPick(e){this.battleTargetingMode={...e,targetSide:`enemy`},this.el.battleActorPrompt.textContent=e.type===`musou`?`請選擇無雙奧義目標：`:`請選擇要攻擊的敵將：`,this.el.battleCmdMain.classList.add(`hidden`),this.el.battleSubmenu.classList.remove(`hidden`);let t=this.battle.enemyUnits.filter(e=>e.troops>0);this.el.battleSubmenu.innerHTML=t.map(e=>`
        <button class="sub-choice-row" data-pick-uid="${e.uid}">
          <span><strong>${e.name}</strong>${e.isBoss?` [大將]`:``}</span>
          <span>兵力 ${e.troops}/${e.maxTroops}</span>
        </button>`).join(``)+`<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`,this._wireSubmenuPickers(),this.refreshBattleHUD()}_showBattleStratagemMenu(){let e=this.state.getTactician(),t=T4(e?this.state.getEffectiveInt(e):60,this.state.level);this.el.battleActorPrompt.textContent=`選擇軍師策略（SP: ${this.state.sp}/${this.state.maxSp}）：`,this.el.battleCmdMain.classList.add(`hidden`),this.el.battleSubmenu.classList.remove(`hidden`),this.el.battleSubmenu.innerHTML=t.map(e=>`
        <button class="sub-choice-row" data-skill-id="${e.id}" ${this.state.sp<e.spCost?`disabled`:``}>
          <span><strong>${e.name}</strong> — <small>${e.desc}</small></span>
          <span>${e.spCost} SP</span>
        </button>`).join(``)+`<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`,this.el.battleSubmenu.querySelectorAll(`[data-skill-id]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`);let n=e.dataset.skillId,r=t.find(e=>e.id===n);r.target===`all_enemies`||r.target===`all_allies`?(this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.battle.submitCommand({type:`stratagem`,skillId:n})):r.target===`single_ally`?this._pickBattleAllyTarget({type:`stratagem`,skillId:n}):this._beginBattleTargetPick({type:`stratagem`,skillId:n})})}),this.el.battleSubmenu.querySelector(`[data-cancel]`)?.addEventListener(`click`,()=>{this.battleTargetingMode=null,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.refreshBattleHUD()})}_showBattleItemMenu(){let e=Object.values(b4).filter(e=>e.type!==`camp`&&e.type!==`persuade`&&(this.state.inventory[e.id]||0)>0);this.el.battleActorPrompt.textContent=`選擇戰鬥道具：`,this.el.battleCmdMain.classList.add(`hidden`),this.el.battleSubmenu.classList.remove(`hidden`),e.length===0?this.el.battleSubmenu.innerHTML=`<div class="card-meta">行囊中暫無可用戰鬥丹藥。</div><button class="sub-choice-row" data-cancel="1">← 返回指令</button>`:this.el.battleSubmenu.innerHTML=e.map(e=>`
          <button class="sub-choice-row" data-item-id="${e.id}">
            <span><strong>${e.name}</strong> — <small>${e.desc}</small></span>
            <span>×${this.state.inventory[e.id]}</span>
          </button>`).join(``)+`<button class="sub-choice-row" data-cancel="1">← 返回指令</button>`,this.el.battleSubmenu.querySelectorAll(`[data-item-id]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`);let t=e.dataset.itemId;b4[t].type===`heal_sp`?(this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.battle.submitCommand({type:`item`,itemId:t})):this._pickBattleAllyTarget({type:`item`,itemId:t})})}),this.el.battleSubmenu.querySelector(`[data-cancel]`)?.addEventListener(`click`,()=>{this.battleTargetingMode=null,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.refreshBattleHUD()})}_pickBattleAllyTarget(e){this.el.battleActorPrompt.textContent=`選擇施放對象（我方武將）：`,this.el.battleSubmenu.innerHTML=this.battle.playerUnits.map(e=>`
        <button class="sub-choice-row" data-ally-uid="${e.uid}">
          <span><strong>${e.name}</strong></span>
          <span>兵力 ${e.troops}/${e.maxTroops}</span>
        </button>`).join(``)+`<button class="sub-choice-row" data-cancel="1">← 返回</button>`,this.el.battleSubmenu.querySelectorAll(`[data-ally-uid]`).forEach(t=>{t.addEventListener(`click`,()=>{Z.sfx(`click`),this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.battle.submitCommand({...e,targetUid:t.dataset.allyUid})})}),this.el.battleSubmenu.querySelector(`[data-cancel]`)?.addEventListener(`click`,()=>{this.battleTargetingMode=null,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.refreshBattleHUD()})}_wireSubmenuPickers(){this.el.battleSubmenu.querySelectorAll(`[data-pick-uid]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`);let t=this.battleTargetingMode;this.battleTargetingMode=null,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.battle.submitCommand({...t,targetUid:e.dataset.pickUid})})}),this.el.battleSubmenu.querySelector(`[data-cancel]`)?.addEventListener(`click`,()=>{this.battleTargetingMode=null,this.el.battleSubmenu.classList.add(`hidden`),this.el.battleCmdMain.classList.remove(`hidden`),this.refreshBattleHUD()})}_openModal(e,t,n=null){this.el.modalTitle.textContent=e,this.el.modalSubtitle.textContent=t||``,n&&n.length>0?(this.el.modalTabs.classList.remove(`hidden`),this.el.modalTabs.innerHTML=n.map((e,t)=>`<button class="tab-btn ${t===0?`active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``)):(this.el.modalTabs.classList.add(`hidden`),this.el.modalTabs.innerHTML=``),this.el.modalOverlay.classList.remove(`hidden`),this._updateTouchControlsVisibility()}closeModal(){this.el.modalOverlay.classList.add(`hidden`),this.scene3d.mode===`town`&&this.scene3d.townBuilder.currentLoc?this.refreshTownHUD(this.scene3d.townBuilder.currentLoc):this.refreshOverworldHUD(),this._updateTouchControlsVisibility()}openTownServiceModal(e,t=`hall`){this.state.lastFriendlyCityId=e.id,this._openModal(`${e.name}`,`${e.region}・${e.desc}`,[{id:`hall`,label:`太守府情報`},{id:`inn`,label:`客棧宿屋`},{id:`equip`,label:`武防工坊`},{id:`items`,label:`軍資藥鋪`},{id:`barracks`,label:`編所點將`}]);let n=t=>{this.el.modalTabs.querySelectorAll(`.tab-btn`).forEach(e=>e.classList.toggle(`active`,e.dataset.tab===t)),t===`hall`?this._renderTownHall(e):t===`inn`?this._renderTownInn(e):t===`equip`?this._renderTownEquipShop(e):t===`items`?this._renderTownItemShop(e):t===`barracks`&&this._renderPartyBody()};this.el.modalTabs.querySelectorAll(`.tab-btn`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`),n(e.dataset.tab)})}),n(t)}_renderTownHall(e){let t=this.state.getCurrentChapterData(),n=t3.map(e=>{let t=!!this.state.claimedQuests?.[e.id],n=!t&&e.check(this.state);return`
        <div class="card-box ${n?`highlight`:``}">
          <div class="card-head">
            <span>${e.title}</span>
            ${t?`<span class="tag-badge green">已領賞</span>`:n?`<span class="tag-badge">可領賞！</span>`:`<span class="tag-badge">進行中</span>`}
          </div>
          <div class="card-meta">${e.desc}<br/>賞賜：<strong style="color:#e1b860">${e.rewardLabel}</strong></div>
          ${n?`<button class="btn-imperial btn-jade btn-sm" data-claim-quest="${e.id}">領取賞賜</button>`:``}
        </div>
      `}).join(``);this.el.modalBody.innerHTML=`
      <div class="npc-box">${e.npcQuote}</div>
      <div class="card-box">
        <div class="card-head">
          <span>當前主線目標（${t.title}）</span>
          <span class="tag-badge">${t.year}</span>
        </div>
        <p class="card-meta">${this.state.unified?`天下已定，四海承平！`:t.objective}</p>
        <div class="card-actions">
          <button id="town-save-btn" class="btn-imperial btn-primary btn-sm">紀錄軍情（存檔）</button>
        </div>
      </div>
      <div class="card-head"><span>太守府・支線懸賞榜</span></div>
      <div class="grid-2">${n}</div>
    `,document.getElementById(`town-save-btn`).addEventListener(`click`,()=>{Z.sfx(`click`),this.state.save(),this.showToast(`已於【${e.name}】完成存檔！`)}),this.el.modalBody.querySelectorAll(`[data-claim-quest]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.claimQuest;this.state.claimSideQuest(n)&&(Z.sfx(`levelup`),this.state.save(),this.refreshTownHUD(e),this.showToast(`★ 懸賞任務完成！已領取豐厚神兵與賞賜！`),this._renderTownHall(e))})})}_renderTownInn(e){let t=e.innCost;this.el.modalBody.innerHTML=`
      <div class="card-box">
        <div class="card-head">
          <span>${e.name}・大漢客棧</span>
          <span class="tag-badge">軍餉：${this.state.gold} 金</span>
        </div>
        <p class="card-meta">花費 <strong>${t} 金</strong> 歇息一宿，完全恢復所有武將兵力、復活潰散武將並補滿謀略點 (SP)。</p>
        <div class="card-actions">
          <button id="btn-rest-inn" class="btn-imperial btn-jade" ${this.state.gold<t?`disabled`:``}>
            宿屋休整（${t} 金）
          </button>
        </div>
      </div>
    `,document.getElementById(`btn-rest-inn`).addEventListener(`click`,()=>{this.state.gold<t||(this.state.gold-=t,this.state.fullRestoreParty(),Z.sfx(`heal`),this.refreshTownHUD(e),this.showToast(`全軍兵力與謀略點已完全恢復！`),this._renderTownInn(e))})}_renderTownEquipShop(e){let t=S4(e.shopTier),n=this.state.getActiveParty().map(e=>`<option value="${e.id}">${e.name}（武:${e.str} 智:${e.int}）</option>`).join(``);this.el.modalBody.innerHTML=`
      <div class="card-box">
        <div class="card-head">
          <span>軍餉：${this.state.gold} 金</span>
          <label>裝備武將：
            <select id="shop-target-gen" class="select-inline">${n}</select>
          </label>
        </div>
      </div>
      <div class="card-head"><span>神兵利器（武器）</span></div>
      <div class="grid-2">
        ${t.weapons.map(e=>`
          <div class="card-box">
            <div class="card-head">
              <span>${e.name}</span>
              <span class="tag-badge">${e.price} 金</span>
            </div>
            <div class="card-meta">攻擊 +${e.atk}${e.intBonus?`　智力 +${e.intBonus}`:``}</div>
            <button class="btn-imperial btn-primary btn-sm" data-buy-weapon="${e.id}" ${this.state.gold<e.price?`disabled`:``}>購買並裝備</button>
          </div>`).join(``)}
      </div>
      <div class="card-head"><span>護身戰鎧（防具）</span></div>
      <div class="grid-2">
        ${t.armors.map(e=>`
          <div class="card-box">
            <div class="card-head">
              <span>${e.name}</span>
              <span class="tag-badge">${e.price} 金</span>
            </div>
            <div class="card-meta">防禦 +${e.def}${e.intBonus?`　智力 +${e.intBonus}`:``}</div>
            <button class="btn-imperial btn-secondary btn-sm" data-buy-armor="${e.id}" ${this.state.gold<e.price?`disabled`:``}>購買並裝備</button>
          </div>`).join(``)}
      </div>
      <div class="card-head"><span>攻城重器製造與部署（3D 戰場支援）</span></div>
      <div class="grid-2">
        ${(t.siege||[]).map(e=>{let t=!!this.state.ownedSiege?.[e.id],n=this.state.equippedSiegeId===e.id;return`
              <div class="card-box ${n?`highlight`:``}">
                <div class="card-head">
                  <span>${e.name}</span>
                  ${n?`<span class="tag-badge green">已部署</span>`:t?`<span class="tag-badge">已擁有</span>`:`<span class="tag-badge">${e.price} 金</span>`}
                </div>
                <div class="card-meta">${e.desc}</div>
                ${n?`<button class="btn-imperial btn-jade btn-sm" disabled>戰場部署中</button>`:t?`<button class="btn-imperial btn-primary btn-sm" data-equip-siege="${e.id}">部署出陣</button>`:`<button class="btn-imperial btn-primary btn-sm" data-buy-siege="${e.id}" ${this.state.gold<e.price?`disabled`:``}>打造並部署（${e.price} 金）</button>`}
              </div>`}).join(``)}
      </div>
    `,this.el.modalBody.querySelectorAll(`[data-buy-weapon]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=v4[t.dataset.buyWeapon],r=document.getElementById(`shop-target-gen`).value,i=this.state.roster[r];!n||!i||this.state.gold<n.price||(this.state.gold-=n.price,i.weaponId=n.id,Z.sfx(`click`),this.refreshTownHUD(e),this.showToast(`${i.name} 裝備了【${n.name}】！`),this._renderTownEquipShop(e))})}),this.el.modalBody.querySelectorAll(`[data-buy-armor]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=y4[t.dataset.buyArmor],r=document.getElementById(`shop-target-gen`).value,i=this.state.roster[r];!n||!i||this.state.gold<n.price||(this.state.gold-=n.price,i.armorId=n.id,Z.sfx(`click`),this.refreshTownHUD(e),this.showToast(`${i.name} 穿上了【${n.name}】！`),this._renderTownEquipShop(e))})}),this.el.modalBody.querySelectorAll(`[data-buy-siege]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=x4[t.dataset.buySiege];!n||this.state.gold<n.price||(this.state.gold-=n.price,this.state.ownedSiege=this.state.ownedSiege||{},this.state.ownedSiege[n.id]=!0,this.state.equippedSiegeId=n.id,Z.sfx(`levelup`),this.state.save(),this.refreshTownHUD(e),this.showToast(`★ 成功打造【${n.name}】並部署至 3D 戰場！`),this._renderTownEquipShop(e))})}),this.el.modalBody.querySelectorAll(`[data-equip-siege]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=x4[t.dataset.equipSiege];n&&this.state.ownedSiege?.[n.id]&&(this.state.equippedSiegeId=n.id,Z.sfx(`click`),this.showToast(`已切換戰場攻城重器為【${n.name}】！`),this._renderTownEquipShop(e))})})}_renderTownItemShop(e){let{items:t}=S4(e.shopTier);this.el.modalBody.innerHTML=`
      <div class="card-head"><span>軍資藥鋪（軍餉：${this.state.gold} 金）</span></div>
      <div class="grid-2">
        ${t.map(e=>`
          <div class="card-box">
            <div class="card-head">
              <span>${e.name} <small>(×${this.state.inventory[e.id]||0})</small></span>
              <span class="tag-badge">${e.price} 金</span>
            </div>
            <div class="card-meta">${e.desc}</div>
            <button class="btn-imperial btn-primary btn-sm" data-buy-item="${e.id}" ${this.state.gold<e.price?`disabled`:``}>購買 ×1</button>
          </div>`).join(``)}
      </div>
    `,this.el.modalBody.querySelectorAll(`[data-buy-item]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=b4[t.dataset.buyItem];!n||this.state.gold<n.price||(this.state.gold-=n.price,this.state.inventory[n.id]=(this.state.inventory[n.id]||0)+1,Z.sfx(`click`),this.refreshTownHUD(e),this.showToast(`購入【${n.name}】！`),this._renderTownItemShop(e))})})}openPartyModal(){this._openModal(`隊伍與編所點將`,`最多 5 名武將出陣；每位名將皆擁有專屬三國無雙奧義！`),this._renderPartyBody()}_renderPartyBody(){let e=this.state.getActiveParty(),t=this.state.getReserveGenerals(),n=this.state.tacticianId,r=(t,r)=>{let i=v4[t.weaponId],a=y4[t.armorId],o=function(e){return m2[e]||null}(t.id),s=p2(t.id),c=t.id===n,l=l3(t.id);return`
        <div class="card-box ${r?`highlight`:``}">
          <div class="party-card-top">
            <img class="party-portrait" src="${l}" alt="${t.name}" />
            <div style="flex:1;min-width:0">
              <div class="card-head" style="margin-bottom:2px">
                <span>${t.name}</span>
                ${c?`<span class="tag-badge green">現任軍師</span>`:r?`<span class="tag-badge">出陣中</span>`:``}
              </div>
              <div style="font-size:0.74rem;color:var(--text-muted)">${t.title}</div>
            </div>
          </div>
          <div class="card-meta">
            兵力：<strong>${t.troops}/${t.maxTroops}</strong> ｜ 武:${t.str} 智:${this.state.getEffectiveInt(t)} 速:${t.spd}<br/>
            武：${i?i.name:`無`} ｜ 甲：${a?a.name:`無`} ｜ 騎：${o?o.name:`步戰`}<br/>
            無雙奧義：<strong style="color:#facc15">${s.name}</strong>
          </div>
          <div class="card-actions">
            ${c?``:`<button class="btn-imperial btn-secondary btn-sm" data-set-tact="${t.id}">任命軍師</button>`}
            ${r&&e.length>1?`<button class="btn-imperial btn-secondary btn-sm" data-bench="${t.id}">調入預備</button>`:``}
            ${!r&&e.length<5?`<button class="btn-imperial btn-primary btn-sm" data-deploy="${t.id}">編入出陣</button>`:``}
          </div>
        </div>
      `};this.el.modalBody.innerHTML=`
      <div class="card-head"><span>出陣主力（${e.length} / 5）</span></div>
      <div class="grid-2">${e.map(e=>r(e,!0)).join(``)}</div>
      <div class="card-head"><span>編所預備武將（${t.length} 名）</span></div>
      <div class="grid-2">
        ${t.length>0?t.map(e=>r(e,!1)).join(``):`<div class="card-meta">隨章節推進可招募趙雲、徐庶、諸葛亮、孫尚香、黃忠、魏延、龐統、馬超、姜維等三國名將！</div>`}
      </div>
    `,this.el.modalBody.querySelectorAll(`[data-set-tact]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`),this.state.setTactician(e.dataset.setTact),this.showToast(`已任命【${this.state.roster[e.dataset.setTact].name}】為全軍軍師！`),this.refreshOverworldHUD(),this._renderPartyBody()})}),this.el.modalBody.querySelectorAll(`[data-bench]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`),this.state.removePartyMember(e.dataset.bench),this.handlers.onPartyChanged(),this._renderPartyBody()})}),this.el.modalBody.querySelectorAll(`[data-deploy]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`),this.state.addPartyMember(e.dataset.deploy),this.handlers.onPartyChanged(),this._renderPartyBody()})})}openTacticsModal(){let e=this.state.getTactician(),t=e?this.state.getEffectiveInt(e):60,n=E4(t,this.state.level),r=T4(t,this.state.level);this._openModal(`軍師策略與陣型`,`現任軍師：${e?`${e.name}（智力 ${t}）`:`無`} ｜ 全軍等級 Lv.${this.state.level}`),this.el.modalBody.innerHTML=`
      <div class="card-head"><span>佈陣切換</span></div>
      <div class="grid-2">
        ${Object.values(w4).map(e=>{let t=n.some(t=>t.id===e.id),r=this.state.formationId===e.id;return`
              <div class="card-box ${r?`highlight`:``}">
                <div class="card-head">
                  <span>${e.name}</span>
                  ${r?`<span class="tag-badge green">佈陣中</span>`:t?``:`<span class="tag-badge">需智${e.reqInt}/Lv.${e.reqLevel}</span>`}
                </div>
                <div class="card-meta">${e.desc}</div>
                <button class="btn-imperial ${r?`btn-jade`:`btn-primary`} btn-sm" data-set-form="${e.id}" ${!t||r?`disabled`:``}>
                  ${r?`已啟用`:t?`切換此陣`:`尚未領悟`}
                </button>
              </div>
            `}).join(``)}
      </div>
      <div class="card-head"><span>已領悟策略（${r.length} 項）</span></div>
      <div class="grid-2">
        ${r.map(e=>`
          <div class="card-box">
            <div class="card-head"><span>${e.name}</span><span class="tag-badge">${e.spCost} SP</span></div>
            <div class="card-meta">${e.desc}</div>
          </div>`).join(``)}
      </div>
    `,this.el.modalBody.querySelectorAll(`[data-set-form]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`click`),this.state.formationId=e.dataset.setForm,this.showToast(`全軍切換為【${w4[this.state.formationId].name}】！`),this.refreshOverworldHUD(),this.openTacticsModal()})})}openItemsModal(){this._openModal(`行囊與軍資道具`,`於大地圖中使用丹藥恢復兵力，或使用野營帳全軍紮營。`);let e=this.state.getActiveParty().map(e=>`<option value="${e.id}">${e.name}（${e.troops}/${e.maxTroops}）</option>`).join(``),t=Object.values(b4).filter(e=>(this.state.inventory[e.id]||0)>0);this.el.modalBody.innerHTML=`
      <div class="card-box">
        <label>使用對象：<select id="item-target-gen" class="select-inline">${e}</select></label>
      </div>
      <div class="grid-2">
        ${t.length>0?t.map(e=>`
              <div class="card-box">
                <div class="card-head"><span>${e.name}</span><span class="tag-badge">×${this.state.inventory[e.id]}</span></div>
                <div class="card-meta">${e.desc}</div>
                ${e.type===`persuade`?`<span class="tag-badge green">戰勝名將時自動生效</span>`:`<button class="btn-imperial btn-jade btn-sm" data-use-item="${e.id}">使用</button>`}
              </div>`).join(``):`<div class="card-meta">目前行囊空空如也，可進入 3D 城鎮藥鋪補給。</div>`}
      </div>
    `,this.el.modalBody.querySelectorAll(`[data-use-item]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=document.getElementById(`item-target-gen`).value,n=this.state.useConsumable(e.dataset.useItem,t);Z.sfx(n.ok?`heal`:`click`),this.showToast(n.msg),this.refreshOverworldHUD(),this.openItemsModal()})})}openWorldMapModal(){this._openModal(`神州大輿圖（132×108 擴大版版圖）`,`點擊地圖上任意城池可檢視勢力、神行傳送或自動行軍導航！`),this.worldMapBaseCanvas||=this._bakeTerrainCanvas(740,560);let e=this.state.getNextTargetLocationId(),t=ty.find(t=>t.id===e)||ty[0];this.el.modalBody.innerHTML=`
      <div class="worldmap-wrap">
        <div class="worldmap-canvas-frame">
          <canvas id="worldmap-canvas" width="740" height="560"></canvas>
        </div>
        <div id="worldmap-info-bar" class="worldmap-info-bar"></div>
      </div>
    `;let n=document.getElementById(`worldmap-canvas`),r=document.getElementById(`worldmap-info-bar`),i=n.getContext(`2d`),a=n.width,o=n.height,s=(e,t)=>({px:(e-Tv.minX)/(Tv.maxX-Tv.minX)*a,py:(t-Tv.minZ)/(Tv.maxZ-Tv.minZ)*o}),c=()=>{i.drawImage(this.worldMapBaseCanvas,0,0,a,o),i.strokeStyle=`rgba(246, 224, 174, 0.48)`,i.lineWidth=2.4,i.setLineDash([6,4]);for(let[e,t,n,r]of ay){let a=s(e,t),o=s(n,r);i.beginPath(),i.moveTo(a.px,a.py),i.lineTo(o.px,o.py),i.stroke()}i.setLineDash([]),i.font=`bold 14px "Noto Serif TC", serif`,i.fillStyle=`rgba(186, 232, 248, 0.85)`,i.textAlign=`center`,i.fillText(`～ 黃 河 ～`,a*.42,o*.29),i.fillText(`～ 長 江 ～`,a*.52,o*.72),i.fillStyle=`rgba(246, 236, 215, 0.55)`,i.font=`bold 13px "Noto Serif TC", serif`,i.fillText(`東 海`,a*.93,o*.42),i.fillText(`西 涼 群 山`,a*.11,o*.28);for(let n of ty){let{px:r,py:a}=s(n.x,n.z),o=ey[this.state.cityOwners[n.id]]||ey.neutral,c=n.id===e,l=t&&n.id===t.id;c&&(i.strokeStyle=`#facc15`,i.lineWidth=3,i.beginPath(),i.arc(r,a,14,0,Math.PI*2),i.stroke()),l&&(i.strokeStyle=`#ffffff`,i.lineWidth=2.5,i.beginPath(),i.arc(r,a,18,0,Math.PI*2),i.stroke()),i.fillStyle=o.hex,i.beginPath(),i.arc(r,a,n.type===`capital`?8.5:6.8,0,Math.PI*2),i.fill(),i.strokeStyle=`#fff6e0`,i.lineWidth=2,i.stroke(),i.font=`bold 13px "Noto Serif TC", serif`,i.textAlign=`center`;let u=a-(n.type===`capital`?14:12);i.fillStyle=`rgba(18, 13, 10, 0.82)`;let d=i.measureText(n.name).width+10;i.fillRect(r-d/2,u-12,d,16),i.fillStyle=c?`#fef08a`:`#f6ecd7`,i.fillText(n.name,r,u+1)}let n=s(this.state.playerPos.x,this.state.playerPos.z);i.fillStyle=`#4ade80`,i.beginPath(),i.arc(n.px,n.py,7,0,Math.PI*2),i.fill(),i.strokeStyle=`#14100d`,i.lineWidth=2.4,i.stroke(),i.font=`bold 12px "Noto Sans TC", sans-serif`,i.fillStyle=`#86efac`,i.fillText(`★我軍`,n.px,n.py+19)},l=()=>{if(!t)return;let n=this.state.cityOwners[t.id],i=ey[n]||ey.neutral,a=n===`shu`||t.id===`wolonggang`&&this.state.completedSteps?.ch4_wolonggang;r.innerHTML=`
        <div class="worldmap-info-text">
          <strong>${t.name}</strong>
          <span class="tag-badge ${n===`shu`?`green`:``}">${t.region}・${i.name}</span>
          ${t.id===e?`<span class="tag-badge">★ 當前主線目標</span>`:``}
          <p>${t.desc}</p>
        </div>
        <div class="card-actions">
          ${a?`<button id="wm-btn-tp" class="btn-imperial btn-jade btn-sm">神行傳送</button>`:``}
          <button id="wm-btn-nav" class="btn-imperial btn-primary btn-sm">行軍導航</button>
        </div>
      `,document.getElementById(`wm-btn-tp`)?.addEventListener(`click`,()=>{Z.sfx(`magic`);let e=t;this.closeModal(),this.handlers.onFastTravel(e)}),document.getElementById(`wm-btn-nav`)?.addEventListener(`click`,()=>{Z.sfx(`click`);let e=t;this.closeModal(),this.handlers.onWorldMapNavigate?.(e)})};n.addEventListener(`click`,e=>{let r=n.getBoundingClientRect(),i=(e.clientX-r.left)/r.width*a,u=(e.clientY-r.top)/r.height*o,d=null,f=36;for(let e of ty){let{px:t,py:n}=s(e.x,e.z),r=Math.hypot(i-t,u-n);r<f&&(f=r,d=e)}d&&(Z.sfx(`click`),t=d,c(),l())}),c(),l()}openFastTravelModal(){this._openModal(`神行縮地・城池傳送`,`瞬間傳送至任何已收復的我軍城池！`);let e=this.state.getLiberatedCities();this.el.modalBody.innerHTML=`
      <div class="grid-2">
        ${e.map(e=>`
          <div class="card-box">
            <div class="card-head"><span>${e.name}</span><span class="tag-badge green">${e.region}</span></div>
            <div class="card-meta">${e.desc}</div>
            <button class="btn-imperial btn-primary btn-sm" data-travel-id="${e.id}">神行前往</button>
          </div>`).join(``)}
      </div>
    `,this.el.modalBody.querySelectorAll(`[data-travel-id]`).forEach(e=>{e.addEventListener(`click`,()=>{Z.sfx(`magic`);let t=ty.find(t=>t.id===e.dataset.travelId);this.closeModal(),t&&this.handlers.onFastTravel(t)})})}openChronicleModal(){this._openModal(`三國征戰紀略（黃巾之亂 → 天下歸一）`,`檢視八大歷史章節進度與即時存檔`),this.el.modalBody.innerHTML=`
      <div class="grid-2">
        ${ry.map(e=>{let t=this.state.unified||this.state.chapter>e.chapter,n=!this.state.unified&&this.state.chapter===e.chapter;return`
            <div class="card-box ${n?`highlight`:``}">
              <div class="card-head">
                <span>${e.title}</span>
                ${t?`<span class="tag-badge green">已平定</span>`:n?`<span class="tag-badge">進行中</span>`:`<span class="tag-badge">未開啟</span>`}
              </div>
              <div class="card-meta">${e.year} — ${e.subtitle}</div>
            </div>
          `}).join(``)}
      </div>
      <div class="card-actions">
        <button id="btn-chron-save" class="btn-imperial btn-primary btn-sm">立即存檔</button>
      </div>
    `,document.getElementById(`btn-chron-save`).addEventListener(`click`,()=>{Z.sfx(`click`),this.state.save(),this.showToast(`進度已儲存！`)})}showUnificationEnding(){this.el.overworldHud.classList.add(`hidden`),this.el.townHud.classList.add(`hidden`),this.el.battleHud.classList.add(`hidden`),this.el.touchControls.classList.add(`hidden`),this.closeModal(),Z.playBGM(`victory`);let e=Object.keys(this.state.roster).length;this.el.endingSummary.textContent=`自中平元年涿郡桃園起兵平黃巾，歷虎牢、徐州、赤壁、平荊南、定西川、奪漢中、北伐長安、收建業、克許昌——大漢江山終於重歸一統，史冊永載千秋偉業！`,this.el.endingStats.innerHTML=`
      <div class="stat-pill"><span>最終軍等</span><strong>Lv.${this.state.level}</strong></div>
      <div class="stat-pill"><span>麾下名將</span><strong>${e} 位</strong></div>
      <div class="stat-pill"><span>勝仗紀錄</span><strong>${this.state.battlesWon} 戰</strong></div>
    `,this.el.endingScreen.classList.remove(`hidden`)}},d3=document.getElementById(`game-canvas`),Q=new n3,f3=new m4(d3),p3={},m3=null,h3=0,g3=Math.PI,_3=null,v3={x:0,z:0,active:!1,pointerId:null};(function(){let e=document.getElementById(`touch-joystick`),t=document.getElementById(`touch-joystick-knob`);if(!e||!t)return;let n=(n,r)=>{let i=e.getBoundingClientRect(),a=n-(i.left+i.width/2),o=r-(i.top+i.height/2),s=Math.hypot(a,o),c=Math.min(s,34),l=s>2?a/s*(c/34):0,u=s>2?o/s*(c/34):0;v3.x=l,v3.z=u,t.style.transform=`translate(${l*34}px, ${u*34}px)`};e.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),v3.active=!0,v3.pointerId=t.pointerId,e.setPointerCapture(t.pointerId),n(t.clientX,t.clientY)}),e.addEventListener(`pointermove`,e=>{v3.active&&e.pointerId===v3.pointerId&&(e.preventDefault(),n(e.clientX,e.clientY))});let r=e=>{e.pointerId===v3.pointerId&&(v3.active=!1,v3.pointerId=null,v3.x=0,v3.z=0,t.style.transform=`translate(0px, 0px)`)};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r)})();var y3=new o3(Q,f3,{onLog:e=>$.setBattleLog(e),onPopup:(e,t,n)=>$.spawnBattlePopup(e,t,n),onMusouCutIn:(e,t,n)=>$.showMusouCutIn(e,t,n),onDuelUpdate:e=>$.updateDuelHUD(e),onUpdateUI:()=>$.refreshBattleHUD(),onBattleEnd:e=>{if($.updateDuelHUD(null),$.showOverworldHUD(),!e.victory&&!e.retreated){let e=ty.find(e=>e.id===Q.lastFriendlyCityId)||ty[0];Q.playerPos.x=e.x,Q.playerPos.z=e.z+3.1,f3.syncOverworldParty(Q.getActiveParty(),Q.playerPos),f3.snapOverworldCamera(Q.playerPos),$.showToast(`撤回【${e.name}】休整，兵力已重整完畢！`)}else if(e.recruitedId&&h4[e.recruitedId]){let t=h4[e.recruitedId],n=e.usedScroll?`憑【勸降詔書】`:`感佩主公仁義與武勇`;$.showToast(`★ ${n}，名將【${t.name}】正式歸降入帳！（可於編所調遣）`)}if(Z.playBGM(`overworld`),_3){let t=_3;_3=null,t(e)}}});function b3(e){return new Promise(t=>{_3=t,Z.sfx(`encounter`),y3.start(e),$.showBattleHUD()})}var x3={hall:{x:0,z:-8.6},inn:{x:-5.6,z:6.5},equip:{x:-5.6,z:-5.5},items:{x:5.6,z:6.5},barracks:{x:5.6,z:-5.5}},$=new u3(Q,f3,y3,{onStartNew:async()=>{Q.reset(),S3(),$.showOverworldHUD(),Z.playBGM(`overworld`),await $.playChapterCinematic(ry[0]),await $.playDialogue(ry[0].introDialogue),Q.save()},onContinue:()=>{Q.load()&&(S3(),$.showOverworldHUD(),Z.playBGM(`overworld`),$.showToast(`歡迎回到征途（第 ${Q.chapter} 章・Lv.${Q.level}）`))},onEnterLocation:e=>T3(e),onExitTown:()=>C3(),onTownInteract:e=>w3(e),onTownQuickWalk:e=>{let t=x3[e];t&&(m3={x:t.x,z:t.z})},onFastTravel:e=>{m3=null,f3.mode===`town`&&f3.exitTown(),Q.playerPos.x=e.x,Q.playerPos.z=e.z+3.1,f3.syncOverworldParty(Q.getActiveParty(),Q.playerPos),f3.snapOverworldCamera(Q.playerPos),$.showOverworldHUD(),$.showToast(`施展神行縮地，抵達【${e.name}】！`)},onWorldMapNavigate:e=>{f3.mode===`town`&&C3(),m3={x:e.x,z:e.z+2.4},f3.showClickIndicator(e.x,e.z+2.4),$.showToast(`全軍開拔，朝【${e.name}】行軍進發！`)},onPartyChanged:()=>{f3.syncOverworldParty(Q.getActiveParty(),Q.playerPos),f3.mode===`town`&&f3.townBuilder.syncTownParty(Q.getActiveParty()),$.refreshOverworldHUD()}});function S3(){for(let e of ty)f3.updateCityOwner(e.id,Q.cityOwners[e.id]);let e=Q.getNextTargetLocationId();e?f3.setQuestTarget(e):f3.hideQuestTarget(),f3.syncOverworldParty(Q.getActiveParty(),Q.playerPos),f3.snapOverworldCamera(Q.playerPos),$.refreshOverworldHUD()}function C3(){m3=null;let e=f3.townBuilder.currentLoc;f3.exitTown(),e&&(Q.playerPos.x=e.x,Q.playerPos.z=e.z+3.1),f3.syncOverworldParty(Q.getActiveParty(),Q.playerPos),f3.snapOverworldCamera(Q.playerPos),$.showOverworldHUD()}async function w3(e){let t=f3.townBuilder.currentLoc;e&&t&&(m3=null,e.type===`exit`?C3():e.type===`chat`?await $.playDialogue([{speaker:`${t.name}百姓`,text:e.quote}]):e.type===`chest`?Q.claimChest(e.chestData)&&(Z.sfx(`levelup`),f3.townBuilder.markChestOpened(e.chestData.id),$.refreshTownHUD(t),$.updateTownInteractable(null),Q.save(),$.showToast(`★ 開啟寶箱！獲得 ${e.chestData.label}`)):$.openTownServiceModal(t,e.type))}async function T3(e){if(m3=null,Q.cityOwners[e.id]===`shu`){m3=null,g3=Math.PI,Q.lastFriendlyCityId=e.id,f3.enterTown(e,Q),$.showTownHUD(e),$.showToast(`進入【${e.name}】3D 街市！可自由逛街與 NPC 互動、尋找隱藏寶箱`);return}if(e.type===`shrine`&&Q.completedSteps.ch4_wolonggang){await $.playDialogue([{speaker:`臥龍崗童子`,text:e.npcQuote}]);return}let t=Q.getCurrentChapterData(),n=Q.getNextTargetLocationId();if(!Q.unified&&e.id===n){await E3(t,e);return}let r=ty.find(e=>e.id===n);await $.playDialogue([{speaker:`軍師進言`,text:`主公，【${e.name}】敵勢浩大，目前時機未到！請先按照戰略前往【${r?r.name:`主線目標`}】推進章節（地圖上金色光柱指引處）。`}])}async function E3(e,t){if(e.chapter===1&&t.id===`guangzong`){for(let t of e.bossStages)if(await $.playDialogue(t.preDialogue),!(await b3({enemies:t.enemies,env:t.env,title:t.title,isBoss:!0})).victory)return;Q.completedSteps.ch1_guangzong=!0,Q.cityOwners.guangzong=`shu`,Q.gold+=e.rewards.gold,Q.chapter=2,Q.fullRestoreParty(),await $.playDialogue(e.victoryDialogue),Q.save(),S3(),await $.playChapterCinematic(Q.getCurrentChapterData()),$.showToast(`★ 黃巾之亂平定！進入第二章：討伐董卓！`);return}let n=(e.subSteps||[]).find(e=>e.locationId===t.id);if(n){if(n.noBattleRecruit)n.noBattleRecruit.forEach(e=>Q.recruitGeneral(e,!0)),Q.completedSteps[`ch${e.chapter}_${t.id}`]=!0,await $.playDialogue(n.dialogue),Q.save(),S3(),$.showToast(`★ 臥龍諸葛亮出山並出任全軍軍師！`);else{n.preRecruit&&(n.preRecruit.forEach(e=>Q.recruitGeneral(e,!0)),f3.syncOverworldParty(Q.getActiveParty(),Q.playerPos));for(let e of n.stages)if(await $.playDialogue(e.preDialogue),!(await b3({enemies:e.enemies,env:e.env||t.battleEnv||`city`,title:e.title,isBoss:!0})).victory)return;if(Q.completedSteps[`ch${e.chapter}_${t.id}`]=!0,Q.cityOwners[t.id]=`shu`,Q.lastFriendlyCityId=t.id,n.postRecruit&&n.postRecruit.forEach(e=>Q.recruitGeneral(e,!1)),await $.playDialogue(n.postDialogue),e.subSteps.every(t=>Q.completedSteps[`ch${e.chapter}_${t.locationId}`])){if(e.rewards?.gold&&(Q.gold+=e.rewards.gold),Q.fullRestoreParty(),e.chapter>=8){Q.unified=!0,Q.save(),S3(),$.showUnificationEnding();return}{Q.chapter=e.chapter+1;let t=Q.getCurrentChapterData();Q.save(),S3(),await $.playChapterCinematic(t),$.showToast(`★ 進入 ${t.title}！（軍餉賞賜 +${e.rewards?.gold||0} 金）`);return}}Q.save(),S3()}}}window.addEventListener(`keydown`,e=>{p3[e.code]=!0,e.code===`Enter`||e.code===`Space`?$.isDialogueOpen()?(e.preventDefault(),$.advanceDialogue()):$.isOverlayBlockingMovement()||(f3.mode===`town`&&$.nearbyTownInteractable?(e.preventDefault(),Z.sfx(`click`),w3($.nearbyTownInteractable)):f3.mode===`overworld`&&$.nearbyLocation&&(e.preventDefault(),Z.sfx(`click`),T3($.nearbyLocation))):e.code===`Escape`&&($.isModalOpen()?$.closeModal():f3.mode===`town`&&!$.isOverlayBlockingMovement()&&C3())}),window.addEventListener(`keyup`,e=>{p3[e.code]=!1}),d3.addEventListener(`pointerdown`,e=>{if(!(e.button!==0||$.isOverlayBlockingMovement())){if(f3.mode===`overworld`){let t=f3.raycastOverworld(e.clientX,e.clientY);t&&(m3=t,f3.showClickIndicator(t.x,t.z))}else if(f3.mode===`town`){let t=f3.raycastTown(e.clientX,e.clientY);t&&(m3=t)}}}),d3.addEventListener(`wheel`,e=>{f3.mode!==`overworld`||$.isOverlayBlockingMovement()||(e.preventDefault(),f3.adjustOverworldZoom(e.deltaY>0?.14:-.14))},{passive:!1});var e6=performance.now();function t6(e){let t=0,n=0;if((p3.KeyW||p3.ArrowUp)&&--n,(p3.KeyS||p3.ArrowDown)&&(n+=1),(p3.KeyA||p3.ArrowLeft)&&--t,(p3.KeyD||p3.ArrowRight)&&(t+=1),v3.active&&(Math.abs(v3.x)>.08||Math.abs(v3.z)>.08))t=v3.x,n=v3.z,m3=null;else if(t!==0||n!==0)m3=null;else if(m3){let r=m3.x-e.x,i=m3.z-e.z,a=Math.hypot(r,i);a>.45?(t=r/a,n=i/a):m3=null}return{dx:t,dz:n}}function n6(e){requestAnimationFrame(n6);let t=Math.min((e-e6)/1e3,.05);if(e6=e,$.isTitleOpen()){let t=e*22e-5,n={x:8+Math.sin(t)*18,z:-4+Math.cos(t)*12};f3.overworldCamera.position.set(n.x,24,n.z+22),f3.overworldCamera.lookAt(n.x,0,n.z),f3.render();return}let n=null;if(!$.isOverlayBlockingMovement()){if(f3.mode===`overworld`){let{dx:e,dz:n}=t6(Q.playerPos),r=e!==0||n!==0;if(r){let r=Math.hypot(e,n),i=e/r,a=n/r,o=Q.playerPos.x+i*11.4*t,s=Q.playerPos.z+a*11.4*t,c=0;uy(o,s)?(c=Math.hypot(o-Q.playerPos.x,s-Q.playerPos.z),Q.playerPos.x=o,Q.playerPos.z=s):uy(o,Q.playerPos.z)?(c=Math.abs(o-Q.playerPos.x),Q.playerPos.x=o):uy(Q.playerPos.x,s)?(c=Math.abs(s-Q.playerPos.z),Q.playerPos.z=s):m3=null,h3=Math.atan2(i,a),Q.stepCounter+=c;let l=r6(Q.playerPos.x,Q.playerPos.z);$.updateNearbyLocation(l),!l&&!Q.unified&&Q.stepCounter>28.5&&(Q.stepCounter=0,Math.random()<.58&&(m3=null,b3({...function(e,t,n){if(n===1){let e=[[`yt_soldier`,`yt_soldier`],[`yt_soldier`,`yt_archer`],[`yt_soldier`,`yt_soldier`,`yt_archer`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`plains`,title:`黃巾游擊隊`}}if(n===2){let e=[[`xiliang_cav`,`xiliang_cav`],[`xiliang_cav`,`yt_archer`,`xiliang_cav`],[`xiliang_cav`,`xiliang_cav`,`xiliang_cav`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`pass`,title:`西涼巡邏騎兵`}}if(n===3){let e=[[`yuanshu_guard`,`yuanshu_guard`,`yuanshu_guard`],[`wei_vanguard`,`wei_vanguard`],[`yuanshu_guard`,`wei_vanguard`,`yuanshu_guard`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`forest`,title:`敵軍斥候部隊`}}if(n===4){let e=[[`wei_marine`,`wei_marine`,`wei_vanguard`],[`wei_marine`,`wei_marine`,`wei_marine`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`chibi`,title:`長江曹軍巡船`}}if(n===5){let e=[[`jingnan_guard`,`jingnan_guard`,`jingnan_guard`],[`jingnan_guard`,`wei_marine`,`jingnan_guard`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`plains`,title:`荊南巡防軍`}}if(n===6){let e=[[`yizhou_guard`,`yizhou_guard`,`yizhou_guard`],[`yizhou_guard`,`wei_vanguard`,`yizhou_guard`,`yizhou_guard`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`pass`,title:`蜀道守關精兵`}}if(n===7){let e=[[`wei_elite`,`wei_elite`,`wei_elite`],[`wei_elite`,`wei_elite`,`wei_vanguard`,`wei_elite`]];return{enemies:e[Math.floor(Math.random()*e.length)],env:`pass`,title:`曹魏虎豹騎`}}let r=[[`wu_elite`,`wu_elite`,`wu_elite`],[`wei_elite`,`wei_elite`,`wei_elite`,`wei_elite`]];return{enemies:r[Math.floor(Math.random()*r.length)],env:`plains`,title:`決戰精銳部隊`}}(Q.playerPos.x,Q.playerPos.z,Q.chapter),isBoss:!1}))),$.drawMinimap()}else{let e=r6(Q.playerPos.x,Q.playerPos.z);$.updateNearbyLocation(e)}f3.updateOverworldPartyTransform(Q.playerPos,r,h3)}else if(f3.mode===`town`){let e=f3.townBuilder,{dx:r,dz:i}=t6(e.playerPos),a=r!==0||i!==0;if(a){let n=Math.hypot(r,i),a=r/n,o=i/n,s=e.playerPos.x+a*6.8*t,c=e.playerPos.z+o*6.8*t;e.isTownWalkable(s,c)?(e.playerPos.x=s,e.playerPos.z=c):e.isTownWalkable(s,e.playerPos.z)?e.playerPos.x=s:e.isTownWalkable(e.playerPos.x,c)?e.playerPos.z=c:m3=null,g3=Math.atan2(a,o)}let o=e.findNearbyInteractable();$.updateTownInteractable(o),n={moving:a,angle:g3}}}f3.render(n)}function r6(e,t){let n=null,r=3.85;for(let i of ty){let a=Math.hypot(e-i.x,t-i.z);a<r&&(r=a,n=i)}return n}S3(),requestAnimationFrame(n6);