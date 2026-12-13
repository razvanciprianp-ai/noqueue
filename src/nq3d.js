/* NoQueue 3D: NIBIRU as a lit maquette that stands up out of the official festival map.
   Written from scratch at Hackstage on 13 December 2026. Uses three.js (MIT) and nothing else.
   What stands up (trees, stalls, signs, planets, the sea, the NIBIRU lettering, where people can walk)
   comes from tools/mapfeat.py, which reads the official map. The page talks to this file only
   through window.NQHolo.create(host, options), which returns the instance at the end. */
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import F from './nq3d-map.json';

const MW = 2240, MH = 1800, PXMIN_DEF = 218;
const wx = x => x - MW / 2, wz = y => y - MH / 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const lerpAngle = (a, b, t) => { let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; return a + d * t; };
const col = c => new THREE.Color(c);
const BUDGET = 38750;                             // 155,000 people, one light for every four
const MID = new THREE.Vector3(0, 0, 40);          // the middle of the festival, a little south of the map centre
const CINE0 = { az: .5, po: 1.0, d: .74, spd: .2 };   // the slow turn a view starts with when nobody steers it
const door = p => p.door ? { x: p.door[0], y: p.door[1], door: true } : p;   // where you walk to: the entrance of a fenced zone, or the place itself
const EXTRA = [
  { id: 'SD', n: 'Scena D', k: 'xstage', x: 1415, y: 1150, door: [1415, 1205], inf: { kind: 'stage', glyph: { t: 'L', v: 'D' } } },
  { id: 'HP', n: 'Hype Play', k: 'zone', x: 1505, y: 1370, door: [1362, 1380], inf: { kind: 'zone', name: 'Hype Play', glyph: { t: 'Z', v: 'E' } } }
];

/* the light of a July evening in Costinești, from the afternoon to the morning after (hours past 24 are after midnight) */
const SKY = [
  [16,   { hemiS: '#d4e6ff', hemiG: '#6f6a58', hemi: 1.1, sun: 2.4, sunC: '#fff4e0', az: 238, el: 52, tint: '#ffffff', glow: 0, night: 0 }],
  [19,   { hemiS: '#d8dcff', hemiG: '#6b6452', hemi: 1.0, sun: 2.1, sunC: '#ffe2b4', az: 262, el: 30, tint: '#fff6ea', glow: 0, night: 0 }],
  [20.3, { hemiS: '#ffb995', hemiG: '#4e3c48', hemi: .9, sun: 1.7, sunC: '#ff9a58', az: 288, el: 10, tint: '#ffdcc6', glow: .05, night: .12 }],
  [21.2, { hemiS: '#9a74c8', hemiG: '#2f2848', hemi: .8, sun: .6, sunC: '#ff7a6a', az: 298, el: 3, tint: '#b6a8e4', glow: .2, night: .55 }],
  [22.2, { hemiS: '#7476c8', hemiG: '#232046', hemi: .95, sun: .22, sunC: '#9aaaff', az: 120, el: 34, tint: '#b8bce6', glow: .24, night: 1 }],
  [28.6, { hemiS: '#7476c8', hemiG: '#232046', hemi: .95, sun: .22, sunC: '#9aaaff', az: 60, el: 30, tint: '#b8bce6', glow: .24, night: 1 }],
  [29.6, { hemiS: '#b49ad2', hemiG: '#3e344c', hemi: .85, sun: .8, sunC: '#ffb38a', az: 70, el: 6, tint: '#d2c6ea', glow: .12, night: .4 }]
];
function skyAt(h) {
  h = clamp(h, SKY[0][0], SKY[SKY.length - 1][0]);
  let i = 0; while (i < SKY.length - 2 && h > SKY[i + 1][0]) i++;
  const [h0, a] = SKY[i], [h1, b] = SKY[i + 1], t = clamp((h - h0) / (h1 - h0), 0, 1), o = {};
  for (const k in a) o[k] = typeof a[k] === 'number' ? lerp(a[k], b[k], t) : col(a[k]).lerp(col(b[k]), t);
  return o;
}

/* where people can walk: 1 = an alley, 2 = grass, 0 = trees, stalls or water (one cell = 4 map pixels) */
const GR = (() => {
  const g = F.grid, dec = b => { const s = atob(b), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
  const P = dec(g.path), L = dec(g.lawn), N = g.w * g.h, cell = new Uint8Array(N);
  for (let i = 0; i < N; i++) { const B = i >> 3, b = 7 - (i & 7); cell[i] = (P[B] >> b & 1) ? 1 : (L[B] >> b & 1) ? 2 : 0; }
  return { w: g.w, h: g.h, s: g.g, cell };
})();
const walkable = (x, y) => { const gx = x / GR.s | 0, gy = y / GR.s | 0; return gx >= 0 && gy >= 0 && gx < GR.w && gy < GR.h && GR.cell[gy * GR.w + gx] > 0; };

/* the shortest walk along the alleys (grass costs more than an alley), A* on the grid */
function findPath(ax, ay, bx, by) {
  const { w, h, s, cell } = GR, N = w * h;
  const snap = (x, y) => {
    x = clamp(x / s | 0, 0, w - 1); y = clamp(y / s | 0, 0, h - 1);
    if (cell[y * w + x]) return y * w + x;
    for (let r = 1; r < 30; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
      const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h && cell[Y * w + X]) return Y * w + X;
    }
    return -1;
  };
  const S = snap(ax, ay), T = snap(bx, by); if (S < 0 || T < 0) return null;
  const g = new Float32Array(N).fill(1e9), came = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  const tx = T % w, ty = T / w | 0, hh = i => { const dx = Math.abs(i % w - tx), dy = Math.abs((i / w | 0) - ty); return (dx + dy) + (1.4142 - 2) * Math.min(dx, dy); };
  const hp = [], hf = [];
  const push = (i, f) => { let k = hp.length; hp.push(i); hf.push(f); while (k > 0) { const p = (k - 1) >> 1; if (hf[p] <= f) break; hp[k] = hp[p]; hf[k] = hf[p]; k = p; } hp[k] = i; hf[k] = f; };
  const pop = () => { const top = hp[0], li = hp.pop(), lf = hf.pop(); if (hp.length) { let k = 0; for (;;) { let c = 2 * k + 1; if (c >= hp.length) break; if (c + 1 < hp.length && hf[c + 1] < hf[c]) c++; if (hf[c] >= lf) break; hp[k] = hp[c]; hf[k] = hf[c]; k = c; } hp[k] = li; hf[k] = lf; } return top; };
  g[S] = 0; push(S, hh(S));
  const DX = [1, -1, 0, 0, 1, 1, -1, -1], DY = [0, 0, 1, -1, 1, -1, 1, -1], DC = [1, 1, 1, 1, 1.4142, 1.4142, 1.4142, 1.4142];
  let it = 0;
  while (hp.length && it++ < 400000) {
    const i = pop(); if (done[i]) continue; done[i] = 1; if (i === T) break;
    const x = i % w, y = i / w | 0;
    for (let d = 0; d < 8; d++) {
      const X = x + DX[d], Y = y + DY[d]; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
      const j = Y * w + X, c = cell[j]; if (!c || done[j]) continue;
      if (d > 3 && (!cell[y * w + X] || !cell[Y * w + x])) continue;   // no cutting corners through a stall
      const ng = g[i] + DC[d] * (c === 1 ? 1 : 7);
      if (ng < g[j]) { g[j] = ng; came[j] = i; push(j, ng + hh(j)); }
    }
  }
  if (came[T] < 0 && S !== T) return null;
  const out = []; for (let i = T; i >= 0; i = came[i]) { out.push([(i % w + .5) * s, ((i / w | 0) + .5) * s]); if (i === S) break; }
  return out.reverse();
}

/* small textures drawn in code */
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const dotTexture = () => canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
const beamTexture = () => canvasTex(4, 128, (x) => { const g = x.createLinearGradient(0, 128, 0, 0);
  g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.6, 'rgba(255,255,255,.25)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); });
const chevronTexture = () => { const t = canvasTex(64, 64, (x) => {
  x.fillStyle = 'rgba(10,247,10,.92)'; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = 'rgba(4,60,4,.9)'; x.lineWidth = 9; x.lineJoin = 'round'; x.beginPath(); x.moveTo(14, 44); x.lineTo(32, 22); x.lineTo(50, 44); x.stroke(); });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };

/* a name pill that keeps the same size on screen */
function pill(text, o = {}) {
  const fs = o.size || 26, f = `700 ${fs}px Geist, "Segoe UI", system-ui, sans-serif`;
  const c = document.createElement('canvas'), x = c.getContext('2d'); x.font = f;
  const tw = Math.ceil(x.measureText(text).width), w = tw + fs * 1.3, h = Math.round(fs * 1.75), R = 2;
  c.width = Math.ceil(w * R); c.height = Math.ceil(h * R); x.scale(R, R); x.font = f;
  x.fillStyle = o.bg || 'rgba(8,8,22,.86)'; x.beginPath(); x.roundRect(0, 0, w, h, h / 2); x.fill();
  if (o.ring) { x.lineWidth = 2.5; x.strokeStyle = o.ring; x.beginPath(); x.roundRect(1.25, 1.25, w - 2.5, h - 2.5, h / 2); x.stroke(); }
  x.fillStyle = o.fg || '#fff'; x.textBaseline = 'middle'; x.fillText(text, fs * .65, h / 2 + 1);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, depthWrite: false, transparent: true, sizeAttenuation: false }));
  s.center.set(.5, 0); s.renderOrder = 20; s.userData.px = [w, h]; return s;
}

/* one polygon from the map, raised to a height, its roof and walls painted with the map itself */
function inside(pt, poly) {
  let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c;
  } return c;
}
function raise(poly, holes, hgt, P, U, C, wallShade = .74) {
  const v2 = p => new THREE.Vector2(p[0], p[1]);
  let outer = poly.map(v2); if (THREE.ShapeUtils.isClockWise(outer)) outer.reverse();
  const hs = (holes || []).map(hp => { const a = hp.map(v2); if (!THREE.ShapeUtils.isClockWise(a)) a.reverse(); return a; });
  let tris; try { tris = THREE.ShapeUtils.triangulateShape(outer, hs); } catch (e) { return; }
  const all = outer.concat(...hs);
  const put = (x, y, z, sh) => { P.push(wx(x), y, wz(z)); U.push(x / MW, 1 - z / MH); C.push(sh, sh, sh); };
  for (const [a, b, c] of tris) {
    const A = all[a], B = all[b], Cc = all[c];
    const ny = (B.x - A.x) * (Cc.y - A.y) - (B.y - A.y) * (Cc.x - A.x);   // in map space y points south, so this sign means "faces up"
    if (ny < 0) { put(A.x, hgt, A.y, 1); put(B.x, hgt, B.y, 1); put(Cc.x, hgt, Cc.y, 1); }
    else { put(A.x, hgt, A.y, 1); put(Cc.x, hgt, Cc.y, 1); put(B.x, hgt, B.y, 1); }
  }
  const rings = [poly].concat(holes || []);
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const ex = b[0] - a[0], ey = b[1] - a[1], L = Math.hypot(ex, ey); if (L < .5) continue;
    const nx = ey / L, ny = -ex / L;                                  // a normal; the quad is wound so it faces out of the shape
    const probe = [(a[0] + b[0]) / 2 + nx * .8, (a[1] + b[1]) / 2 + ny * .8];
    const inShape = inside(probe, poly) && !(holes || []).some(hh => inside(probe, hh));
    const A0 = [a[0], 0, a[1]], B0 = [b[0], 0, b[1]], A1 = [a[0], hgt, a[1]], B1 = [b[0], hgt, b[1]];
    const quad = inShape ? [A0, A1, B1, A0, B1, B0] : [A0, B1, A1, A0, B0, B1];
    for (const q of quad) put(q[0], q[1], q[2], q[1] > 0 ? wallShade : wallShade * .8);
  }
}
function geo(P, U, C) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  if (C) g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.computeVertexNormals(); return g;
}

function create(host, o = {}) {
  let renderer;
  try {
    const test = document.createElement('canvas');
    if (!(test.getContext('webgl2') || test.getContext('webgl'))) return { fail: true };
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return { fail: true }; }
  const reduced = !!o.reduced, safeTop = o.safeTop || 0, PXM = o.pxMin || PXMIN_DEF, inter0 = !!o.interactive;
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = !reduced; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  const cv = renderer.domElement; cv.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none';
  cv.setAttribute('aria-hidden', 'true');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 4, 30000);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -1250, right: 1250, top: 1050, bottom: -1050, near: 10, far: 7000 });
  sun.shadow.bias = -.0005; sun.shadow.normalBias = 1.2; scene.add(sun, sun.target);
  const stageGlow = [];

  /* a soft grain laid over the map at two sizes: up close the ground reads as grass, sand and paving instead of a stretched picture */
  const grain = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), d = x.createImageData(128, 128);
    let sd = 9; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < d.data.length; i += 4) { const v = 150 + rr() * 105; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); x.globalAlpha = .55; x.drawImage(c, 1, 0); x.drawImage(c, 0, 1);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; })();
  const grained = (m, big, small) => { m.onBeforeCompile = sh => { sh.uniforms.uGrain = { value: grain };
    sh.fragmentShader = 'uniform sampler2D uGrain;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      #ifdef USE_MAP
        float gn = texture2D(uGrain, vMapUv * ${big.toFixed(1)}).r * .6 + texture2D(uGrain, vMapUv * ${small.toFixed(1)}).r * .4;
        diffuseColor.rgb *= .8 + .32 * gn;
      #endif`); }; return m; };
  /* the table: the official map on a dark slab, like a maquette on a desk */
  const world = new THREE.Group(); scene.add(world);
  const mapTex = new THREE.Texture(); mapTex.colorSpace = THREE.SRGBColorSpace;
  const side = new THREE.MeshLambertMaterial({ color: 0x17162c });
  const ground = grained(new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x000000 }), 260, 61);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(MW, 30, MH), [side, side, ground, side, side, side]);
  slab.position.y = -15; slab.receiveShadow = true; world.add(slab);
  const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(MW, 30, MH)), new THREE.LineBasicMaterial({ color: 0x0AF70A, transparent: true, opacity: .55 }));
  edge.position.y = -15; world.add(edge);
  const grid = new THREE.GridHelper(MW, 56, 0x54d6ff, 0x54d6ff); grid.material.transparent = true; grid.material.opacity = .22; grid.position.y = .7; grid.scale.z = MH / MW; grid.visible = false; world.add(grid);

  /* what stands up out of the map */
  const feat = new THREE.Group(); world.add(feat);
  const featMat = grained(new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true, emissive: 0x000000 }), 520, 140);
  /* everything that stands up is also written into a height grid: walkers go round it, and pins, columns and signs stand on its roof */
  const HG = new Float32Array(GR.w * GR.h);
  const fillPoly = (poly, top) => {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of poly) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    const S = GR.s;
    for (let gy = Math.max(0, Math.floor(y0 / S)); gy <= Math.min(GR.h - 1, Math.floor(y1 / S)); gy++)
      for (let gx = Math.max(0, Math.floor(x0 / S)); gx <= Math.min(GR.w - 1, Math.floor(x1 / S)); gx++) {
        if (!inside([(gx + .5) * S, (gy + .5) * S], poly)) continue;
        const i = gy * GR.w + gx; if (HG[i] < top) HG[i] = top; GR.cell[i] = 0;
      }
  };
  const rectPoly = (cx, cy, L, Wd, a) => { const ca = Math.cos(a), sa = Math.sin(a), hl = L / 2, hw = Wd / 2;
    return [[cx + ca * hl - sa * hw, cy + sa * hl + ca * hw], [cx - ca * hl - sa * hw, cy - sa * hl + ca * hw], [cx - ca * hl + sa * hw, cy - sa * hl - ca * hw], [cx + ca * hl + sa * hw, cy + sa * hl - ca * hw]]; };
  const roofAt = (x, y) => { const gx = x / GR.s | 0, gy = y / GR.s | 0; let m = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = gx + dx, Y = gy + dy; if (X >= 0 && Y >= 0 && X < GR.w && Y < GR.h) m = Math.max(m, HG[Y * GR.w + X]); }
    return m; };
  /* triangles painted with the map seen from above, each turned to face away from the middle of its shape */
  let WALL = null;                                                    // when set, walls take this one map pixel instead of the stretched drawing
  const CREAM = [1000 / MW, 1 - 1000 / MH], PINKW = [1240 / MW, 1 - 540 / MH];
  const put3 = (P, U, C, q, sh) => { P.push(wx(q[0]), q[1], wz(q[2])); if (WALL && q.w) U.push(WALL[0], WALL[1]); else U.push(q[0] / MW, 1 - q[2] / MH); C.push(sh, sh, sh); };
  function tri(P, U, C, A, B, D, ref, sh) {
    const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const ox = (A[0] + B[0] + D[0]) / 3 - ref[0], oy = (A[1] + B[1] + D[1]) / 3 - ref[1], oz = (A[2] + B[2] + D[2]) / 3 - ref[2];
    if (nx * ox + ny * oy + nz * oz >= 0) { put3(P, U, C, A, sh); put3(P, U, C, B, sh); put3(P, U, C, D, sh); }
    else { put3(P, U, C, A, sh); put3(P, U, C, D, sh); put3(P, U, C, B, sh); }
  }
  function boxShape(P, U, C, cx, cy, L, Wd, a, y0, y1, shTop = 1, shSide = .78) {
    const q = rectPoly(cx, cy, L, Wd, a), ref = [cx, (y0 + y1) / 2, cy], b = q.map(p => [p[0], y0, p[1]]), t = q.map(p => [p[0], y1, p[1]]);
    tri(P, U, C, t[0], t[1], t[2], ref, shTop); tri(P, U, C, t[0], t[2], t[3], ref, shTop);
    const wv = q2 => Object.assign(q2.slice(), { w: 1 });
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, sh = i % 2 ? shSide : shSide * .88; tri(P, U, C, wv(b[i]), wv(b[j]), wv(t[j]), ref, sh); tri(P, U, C, wv(b[i]), wv(t[j]), wv(t[i]), ref, sh); }
  }
  function gable(P, U, C, cx, cy, L, Wd, a, yE, yR, sh = 1) {        // a pitched roof, its ridge along the long side
    const q = rectPoly(cx, cy, L, Wd, a), ca = Math.cos(a), sa = Math.sin(a);
    const r0 = [cx + ca * L / 2, yR, cy + sa * L / 2], r1 = [cx - ca * L / 2, yR, cy - sa * L / 2], e = q.map(p => [p[0], yE, p[1]]), ref = [cx, yE - 1, cy];
    tri(P, U, C, e[0], e[1], r1, ref, sh); tri(P, U, C, e[0], r1, r0, ref, sh);
    tri(P, U, C, e[3], e[2], r1, ref, sh * .86); tri(P, U, C, e[3], r1, r0, ref, sh * .86);
    tri(P, U, C, e[0], e[3], r0, ref, sh * .78); tri(P, U, C, e[1], e[2], r1, ref, sh * .78);
  }
  let seedS = 23; const rndS = () => (seedS = (seedS * 16807) % 2147483647) / 2147483647;
  {
    const P = [], U = [], C = [];
    const nearStage = (x, y) => Math.hypot(x - 1120, y - 1500) < 170 || Math.hypot(x - 1830, y - 592) < 120;   // the two big stages are built separately
    for (const b of F.blocks) {
      const cx = b.p.reduce((s2, p) => s2 + p[0], 0) / b.p.length, cy = b.p.reduce((s2, p) => s2 + p[1], 0) / b.p.length;
      if (nearStage(cx, cy)) continue;
      if (b.box) {                                                    // a rectangular building: walls, a darker cornice and a few units on the roof
        const e0 = b.p[0], e1 = b.p[1], e3 = b.p[3], L = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]), Wd = Math.hypot(e3[0] - e0[0], e3[1] - e0[1]), a = Math.atan2(e1[1] - e0[1], e1[0] - e0[0]);
        b.h = Math.min(b.h, 22);
        WALL = PINKW; boxShape(P, U, C, cx, cy, L, Wd, a, 0, b.h, 1, .74); WALL = null;
        boxShape(P, U, C, cx, cy, L + 3, Wd + 3, a, b.h, b.h + 2.2, .55, .5);
        const units = Math.min(3, Math.floor(L * Wd / 2500));
        for (let i = 0; i < units; i++) boxShape(P, U, C, cx + (rndS() - .5) * L * .5, cy + (rndS() - .5) * Wd * .5, 8, 6, a, b.h + 2.2, b.h + 7, .9, .62);
        fillPoly(rectPoly(cx, cy, L + 3, Wd + 3, a), b.h + 2.2);
      } else { const hh = Math.min(b.h, 15); raise(b.p, null, hh, P, U, C); fillPoly(b.p, hh); }
    }
    for (const [cx, cy, L, Wd, a, n] of F.stalls || []) {           // market stalls in rows: a box with a striped pitched awning each
      if (nearStage(cx, cy)) continue;
      const u = L / n, ca = Math.cos(a), sa = Math.sin(a), bh = 10 + Math.min(4, Wd * .08), rh = clamp(Wd * .3, 5, 12);
      for (let i = 0; i < n; i++) {
        const t = -L / 2 + u * (i + .5), x = cx + ca * t, y = cy + sa * t;
        WALL = CREAM; boxShape(P, U, C, x, y, u - 3, Wd * .8, a, 0, bh, .95, .82); WALL = null;
        boxShape(P, U, C, x, y, u - 3.6, Wd * .82, a, bh * .42, bh * .5, .32, .3);   // the counter: a dark band all round
        gable(P, U, C, x, y, u - 1, Wd * 1.04, a, bh, bh + rh, 1);
      }
      fillPoly(rectPoly(cx, cy, L, Wd * 1.04, a), bh + rh);
    }
    for (const [cx, cy, L, Wd, a] of F.tents || []) {                 // the camping: little A-frame tents
      gable(P, U, C, cx, cy, L, Wd * 1.1, a, .5, Math.min(16, Wd * .75), 1);
      fillPoly(rectPoly(cx, cy, L, Wd * 1.1, a), Math.min(16, Wd * .75));
    }
    for (const [x, y, r] of F.signs) {                                // the round signs on open ground become low pucks, their letter on top
      if (roofAt(x, y) > 0) continue;
      const ring = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; ring.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
      raise(ring, null, 4, P, U, C, .6);
    }
    for (const [x, y, r, a] of F.sails || []) for (let k = 0; k < 4; k++) {   // the poles of the sun sails
      const ang = a + k * Math.PI / 2; boxShape(P, U, C, x + Math.cos(ang) * r * .92, y + Math.sin(ang) * r * .92, 1.6, 1.6, ang, 0, 15, .7, .7);
    }
    const blocks = new THREE.Mesh(geo(P, U, C), featMat); blocks.castShadow = blocks.receiveShadow = true; feat.add(blocks);
    const L = [], LU = [], LC = [];                                   // the NIBIRU lettering, raised in black
    for (const l of F.letters) raise(l.p, l.holes, 9, L, LU, LC, .7);
    const letters = new THREE.Mesh(geo(L, LU, LC), new THREE.MeshStandardMaterial({ color: 0x15151c, roughness: .38, metalness: .25, vertexColors: true }));
    letters.castShadow = true; feat.add(letters);
  }
  /* sun sails: four-pointed cream canopies; parasols: small octagonal umbrellas on the alleys */
  {
    const P = [];
    for (const [x, y, r, a] of F.sails || []) {
      const apex = [x, 22, y];
      for (let k = 0; k < 4; k++) {
        const t0 = a + k * Math.PI / 2, t1 = t0 + Math.PI / 4, t2 = t0 + Math.PI / 2;
        const tip0 = [x + Math.cos(t0) * r * .95, 15, y + Math.sin(t0) * r * .95], val = [x + Math.cos(t1) * r * .42, 19, y + Math.sin(t1) * r * .42], tip1 = [x + Math.cos(t2) * r * .95, 15, y + Math.sin(t2) * r * .95];
        for (const q of [apex, tip0, val, apex, val, tip1]) P.push(wx(q[0]), q[1], wz(q[2]));
      }
    }
    if (P.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xf1e6cf, side: THREE.DoubleSide })); m.castShadow = true; feat.add(m); }
    const PS = F.parasols || [];
    if (PS.length) {
      const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.7, .7, 1, 5).translate(0, .5, 0), side, PS.length);
      const tops = new THREE.InstancedMesh(new THREE.ConeGeometry(1, .42, 8).translate(0, .21, 0), new THREE.MeshLambertMaterial(), PS.length);
      const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), c4 = new THREE.Color();
      PS.forEach(([x, y, r], i) => {
        m4.compose(new THREE.Vector3(wx(x), 0, wz(y)), q4.identity(), new THREE.Vector3(1, 15, 1)); poles.setMatrixAt(i, m4);
        m4.compose(new THREE.Vector3(wx(x), 15, wz(y)), q4.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rndS() * 3), new THREE.Vector3(r * 1.1, r * 1.1, r * 1.1)); tops.setMatrixAt(i, m4);
        tops.setColorAt(i, c4.set(i % 2 ? '#f0dcb4' : '#e2c08e'));
      });
      poles.castShadow = tops.castShadow = true; feat.add(poles, tops);
    }
  }
  /* trees: a crown and a trunk, coloured like the tree on the map */
  const treeMat = new THREE.MeshLambertMaterial({ flatShading: true });
  const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), treeMat, F.trees.length);
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.14, .2, 1, 6).translate(0, .5, 0), new THREE.MeshLambertMaterial({ color: 0x6b4a32 }), F.trees.length);
  {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    F.trees.forEach(([x, y, r, hex], i) => {
      const tr = r * .9;
      if (HG[(y / GR.s | 0) * GR.w + (x / GR.s | 0)] > 0) { m.makeScale(0, 0, 0); trunks.setMatrixAt(i, m); crowns.setMatrixAt(i, m); return; }
      m.compose(new THREE.Vector3(wx(x), 0, wz(y)), q.identity(), new THREE.Vector3(r * .9, tr, r * .9)); trunks.setMatrixAt(i, m);
      { const gx = x / GR.s | 0, gy = y / GR.s | 0, j = gy * GR.w + gx; GR.cell[j] = 0; if (r > 14 && gx > 0 && gy > 0 && gx < GR.w - 1 && gy < GR.h - 1) GR.cell[j - 1] = GR.cell[j + 1] = GR.cell[j - GR.w] = GR.cell[j + GR.w] = 0; }
      e.set(rnd() * .4, rnd() * 6.28, rnd() * .4);
      m.compose(new THREE.Vector3(wx(x), tr + r * .82, wz(y)), q.setFromEuler(e), new THREE.Vector3(r, r * (1 + rnd() * .25), r));
      crowns.setMatrixAt(i, m);
      c.set(hex).offsetHSL((rnd() - .5) * .03, .1, .1 + (rnd() - .5) * .07); crowns.setColorAt(i, c);
    });
    crowns.castShadow = trunks.castShadow = true; crowns.receiveShadow = true;
    feat.add(crowns, trunks);
  }
  /* the planets in the park, painted with their own picture from the map */
  F.planets.forEach(([x, y, r]) => {
    const g = new THREE.SphereGeometry(r, 32, 20), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (x + p.getX(i)) / MW, 1 - (y + p.getZ(i)) / MH);
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3));
    const m = new THREE.Mesh(g, featMat); m.position.set(wx(x), r * .72, wz(y)); m.castShadow = true; feat.add(m);
  });
  /* round things on the map get round roofs: the carousel, the dome, the big tent in the park, and Saturn among the planets */
  const planar = (g, cx, cy) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (cx + p.getX(i)) / MW, 1 - (cy + p.getZ(i)) / MH);
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3).fill(1), 3)); return g; };
  const roofed = (x, y, r, wallH, roofH, seg = 24) => {
    const wall = new THREE.Mesh(planar(new THREE.CylinderGeometry(r * .82, r * .82, wallH, seg, 1).translate(0, wallH / 2, 0), x, y), featMat);
    const roof = new THREE.Mesh(planar(new THREE.ConeGeometry(r, roofH, seg, 1).translate(0, wallH + roofH / 2, 0), x, y), featMat);
    const top = new THREE.Mesh(new THREE.SphereGeometry(Math.max(2, r * .06), 10, 8), new THREE.MeshStandardMaterial({ color: 0xff3f9f, emissive: 0xff3f9f, emissiveIntensity: .6 }));
    top.position.y = wallH + roofH + 1;
    const g = new THREE.Group(); g.add(wall, roof, top); g.position.set(wx(x), 0, wz(y)); wall.castShadow = roof.castShadow = true; wall.receiveShadow = true; feat.add(g); return g;
  };
  (F.rounds || []).forEach(([x, y, r]) => {
    fillPoly(rectPoly(x, y, r * 1.6, r * 1.6, 0), r > 55 ? 20 + r * .9 : r * .8);
    if (r > 55) roofed(x, y, r, 20, r * .9, 32);
    else if (Math.hypot(x - 610, y - 483) < 40) roofed(x, y, r, 10, r * .8);
    else { const m = new THREE.Mesh(planar(new THREE.SphereGeometry(r, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), x, y), featMat); m.position.set(wx(x), 0, wz(y)); m.castShadow = true; feat.add(m); }
  });
  {
    const sat = new THREE.Mesh(planar(new THREE.SphereGeometry(27, 32, 20), 372, 1277), featMat); sat.position.set(wx(372), 20, wz(1277)); sat.castShadow = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(50, 2.6, 6, 64), new THREE.MeshStandardMaterial({ color: 0xcdb68f, roughness: .6 }));
    ring.position.copy(sat.position); ring.rotation.set(Math.PI / 2 - .32, .12, 0); ring.castShadow = true; feat.add(sat, ring);
  }
  /* small warm lights along the alleys, lit after sunset */
  const lampMat = new THREE.PointsMaterial({ size: 5.5, map: null, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true });
  {
    const { w, h, s: gs, cell } = GR, P = [], C = [], warm = [col('#ffd9a0'), col('#ffc070'), col('#ffb6e6'), col('#fff1d6')];
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let gy = 1; gy < h - 1; gy++) for (let gx = 1; gx < w - 1; gx++) {
      const i = gy * w + gx; if (cell[i] !== 1) continue;
      if ((cell[i - 1] && cell[i + 1] && cell[i - w] && cell[i + w]) || rnd() > .2) continue;
      P.push(wx((gx + .5) * gs), 8, wz((gy + .5) * gs)); const c = warm[(rnd() * 4) | 0]; C.push(c.r, c.g, c.b);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
    const lamps = new THREE.Points(g, lampMat); lamps.frustumCulled = false; feat.add(lamps);
  }
  /* the sea: moving water on top of the blue of the map */
  const seaMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 }, night: { value: 1 }, day: { value: col('#55bdf0') }, dark: { value: col('#163f7a') } },
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float t, night; uniform vec3 day, dark; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 p = vP * .025; float w = n(p + vec2(t * .12, t * .05)) * .6 + n(p * 2.7 - vec2(t * .08, t * .17)) * .4;
        vec3 c = mix(day, dark, night) * (.82 + .36 * w);
        float sp = pow(max(0., n(p * 7. + t * .5) - .58) / .42, 5.) * (.45 + .9 * night);
        gl_FragColor = vec4(c + sp * vec3(.85, .92, 1.), .86); }`
  });
  F.sea.forEach(poly => {
    const pts = poly.map(p => new THREE.Vector2(p[0], p[1])); if (THREE.ShapeUtils.isClockWise(pts)) pts.reverse();
    const tris = THREE.ShapeUtils.triangulateShape(pts, []), P = [];
    tris.forEach(t => t.forEach(i => P.push(wx(pts[i].x), 1.2, wz(pts[i].y))));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    feat.add(new THREE.Mesh(g, seaMat));
  });
  /* the round signs also stand up as small boards you can read from any angle */
  const signG = new THREE.Group(); feat.add(signG);
  function buildSigns(img) {
    signG.clear();
    F.signs.forEach(([x, y, r]) => {
      if (r < 13 || Math.hypot(x - 1120, y - 1500) < 190 || Math.hypot(x - 1830, y - 592) < 130) return;   // the stages carry their own name
      const t = canvasTex(96, 96, (c) => {
        c.save(); c.beginPath(); c.arc(48, 48, 44, 0, Math.PI * 2); c.clip();
        c.drawImage(img, x - r * 1.08, y - r * 1.08, r * 2.16, r * 2.16, 0, 0, 96, 96); c.restore();
        c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(48, 48, 44, 0, Math.PI * 2); c.stroke();
      });
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
      const base = roofAt(x, y), size = clamp(r * 2.1, 30, 60); s.scale.set(size, size, 1); s.position.set(wx(x), base + 22 + size * .5, wz(y)); s.userData.size = size; s.userData.base = base;
      signG.add(s);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 22, 5).translate(0, 11, 0), side); pole.position.set(wx(x), base, wz(y)); signG.add(pole);
    });
  }
  if (o.map) {
    new THREE.TextureLoader().load(o.map, t => {
      mapTex.image = t.image; mapTex.anisotropy = renderer.capabilities.getMaxAnisotropy(); mapTex.needsUpdate = true;
      ground.map = ground.emissiveMap = mapTex; featMat.map = featMat.emissiveMap = mapTex;
      ground.needsUpdate = featMat.needsUpdate = true; buildSigns(t.image); light(); dirty = 3;
    });
  }

  /* the places from the page, the people and the friends */
  const poiG = new THREE.Group(), crowdG = new THREE.Group(), colG = new THREE.Group(), domeG = new THREE.Group(), pinG = new THREE.Group(), fxG = new THREE.Group();
  world.add(poiG, crowdG, colG, domeG, pinG, fxG);
  const pick = [], places = new Map(), stages = [];
  let poiKey = '', data = { pois: [], friends: [], you: null, best: {}, live: [] }, feed = null, twinOn = false, modeReal = true;
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const MAT = {};
  const mat = (key, make) => MAT[key] || (MAT[key] = make());
  const std = (c, r = .8) => new THREE.MeshStandardMaterial({ color: col(c), roughness: r, metalness: .05 });
  const box = (w, h, d, m, x = 0, y = 0, z = 0) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y + h / 2, z); b.castShadow = b.receiveShadow = true; return b; };

  function stageMesh(p) {
    const g = new THREE.Group(), big = p.id === 'S1' ? 1.02 : .8;
    g.scale.setScalar(big);
    const dark = mat('stD', () => std('#3a3650', .6)), metal = mat('stM', () => new THREE.MeshStandardMaterial({ color: 0x9096a8, roughness: .35, metalness: .75 }));
    const pinkM = mat('stP', () => new THREE.MeshStandardMaterial({ color: 0xe0399a, roughness: .5, emissive: 0xe0399a, emissiveIntensity: 0 }));
    g.add(box(236, 14, 124, dark, 0, 0, 0));
    g.add(box(244, 3, 132, pinkM, 0, 14, 0));
    g.add(box(236, 100, 12, dark, 0, 17, -56));
    const strip = mat('stL', () => new THREE.MeshBasicMaterial({ color: 0xff3f9f, toneMapped: false }));   // light strips on the back of the stage
    [30, 58, 86].forEach(y => g.add(box(220, 2.2, 1, strip, 0, y, -62.6)));
    g.add(box(252, 2.5, 1, strip, 0, 128, -68.6)); g.add(box(252, 2.5, 1, strip, 0, 128, 68.6));
    [-110, 110].forEach(x => [-56, 56].forEach(z => g.add(box(5, 124, 5, metal, x, 0, z))));
    g.add(box(250, 7, 136, metal, 0, 124, 0));
    for (let i = -5; i <= 5; i++) g.add(box(2.2, 2.2, 132, metal, i * 22, 121, 0));
    const led = document.createElement('canvas'); led.width = 512; led.height = 200;
    const lt = new THREE.CanvasTexture(led); lt.colorSpace = THREE.SRGBColorSpace;
    const lm = new THREE.MeshBasicMaterial({ map: lt, toneMapped: false });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(160, 64), lm); screen.position.set(0, 66, -49.5); g.add(screen);
    [-140, 140].forEach(x => { g.add(box(24, 92, 24, dark, x, 0, -30));
      const s2 = new THREE.Mesh(new THREE.PlaneGeometry(20, 76), lm); s2.position.set(x, 48, -17.8); g.add(s2); });
    const beams = new THREE.Group(); beams.position.set(0, 134, -44); g.add(beams);   // the beams start on top of the roof, not inside it
    const bt = mat('beamT', beamTexture);
    ['#ff3f9f', '#ffd34a', '#0AF70A', '#6ad7ff', '#0AF70A', '#ff3f9f'].forEach((c, i) => {
      const m = new THREE.MeshBasicMaterial({ map: bt, color: col(c), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(22, 1.5, 760, 16, 1, true).translate(0, 380, 0), m);
      const arm = new THREE.Group(); arm.position.x = -100 + i * 40; arm.add(cone); arm.userData.ph = i * 1.1; beams.add(arm);
    });
    g.rotation.y = Math.atan2(wx(1120) - wx(p.x) || .0001, wz(900) - wz(p.y));
    const th = g.rotation.y, ct = Math.cos(th), st = Math.sin(th), toMap = ([lx, lz]) => [p.x + lx * big * ct + lz * big * st, p.y - lx * big * st + lz * big * ct];
    const block = (x0, x1, z0, z1, hgt) => fillPoly([[x1, z1], [x0, z1], [x0, z0], [x1, z0]].map(toMap), hgt * big);
    block(-160, 160, -72, 72, 131);
    if (p.id === 'S1') {                                              // the main stage is a T: a runway into the crowd, a round B-stage at its end, and the Golden Circle in front
      g.add(box(26, 10, 124, dark, 0, 0, 122)); g.add(box(29, 2, 126, pinkM, 0, 10, 122));
      const bst = new THREE.Mesh(new THREE.CylinderGeometry(19, 19, 10, 32).translate(0, 5, 0), dark); bst.position.set(0, 0, 200); bst.castShadow = bst.receiveShadow = true; g.add(bst);
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(20.5, 20.5, 2, 32).translate(0, 11, 0), pinkM); brim.position.set(0, 0, 200); g.add(brim);
      block(-15, 15, 60, 184, 12); block(-20, 20, 180, 220, 12);
      const goldM = mat('gold', () => new THREE.MeshLambertMaterial({ color: 0xe0b84e, emissive: 0x9a7420, emissiveIntensity: .9 }));
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(300, 210).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc94d, transparent: true, opacity: .16, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1 }));
      floor.position.set(0, .3, 171); g.add(floor);
      [[-150, -28], [28, 150]].forEach(([a, b]) => { g.add(box(b - a, 4, 1.4, goldM, (a + b) / 2, 0, 276)); block(a, b, 273, 279, 4); });
      [-150, 150].forEach(x => { g.add(box(1.4, 4, 210, goldM, x, 0, 171)); block(x - 3, x + 3, 66, 276, 4); });
      const gt = canvasTex(512, 96, c => { c.font = '900 64px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,214,102,.95)'; c.fillText('GOLDEN CIRCLE', 256, 50); });
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(84, 15.75).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      gl.position.set(-100, .5, 264); g.add(gl);
    }
    return { g, screen: { cv: led, tex: lt, act: undefined, t0: 0 }, beams };
  }
  function buildPlaces() {
    poiG.clear(); pick.length = 0; places.clear(); stages.length = 0; stageGlow.length = 0;
    data.pois.forEach(p => {
      const g = new THREE.Group(); g.position.set(wx(p.x), 0, wz(p.y)); poiG.add(g);
      let m = null;
      if (p.k === 'stage') { m = stageMesh(p); g.add(m.g); m.g.traverse(c => { if (c.isMesh) { c.userData.id = p.id; pick.push(c); } }); }
      const R = p.k === 'stage' ? 150 : 30, Hh = p.k === 'stage' ? 160 : 60;
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(R, R, Hh, 10).translate(0, Hh / 2, 0), hitMat);
      hit.userData.id = p.id; g.add(hit); pick.push(hit);
      const lab = pill(p.k === 'stage' ? (p.sh || p.n) : p.n, p.k === 'stage' ? { size: 28, ring: '#0AF70A' } : { size: 22 });
      lab.position.set(wx(p.x), p.k === 'stage' ? (p.id === 'S1' ? 170 : 135) : 82, wz(p.y)); lab.visible = p.k === 'stage'; lab.userData.id = p.id; poiG.add(lab);
      if (p.k === 'stage') pick.push(lab);
      const rec = { p, m, lab, g }; places.set(p.id, rec); if (p.k === 'stage') stages.push(rec);
    });
    EXTRA.forEach(p => {
      const g = new THREE.Group(); g.position.set(wx(p.x), 0, wz(p.y)); poiG.add(g);
      const R = p.k === 'zone' ? 110 : 70, hit = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 50, 12).translate(0, 25, 0), hitMat);
      hit.userData.id = p.id; g.add(hit); pick.push(hit);
      const lab = pill(p.n, { size: 22 }); lab.position.set(wx(p.x), 90, wz(p.y)); lab.visible = false; lab.userData.id = p.id; poiG.add(lab);
      places.set(p.id, { p, m: null, lab, g });
    });
    pins.forEach(r => pick.push(r.head)); colMap.forEach(r => { pick.push(r.lab); });
    sizeLabels(); light();
  }
  function paintLED(rec, t) {
    const s = rec.m.screen, act = rec.p.act || '', live = !!act;
    if (s.act === act && !(live && t - s.t0 > 90)) return;
    s.t0 = t; const x = s.cv.getContext('2d'), w = s.cv.width, h = s.cv.height;
    const a = (t * .00008) % 1, g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, `hsl(${(a * 360) | 0},90%,${live ? 52 : 16}%)`); g.addColorStop(1, `hsl(${((a * 360 + 140) % 360) | 0},90%,${live ? 40 : 10}%)`);
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    if (live) {
      for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(255,255,255,${.05 + .05 * Math.sin(t * .004 + i)})`; x.fillRect(0, (i * 23 + t * .05) % h, w, 3); }
      x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(0, h * .62, w, h * .38);
      x.fillStyle = '#fff'; x.font = '800 54px Geist, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(act.toUpperCase().slice(0, 18), w / 2, h * .81);
    }
    s.tex.needsUpdate = true; s.act = act;
  }

  /* the crowd: for every zone a fixed cloud of lights on the alleys and lawns, filled from the middle out */
  const DOT = dotTexture(), zoneClouds = [];
  const NIGHTC = ['#fff1d6', '#fff1d6', '#fff1d6', '#fff1d6', '#ffe9c2', '#ffd34a', '#ff4fa8', '#6ad7ff', '#3dff6e', '#fff1d6'].map(col);
  function buildCrowd(zones) {
    crowdG.clear(); peopleG.clear(); crowdG.add(peopleG); zoneClouds.length = 0;
    const sum = zones.reduce((s, z) => s + z.r * z.r, 0) || 1;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    zones.forEach(z => {
      const n = Math.round(BUDGET * z.r * z.r / sum), pts = [];
      let tries = 0;
      while (pts.length < n && tries++ < n * 8) {
        const a = rnd() * Math.PI * 2, r = z.r * Math.sqrt(rnd()), x = z.x + Math.cos(a) * r, y = z.y + Math.sin(a) * r;
        if (!walkable(x, y)) continue;
        pts.push([r, wx(x), wz(y)]);
      }
      pts.sort((a, b) => a[0] - b[0]);
      const m = pts.length, pos = new Float32Array(m * 3), cn = new Float32Array(m * 3), cd = new Float32Array(m * 3), dayC = col('#3a2f4a');
      pts.forEach((p, i) => { pos.set([p[1], 2.5 + rnd() * 3, p[2]], i * 3); const c = NIGHTC[(rnd() * NIGHTC.length) | 0]; cn.set([c.r, c.g, c.b], i * 3); cd.set([dayC.r, dayC.g, dayC.b], i * 3); });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(cn.slice(), 3));
      const pm = new THREE.PointsMaterial({ size: 6.5, map: DOT, vertexColors: true, transparent: true, depthWrite: false, alphaTest: .02, sizeAttenuation: true });
      const pp = new THREE.Points(g, pm); pp.frustumCulled = false; g.setDrawRange(0, 0); crowdG.add(pp);
      const ppl = peopleFor(pts.map(p => [p[1], p[2]]), 520);
      zoneClouds.push({ z, pts: pp, n: m, cn, cd, shown: 0, want: 0, night: null, ppl });
    });
  }
  /* people, 1.8 m tall at the maquette's scale (one unit is about 25 cm): a body and a head, many at once */
  const PH = 7.2, SHIRTS = ['#f4f1ea', '#1d1d24', '#ff4fa8', '#ffd34a', '#3d7bff', '#2ee06f', '#ff5a3c', '#9b5cff', '#ffffff', '#20b2aa', '#f08a24'].map(col);
  const bodyGeo = new THREE.CylinderGeometry(.95, .62, PH * .78, 6, 1).translate(0, PH * .39, 0);
  const headGeo = new THREE.IcosahedronGeometry(.86, 0).translate(0, PH * .78 + .86, 0);
  const jumpU = { value: 0 };
  const dancing = m => { m.onBeforeCompile = sh => { sh.uniforms.uT = jumpU; sh.vertexShader = 'uniform float uT;\n' + sh.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\n#ifdef USE_INSTANCING\n float ph = instanceMatrix[3].x * .21 + instanceMatrix[3].z * .17;\n transformed.y += max(0., sin(uT * 6.5 + ph)) * .7;\n#endif'); }; return m; };
  const crowdBodyMat = dancing(new THREE.MeshLambertMaterial({ color: 0xffffff })), crowdHeadMat = dancing(new THREE.MeshLambertMaterial({ color: 0xe8b894 }));
  const queueBodyMat = new THREE.MeshLambertMaterial({ color: 0xffffff }), queueHeadMat = new THREE.MeshLambertMaterial({ color: 0xe8b894 });
  const peopleG = new THREE.Group(); crowdG.add(peopleG);
  function peopleFor(points, cap) {                                   // instanced people standing on the first points of a crowd zone
    const n = Math.min(cap, points.length), b = new THREE.InstancedMesh(bodyGeo, crowdBodyMat, n), h = new THREE.InstancedMesh(headGeo, crowdHeadMat, n);
    const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
    let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) {
      const [x, z] = points[i], sc = .9 + rnd() * .2; m4.compose(new THREE.Vector3(x, 0, z), q4.setFromAxisAngle(Y, rnd() * 6.28), new THREE.Vector3(sc, sc, sc));
      b.setMatrixAt(i, m4); h.setMatrixAt(i, m4); b.setColorAt(i, SHIRTS[(rnd() * SHIRTS.length) | 0]);
    }
    b.count = h.count = 0; b.frustumCulled = h.frustumCulled = false; peopleG.add(b, h); return { b, h, n };
  }
  const queueB = new THREE.InstancedMesh(bodyGeo, queueBodyMat, 1400), queueH = new THREE.InstancedMesh(headGeo, queueHeadMat, 1400);
  queueB.count = queueH.count = 0; queueB.frustumCulled = queueH.frustumCulled = false; colG.add(queueB, queueH);
  const colMap = new Map(), domes = [];
  const nearestOpen = (x, y) => { const S = GR.s, gx = clamp(x / S | 0, 0, GR.w - 1), gy = clamp(y / S | 0, 0, GR.h - 1);
    for (let r = 0; r < 40; r++) { let best = null, bd = 1e9;
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const X = gx + dx, Y2 = gy + dy;
        if (X >= 0 && Y2 >= 0 && X < GR.w && Y2 < GR.h && GR.cell[Y2 * GR.w + X] === 1) { const d = dx * dx + dy * dy; if (d < bd) { bd = d; best = [(X + .5) * S, (Y2 + .5) * S]; } } }
      if (best) return best; }
    return [x, y]; };
  function colFor(c) {                                                // where the queue of a stall forms: from its door out along the alley
    let r = colMap.get(c.id); if (r) return r;
    const d0 = nearestOpen(c.x, c.y); let dx = d0[0] - c.x, dy = d0[1] - c.y, L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    const slots = []; let px = d0[0], py = d0[1], ang = Math.atan2(dy, dx);
    for (let i = 0; i < 44; i++) {
      let ok = false;
      for (const turn of (i ? [0, .45, -.45, .9, -.9, 1.35, -1.35] : [0, .5, -.5, 1, -1, 1.6, -1.6, 2.1, -2.1, 2.6, -2.6, 3.14])) { const a = ang + turn, nx = px + Math.cos(a) * 2.9, ny = py + Math.sin(a) * 2.9;
        if (walkable(nx, ny)) { ang = a; px = nx; py = ny; ok = true; break; } }
      if (!ok) break;
      slots.push([px, py, Math.atan2(-Math.cos(ang), -Math.sin(ang))]);
    }
    const lab = pill('…', { size: 22 }); lab.position.set(wx(c.x), roofAt(c.x, c.y) + 15, wz(c.y)); lab.userData.id = c.id; lab.visible = false; colG.add(lab); pick.push(lab);
    r = { c, slots, lab, txt: '', live: false }; colMap.set(c.id, r); return r;
  }
  function setLabel(r, hi) {
    const txt = `${hi} min`; if (r.txt === txt) return; r.txt = txt;
    const bg = hi < 8 ? '#0AF70A' : hi < 15 ? '#FFD60A' : '#FF3B3B', fg = hi < 15 ? '#06200c' : '#ffffff';
    const nl = pill(txt, { size: 22, bg, fg }); r.lab.material.map.dispose(); r.lab.material.map = nl.material.map; r.lab.userData.px = nl.userData.px; r.lab.material.needsUpdate = true; sizeLabels();
  }
  let queueSig = '', laneMesh = null;
  function layQueues() {
    if (laneMesh) { colG.remove(laneMesh); laneMesh.geometry.dispose(); laneMesh = null; }
    const LP = [], LC = [];
    colMap.forEach(r => {
      if (!r.live) return; const n = Math.min(r.slots.length, Math.round(clamp(r.hi, 0, 40) * 1.4)); if (n < 2) return;
      const cc = col(r.hi < 8 ? '#0AF70A' : r.hi < 15 ? '#FFD60A' : '#FF3B3B');
      for (let i = 0; i < n - 1; i++) { const [x0, y0] = r.slots[i], [x1, y1] = r.slots[i + 1], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ox = -dy / L * 1.7, oy = dx / L * 1.7;
        const q = [[x0 + ox, y0 + oy], [x0 - ox, y0 - oy], [x1 + ox, y1 + oy], [x1 - ox, y1 - oy]];
        for (const k of [0, 1, 2, 1, 3, 2]) { LP.push(wx(q[k][0]), .9, wz(q[k][1])); LC.push(cc.r, cc.g, cc.b); } }
    });
    if (LP.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(LP, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(LC, 3));
      laneMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .55, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1 }));
      laneMesh.renderOrder = 4; colG.add(laneMesh); }
    const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0); let k = 0;
    colMap.forEach(r => {
      if (!r.live) return;
      const n = Math.min(r.slots.length, Math.round(clamp(r.hi, 0, 40) * 1.4));
      for (let i = 0; i < n && k < 1400; i++, k++) {
        const [x, y, yaw] = r.slots[i], j = (i * 7 + r.c.x) % 11, sc = .92 + (j % 3) * .06;
        m4.compose(new THREE.Vector3(wx(x), 0, wz(y)), q4.setFromAxisAngle(Y, yaw + ((j % 5) - 2) * .15), new THREE.Vector3(sc, sc, sc));
        queueB.setMatrixAt(k, m4); queueH.setMatrixAt(k, m4); queueB.setColorAt(k, SHIRTS[j]);
      }
    });
    queueB.count = queueH.count = k; queueB.instanceMatrix.needsUpdate = queueH.instanceMatrix.needsUpdate = true; if (queueB.instanceColor) queueB.instanceColor.needsUpdate = true;
  }
  function domeFor(i, z) {
    if (domes[i]) return domes[i];
    const R = z.r * .8;
    const fillM = new THREE.MeshBasicMaterial({ color: 0xff2a3a, transparent: true, opacity: .12, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(R, 22, 9, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.LineBasicMaterial({ color: 0xff4a55, transparent: true, opacity: .32, toneMapped: false }));
    const ring = new THREE.Mesh(new THREE.RingGeometry(R - 3, R + 3, 72), new THREE.MeshBasicMaterial({ color: 0xff2a3a, transparent: true, opacity: .75, side: THREE.DoubleSide, toneMapped: false, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 2;
    const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(R, 44, 18, 0, Math.PI * 2, 0, Math.PI / 2), fillM), wire, ring);
    g.position.set(wx(z.x), 0, wz(z.y)); g.visible = false; domeG.add(g);
    return (domes[i] = { g, fillM, wire, ring, on: 0 });
  }
  function applyFeed() {
    if (!feed) return;
    if (!zoneClouds.length || zoneClouds.length !== feed.zones.length) { buildCrowd(feed.zones); light(); }
    feed.zones.forEach((z, i) => { const zc = zoneClouds[i]; if (zc) zc.want = Math.round(zc.n * clamp(z.o, 0, 1)); domeFor(i, z).on = z.sig < .32 ? 1 : 0; });
    const seen = new Set();
    (feed.cols || []).forEach(c => { const r = colFor(c); r.hi = c.hi; setLabel(r, c.hi); seen.add(c.id); });
    colMap.forEach((r, id) => { r.live = seen.has(id); });
    const sig = [...colMap.values()].map(r => r.live ? r.hi : '-').join(',');
    if (sig !== queueSig) { queueSig = sig; layQueues(); }
    dirty = 3;
  }

  /* friends and you */
  const pins = new Map();
  function pinFor(id, c) {
    let r = pins.get(id); if (r) return r;
    const you = id === 'f:you', H = you ? 64 : 52;
    const m = new THREE.MeshStandardMaterial({ color: col(c || '#ff4fa8'), emissive: col(c || '#ff4fa8'), emissiveIntensity: .45, roughness: .4 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(you ? 15 : 11, 20, 14), m); head.position.y = H; head.castShadow = true;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, H, 8).translate(0, H / 2, 0), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .85 }));
    const g = new THREE.Group(); g.add(head, stem);
    if (you) { const ring = new THREE.Mesh(new THREE.RingGeometry(16, 22, 40), new THREE.MeshBasicMaterial({ color: col(c || '#0AF70A'), transparent: true, opacity: .9, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.y = 1.4; g.add(ring); g.userData.ring = ring; }
    head.userData.id = id; pick.push(head); pinG.add(g);
    r = { g, m, head }; pins.set(id, r); return r;
  }
  function placePins() {
    const live = new Set();
    (data.friends || []).forEach(f => { const r = pinFor('f:' + f.id, f.c); r.g.position.set(wx(f.x), roofAt(f.x, f.y), wz(f.y)); r.m.color.set(f.c || '#ff4fa8'); r.m.emissive.set(f.c || '#ff4fa8'); live.add('f:' + f.id); });
    if (data.you) { const r = pinFor('f:you', data.you.c || '#0AF70A'); r.g.position.set(wx(data.you.x), roofAt(data.you.x, data.you.y), wz(data.you.y)); live.add('f:you'); }
    pins.forEach((r, id) => { r.g.visible = live.has(id) && !(hw && id === 'f:you'); });
  }

  /* the camera: an aerial view by default, flights, a slow cinematic turn and the view from the street */
  const ctl = new OrbitControls(camera, cv);
  ctl.enableDamping = true; ctl.dampingFactor = .08; ctl.screenSpacePanning = false;
  ctl.minDistance = 60; ctl.maxDistance = 6000; ctl.maxPolarAngle = 1.47; ctl.target.copy(MID);
  ctl.enabled = inter0; ctl.rotateSpeed = .6; ctl.zoomSpeed = .9;
  let W = 1, H = 1, sx = 0, sy = 0, dirty = 3, paused = false, visible = true, cine = null, tween = null, touched = false, street = false;
  const fitD = () => { const a = W / H, t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); return Math.max((MH * .72) / t, (MW * .5) / (t * a)); };
  const sph = new THREE.Spherical();
  const poseOf = (target, az, po, d) => { sph.set(d, po, az); return new THREE.Vector3().setFromSpherical(sph).add(target); };
  function flyTo(target, az, po, d, ms, done) {
    tween = { t0: performance.now(), ms: reduced ? 1 : ms, fp: camera.position.clone(), ft: ctl.target.clone(), tp: poseOf(target, az, po, d), tt: target.clone(), done }; wake();
  }
  function flyPos(pos, target, ms, done) { tween = { t0: performance.now(), ms: reduced ? 1 : ms, fp: camera.position.clone(), ft: ctl.target.clone(), tp: pos.clone(), tt: target.clone(), done }; wake(); }
  const curAz = () => { const v = camera.position.clone().sub(ctl.target); return Math.atan2(v.x, v.z); };
  const AER = { az: -.16, po: .94 };

  function view() {
    camera.aspect = W / H;
    camera.setViewOffset(W, H, -sx * W / 2, -(sy * H / 2 + safeTop * .5), W, H); camera.updateProjectionMatrix();
  }
  let framed = true;
  function resize() {
    const r = cv.parentElement ? cv.parentElement.getBoundingClientRect() : { width: 300, height: 200 };
    const W0 = W, H0 = H;
    W = Math.max(1, r.width | 0); H = Math.max(1, r.height | 0);
    renderer.setSize(W, H, false); view(); sizeLabels(); dirty = 3;
    if (framed && !cine && (W !== W0 || H !== H0)) {
      const D = fitD() * .7, v = camera.position.clone().sub(ctl.target).setLength(D);
      if (tween) tween.tp.copy(tween.tt).add(tween.tp.clone().sub(tween.tt).setLength(D)); else camera.position.copy(ctl.target).add(v);
    }
  }
  function sizeLabels() {
    const k = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / Math.max(1, H) * clamp(W / 900, .62, 1);
    poiG.children.forEach(s => { if (s.isSprite) s.scale.set(s.userData.px[0] * k, s.userData.px[1] * k, 1); });
    colG.children.forEach(s => { if (s.isSprite) s.scale.set(s.userData.px[0] * k, s.userData.px[1] * k, 1); });
  }
  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); if (visible) wake(); }, { threshold: 0 });

  /* the arrows for walking in the street view (and W A S D or the arrow keys on a keyboard) */
  const pad = document.createElement('div');
  pad.setAttribute('role', 'group'); pad.setAttribute('aria-label', 'Mergi pe alei');
  pad.style.cssText = 'position:absolute;right:12px;top:50%;transform:translateY(-50%);display:none;grid-template-columns:repeat(3,42px);grid-template-rows:repeat(3,42px);gap:4px;z-index:5;pointer-events:auto';
  const keys = { f: 0, b: 0, l: 0, r: 0 };
  [['f', '↑', 2], ['l', '↶', 4], ['r', '↷', 6], ['b', '↓', 8]].forEach(([k, t, cell]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = t;
    b.setAttribute('aria-label', { f: 'Înainte', b: 'Înapoi', l: 'Întoarce-te la stânga', r: 'Întoarce-te la dreapta' }[k]);
    b.style.cssText = `grid-column:${(cell - 1) % 3 + 1};grid-row:${Math.floor((cell - 1) / 3) + 1};width:42px;height:42px;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(10,10,28,.78);color:#fff;font:700 20px system-ui;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent`;
    const on = e => { e.preventDefault(); keys[k] = 1; if (hw && hw.auto) { hw.auto = null; clearRoute(); } wake(); }, off = () => { keys[k] = 0; };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    pad.appendChild(b);
  });
  const KEYMAP = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r' };
  const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable); };
  const onKey = (e, v) => { if (e.key === 'Shift') keys.run = v; if (!hw || !interNow || !visible || typing()) return; const k = KEYMAP[e.code]; if (!k) return; keys[k] = v; if (v) { e.preventDefault(); if (hw.auto) { hw.auto = null; clearRoute(); } wake(); } };
  addEventListener('keydown', e => onKey(e, 1)); addEventListener('keyup', e => onKey(e, 0));
  function setStreet(on) {
    street = !!on; pad.style.display = street && interNow ? 'grid' : 'none';
    if (!street) keys.f = keys.b = keys.l = keys.r = 0;
  }
  function mount(el) {
    if (!el) return;
    if (cv.parentElement !== el) el.appendChild(cv);
    if (pad.parentElement !== el) { if (getComputedStyle(el).position === 'static') el.style.position = 'relative'; el.appendChild(pad); }
    ro.disconnect(); ro.observe(el); io.disconnect(); io.observe(cv); resize();
  }
  mount(host);

  /* light for the hour */
  let hourV = o.night === false ? 17 : 23, hourSet = false, nightK = 1;
  function light() {
    const s = skyAt(hourV); nightK = s.night;
    hemi.color.copy(s.hemiS); hemi.groundColor.copy(s.hemiG); hemi.intensity = s.hemi;
    sun.intensity = s.sun; sun.color.copy(s.sunC);
    const az = THREE.MathUtils.degToRad(s.az), el = THREE.MathUtils.degToRad(Math.max(s.el, 5));
    sun.position.set(Math.sin(az) * Math.cos(el) * 3200, Math.sin(el) * 3200, -Math.cos(az) * Math.cos(el) * 3200);
    const holo = !modeReal, cy = col('#62d8ff');
    if (hw) { s.tint.lerp(col('#ffffff'), .5); hemi.intensity *= 1.45; s.glow += .08; }
    ground.color.copy(holo ? cy.clone().lerp(s.tint, .3) : s.tint);
    featMat.color.copy(holo ? col('#7fe6ff') : s.tint.clone().lerp(col('#ffffff'), .45));
    const fm = holo ? null : (mapTex.image ? mapTex : null); if (featMat.map !== fm) { featMat.map = fm; featMat.emissiveMap = fm; featMat.needsUpdate = true; }
    const glow = holo ? .35 : s.glow;
    ground.emissive.setRGB(glow * .55, glow * .5, glow * .78);
    if (holo) featMat.emissive.setRGB(.05, .22, .3); else featMat.emissive.setRGB(glow * .45, glow * .42, glow * .62);
    treeMat.color.set(holo ? 0x7fe9ff : 0xffffff); treeMat.emissive.setRGB(holo ? .05 : .025 * nightK, holo ? .2 : .06 * nightK, holo ? .28 : .03 * nightK);
    seaMat.uniforms.night.value = nightK; renderer.shadowMap.needsUpdate = true;
    lampMat.opacity = holo ? 0 : clamp(nightK * 1.1, 0, 1); lampMat.size = hw ? 2.4 : 5.5; if (!lampMat.map) { lampMat.map = DOT; lampMat.needsUpdate = true; }
    [crowdBodyMat, queueBodyMat].forEach(m => m.emissive.setScalar(.14 * nightK));
    stageGlow.forEach(l => { l.intensity = nightK * 2.2; });
    if (MAT.stP) MAT.stP.emissiveIntensity = nightK * .9;
    zoneClouds.forEach(zc => {
      const n = nightK > .35; if (zc.night === n) return; zc.night = n;
      const a = zc.pts.geometry.attributes.color, m = zc.pts.material;
      a.array.set(n ? zc.cn : zc.cd); a.needsUpdate = true;
      m.blending = n ? THREE.AdditiveBlending : THREE.NormalBlending; m.size = n ? 9.5 : 6; m.opacity = n ? 1 : .85; m.needsUpdate = true;
    });
    dirty = 3;
  }

  /* the selection ring and the label of the chosen place */
  const selRing = new THREE.Mesh(new THREE.RingGeometry(40, 47, 56), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .95, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  selRing.rotation.x = -Math.PI / 2; selRing.position.y = 2.5; selRing.visible = false; world.add(selRing);
  let selId = null;
  function posOf(id) {
    if (!id) return null;
    if (id.startsWith('f:')) { const f = id === 'f:you' ? data.you : (data.friends || []).find(x => 'f:' + x.id === id); return f ? { id, x: f.x, y: f.y, k: 'f', n: f.n } : null; }
    const r = places.get(id); return r ? r.p : null;
  }
  const minCache = new Map();
  const minsTo = p => {
    if (!data.you || !p) return 0;
    const key = p.id + '@' + Math.round(data.you.x) + ',' + Math.round(data.you.y); if (minCache.has(key)) return minCache.get(key);
    const q = door(p), path = findPath(data.you.x, data.you.y, q.x, q.y); let L = 0;
    if (path) for (let i = 1; i < path.length; i++) L += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); else L = Math.hypot(p.x - data.you.x, p.y - data.you.y) * 1.3;
    const m = Math.max(1, Math.round(L / PXM)); minCache.set(key, m); return m;
  };
  function info(id) { const p = posOf(id); if (!p || p.k === 'f') return null; return Object.assign({ street, kind: p.k }, p.inf || {}, { street, min: minsTo(p) }); }
  function tell() { if (o.onSelect) try { o.onSelect(selId, info(selId)); } catch (e) {} }
  function select(id) {
    selId = id || null; wake();
    places.forEach(r => { if (r.p.k !== 'stage') r.lab.visible = r.p.id === selId; });
    const p = posOf(selId);
    if (!p) selRing.visible = false;
    else { selRing.visible = true; selRing.position.set(wx(p.x), (p.k === 'stage' || p.k === 'zone' ? 0 : roofAt(p.x, p.y)) + 2.5, wz(p.y)); selRing.scale.setScalar(p.k === 'stage' ? 3.4 : p.k === 'zone' ? 2.6 : p.k === 'xstage' ? 2 : p.k === 'f' ? .8 : 1.2); }
    tell();
  }
  function mode(m) { modeReal = m !== 'holo'; grid.visible = !modeReal; edge.material.color.set(modeReal ? 0x0AF70A : 0x54d6ff); light(); }

  /* you, walking: a person at the maquette's scale that you steer with the arrows (or W A S D), or that walks by itself along the alleys */
  const hero = new THREE.Group(), heroParts = {};
  {
    const shirt = new THREE.MeshLambertMaterial({ color: 0x0AF70A }), jeans = new THREE.MeshLambertMaterial({ color: 0x2b3656 }), skin = new THREE.MeshLambertMaterial({ color: 0xefc39c });
    const shoe = new THREE.MeshLambertMaterial({ color: 0xf2f2f2 }), dark = new THREE.MeshLambertMaterial({ color: 0x1c1c24 });
    const add = (par, geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; par.add(m); return m; };
    const body = new THREE.Group(); hero.add(body);
    const leg = sx => { const g = new THREE.Group(); g.position.set(sx * .5, 3.55, 0); body.add(g);
      add(g, new THREE.CapsuleGeometry(.42, 2.5, 3, 8), jeans, 0, -1.65, 0); add(g, new THREE.BoxGeometry(.6, .4, 1.05), shoe, 0, -3.35, .18); return g; };
    const arm = sx => { const g = new THREE.Group(); g.position.set(sx * 1.12, 5.75, 0); body.add(g);
      add(g, new THREE.CapsuleGeometry(.3, 1.7, 3, 8), shirt, 0, -1.0, 0); add(g, new THREE.SphereGeometry(.3, 10, 8), skin, 0, -2.15, 0); return g; };
    heroParts.legL = leg(-1); heroParts.legR = leg(1); heroParts.armL = arm(-1); heroParts.armR = arm(1);
    const torso = add(body, new THREE.CapsuleGeometry(.92, 1.55, 4, 12), shirt, 0, 4.85, 0); torso.scale.z = .68;
    add(body, new THREE.CylinderGeometry(.28, .32, .4, 10), skin, 0, 6.25, 0);
    add(body, new THREE.SphereGeometry(.76, 18, 14), skin, 0, 6.95, 0);
    const hair = add(body, new THREE.SphereGeometry(.8, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), dark, 0, 7.0, -.05); hair.rotation.x = -.25;
    add(body, new THREE.CylinderGeometry(.84, .84, .32, 18), shirt, 0, 7.48, 0);
    add(body, new THREE.BoxGeometry(1.25, .07, .75), shirt, 0, 7.36, .72);
    add(body, new THREE.BoxGeometry(1.3, 1.5, .55), dark, 0, 5.0, -.82);
    const blob = new THREE.Mesh(new THREE.CircleGeometry(1.7, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .35, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = .25; hero.add(blob);
    heroParts.body = body; heroParts.shirt = shirt; hero.visible = false; fxG.add(hero);
  }
  let hw = null, interNow = inter0;                                     // the walk: position, direction, camera around you, and an optional walk by itself
  const HERO_SPEED = 32;
  function enterWalk(mx, my, yaw) {
    const q = nearestOpen(mx, my); clearRoute();
    hw = { x: wx(q[0]), z: wz(q[1]), yaw, camYaw: 0, camPitch: .2, camDist: 24, auto: null, phase: 0, spd: 0, cam: null };
    const c = (data.you && data.you.c) || '#0AF70A'; heroParts.shirt.color.set(c); heroParts.shirt.emissive.set(c).multiplyScalar(.28);
    hero.visible = true; cine = null; tween = null; framed = false; ctl.enabled = false; setStreet(true); placePins();
    camera.near = 1.5; camera.updateProjectionMatrix(); light();
  }
  function exitWalk() {
    if (!hw) return; hw = null; hero.visible = false; ctl.enabled = interNow; setStreet(false); placePins();
    camera.near = 4; camera.updateProjectionMatrix(); light();
  }
  const heroMap = () => [hw.x + MW / 2, hw.z + MH / 2];
  function routeFromHero(id) {                                         // the way from where you stand to a place: a green path on the alleys, you do the walking
    if (!hw) return false; const p = posOf(id); if (!p) return false;
    const d = door(p), goal = d.door ? [d.x, d.y] : nearestOpen(p.x, p.y), [hx, hy] = heroMap();
    const c = curveTo({ x: hx, y: hy }, { x: goal[0], y: goal[1] }); ribbon(c);
    hw.goal = { id, gx: goal[0], gy: goal[1], fx: p.x, fy: p.y }; wake(); return true;
  }
  let routeMesh = null;
  const CHEV = chevronTexture();
  function clearLine(ax, ay, bx, by) {
    const { w, s: S, cell } = GR; let x0 = ax / S | 0, y0 = ay / S | 0; const x1 = bx / S | 0, y1 = by / S | 0;
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let err = dx + dy;
    for (let n = 0; n < 4000; n++) {
      if (!cell[y0 * w + x0]) return false; if (x0 === x1 && y0 === y1) return true;
      const e2 = 2 * err, mx = e2 >= dy, my = e2 <= dx;
      if (mx && my && (!cell[y0 * w + x0 + sx] || !cell[(y0 + sy) * w + x0])) return false;   // no slipping between two blocked cells
      if (mx) { err += dy; x0 += sx; } if (my) { err += dx; y0 += sy; }
    }
    return false;
  }
  const V3 = (x, y) => new THREE.Vector3(wx(x), 3, wz(y));
  function curveTo(a, b) {
    const path = findPath(a.x, a.y, b.x, b.y);
    if (!path || path.length < 2) return new THREE.LineCurve3(V3(a.x, a.y), V3(b.x, b.y));
    const way = [path[0]]; let i = 0;
    while (i < path.length - 1) { let j = i + 1; while (j + 1 < path.length && clearLine(path[i][0], path[i][1], path[j + 1][0], path[j + 1][1])) j++; way.push(path[j]); i = j; }
    const build = round => {
      const cp = new THREE.CurvePath(); let from = V3(way[0][0], way[0][1]);
      for (let k = 1; k < way.length; k++) {
        const B = V3(way[k][0], way[k][1]);
        if (round && k < way.length - 1) {
          const A = V3(way[k - 1][0], way[k - 1][1]), Cn = V3(way[k + 1][0], way[k + 1][1]);
          const r = Math.min(14, A.distanceTo(B) / 2.5, B.distanceTo(Cn) / 2.5);
          const p1 = B.clone().add(A.clone().sub(B).setLength(r)), p2 = B.clone().add(Cn.clone().sub(B).setLength(r));
          if (from.distanceTo(p1) > .5) cp.add(new THREE.LineCurve3(from, p1)); cp.add(new THREE.QuadraticBezierCurve3(p1, B, p2)); from = p2;
        } else { if (from.distanceTo(B) > .5) cp.add(new THREE.LineCurve3(from, B)); from = B; }
      }
      if (!cp.curves.length) cp.add(new THREE.LineCurve3(V3(way[0][0], way[0][1]), V3(way[0][0] + 1, way[0][1])));
      return cp;
    };
    let c = build(true);
    for (let k = 0; k <= 80; k++) { const q = c.getPointAt(k / 80); if (!walkable(q.x + MW / 2, q.z + MH / 2)) { c = build(false); break; } }
    return c;
  }
  function clearRoute() { if (routeMesh) { fxG.remove(routeMesh); routeMesh.geometry.dispose(); routeMesh = null; } }
  function ribbon(c) {
    clearRoute();
    const street = !!hw, half = street ? 1.5 : 7, Y = street ? .35 : 3.2, UL = street ? 5 : 16;
    const n = Math.max(24, Math.ceil(c.getLength() / (street ? 3 : 6))), P = [], U = [], I = [], pts = [];
    let dist = 0, prev = null;
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = c.getPointAt(t), tg = c.getTangentAt(t); tg.y = 0; tg.normalize();
      if (prev) dist += p.distanceTo(prev); prev = p;
      const ox = -tg.z * half, oz = tg.x * half; pts.push(p.x, p.z);
      P.push(p.x + ox, Y, p.z + oz, p.x - ox, Y, p.z - oz); U.push(0, dist / UL, 1, dist / UL);
      if (i < n) { const k = i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
    routeMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: CHEV, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 }));
    routeMesh.renderOrder = 5; routeMesh.userData.c = c; routeMesh.userData.pts = pts; routeMesh.userData.n = n; fxG.add(routeMesh);
  }

  /* pointer: a tap picks a place, a double tap goes back to the whole festival, dragging hands the camera to you */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null, lastTap = 0;
  const shown = ob => { while (ob) { if (!ob.visible) return false; ob = ob.parent; } return true; };
  const hitAt = (e) => { const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const h = ray.intersectObjects(pick, false).find(x => shown(x.object)); return h ? h.object.userData.id : null; };
  let dragLast = null;
  const groundAt = e => { const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const p = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p) ? [p.x + MW / 2, p.z + MH / 2] : null; };
  cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; dragLast = [e.clientX, e.clientY]; if (!touched) { touched = true; if (o.onTouch) try { o.onTouch(); } catch (x) {} } wake(); });
  cv.addEventListener('pointermove', e => {
    if (!hw || !down || !interNow) return;
    const dx = e.clientX - dragLast[0], dy = e.clientY - dragLast[1]; dragLast = [e.clientX, e.clientY];
    hw.camYaw -= dx * .006; hw.camPitch = clamp(hw.camPitch + dy * .004, .06, 1.15); wake();
  });
  cv.addEventListener('pointerup', e => {
    if (!down || !interNow) { down = null; return; } const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null; if (moved > 6) return;
    if (!hw && !ctl.enabled) return;
    const now = performance.now(), id = hitAt(e);
    if (!id && now - lastTap < 320) { lastTap = 0; select(null); api.aerial(); return; }
    lastTap = now;
    if (hw) { if (id && !id.startsWith('f:')) { select(id); routeFromHero(id); tell(); } return; }
    if (!id) return;
    select(id); api.fly(id);
  });
  cv.addEventListener('wheel', e => { if (!hw) return; hw.camDist = clamp(hw.camDist * (1 + e.deltaY * .0012), 14, 110); e.preventDefault(); wake(); }, { passive: false });
  let hoverT = 0;
  cv.addEventListener('pointermove', e => { if (!ctl.enabled || e.pointerType !== 'mouse' || down) return; const now = performance.now(); if (now - hoverT < 90) return; hoverT = now; cv.style.cursor = hitAt(e) ? 'pointer' : 'grab'; });
  ctl.addEventListener('start', () => { cine = null; tween = null; framed = false; if (o.onMode && !street) o.onMode('manual'); wake(); });
  ctl.addEventListener('change', () => { dirty = 2; });
  cv.addEventListener('wheel', () => wake(), { passive: true });
  function wake() { paused = false; dirty = Math.max(dirty, 2); }

  /* the loop */
  let last = performance.now();
  const tmpV = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), LIFT = new THREE.Vector3(0, 95, 0), HEAD = new THREE.Vector3(0, 22, 0);
  renderer.setAnimationLoop(now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (paused || !visible || !cv.isConnected) return;
    let moving = false;
    if (tween) { const k = clamp((now - tween.t0) / tween.ms, 0, 1), e = ease(k);
      camera.position.lerpVectors(tween.fp, tween.tp, e); ctl.target.lerpVectors(tween.ft, tween.tt, e); moving = true;
      if (k >= 1) { const d = tween.done; tween = null; if (d) d(); } }
    else if (cine) { const v = camera.position.clone().sub(ctl.target), a = 1 - Math.exp(-dt * 1.8); sph.setFromVector3(v); sph.theta += cine.spd * .22 * dt; sph.phi = lerp(sph.phi, cine.po, a); sph.radius = lerp(sph.radius, fitD() * cine.d, a);
      ctl.target.lerp(MID, a); camera.position.copy(new THREE.Vector3().setFromSpherical(sph).add(ctl.target)); moving = true; }
    if (hw) {
      const prevX = hw.x, prevZ = hw.z;
      if (hw.auto) {
        const a = hw.auto; a.s = Math.min(a.len, a.s + HERO_SPEED * 1.25 * dt);
        const u = a.s / a.len, p = a.c.getPointAt(u), ah = a.c.getPointAt(Math.min(1, u + 6 / a.len));
        hw.x = p.x; hw.z = p.z; if (Math.hypot(ah.x - p.x, ah.z - p.z) > .2) hw.yaw = lerpAngle(hw.yaw, Math.atan2(ah.x - p.x, ah.z - p.z), 1 - Math.exp(-dt * 10));
        if (routeMesh) routeMesh.material.map.offset.y -= dt * 1.6;
        if (a.s >= a.len) { hw.auto = null; clearRoute(); if (a.face) { const [hx, hy] = heroMap(); hw.yaw = Math.atan2(a.face[0] - hx, a.face[1] - hy); } if (o.onMode) o.onMode('street'); if (a.after) a.after(); }
      } else if (keys.f || keys.b || keys.l || keys.r) {
        hw.yaw += (keys.l - keys.r) * 2.3 * dt;
        const v = (keys.f - keys.b * .6) * HERO_SPEED * (keys.run ? 1.8 : 1) * dt, nx = hw.x + Math.sin(hw.yaw) * v, nz = hw.z + Math.cos(hw.yaw) * v;
        const ok = (x, z) => walkable(x + MW / 2, z + MH / 2);
        if (ok(nx, nz)) { hw.x = nx; hw.z = nz; } else if (ok(nx, hw.z)) hw.x = nx; else if (ok(hw.x, nz)) hw.z = nz;
      }
      if (routeMesh && !hw.auto) routeMesh.material.map.offset.y -= dt * 1.2;
      if (routeMesh && hw.goal && routeMesh.userData.pts) { hw.trim = (hw.trim || 0) + dt; if (hw.trim > .2) { hw.trim = 0;
        const pts = routeMesh.userData.pts, n = routeMesh.userData.n; let bi = 0, bd = 1e12;
        for (let i = 0; i <= n; i++) { const d = (pts[i * 2] - hw.x) ** 2 + (pts[i * 2 + 1] - hw.z) ** 2; if (d < bd) { bd = d; bi = i; } }
        const tn = performance.now();
        if (bd > 900 && tn - (hw.rerouted || 0) > 1500) { hw.rerouted = tn; routeFromHero(hw.goal.id); }
        else { const s0 = Math.max(0, bi - 1); routeMesh.geometry.setDrawRange(s0 * 6, Math.max(0, n - s0) * 6); } } }
      if (hw.goal) { const [hx, hy] = heroMap(); if (Math.hypot(hx - hw.goal.gx, hy - hw.goal.gy) < 16) { clearRoute(); hw.yaw = Math.atan2(hw.goal.fx - hx, hw.goal.fy - hy); hw.goal = null; if (o.onMode) o.onMode('focus'); tell(); } }
      const sp = Math.hypot(hw.x - prevX, hw.z - prevZ) / Math.max(dt, 1e-3); hw.spd = lerp(hw.spd, sp, 1 - Math.exp(-dt * 10));
      const amt = clamp(hw.spd / HERO_SPEED, 0, 1.3); hw.phase += dt * (4 + hw.spd * .28);
      const sw = Math.sin(hw.phase) * amt;
      heroParts.legL.rotation.x = sw * .75; heroParts.legR.rotation.x = -sw * .75; heroParts.armL.rotation.x = -sw * .6; heroParts.armR.rotation.x = sw * .6;
      heroParts.body.position.y = Math.abs(Math.cos(hw.phase)) * .22 * amt;
      hero.position.set(hw.x, 0, hw.z); hero.rotation.y = hw.yaw;
      // the camera stays behind you, closer when a roof or a tree would get in the way
      const yaw = hw.yaw + hw.camYaw, fx = Math.sin(yaw), fz = Math.cos(yaw), cy = Math.cos(hw.camPitch), syp = Math.sin(hw.camPitch);
      const roofAlong = d => { let m = 0; for (let dd = 3; dd <= d + 4; dd += 2) m = Math.max(m, roofAt(hw.x - fx * dd * cy + MW / 2, hw.z - fz * dd * cy + MH / 2)); return m; };
      let dist = hw.camDist, roofMax = roofAlong(dist);
      while (dist > 12 && roofMax + 5 > 6 + dist * syp + 2) { dist = Math.max(12, dist - 4); roofMax = roofAlong(dist); }
      const camY = Math.max(6 + dist * syp, roofMax + 5);
      const want = new THREE.Vector3(hw.x - fx * dist * cy, camY, hw.z - fz * dist * cy), look = new THREE.Vector3(hw.x + fx * 26, 9 + Math.max(0, camY - 12) * .25, hw.z + fz * 26);
      if (!hw.cam) hw.cam = { p: camera.position.clone(), t: ctl.target.clone() };
      const k = 1 - Math.exp(-dt * 7); hw.cam.p.lerp(want, k); hw.cam.t.lerp(look, k);
      camera.position.copy(hw.cam.p); ctl.target.copy(hw.cam.t); camera.lookAt(hw.cam.t);
      moving = true;
    }
    else if (routeMesh) { routeMesh.material.map.offset.y -= dt * 1.2; moving = true; }
    if (!hw)     ctl.update();
    const t = now;
    stages.forEach(r => { paintLED(r, t); r.m.beams.children.forEach((arm, i) => { arm.children[0].material.opacity = nightK * (.12 + .06 * Math.sin(t * .002 + i)); arm.rotation.z = Math.sin(t * .0007 + arm.userData.ph) * .5; arm.rotation.x = -.3 + Math.cos(t * .0006 + arm.userData.ph) * .28; }); });
    if (stages.length) moving = true;
    seaMat.uniforms.t.value = t / 1000;
    const pulse = .5 + .5 * Math.sin(t * .003);
    domes.forEach(d => { if (!d) return; d.g.visible = twinOn && d.on > 0; d.fillM.opacity = .08 + .07 * pulse; d.wire.material.opacity = .2 + .18 * pulse; });
    const camP = camera.position, camHigh = camP.y > 700, camLow = camP.y < 230;
    colMap.forEach(r => { const d = Math.hypot(r.lab.position.x - camP.x, r.lab.position.z - camP.z);
      r.lab.visible = twinOn && r.live && (r.c.id === selId || d < (camLow ? 520 : 1250)); });
    jumpU.value = t / 1000;
    zoneClouds.forEach(zc => { if (zc.shown !== zc.want) { zc.shown = Math.round(lerp(zc.shown, zc.want, .12)); if (Math.abs(zc.shown - zc.want) < 3) zc.shown = zc.want; moving = true; }
      zc.pts.geometry.setDrawRange(0, twinOn && !camLow ? zc.shown : 0);
      const pc = twinOn && !camHigh ? Math.min(zc.ppl.n, zc.shown) : 0; zc.ppl.b.count = zc.ppl.h.count = pc; });
    queueB.visible = queueH.visible = twinOn;
    if (selRing.visible) selRing.material.opacity = .55 + .4 * pulse;
    const cp = camera.position, low = cp.y < 260;
    signG.children.forEach(s2 => { if (s2.isSprite) { const d = Math.hypot(s2.position.x - cp.x, s2.position.z - cp.z), k = hw ? clamp(d / 1600, .2, .45) : low ? clamp(d / 700, .3, 1) : 1, b = s2.userData.size;
      s2.scale.set(b * k, b * k, 1); s2.position.y = (s2.userData.base || 0) + 22 + b * k * .5; s2.material.opacity = low ? clamp((d - 40) / 120, 0, 1) : 1; } });
    pins.forEach(r => { const d = Math.hypot(r.g.position.x - cp.x, r.g.position.z - cp.z); r.g.scale.setScalar(hw ? .16 : low && d < 360 ? .4 : 1); });
    domes.forEach(d => { if (!d) return; const R = d.g.children[0].geometry.parameters.radius, dd = Math.hypot(d.g.position.x - cp.x, d.g.position.z - cp.z); if (dd < R * 1.08 && cp.y < R) { d.fillM.opacity = .025; d.wire.material.opacity = .06; } });
    const yp = pins.get('f:you'); if (yp && yp.g.userData.ring) { const s = 1 + .35 * pulse; yp.g.userData.ring.scale.set(s, s, s); }
    if (moving || dirty > 0) { renderer.render(scene, camera); if (dirty > 0) dirty--; }
  });

  const stopAll = () => { cine = null; exitWalk(); };
  const api = {
    fail: false,
    twin(on) { twinOn = !!on; crowdG.visible = colG.visible = domeG.visible = twinOn; wake(); },
    update(d) {
      if (!d) return; data = d;
      const key = (d.pois || []).map(p => p.id + ':' + p.k).join(',');
      if (key !== poiKey) { poiKey = key; buildPlaces(); }
      (d.pois || []).forEach(p => { const r = places.get(p.id); if (r) r.p = p; });
      placePins(); dirty = Math.max(dirty, 1); renderer.shadowMap.needsUpdate = true;
    },
    twinData(f) { feed = f; applyFeed(); },
    hour(h) { if (h == null) return; hourV = h; hourSet = true; light(); },
    night(on) { if (hourSet) return; hourV = on ? 23 : 17; light(); },
    mode,
    select,
    fly(id) {
      if (id === '360') { select(null); setStreet(false); clearRoute(); stopAll(); placePins(); api.cine({ az: curAz(), po: 1.02, d: .72, spd: .24 }); return true; }
      const p = posOf(id); if (!p) return false; wake(); stopAll(); setStreet(false); placePins(); framed = false; if (o.onMode) o.onMode('fly');
      if (selId !== id) { select(id); }
      const d = p.k === 'stage' ? 900 : p.k === 'zone' ? 760 : p.k === 'xstage' ? 620 : p.k === 'f' ? 430 : 520;
      flyTo(new THREE.Vector3(wx(p.x), p.k === 'stage' ? 60 : 18, wz(p.y)), curAz(), .98, d, 1300, () => { if (o.onMode) o.onMode('focus'); });
      tell(); return true;
    },
    aerial() {
      wake(); stopAll(); setStreet(false); clearRoute(); placePins(); framed = true;
      if (o.onMode) o.onMode('view'); flyTo(MID.clone(), AER.az, AER.po, fitD() * .7, 1200); tell(); return true;
    },
    front(id) {                                                      // stand in front of the place, yourself, looking at it
      const p = posOf(id || selId); if (!p) return false; wake(); cine = null;
      let sx2 = p.x, sy2 = p.y; const r = places.get(p.id);
      if (r && r.m) { const th = r.m.g.rotation.y, far = p.id === 'S1' ? 296 : 170; sx2 = p.x + Math.sin(th) * far; sy2 = p.y + Math.cos(th) * far; }
      else if (p.door) { sx2 = p.door[0]; sy2 = p.door[1]; }
      else {
        let best = null, bs = -1;
        for (const rad of [22, 30, 38, 48, 60]) for (let k = 0; k < 24; k++) {
          const a = k / 24 * Math.PI * 2, cx = p.x + Math.cos(a) * rad, cy = p.y + Math.sin(a) * rad; if (!walkable(cx, cy)) continue;
          let sc = 0; for (let t = 6; t <= 60; t += 6) for (const off of [-8, 0, 8]) { const bx = cx + Math.cos(a) * t - Math.sin(a) * off, by = cy + Math.sin(a) * t + Math.cos(a) * off; if (walkable(bx, by) && roofAt(bx, by) === 0) sc++; }
          sc -= rad * .05; if (sc > bs) { bs = sc; best = [cx, cy]; }
        }
        if (best) { sx2 = best[0]; sy2 = best[1]; } else { const d0 = nearestOpen(p.x, p.y); sx2 = d0[0]; sy2 = d0[1]; }
      }
      const q = nearestOpen(sx2, sy2);
      enterWalk(q[0], q[1], Math.atan2(p.x - q[0], p.y - q[1]));
      if (r && r.m) hw.camDist = 46;
      if (o.onMode) o.onMode('street'); tell(); return true;
    },
    walk(id) {                                                       // the way there from where you are; you walk it with the arrows
      const target = id || selId; if (!target || target === 'f:you') return false;
      if (!hw) { if (!data.you) return false; enterWalk(data.you.x, data.you.y, 0); }
      routeFromHero(target);
      if (routeMesh) { const c = routeMesh.userData.c; if (c) { const a = c.getPointAt(0), b = c.getPointAt(Math.min(1, 20 / c.getLength())); hw.yaw = Math.atan2(b.x - a.x, b.z - a.z); hw.cam = null; } }
      if (o.onMode) o.onMode('street'); tell(); return true;
    },
    stroll() {                                                       // a walk of your own through the festival, starting where you are
      if (!data.you) return false;
      if (!hw) enterWalk(data.you.x, data.you.y, 0); else clearRoute();
      if (hw) hw.goal = null;
      if (o.onMode) o.onMode('street'); tell(); return true;
    },
    route() {
      const p = posOf(selId), y = data.you; if (!p || !y) return false; wake(); cine = null; exitWalk(); framed = false; if (o.onMode) o.onMode('route');
      const c = curveTo(y, door(p)); ribbon(c);
      const b3 = new THREE.Box3().setFromPoints(c.getPoints(40)), mid = b3.getCenter(new THREE.Vector3()), size = b3.getSize(new THREE.Vector3());
      flyTo(new THREE.Vector3(mid.x, 0, mid.z), curAz(), .82, clamp(Math.max(size.x, size.z) * 1.9, 560, fitD()), 1300); return true;
    },
    cine(c) {
      if (!c || reduced) { cine = null; return; }
      exitWalk(); clearRoute(); placePins();
      cine = { az: c.az ?? .6, po: c.po ?? 1.1, d: c.d ?? .7, spd: c.spd ?? .2 }; framed = true;
      flyTo(MID.clone(), cine.az, cine.po, fitD() * cine.d, 1600);
      if (o.onMode) o.onMode('tour'); wake();
    },
    attach(el, inter) {
      mount(el); interNow = !!inter; ctl.enabled = interNow && !hw;
      if (!inter && (hw || !cine)) { stopAll(); clearRoute(); placePins(); api.cine(CINE0); }
      pad.style.display = street && interNow ? 'grid' : 'none'; wake();
    },
    shift(x, y) { sx = x || 0; sy = y || 0; view(); dirty = 3; },
    pause() { paused = true; }
  };
  if (/[?&]nq3ddebug\b/.test(location.search)) window.__nq3d = { api, camera, ctl, scene, renderer, q: () => ({ n: queueB.count, cols: [...colMap.values()].map(r => [r.c.id, r.slots.length, r.live, r.hi]) }) };   // only for testing, with ?nq3ddebug in the address
  light(); resize();
  camera.position.copy(poseOf(MID, AER.az, AER.po, fitD() * .7)); ctl.target.copy(MID); camera.lookAt(MID);
  if (!inter0) api.cine(CINE0);
  select(null);
  return api;
}

window.NQHolo = { create };
