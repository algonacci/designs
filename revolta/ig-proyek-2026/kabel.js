import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const W = 2160, H = 2700, SLIDE = 7, SKALA = 93, MIRING = THREE.MathUtils.degToRad(33);
const CYAN = new THREE.Color("#22d3ee");
// Titik memakai piksel slide 1080 x 1350, x dihitung menyambung dari slide 1 sampai 7.
const letak = (x, y, z = 0) => new THREE.Vector3(x / SKALA, ((675 - y) / SKALA - z * Math.sin(MIRING)) / Math.cos(MIRING), z);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.22;

const bahan = (warna, lain = {}) => new THREE.MeshPhysicalMaterial({ color: warna, roughness: 0.45, ...lain });
const lampu = new THREE.MeshBasicMaterial({ color: CYAN });
const benda = [], nyala = [];
const taruh = (geo, mat, [x, y, z], induk) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  induk.add(m);
  benda.push(m);
  return m;
};
const terang = (geo, [x, y, z], induk) => {
  const m = new THREE.Mesh(geo, lampu);
  m.position.set(x, y, z);
  induk.add(m);
  nyala.push(m);
};

const alat = new THREE.Group();
alat.position.copy(letak(7168, 640));
scene.add(alat);
taruh(new RoundedBoxGeometry(6.7, 1.7, 2.3, 6, 0.13), bahan("#2a3a58", { metalness: 0.5, roughness: 0.4 }), [0, -0.85, 0], alat);
taruh(new RoundedBoxGeometry(6.34, 1.32, 0.05, 4, 0.02), bahan("#16233c", { metalness: 0.2, roughness: 0.55 }), [0, -0.87, 1.14], alat);
const kabelBahan = bahan("#0fa5c2", { emissive: CYAN, emissiveIntensity: 0.34, roughness: 0.38, clearcoat: 0.5 });
const gelap = bahan("#02050b", { roughness: 0.9 });
[-2, 0, 2].forEach((x) => {
  const hidup = x === 0;
  taruh(new RoundedBoxGeometry(1.12, 0.08, 1.02, 4, 0.03), bahan("#a9b8cc", { metalness: 1, roughness: 0.28 }), [x, 0.02, 0.12], alat);
  taruh(new THREE.BoxGeometry(0.92, 0.02, 0.8), gelap, [x, 0.065, 0.12], alat);
  for (const geser of [-0.17, 0.17]) {
    const led = new RoundedBoxGeometry(0.2, 0.1, 0.03, 3, 0.012), di = [x + geser, -0.85, 1.18];
    taruh(led, hidup ? lampu : bahan("#26344d"), di, alat);
    if (hidup) terang(led, di, alat);
  }
  if (!hidup) return;
  taruh(new RoundedBoxGeometry(0.74, 0.62, 0.58, 4, 0.05), bahan("#c9f7ff", { roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.62 }), [x, 0.3, 0.12], alat);
  for (let k = 0; k < 8; k++) taruh(new THREE.BoxGeometry(0.035, 0.4, 0.02), bahan("#d9b25c", { metalness: 1, roughness: 0.25 }), [x - 0.245 + k * 0.07, 0.3, 0.42], alat);
  const bentuk = new THREE.Shape([[-0.33, 0], [0.33, 0], [0.24, 0.72], [-0.24, 0.72]].map((t) => new THREE.Vector2(...t)));
  const sarung = new THREE.ExtrudeGeometry(bentuk, { depth: 0.36, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 });
  taruh(sarung, kabelBahan, [x, 0.58, -0.06], alat);
  terang(sarung, [x, 0.58, -0.06], alat);
  for (const y of [0.78, 0.95, 1.12]) taruh(new THREE.BoxGeometry(0.42 - (y - 0.78) * 0.2, 0.045, 0.03), gelap, [x, y, 0.36], alat);
});

const Z = 0.12, colok = alat.position.clone().add(new THREE.Vector3(0, 1, Z));
const titik = [[-260, 700], [0, 772], [330, 838], [720, 800], [1080, 848], [1480, 800], [1860, 862], [2160, 826], [2560, 868], [2940, 842], [3240, 800], [3640, 858], [4040, 806], [4320, 838], [4720, 872], [5080, 816], [5400, 846], [5780, 806], [6160, 862], [6480, 800], [6660, 640], [6745, 430], [6880, 268], [7040, 246], [7146, 350]].map(([x, y]) => letak(x, y, Z));
const jalur = new THREE.CatmullRomCurve3([...titik, colok.clone().add(new THREE.Vector3(0, 0.75, 0)), colok], false, "centripetal");
const tabung = new THREE.TubeGeometry(jalur, 2600, 0.18, 28);
taruh(tabung, kabelBahan, [0, 0, 0], scene);
terang(tabung, [0, 0, 0], scene);

const camera = new THREE.OrthographicCamera(-540 / SKALA, 540 / SKALA, 675 / SKALA, -675 / SKALA, 1, 200);
const arah = new THREE.Vector3(0, Math.sin(MIRING), Math.cos(MIRING));
const kunci = new THREE.DirectionalLight("#dcebff", 2.6), tepi = new THREE.DirectionalLight("#5fb6e8", 2.2), isi = new THREE.DirectionalLight("#9fc0ea", 0.9);
kunci.castShadow = true;
kunci.shadow.mapSize.set(4096, 4096);
Object.assign(kunci.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
kunci.shadow.radius = 7;
kunci.shadow.bias = -0.0006;
const dekat = new THREE.PointLight(CYAN, 7, 7, 1.7);
dekat.position.copy(alat.position).add(new THREE.Vector3(0.3, 0.7, 1.5));
scene.add(kunci, kunci.target, tepi, tepi.target, isi, isi.target, dekat);

const hasil = document.getElementById("hasil").getContext("2d");
window.gambar = (n) => {
  const pusat = new THREE.Vector3((n * 1080 + 540) / SKALA, 0, 0);
  camera.position.copy(pusat).addScaledVector(arah, 60);
  camera.lookAt(pusat);
  for (const [l, p] of [[kunci, [-7, 13, 9]], [tepi, [6, 7, -9]], [isi, [2, 2, 12]]]) {
    l.target.position.copy(pusat);
    l.position.copy(pusat).add(new THREE.Vector3(...p));
  }
  const potret = (cahaya) => {
    benda.forEach((o) => (o.visible = !cahaya));
    nyala.forEach((o) => (o.visible = cahaya));
    renderer.toneMapping = cahaya ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    renderer.render(scene, camera);
  };
  const lapis = (saring, kuat, geser = 0) => {
    hasil.filter = saring;
    hasil.globalAlpha = kuat;
    hasil.drawImage(renderer.domElement, 0, geser);
  };
  hasil.globalCompositeOperation = "source-over";
  hasil.clearRect(0, 0, W, H);
  potret(true);
  lapis("brightness(0) blur(26px)", 0.6, 34);
  lapis("blur(70px)", 0.75);
  lapis("blur(26px)", 0.5);
  potret(false);
  lapis("none", 1);
  hasil.globalCompositeOperation = "source-atop";
  potret(true);
  lapis("blur(24px)", 0.16);
  return document.getElementById("hasil").toDataURL("image/png");
};
window.jumlah = SLIDE;
window.selesai = true;
