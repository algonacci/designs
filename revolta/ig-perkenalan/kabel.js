import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const STORY = location.search === "?story", W = 2160, H = STORY ? 3840 : 2700, TURUN = (H - 2700) / 2, NYALA = 0;
const PORT = [0, 1, 2, 3, 4].map((i) => (i - 2) * 1.86);
const CYAN = new THREE.Color("#22d3ee");

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;

const camera = new THREE.PerspectiveCamera(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(8)) * H / 2700)), W / H, 1, 200);
const naik = THREE.MathUtils.degToRad(33), jarak = 50;
const pusat = new THREE.Vector3(0, 3.82, 0);
camera.position.set(0, pusat.y + Math.sin(naik) * jarak, Math.cos(naik) * jarak);
camera.lookAt(pusat);

const bahan = (warna, lain = {}) => new THREE.MeshPhysicalMaterial({ color: warna, roughness: 0.45, ...lain });
const taruh = (geo, mat, [x, y, z], induk = scene) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  induk.add(m);
  return m;
};

const badan = bahan("#2a3a58", { metalness: 0.5, roughness: 0.4 });
taruh(new RoundedBoxGeometry(9.9, 1.8, 2.3, 6, 0.13), badan, [0, -0.9, 0]);
taruh(new RoundedBoxGeometry(9.54, 1.42, 0.05, 4, 0.02), bahan("#16233c", { metalness: 0.2, roughness: 0.55 }), [0, -0.92, 1.14]);

const logam = bahan("#a9b8cc", { metalness: 1, roughness: 0.28 });
const gelap = bahan("#02050b", { roughness: 0.9 });
const lampu = new THREE.MeshBasicMaterial({ color: CYAN });
const nyala = new THREE.Group();
scene.add(nyala);

const jalur = (i) => {
  const x = PORT[i], tinggi = (STORY ? 5.9 : 5.35) - i * (STORY ? 0.68 : 0.6), r = 0.95 - i * 0.09, z = 0.12;
  const p = new THREE.CurvePath();
  const v = (a, b, c = z) => new THREE.Vector3(a, b, c);
  p.add(new THREE.LineCurve3(v(x, 1), v(x, tinggi - r)));
  p.add(new THREE.CubicBezierCurve3(v(x, tinggi - r), v(x, tinggi - r * 0.45), v(x + r * 0.45, tinggi), v(x + r, tinggi)));
  p.add(new THREE.CubicBezierCurve3(v(x + r, tinggi), v(x + r + 1.6, tinggi), v(5, tinggi - 0.12, z + 0.1), v(9, tinggi + 0.1, z + 0.1)));
  return p;
};

PORT.forEach((x, i) => {
  const hidup = i === NYALA;
  taruh(new RoundedBoxGeometry(1.12, 0.08, 1.02, 4, 0.03), logam, [x, 0.02, 0.12]);
  taruh(new THREE.BoxGeometry(0.92, 0.02, 0.8), gelap, [x, 0.065, 0.12]);
  taruh(new RoundedBoxGeometry(0.74, 0.62, 0.58, 4, 0.05), bahan(hidup ? "#c9f7ff" : "#c3cfdf", { roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.62 }), [x, 0.3, 0.12]);
  for (let k = 0; k < 8; k++) taruh(new THREE.BoxGeometry(0.035, 0.4, 0.02), bahan("#d9b25c", { metalness: 1, roughness: 0.25 }), [x - 0.245 + k * 0.07, 0.3, 0.42]);

  const warna = hidup ? bahan("#0fa5c2", { emissive: CYAN, emissiveIntensity: 0.34, roughness: 0.38, clearcoat: 0.5 }) : bahan("#3d4d69", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 });
  const sarung = new THREE.Shape([[-0.33, 0], [0.33, 0], [0.24, 0.72], [-0.24, 0.72]].map((t) => new THREE.Vector2(...t)));
  const selubung = new THREE.ExtrudeGeometry(sarung, { depth: 0.36, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 });
  taruh(selubung, warna, [x, 0.58, -0.06]);
  for (const y of [0.78, 0.95, 1.12]) taruh(new THREE.BoxGeometry(0.42 - (y - 0.78) * 0.2, 0.045, 0.03), gelap, [x, y, 0.36]);

  const tabung = new THREE.TubeGeometry(jalur(i), 260, 0.2, 28);
  taruh(tabung, warna, [0, 0, 0]);
  if (hidup) nyala.add(new THREE.Mesh(tabung, lampu), new THREE.Mesh(selubung, lampu)), (nyala.children.at(-1).position.set(x, 0.58, -0.06));

  for (const [geser, terang] of [[-0.17, true], [0.17, hidup]]) {
    const led = taruh(new RoundedBoxGeometry(0.2, 0.1, 0.03, 3, 0.012), terang ? lampu : bahan("#26344d"), [x + geser, -0.52, 1.18]);
    if (terang) nyala.add(led.clone());
  }
});

const kunci = new THREE.DirectionalLight("#dcebff", 2.6);
kunci.position.set(-7, 13, 9);
kunci.castShadow = true;
kunci.shadow.mapSize.set(4096, 4096);
Object.assign(kunci.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
kunci.shadow.radius = 7;
kunci.shadow.bias = -0.0006;
const tepi = new THREE.DirectionalLight("#5fb6e8", 2.2);
tepi.position.set(6, 7, -9);
const isi = new THREE.DirectionalLight("#9fc0ea", 0.9);
isi.position.set(2, 2, 12);
scene.add(kunci, tepi, isi);
for (const [x, y, z, kuat] of [[PORT[0] + 0.3, 0.7, 1.5, 7], [PORT[0] + 0.9, 3.4, 1, 6], [3, 5, 1.2, 6]]) {
  const c = new THREE.PointLight(CYAN, kuat, 7, 1.7);
  c.position.set(x, y, z);
  scene.add(c);
}

const kanvas = document.getElementById("hasil");
kanvas.width = W;
kanvas.height = H;
const hasil = kanvas.getContext("2d");
const cahaya = (x, y, r, warna) => {
  const g = hasil.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, warna);
  g.addColorStop(1, "transparent");
  hasil.fillStyle = g;
  hasil.fillRect(0, 0, W, H);
};
hasil.fillStyle = "#070a11";
hasil.fillRect(0, 0, W, H);
cahaya(420, 1560 + TURUN, 1500, "rgba(24,62,104,.62)");
cahaya(1900, 1250 + TURUN, 1100, "rgba(20,120,150,.28)");
cahaya(1080, 2360 + TURUN, 980, "rgba(0,0,0,.85)");

const lapis = (tipe, kabur, kuat) => {
  hasil.globalCompositeOperation = tipe;
  hasil.filter = kabur ? `blur(${kabur}px)` : "none";
  hasil.globalAlpha = kuat;
  hasil.drawImage(renderer.domElement, 0, 0);
};
const terlihat = [];
scene.traverse((o) => o.isMesh && terlihat.push(o));
const potret = (hanyaNyala) => {
  const anak = new Set(nyala.children);
  terlihat.forEach((o) => (o.visible = anak.has(o) === hanyaNyala));
  renderer.toneMapping = hanyaNyala ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
  renderer.render(scene, camera);
};
potret(true);
lapis("screen", 110, 0.8);
lapis("screen", 40, 0.55);
potret(false);
lapis("source-over", 0, 1);
potret(true);
lapis("screen", 60, 0.22);
lapis("screen", 12, 0.12);

// Butiran halus supaya gradasi gelap tidak bergaris setelah dikompres.
hasil.filter = "none";
hasil.globalAlpha = 1;
const data = hasil.getImageData(0, 0, W, H);
for (let i = 0; i < data.data.length; i += 4) {
  const n = (Math.random() - 0.5) * 7;
  for (let k = 0; k < 3; k++) data.data[i + k] += n;
}
hasil.putImageData(data, 0, 0);
window.titik = PORT.map((x) => new THREE.Vector3(x, -1.15, 1.18).project(camera)).map((v) => [Math.round((v.x + 1) * 540), Math.round((1 - v.y) * H / 4)]);
window.selesai = true;
