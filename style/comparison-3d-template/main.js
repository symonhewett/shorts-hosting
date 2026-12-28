import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { TTFLoader } from '/TTFLoader.js';

const W = 1080, H = 1920, DUR = 31.0;
const CAMZ = (H / 2) / Math.tan(THREE.MathUtils.degToRad(15));
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo3 = (x) => 1 - Math.pow(1 - clamp(x), 3);
const eio3 = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eoBack = (x) => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const eoBounce = (x) => { x = clamp(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
const lerp = (a, b, t) => a + (b - a) * t;
const px = (x) => x - W / 2, py = (y) => H / 2 - y;

const CYAN = 0x35d0ff, ORANGE = 0xff8a1f, GOLD = 0xffd400;

// ---------- renderer / scene
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.85;
const camera = new THREE.PerspectiveCamera(30, W / H, 100, 12000);
camera.position.set(0, 0, CAMZ); camera.lookAt(0, 0, 0);

// background (screen-space shader)
const bgMat = new THREE.ShaderMaterial({
  uniforms: { uT: { value: 0 }, uRes: { value: new THREE.Vector2(W, H) } },
  depthTest: false, depthWrite: false,
  vertexShader: 'void main(){gl_Position=vec4(position.xy,0.9999,1.);}',
  fragmentShader: `uniform float uT;uniform vec2 uRes;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  void main(){
    vec2 uv=gl_FragCoord.xy/uRes; vec2 p=gl_FragCoord.xy;
    vec3 top=vec3(.07,.18,.66), bot=vec3(.03,.07,.34);
    vec3 c=mix(bot,top,uv.y);
    float g=exp(-pow(length((uv-vec2(.5,.52))*vec2(1.,.62))*2.1,2.));
    c+=vec3(.14,.30,.80)*g*.55;
    // blueprint grid sliding up
    vec2 q=vec2(p.x, p.y - uT*16.);
    float gx=smoothstep(1.4,0.,abs(mod(q.x,90.)-45.)-43.6), gy=smoothstep(1.4,0.,abs(mod(q.y,90.)-45.)-43.6);
    c+=vec3(.55,.7,1.)*max(gx,gy)*.06;
    // bokeh
    for(int i=0;i<9;i++){float fi=float(i);
      vec2 ctr=vec2(fract(sin(fi*12.9)*437.5), fract(fract(sin(fi*78.2)*913.3)+uT*(.012+.004*fi)));
      float r=.045+.05*fract(sin(fi*3.3)*91.7);
      float d=length((uv-ctr)*vec2(1.,1.78));
      vec3 bc=mod(fi,2.)<1.?vec3(.2,.8,1.):vec3(1.,.55,.15);
      c+=bc*smoothstep(r,r*.55,d)*.07;}
    // vignette + grain
    c*=1.-.55*pow(length((uv-.5)*vec2(1.,1.15)),2.2);
    c+=(h(p+uT*61.)-.5)*.035;
    gl_FragColor=vec4(c,1.);}`
});
const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgMat); bg.frustumCulled = false; bg.renderOrder = -100; scene.add(bg);

// shadow-catcher wall
const wall = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.ShadowMaterial({ opacity: .2 }));
wall.position.z = -110; wall.receiveShadow = true; scene.add(wall);

// lights
const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(-700, 1100, 900); key.castShadow = true;
key.shadow.mapSize.set(1024, 1024); const sc = key.shadow.camera; sc.left = -800; sc.right = 800; sc.top = 1000; sc.bottom = -1000; sc.near = 100; sc.far = 4000; key.shadow.bias = -0.0004; key.shadow.radius = 5;
scene.add(key); scene.add(key.target);
const rimC = new THREE.DirectionalLight(0x4fd8ff, 3.0); rimC.position.set(-1100, 300, -500); scene.add(rimC);
const rimO = new THREE.DirectionalLight(0xff9a3a, 3.0); rimO.position.set(1100, 200, -500); scene.add(rimO);
scene.add(new THREE.HemisphereLight(0xaac4ff, 0x10206a, .55));

// ---------- cars
const texLoader = new THREE.TextureLoader();
const loadTex = (u) => new Promise((r) => texLoader.load(u, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; r(t); }));
const CAR_W = 640, CAR_H = 640 * 498 / 1202;
function carMat(tex, refl) {
  const u = { uSweep: { value: -1 }, uFlash: { value: 0 }, uDim: { value: 1 } };
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, toneMapped: false, depthWrite: false });
  m.userData.u = u;
  m.customProgramCacheKey = () => (refl ? 'carR' : 'carM');
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = 'varying vec2 vUv2;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvUv2=uv;');
    sh.fragmentShader = 'uniform float uSweep;uniform float uFlash;uniform float uDim;varying vec2 vUv2;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      float band=smoothstep(.09,0.,abs(vUv2.x*.8+vUv2.y*.35-uSweep));
      diffuseColor.rgb+=vec3(1.,.93,.8)*band*.12*diffuseColor.a;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),uFlash*.16*diffuseColor.a);
      diffuseColor.rgb*=uDim;
      ${refl ? 'diffuseColor.a*=.30*(1.-smoothstep(0.,.34,vUv2.y));' : ''}`);
  };
  return m;
}
function makeCar(tex, baseY, accent) {
  const g = new THREE.Group(); g.position.set(0, py(baseY), 0); scene.add(g);
  const pivot = new THREE.Group(); g.add(pivot);
  const geo = new THREE.PlaneGeometry(CAR_W, CAR_H); geo.translate(0, CAR_H / 2, 0);
  const m = carMat(tex, false), mesh = new THREE.Mesh(geo, m); mesh.renderOrder = 5; pivot.add(mesh);
  const mr = carMat(tex, true), refl = new THREE.Mesh(geo, mr); refl.scale.y = -1; refl.position.y = -4; refl.renderOrder = 4; pivot.add(refl);
  // soft contact shadow
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 32; const cx = cv.getContext('2d');
  const gr = cx.createRadialGradient(128, 16, 4, 128, 16, 128); gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  cx.save(); cx.scale(1, .125); cx.translate(0, 0); cx.restore(); cx.fillStyle = gr; cx.fillRect(0, 0, 256, 32);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(CAR_W * .98, 40), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, toneMapped: false }));
  sh.position.set(0, 2, 1); sh.renderOrder = 6; pivot.add(sh);
  // glossy slab
  const slab = new THREE.Mesh(new RoundedBoxGeometry(790, 20, 170, 3, 6), new THREE.MeshPhysicalMaterial({ color: 0x0a1248, metalness: .6, roughness: .4, clearcoat: .6, clearcoatRoughness: .2, envMapIntensity: .35 }));
  slab.position.set(0, -10, 0); slab.castShadow = true; slab.receiveShadow = true; g.add(slab);
  const strip = new THREE.Mesh(new THREE.BoxGeometry(770, 5, 5), new THREE.MeshBasicMaterial({ color: accent, toneMapped: false }));
  strip.position.set(0, -4, 86); g.add(strip);
  return { g, pivot, m, mr, strip, slab };
}

// ---------- bars (pipes)
function makeBar(color, rowCenterPy) {
  const grp = new THREE.Group(); grp.position.set(0, py(rowCenterPy), 24); scene.add(grp);
  const mat = new THREE.MeshPhysicalMaterial({ color, metalness: .55, roughness: .22, clearcoat: 1, clearcoatRoughness: .08, emissive: color, emissiveIntensity: .12 });
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(38, 38, 1, 40, 1, true), mat); cyl.rotation.z = Math.PI / 2; cyl.castShadow = true;
  const s1 = new THREE.Mesh(new THREE.SphereGeometry(38, 32, 20), mat), s2 = new THREE.Mesh(new THREE.SphereGeometry(38, 32, 20), mat);
  s1.castShadow = s2.castShadow = true;
  grp.add(cyl, s1, s2);
  return { grp, cyl, s1, s2, mat, color };
}
function setBar(b, x0, len) {
  b.grp.visible = len > 3;
  if (!b.grp.visible) return;
  if (len < 76) { const k = len / 76; b.cyl.visible = false; b.s1.visible = true; b.s2.visible = false; b.s1.scale.setScalar(k); b.s1.position.x = px(x0 + len / 2); return; }
  b.cyl.visible = true; b.s2.visible = true; b.s1.scale.setScalar(1);
  const a = px(x0) + 38, z = px(x0 + len) - 38;
  b.s1.position.x = a; b.s2.position.x = z;
  b.cyl.position.x = (a + z) / 2; b.cyl.scale.set(1, Math.max(z - a, .01), 1);
}

// ---------- props
const props = {};
const metal = (c = 0xc4ccd8, r = .3, m = .92) => new THREE.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
const PROP_Y = py(857);
function propGroup(name) { const g = new THREE.Group(); g.position.set(0, PROP_Y, 80); g.visible = false; scene.add(g); props[name] = g; return g; }
function castAll(o) { o.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } }); }

let fontGeo = null;
function textMesh(str, size, col, depth = 46) {
  const geo = new TextGeometry(str, { font: fontGeo, size, depth, curveSegments: 10, bevelEnabled: true, bevelThickness: 7, bevelSize: 5, bevelSegments: 4 });
  geo.computeBoundingBox(); geo.center();
  const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: col, metalness: 1, roughness: .34, clearcoat: .4, clearcoatRoughness: .25, envMapIntensity: .75 }));
  return m;
}

function buildProps() {
  // hook: VS
  { const g = propGroup('vs'); g.add(textMesh('VS', 190, 0xe0a000)); castAll(g); }
  // tie
  { const g = propGroup('tie'); g.add(textMesh('2-2', 170, 0xe0a000)); castAll(g); }
  // turbine
  { const g = propGroup('turbine'); const rot = new THREE.Group(); g.add(rot); g.userData.rot = rot;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(40, 46, 56, 40), metal(0xd7dde8, .25)); hub.rotation.x = Math.PI / 2; rot.add(hub);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(34, 44, 32), metal(0xff9a3a, .25, .8)); cone.rotation.x = Math.PI / 2; cone.position.z = 48; rot.add(cone);
    const sh = new THREE.Shape(); sh.moveTo(30, -17); sh.bezierCurveTo(70, -34, 105, -20, 128, -4); sh.lineTo(128, 12); sh.bezierCurveTo(100, 22, 62, 30, 30, 17); sh.closePath();
    const bgeo = new THREE.ExtrudeGeometry(sh, { depth: 7, bevelEnabled: true, bevelThickness: 2, bevelSize: 2, bevelSegments: 2 });
    for (let i = 0; i < 13; i++) { const b = new THREE.Mesh(bgeo, metal(0xaab4c4, .28)); const pv = new THREE.Group(); b.rotation.x = .75; pv.rotation.z = i / 13 * Math.PI * 2; pv.add(b); rot.add(pv); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(138, 11, 20, 72), metal(0xe3e8f0, .22)); g.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(138, 4, 12, 72), new THREE.MeshBasicMaterial({ color: 0xffa040, toneMapped: false })); ring2.position.z = 14; g.add(ring2);
    const pts = new THREE.InstancedMesh(new THREE.SphereGeometry(5, 10, 8), new THREE.MeshBasicMaterial({ color: 0xb9ecff, toneMapped: false }), 70); g.add(pts); g.userData.pts = pts;
    castAll(g); }
  // stopwatch
  { const g = propGroup('watch');
    const body = new THREE.Mesh(new THREE.CylinderGeometry(122, 122, 54, 64), metal(0x9aa6b8, .3)); body.rotation.x = Math.PI / 2; g.add(body);
    const bez = new THREE.Mesh(new THREE.TorusGeometry(120, 14, 24, 80), metal(0xe8edf5, .2)); bez.position.z = 22; g.add(bez);
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d');
    c.fillStyle = '#f6f8ff'; c.beginPath(); c.arc(256, 256, 256, 0, 7); c.fill();
    c.strokeStyle = '#0a1450'; c.fillStyle = '#0a1450'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 62px Inter';
    for (let i = 0; i < 50; i++) { const a = i / 50 * Math.PI * 2 - Math.PI / 2, big = i % 5 === 0; c.lineWidth = big ? 9 : 4; c.beginPath(); c.moveTo(256 + Math.cos(a) * (big ? 190 : 205), 256 + Math.sin(a) * (big ? 190 : 205)); c.lineTo(256 + Math.cos(a) * 232, 256 + Math.sin(a) * 232); c.stroke(); }
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2; c.fillText(String(i), 256 + Math.cos(a) * 150, 256 + Math.sin(a) * 150 + 3); }
    c.fillStyle = '#ff7a1a'; c.font = '800 40px Inter'; c.fillText('0-60', 256, 360);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.CircleGeometry(112, 64), new THREE.MeshStandardMaterial({ map: tx, roughness: .5, metalness: 0 })); face.position.z = 28; g.add(face);
    const hp = new THREE.Group(); hp.position.z = 34; const hand = new THREE.Mesh(new RoundedBoxGeometry(10, 98, 6, 2, 3), new THREE.MeshStandardMaterial({ color: 0xff5a1a, roughness: .35, metalness: .3, emissive: 0xff3a00, emissiveIntensity: .25 })); hand.position.y = 40; hp.add(hand);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(11, 11, 10, 20), metal(0xe8edf5)); cap.rotation.x = Math.PI / 2; hp.add(cap); g.add(hp); g.userData.hand = hp;
    const ghost = new THREE.Mesh(new RoundedBoxGeometry(6, 98, 3, 2, 2), new THREE.MeshBasicMaterial({ color: CYAN, toneMapped: false })); const gp = new THREE.Group(); gp.position.z = 31; ghost.position.y = 40; gp.add(ghost); g.add(gp); g.userData.ghost = gp; gp.visible = false;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(20, 24, 44, 28), metal(0xd7dde8, .25)); crown.position.y = 146; g.add(crown);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 24, 16), metal(0x8793a6)); stem.position.y = 128; g.add(stem);
    g.userData.tx = tx; castAll(g); }
  // coins
  { const g = propGroup('coins'); g.userData.coins = [];
    const geo = new THREE.CylinderGeometry(72, 72, 24, 56); const edge = new THREE.CylinderGeometry(72.5, 72.5, 8, 56);
    const mk = (xc, n, arr, col) => { for (let i = 0; i < n; i++) { const c = new THREE.Group(); const a = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, metalness: 1, roughness: .27 })); const e = new THREE.Mesh(edge, new THREE.MeshStandardMaterial({ color: 0xffe27a, metalness: 1, roughness: .35 })); c.add(a, e); arr.push({ obj: c, x: xc, i, n }); g.add(c); } };
    mk(-185, 8, g.userData.coins, 0xffc533); mk(185, 3, g.userData.coins, 0xffc533);
    castAll(g); g.rotation.x = .38; }
  // gear + spanner
  { const g = propGroup('gear'); const rot = new THREE.Group(); g.add(rot); g.userData.rot = rot;
    const N = 12, ro = 128, ri = 102; const sh = new THREE.Shape();
    for (let i = 0; i < N; i++) { const a0 = i / N * Math.PI * 2, a1 = (i + .22) / N * Math.PI * 2, a2 = (i + .5) / N * Math.PI * 2, a3 = (i + .72) / N * Math.PI * 2; const P = (a, r) => [Math.cos(a) * r, Math.sin(a) * r]; const pts = [P(a0, ri), P(a1, ro), P(a2, ro), P(a3, ri)]; pts.forEach((p, k) => { if (i === 0 && k === 0) sh.moveTo(p[0], p[1]); else sh.lineTo(p[0], p[1]); }); }
    sh.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, 34, 0, Math.PI * 2, true); sh.holes.push(hole);
    const gg = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 40, bevelEnabled: true, bevelThickness: 5, bevelSize: 4, bevelSegments: 3, curveSegments: 24 }), metal(0xaeb8c8, .3)); gg.position.z = -20; rot.add(gg);
    const sp = new THREE.Group(); const hs = new THREE.Shape(); hs.absarc(0, 0, 46, 0, Math.PI * 2, false); const hh = new THREE.Path(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; if (k === 0) hh.moveTo(Math.cos(a) * 27, Math.sin(a) * 27); else hh.lineTo(Math.cos(a) * 27, Math.sin(a) * 27); } hh.closePath(); hs.holes.push(hh);
    const head = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 22, bevelEnabled: true, bevelThickness: 4, bevelSize: 3, bevelSegments: 3, curveSegments: 24 }), metal(0xff9a3a, .28, .85)); head.position.z = -11;
    const handle = new THREE.Mesh(new RoundedBoxGeometry(230, 34, 22, 4, 10), metal(0xff9a3a, .28, .85)); handle.position.x = 140;
    sp.add(head, handle); sp.position.set(70, -10, 70); sp.rotation.z = -.7; g.add(sp); g.userData.sp = sp; castAll(g); }
  // A / B buttons
  { const g = propGroup('btn'); g.userData.b = [];
    [['A', 'BMW', CYAN, -168], ['B', 'HONDA', ORANGE, 168]].forEach(([L, nm, col, x]) => {
      const b = new THREE.Group(); b.position.x = x; g.add(b);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(142, 150, 38, 56), metal(0x1a2a78, .35, .8)); base.rotation.x = Math.PI / 2; base.position.z = -22; b.add(base);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(124, 130, 50, 56), new THREE.MeshPhysicalMaterial({ color: col, metalness: .2, roughness: .3, clearcoat: 1, clearcoatRoughness: .1, emissive: col, emissiveIntensity: .25 })); top.rotation.x = Math.PI / 2; top.position.z = 10; b.add(top);
      const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d'); c.textAlign = 'center'; c.fillStyle = '#071046'; c.font = '800 250px Inter'; c.fillText(L, 256, 270); c.font = '800 84px Inter'; c.fillText(nm, 256, 385);
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
      const face = new THREE.Mesh(new THREE.CircleGeometry(122, 64), new THREE.MeshBasicMaterial({ map: tx, transparent: true, toneMapped: false })); face.position.z = 42; b.add(face);
      g.userData.b.push(b);
    });
    castAll(g); }
}

// impact rings
const rings = [0, 1].map((i) => { const m = new THREE.Mesh(new THREE.TorusGeometry(100, 3, 12, 80), new THREE.MeshBasicMaterial({ color: i ? ORANGE : CYAN, transparent: true, toneMapped: false })); m.visible = false; m.position.z = 60; scene.add(m); return m; });

// ---------- state
let bmw, hon, barB, barH;
const BMW_BASE = 596, HON_BASE = 1451;

// bar keyframes
const KB = [
  { t: -1, x0: 100, len: 800, label: 'BMW WAGON ~$8K', name: '' },
  { t: 4.40, show: false },
  { t: 6.90, x0: 350, len: 580, label: '~230 HP', name: 'BMW' },
  { t: 12.00, show: false },
  { t: 14.10, x0: 350, len: 580, label: '~7 SEC', name: 'BMW' },
  { t: 17.20, show: false },
  { t: 17.95, x0: 350, len: 580, label: '~$8K', name: 'BMW' },
  { t: 22.00, show: false },
  { t: 22.90, x0: 350, len: 541, label: '$$$', name: 'BMW' },
  { t: 25.40, show: false },
  { t: 27.10, x0: 100, len: 800, label: 'A: FAST + FUN', name: '' },
  { t: 30.30, x0: 100, len: 800, label: 'BMW WAGON ~$8K', name: '' },
];
const KH = [
  { t: 2.50, x0: 100, len: 800, label: 'HONDA ACCORD ~$3K', name: '' },
  { t: 4.40, show: false },
  { t: 9.50, x0: 350, len: 354, label: '~140 HP', name: 'HONDA' },
  { t: 12.00, show: false },
  { t: 15.15, x0: 350, len: 478, label: '8-9 SEC', name: 'HONDA' },
  { t: 17.20, show: false },
  { t: 19.10, x0: 350, len: 218, label: '~$3K', name: 'HONDA' },
  { t: 22.00, show: false },
  { t: 23.85, x0: 350, len: 236, label: '$', name: 'HONDA' },
  { t: 25.40, show: false },
  { t: 28.07, x0: 100, len: 800, label: 'B: CHEAP + EASY', name: '' },
  { t: 30.30, show: false },
];
function barAt(K, t) {
  let idx = -1; for (let i = 0; i < K.length; i++) if (K[i].t <= t) idx = i;
  if (idx < 0) return { x0: 100, len: 0, label: '', name: '' };
  const cur = K[idx]; let prev = null; for (let i = idx - 1; i >= 0; i--) { prev = K[i]; break; }
  const D = idx === 0 && cur.t < 0 ? 0.0001 : .42; const p = eoBack(clamp((t - cur.t) / D));
  const tgt = cur.show === false ? { x0: prev ? prev.x0 || 100 : 100, len: 0 } : cur;
  // base = previous visible state or zero length at same x0
  let from = { x0: tgt.x0, len: 0 };
  if (prev && prev.show !== false && cur.show === false) from = { x0: prev.x0, len: prev.len };
  const len = lerp(from.len, tgt.len, cur.show === false ? eio3(clamp((t - cur.t) / .35)) : p);
  const lab = cur.show === false ? (prev ? prev.label : '') : cur.label;
  const nm = cur.show === false ? (prev ? prev.name : '') : cur.name;
  return { x0: tgt.x0, len: Math.max(0, len), label: lab, name: nm };
}

const CAPS = [
  [0.0, 2.45, '$8K BMW WAGON', '$8K'], [2.5, 4.33, 'OR A $3K HONDA?', '$3K'], [4.37, 5.45, '4 ROUNDS DECIDE', '4'],
  [5.5, 6.85, 'MORE POWER?', 'POWER'], [6.9, 9.45, 'BMW: ~230 HP', '230'], [9.5, 10.85, 'HONDA: ~140 HP', '140'], [10.9, 12.2, 'POINT: BMW!', 'BMW!'],
  [12.26, 14.05, 'FASTER TO 60?', '60'], [14.1, 15.1, 'BMW: ~7 SEC', '7'], [15.15, 15.95, 'HONDA: 8-9 SEC', '8-9'], [16.0, 17.45, 'POINT: BMW!', 'BMW!'],
  [17.5, 19.05, 'WHAT ABOUT PRICE?', 'PRICE?'], [19.1, 20.95, 'THOUSANDS LESS', 'LESS'], [21.0, 22.15, 'POINT: HONDA!', 'HONDA!'],
  [22.18, 23.8, 'REPAIR BILLS', 'REPAIR'], [23.85, 25.55, 'EASY OWNERSHIP', 'EASY'], [25.6, 27.05, 'TIED: 2 - 2', '2'],
  [27.1, 28.0, 'FAST AND FUN?', 'FUN?'], [28.07, 28.98, 'CHEAP AND EASY?', 'EASY?'], [29.03, 30.4, 'BUY A OR B?', 'A OR B?'], [30.4, 31.2, '$8K BMW WAGON', '$8K'],
];
const CHIPS = [
  [0, 4.37, 'USED CAR SHOWDOWN'], [4.37, 5.5, '4 ROUNDS · 2 CARS'], [5.5, 12.26, 'ROUND 1 · POWER'], [12.26, 17.5, 'ROUND 2 · 0-60 MPH'],
  [17.5, 22.18, 'ROUND 3 · PRICE'], [22.18, 25.6, 'ROUND 4 · REPAIRS'], [25.6, 29.03, 'TIED ON PAPER'], [29.03, 31.1, 'COMMENT: A OR B'],
];
const POINTS = [[10.9, 'b'], [16.0, 'b'], [21.0, 'h'], [25.6, 'h']];
const THUDS = [10.9, 16.0, 21.0, 25.6, 29.03];
const PUNCH = [2.5, 4.37, 5.5, 12.26, 17.5, 22.18, 25.6, 29.03];

// ---------- DOM refs
const $ = (id) => document.getElementById(id);
const world = $('world'), scoreEl = $('score'), chipEl = $('chip'), capEl = $('cap'), flash = $('flash'), stage = $('stage');
function mkDom(cls, parent) { const d = document.createElement('div'); d.className = cls; parent.appendChild(d); return d; }
const labB = mkDom('blab', world), labH = mkDom('blab', world), nmB = mkDom('bname', world), nmH = mkDom('bname', world);
const plusB = mkDom('abs plus', world), plusH = mkDom('abs plus', world);
plusB.style.color = '#35d0ff'; plusH.style.color = '#ff8a1f';
plusB.textContent = plusH.textContent = '+1';
const ROW_B = 622, ROW_H = 1085;
[labB, nmB].forEach((e) => (e.style.top = ROW_B + 'px')); [labH, nmH].forEach((e) => (e.style.top = ROW_H + 'px'));

function setLabels(lab, nm, st, row) {
  if (st.len < 80) { lab.style.display = 'none'; nm.style.display = 'none'; return; }
  lab.style.display = 'block'; lab.textContent = st.label;
  const inner = st.len - 80; lab.style.width = inner + 'px'; lab.style.left = (st.x0 + 40) + 'px';
  lab.style.whiteSpace = 'nowrap'; lab.style.overflow = 'visible'; const need = Math.max(st.label.length * 37, 60); lab.style.opacity = clamp(((st.len - 80) / need - .9) / .2);
  if (st.name) { nm.style.display = 'block'; nm.textContent = st.name; nm.style.width = '260px'; nm.style.left = (st.x0 - 272) + 'px'; nm.style.opacity = clamp((st.len - 60) / 100); } else nm.style.display = 'none';
}

let lastScoreKey = '', lastChip = -1, lastCap = -1;
let tickers = {};

// ---------- frame
function frame(t) {
  t = clamp(t, 0, DUR);
  bgMat.uniforms.uT.value = t;
  // camera push + punches
  let punch = 0; for (const p of PUNCH) { const d = t - p; if (d >= 0 && d < .45) punch += 50 * Math.exp(-d * 9) * Math.cos(d * 7); }
  const push = 110 * eio3(t / DUR) + punch;
  camera.position.set(0, 0, CAMZ - push); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
  const s = CAMZ / (CAMZ - push);
  world.style.transform = `scale(${s})`;
  // shake
  let sh = 0; for (const p of THUDS) { const d = t - p; if (d >= 0 && d < .4) sh += 12 * Math.exp(-d * 11) * Math.sin(d * 70); }
  stage.style.transform = `translate(${sh.toFixed(2)}px,${(sh * .6).toFixed(2)}px) scale(1.014)`;
  let fl = 0; for (const p of THUDS) { const d = t - p; if (d >= 0 && d < .18) fl = Math.max(fl, .28 * (1 - d / .18)); }
  flash.style.opacity = fl;

  // cars
  const sway = (ph) => .06 * Math.sin(t * 1.25 + ph);
  let bobB = 3 * Math.sin(t * 5.2), bobH = 3 * Math.sin(t * 5.2 + 1.3);
  for (const p of POINTS) { const d = t - p[0]; if (d >= 0 && d < .6) { const k = 14 * Math.exp(-d * 7) * Math.sin(d * 24); if (p[1] === 'b') bobB += k; else bobH += k; } }
  bmw.pivot.position.y = bobB; bmw.pivot.rotation.y = sway(0); bmw.pivot.rotation.z = .006 * Math.sin(t * 5.2);
  hon.pivot.position.y = bobH; hon.pivot.rotation.y = sway(2); hon.pivot.rotation.z = .006 * Math.sin(t * 5.2 + 1.3);
  // honda entrance / exit
  let hx = 0, hs = 1;
  if (t < 2.5) { hx = -1500; } else if (t < 3.3) { const p = eoBack((t - 2.5) / .8); hx = lerp(-1300, 0, p); hs = 1 + .12 * (1 - eo3((t - 2.5) / .8)); }
  if (t > 30.2) { const p = clamp((t - 30.2) / .8); hx = lerp(0, 1500, p * p * p); hs = 1 + .12 * p; }
  hon.g.position.x = hx; hon.pivot.scale.x = hs;
  // bmw intro nudge (alive from frame 0)
  bmw.g.position.x = t < .9 ? lerp(-26, 0, eo3(t / .9)) : 0;
  // sweeps and dims
  const sw = (ph) => { const c = ((t + ph) % 4.2) / 4.2; return -.4 + 2.0 * c; };
  bmw.m.userData.u.uSweep.value = sw(0); hon.m.userData.u.uSweep.value = sw(2.1);
  let dB = 1, dH = 1, fB = 0, fH = 0;
  if (t >= 27.1 && t < 28.0) { dH = .5; fB = .6; } else if (t >= 28.07 && t < 29.0) { dB = .5; fH = .6; }
  for (const p of POINTS) { const d = t - p[0]; if (d >= 0 && d < .5) { if (p[1] === 'b') fB = Math.max(fB, 1 - d / .5); else fH = Math.max(fH, 1 - d / .5); } }
  bmw.m.userData.u.uDim.value = dB; bmw.m.userData.u.uFlash.value = fB; hon.m.userData.u.uDim.value = dH; hon.m.userData.u.uFlash.value = fH;
  bmw.mr.userData.u.uDim.value = dB; hon.mr.userData.u.uDim.value = dH;
  bmw.mr.userData.u.uSweep.value = -1; hon.mr.userData.u.uSweep.value = -1;

  // bars
  const sb = barAt(KB, t), shn = barAt(KH, t);
  setBar(barB, sb.x0, sb.len); setBar(barH, shn.x0, shn.len);
  setLabels(labB, nmB, sb); setLabels(labH, nmH, shn);

  // props
  for (const k in props) props[k].visible = false;
  let pk = null, pt0 = 0;
  if (t < 5.5) { pk = 'vs'; pt0 = 0; } else if (t < 12.26) { pk = 'turbine'; pt0 = 5.5; } else if (t < 17.5) { pk = 'watch'; pt0 = 12.26; }
  else if (t < 22.18) { pk = 'coins'; pt0 = 17.5; } else if (t < 25.6) { pk = 'gear'; pt0 = 22.18; } else if (t < 29.03) { pk = 'tie'; pt0 = 25.6; } else if (t < 30.5) { pk = 'btn'; pt0 = 29.03; } else { pk = 'vs'; pt0 = 30.5; }
  const P = props[pk]; P.visible = true;
  const age = t - pt0; const appear = (t < .01) ? 1 : eoBack(clamp(age / (pk === 'vs' && t > 30 ? .45 : .5)));
  let pscale = Math.max(.001, appear); let outk = 1; if (pk === 'btn' && t > 30.0) outk = 1 - eio3((t - 30.0) / .5); if (pk === 'vs' && t > 5.0 && t < 10) outk = 1 - eio3((t - 5.0) / .5);
  P.scale.setScalar(pscale * Math.max(outk, .001));
  P.rotation.set(0, 0, 0); P.position.y = PROP_Y; P.position.z = 80; P.position.x = 0;
  const wob = Math.sin(t * 1.6);
  if (pk === 'vs') { P.rotation.y = .6 * Math.sin(t * 1.5); P.rotation.x = .12 * Math.sin(t * 1.1); P.position.y = PROP_Y + 8 * Math.sin(t * 2.4); }
  if (pk === 'tie') { P.rotation.y = .55 * Math.sin(age * 2.0 + 1); P.rotation.x = .1 * Math.sin(age * 1.3); }
  if (pk === 'turbine') {
    P.rotation.y = .55 * Math.sin(age * 1.3 + .6); P.rotation.x = -.28 + .08 * Math.sin(age * 1.7);
    P.userData.rot.rotation.z = -(age * 7.5 + 8 * Math.sin(age * .8));
    const pts = P.userData.pts, m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc3 = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < 70; i++) { const ph = (age * .55 + i * .131) % 1; const a = i * 2.4 + age * 3.2; const r = 190 - ph * 150; const z = 150 - ph * 300; m.compose(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z), q, new THREE.Vector3(1, 1, 1).multiplyScalar(Math.sin(ph * Math.PI) * 1.3 + .1)); pts.setMatrixAt(i, m); }
    pts.instanceMatrix.needsUpdate = true;
  }
  if (pk === 'watch') {
    P.position.y = PROP_Y - 16; P.scale.multiplyScalar(.9);
    P.rotation.y = .5 * Math.sin(age * 1.4 + .3); P.rotation.x = -.18 + .06 * Math.sin(age * 1.9);
    let ang = 0; const ghost = P.userData.ghost;
    const run1 = clamp((t - 14.1) / 1.0), reset = clamp((t - 15.0) / .15), run2 = clamp((t - 15.15) / .8);
    const a7 = 7 / 10 * Math.PI * 2, a85 = 8.5 / 10 * Math.PI * 2;
    if (t < 14.1) ang = 0.15 * Math.sin(age * 9) * eio3(1 - age / 1.8); // idle tremble
    else if (t < 15.0) ang = a7 * eio3(run1);
    else if (t < 15.15) ang = a7 * (1 - eio3(reset));
    else ang = a85 * eio3(run2);
    P.userData.hand.rotation.z = -ang; ghost.visible = t >= 15.15; ghost.rotation.z = -a7;
  }
  if (pk === 'coins') {
    P.rotation.y = .5 * Math.sin(age * 1.2);
    for (const c of P.userData.coins) {
      const start = (c.x < 0 ? 17.95 : 19.1) + c.i * .075; const p = eoBounce(clamp((t - start) / .55));
      const rest = -90 + c.i * 25; const y = lerp(520, rest, p);
      c.obj.position.set(c.x, y, 0); c.obj.rotation.y = (1 - p) * 4 + (c.x < 0 ? .1 : -.1) * c.i; c.obj.visible = t >= start - .001;
    }
  }
  if (pk === 'gear') {
    P.rotation.y = .5 * Math.sin(age * 1.3 + .4); P.rotation.x = -.15;
    P.userData.rot.rotation.z = age * 2.2; P.userData.sp.rotation.z = -.7 + .22 * Math.sin(age * 3.2);
  }
  if (pk === 'btn') {
    P.rotation.x = -.14; P.rotation.y = .32 * Math.sin(age * 1.6);
    P.userData.b.forEach((b, i) => { const press = .5 + .5 * Math.sin(age * 5.2 + i * Math.PI); b.scale.z = 1; b.position.z = -press * 10; b.children[1].scale.y = 1 - press * .12; b.children[1].position.z = 10 - press * 4; b.children[2].position.z = 42 - press * 7; });
  }

  // rings on point
  rings.forEach((r, i) => {
    r.visible = false; for (const p of POINTS) { if ((p[1] === 'b') !== (i === 0)) continue; const d = t - p[0]; if (d >= 0 && d < .7) { r.visible = true; const k = eo3(d / .7); r.scale.setScalar(.8 + 1.7 * k); r.material.opacity = 1 - k; r.position.set(0, py(i === 0 ? BMW_BASE - CAR_H / 2 : HON_BASE - CAR_H / 2), 60); } }
  });

  // DOM: plus pops
  [[plusB, 'b', BMW_BASE], [plusH, 'h', HON_BASE]].forEach(([el, who, base]) => {
    el.style.display = 'none';
    for (const p of POINTS) { if (p[1] !== who) continue; const d = t - p[0]; if (d >= 0 && d < 1.0) { el.style.display = 'block'; const k = eoBack(d / .3); el.style.opacity = d < .7 ? 1 : 1 - (d - .7) / .3; el.style.left = (700) + 'px'; el.style.top = (base - CAR_H - 20 - 60 * eo3(d / 1.0)) + 'px'; el.style.transform = `scale(${(.4 + .6 * k).toFixed(3)})`; } }
  });

  // score
  let sB = 0, sH = 0; for (const p of POINTS) { if (t >= p[0]) { if (p[1] === 'b') sB++; else sH++; } }
  const skey = `${sB}-${sH}-${t >= 4.37 ? 1 : 0}`;
  if (skey !== lastScoreKey) { lastScoreKey = skey; scoreEl.innerHTML = t >= 4.37 ? `<span class="p"><span style="color:#35d0ff">BMW</span> <b id="nb">${sB}</b> – <b id="nh">${sH}</b> <span style="color:#ff8a1f">HONDA</span></span>` : ''; }
  scoreEl.style.opacity = t < 4.37 ? 0 : (t > 30.3 ? 1 - clamp((t - 30.3) / .5) : 1);
  const nb = document.getElementById('nb'), nh = document.getElementById('nh');
  for (const p of POINTS) { const d = t - p[0]; if (d >= 0 && d < .5) { const el = p[1] === 'b' ? nb : nh; if (el) el.style.transform = `scale(${(1 + .7 * Math.sin(d / .5 * Math.PI) * (1 - d / .5)).toFixed(3)})`; } }
  if (nb && !POINTS.some((p) => p[1] === 'b' && t - p[0] >= 0 && t - p[0] < .5)) nb.style.transform = 'none';
  if (nh && !POINTS.some((p) => p[1] === 'h' && t - p[0] >= 0 && t - p[0] < .5)) nh.style.transform = 'none';

  // chip
  let ci = 0; CHIPS.forEach((c, i) => { if (t >= c[0]) ci = i; });
  if (ci !== lastChip) { lastChip = ci; chipEl.innerHTML = `<span>${CHIPS[ci][2]}</span>`; }
  const cage = t - CHIPS[ci][0]; const chipSpan = chipEl.firstChild;
  if (ci === 0 && t < .05) chipSpan.style.transform = 'none'; else { const k = eoBack(cage / .4); chipSpan.style.transform = `perspective(600px) rotateX(${((1 - clamp(cage / .35)) * -85).toFixed(1)}deg) scale(${(.9 + .1 * k).toFixed(3)})`; }
  chipEl.style.opacity = t > 30.35 ? 1 - clamp((t - 30.35) / .5) * 0 : 1;
  if (t > 30.3) { chipSpan.textContent = 'USED CAR SHOWDOWN'; }

  // caption (word pop)
  let cpi = -1; CAPS.forEach((c, i) => { if (t >= c[0] && t < c[1] + .05) cpi = i; });
  if (cpi !== lastCap) {
    lastCap = cpi;
    if (cpi < 0) capEl.innerHTML = ''; else { const words = CAPS[cpi][2].split(' '); capEl.innerHTML = '<span class="p">' + words.map((w, i) => `<span class="w" style="color:${CAPS[cpi][3] && w.replace(/[^A-Z0-9$~-]/g, '').indexOf(CAPS[cpi][3].replace(/[^A-Z0-9$~-]/g, '')) >= 0 ? '#ffd400' : '#fff'}">${w}</span>`).join(' ') + '</span>'; }
  }
  if (cpi >= 0) { const ws = capEl.querySelectorAll('.w'); const a = cpi === 0 ? t + 1 : t - CAPS[cpi][0]; ws.forEach((w, i) => { const k = eoBack((a - i * .09) / .22); w.style.transform = `scale(${(Math.max(k, 0)).toFixed(3)})`; w.style.opacity = clamp((a - i * .09) / .08); }); }
  capEl.style.opacity = 1;

  renderer.render(scene, camera);
}

// ---------- boot
(async () => {
  await document.fonts.load('800 60px Inter'); await document.fonts.load('700 20px Inter');
  const [tb, th] = await Promise.all([loadTex('/assets/bmw.png'), loadTex('/assets/honda.png')]);
  const ttf = await (await fetch('/fonts/Inter-700.ttf')).arrayBuffer();
  const typeface = new TTFLoader().parse(ttf); fontGeo = new FontLoader().parse(typeface);
  bmw = makeCar(tb, BMW_BASE, CYAN); hon = makeCar(th, HON_BASE, ORANGE);
  barB = makeBar(CYAN, ROW_B + 42); barH = makeBar(ORANGE, ROW_H + 42);
  buildProps();
  window.frame = frame; window.READY = true; frame(0);
})();
