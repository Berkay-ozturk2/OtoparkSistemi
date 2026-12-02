// Ana sayfa "sinematik vitrin" sahnesi: karanlık yeraltı otoparkında duran spor araba.
// introScene.js / ParkingMap3D.jsx'ten bağımsızdır; onların sahnesine dokunmaz.
// Modeller: public/models/hero/ (garage.glb, hero-car-svj.glb) — bkz. public/models/hero/README.md
//
// Kullanım:
//   const scene = createHeroScene(canvas, { baseUrl, reducedMotion, colors, lit });
//   await scene.ready;           // modeller yüklenince çözülür (hata olursa reddedilir)
//   scene.resize(w, h); scene.setActive(bool); scene.setPointer(x, y); scene.setLit(bool); scene.dispose();
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { lightSwitch } from '../../utils/motion';

// Garaj modelinin birimi ≈ 13 cm. Araba gerçek boyuna (≈4,6 m) bu birimde ölçeklenir.
const CAR_LENGTH = 35;
// Arabanın garajda durduğu yer: orta şerit, iki kolon sırası arasında
const CAR_POS = new THREE.Vector3(-2, 0, 28);
const CAR_YAW = THREE.MathUtils.degToRad(-122); // arka 3/4 açı: stop lambaları kameraya bakar

// Araba hasar varyantları (çarpışma parçaları) aynı yerde üst üste durur; vitrinde gizlenir
const HIDDEN_PARTS = /DAMAGE|BROKEN|BONNETCAM/i;

// Araba modeli: Lamborghini Aventador LP 770-4 SVJ (amogusstrikesback2, CC BY 4.0).
// Parça adları: chassis_carpaint / detach_door_*_carpaint (boya), lights_brakes / lights_position_back (stop),
// glasses_glass_window (cam). Renkler önceki vitrin arabasıyla aynı: Raven Black metalik + Poppy Red stop.
const CAR_FILE = 'hero-car-svj.glb';
const TAIL_PARTS = /lights_brakes|lights_position_back|TAILLIGHT|REARBUMPER_mm_lights|BOOT_mm_lights/i;
const PAINT_PARTS = /carpaint|mm_ext/i;
const WINDOW_PARTS = /glass_window|mm_windows/i;
// Far/stop ışıma kartları gövdeden taşar (ön+arka kartı ~6 m); ölçek ve ortalama hesabına katılmaz
const GLOW_PARTS = /glows/i;

/** Gövdenin sınır kutusu (ışıma kartları hariç). */
function bodyBox(root) {
  const box = new THREE.Box3();
  root.traverse((o) => {
    if (o.isMesh && !GLOW_PARTS.test(o.name)) box.expandByObject(o);
  });
  return box.isEmpty() ? new THREE.Box3().setFromObject(root) : box;
}

/** Arabanın altına koyulan, kenarlara doğru sönen koyu leke (gölge haritası maliyeti olmadan). */
function contactShadow(width) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,0,0.95)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.6)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 1.45, CAR_LENGTH * 1.2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: true }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.06;
  mesh.renderOrder = 1;
  return mesh;
}

/** Bir nesne ağacının geometri, malzeme ve dokularını serbest bırakır. */
function disposeTree(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => {
        Object.values(m).forEach((v) => v?.isTexture && v.dispose());
        m.dispose();
      });
    }
  });
}

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export function createHeroScene(canvas, { baseUrl = '/models/hero/', reducedMotion = false, colors = {}, lit = false } = {}) {
  const c = {
    bg: colors.bg || '#080402',
    accent: colors.accent || '#b6dff5',
    red: colors.red || '#e0091f',
  };

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  // Telefonlarda piksel oranı daha düşük tutulur (pil/ısı)
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(c.bg);
  scene.fog = new THREE.FogExp2(new THREE.Color(c.bg), 0.016);

  // Arabadaki yansımalar için loş ortam ışığı
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.32;

  const camera = new THREE.PerspectiveCamera(34, 2, 0.5, 600);

  // --- Işıklar -----------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x9fb4c4, 0x0a0806, 0.35);
  scene.add(hemi);

  // Tavan panellerinin altına soğuk beyaz ışıklar (arabanın çevresi)
  const ceiling = [
    [-2.5, 21], [-2.5, 43], [-2.5, -1], [-2.5, 65], [49.2, 21], [-51.1, 21], [49.2, 43], [-51.1, 43],
  ];
  const ceilingLights = ceiling.map(([x, z], i) => {
    const l = new THREE.PointLight(0xdfe9f2, i < 2 ? 95 : 70, 55, 1.8);
    l.position.set(x + 2.5, 17.5, z + 1);
    l.userData.base = l.intensity;
    scene.add(l);
    return l;
  });
  const panelMats = [];

  // Powder Blue kenar ışığı: arabanın silüetini arka plandan ayırır
  const rim = new THREE.SpotLight(new THREE.Color(c.accent), 4200, 160, Math.PI / 6, 0.6, 1.4);
  rim.position.set(CAR_POS.x - 22, 19, CAR_POS.z - 42);
  rim.target.position.copy(CAR_POS);
  scene.add(rim, rim.target);

  // Gövde hatlarını okutan yumuşak üst ışık (kameranın sağ üstünden)
  const key = new THREE.DirectionalLight(0xe8f1f8, 0.9);
  key.position.set(CAR_POS.x + 30, 40, CAR_POS.z + 20);
  key.target.position.copy(CAR_POS);
  scene.add(key, key.target);

  // Üst-arka Powder Blue çizgi ışığı: tavan/omuz hatlarını karanlık zeminden keskin ayırır
  const topRim = new THREE.DirectionalLight(new THREE.Color(c.accent), 2.6);
  topRim.position.set(CAR_POS.x - 14, 48, CAR_POS.z - 40);
  topRim.target.position.copy(CAR_POS);
  scene.add(topRim, topRim.target);

  // Yumuşak dolgu: kameraya bakan arka/yan yüzeyi hafifçe açar (koyu boya kaybolmasın)
  const fillColor = () => new THREE.Color(c.accent).lerp(new THREE.Color(0xffffff), 0.6);
  const fill = new THREE.DirectionalLight(fillColor(), 0.55);
  fill.position.set(CAR_POS.x + 10, 12, CAR_POS.z + 46);
  fill.target.position.copy(CAR_POS);
  scene.add(fill, fill.target);

  // Çok ince Poppy Red arka yansıma: stop lambası çevresindeki hatları destekler
  const redKick = new THREE.DirectionalLight(new THREE.Color(c.red), 0.22);
  redKick.position.set(CAR_POS.x + 26, 2.5, CAR_POS.z + 34);
  redKick.target.position.copy(CAR_POS);
  scene.add(redKick, redKick.target);

  // Stop lambalarının zemine düşen kırmızı parıltısı
  const tailGlow = new THREE.PointLight(new THREE.Color(c.red), 0, 20, 1.8);
  scene.add(tailGlow);
  const tailMats = [];

  // --- Kamera yolu ---------------------------------------------------------
  // Açılışta uzaktan yavaşça yaklaşır, sonra çok hafif nefes alır gibi salınır.
  const camEnd = new THREE.Vector3();
  const camStart = new THREE.Vector3();
  const lookAt = new THREE.Vector3();
  const pointer = new THREE.Vector2();
  const pointerSmooth = new THREE.Vector2();
  let aspect = 2;

  function frame() {
    // Geniş ekranda araba sağda dursun (sol taraf yazıya kalır); dar ekranda ortada ve aşağıda
    const wide = aspect >= 1.25;
    const target = CAR_POS.clone().add(new THREE.Vector3(0, 4.5, 0));
    // Arabanın arka-sol çaprazından, diz yüksekliğinden bakış
    const dir = new THREE.Vector3(-0.45, 0, -0.89).normalize();
    // Geniş ekranda biraz daha geriden: araba sağ-ortada ferah dursun, altındaki HUD şeridine değmesin
    const dist = wide ? 62 : 54;
    camEnd.copy(target).addScaledVector(dir, -dist).setY(wide ? 7.5 : 9);
    camStart.copy(camEnd).addScaledVector(dir, -22).setY(camEnd.y + 4);
    // Bakış noktasını arabanın soluna kaydır → araba kadrajın sağına düşer
    const side = new THREE.Vector3(-dir.z, 0, dir.x); // kameranın sağ yönü
    lookAt.copy(target).addScaledVector(side, wide ? -Math.min(17, (aspect - 1) * 10.5) : 0);
    lookAt.y += wide ? -2.5 : -1;
  }

  // --- Yükleme -------------------------------------------------------------
  const loader = new GLTFLoader();
  const disposables = [envTex, pmrem];
  let car = null;

  async function loadGarage() {
    const gltf = await loader.loadAsync(`${baseUrl}garage.glb`);
    const g = gltf.scene;
    if (disposed) return disposeTree(g);
    g.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      // Tavan panelleri: parlak ama patlamayan beyaz
      if (m.name === 'emissing') {
        m.emissive = new THREE.Color(0xeaf3fa);
        m.emissiveIntensity = 3.2;
        panelMats.push(m);
      }
      // Zemin: hafif cilalı beton (ortam yansımasını alsın)
      if (m.name === 'Material') {
        m.color = new THREE.Color(0x3a3d42);
        m.roughness = 0.38;
        m.metalness = 0.15;
        m.envMapIntensity = 1.2;
      }
      // Şerit çizgileri: doygun sarıyı bastır, karanlıkta kaybolmasın ama bağırmasın
      if (m.name === 'Material.002') m.color.multiplyScalar(0.45);
      m.envMapIntensity ??= 0.6;
    });
    scene.add(g);
    applyLights(); // paneller şimdi yüklendi: o anki lamba durumunu al
    return g;
  }

  async function loadCar() {
    const gltf = await loader.loadAsync(`${baseUrl}${CAR_FILE}`);
    const root = gltf.scene;
    if (disposed) return disposeTree(root);
    const hidden = [];
    root.traverse((o) => {
      if (o !== root && HIDDEN_PARTS.test(o.name)) hidden.push(o);
    });
    hidden.forEach((o) => o.parent?.remove(o));

    // Ölçek ve hizalama: en uzun yatay eksen arabanın boyu
    root.updateMatrixWorld(true);
    let box = bodyBox(root);
    const size = box.getSize(new THREE.Vector3());
    const s = CAR_LENGTH / Math.max(size.x, size.z);
    const pivot = new THREE.Group();
    pivot.add(root);
    root.scale.setScalar(s);
    if (size.x > size.z) root.rotation.y = Math.PI / 2; // boy Z eksenine

    // Arka yön: stop lambalarının ortalaması. Arkası -Z'ye bakacak şekilde çevir.
    root.updateMatrixWorld(true);
    const tail = new THREE.Box3();
    const tailMeshes = [];
    root.traverse((o) => {
      if (o.isMesh && TAIL_PARTS.test(o.name)) {
        tail.expandByObject(o);
        tailMeshes.push(o);
      }
    });
    const mid = bodyBox(root).getCenter(new THREE.Vector3());
    if (!tail.isEmpty() && tail.getCenter(new THREE.Vector3()).z > mid.z) root.rotation.y += Math.PI;

    // Dönüşlerden sonra ortala: pivot noktası arabanın tabanının ortası
    root.updateMatrixWorld(true);
    box = bodyBox(root);
    const center = box.getCenter(new THREE.Vector3());
    root.position.set(-center.x, -box.min.y, -center.z);

    // Stop lambaları: Poppy Red ışıma
    const red = new THREE.Color(c.red);
    tailMeshes.forEach((o) => {
      const m = o.material.clone();
      m.emissive = red;
      m.color = red.clone(); // dokunun turuncu/beyaz tonu Poppy Red'e çekilir
      m.emissiveMap = m.map || null;
      // SVJ ışıma dokusu parlak: yüksek şiddette ACES tonlaması kırmızıyı turuncuya kaydırır
      m.emissiveIntensity = GLOW_PARTS.test(o.name) ? 2.2 : 7;
      o.material = m;
      disposables.push(m);
      tailMats.push(m);
    });

    // Boya: koyu "Raven Black" metalik, cila katmanı korunur
    // (Boya dokusu karbon atlası ile ortak: kaldırılır, düz renk kullanılır)
    root.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      if (PAINT_PARTS.test(o.name) || PAINT_PARTS.test(m.name)) {
        m.map = null;
        m.needsUpdate = true;
        m.color = new THREE.Color(0x15171b);
        m.metalness = 0.75;
        m.roughness = 0.32;
        if ('clearcoat' in m) {
          m.clearcoat = 1;
          m.clearcoatRoughness = 0.08;
        }
        m.envMapIntensity = 2.2;
      }
      if (WINDOW_PARTS.test(o.name) || WINDOW_PARTS.test(m.name)) m.envMapIntensity = 1.8;
    });

    // Yumuşak temas gölgesi: araba zeminde "yüzmesin"
    const shadow = contactShadow(size.x > size.z ? size.z * s : size.x * s);
    pivot.add(shadow);
    disposables.push(shadow.geometry, shadow.material, shadow.material.map);

    pivot.position.copy(CAR_POS);
    pivot.rotation.y = CAR_YAW;
    scene.add(pivot);

    // Kırmızı parıltı arabanın arkasında, zemine yakın
    pivot.updateMatrixWorld(true);
    tailGlow.position.copy(new THREE.Vector3(0, 2.2, -CAR_LENGTH / 2 + 0.5).applyMatrix4(pivot.matrixWorld));
    return pivot;
  }

  // --- Otopark lambaları (açık mod) --------------------------------------
  // 0 = gece (loş, vitrin), 1 = lambalar yanık (açık mod): tavan ışıkları, paneller, ortam ve pozlama artar.
  const lights = { on: lit ? 1 : 0 };
  let lightTl = null;
  function applyLights() {
    const v = lights.on;
    ceilingLights.forEach((l) => {
      l.intensity = l.userData.base * (1 + 1.8 * v);
      l.distance = 55 + 35 * v;
    });
    panelMats.forEach((m) => {
      m.emissiveIntensity = 3.2 + 4 * v;
    });
    hemi.intensity = 0.35 + 0.9 * v;
    scene.environmentIntensity = 0.32 + 0.4 * v;
    scene.fog.density = 0.016 - 0.008 * v;
    renderer.toneMappingExposure = 0.9 + 0.3 * v;
  }
  applyLights();

  // --- Döngü ---------------------------------------------------------------
  let raf = 0;
  let active = true;
  let disposed = false;
  let t0 = 0;
  const INTRO = reducedMotion ? 0 : 2.6;

  function render(now) {
    if (!t0) t0 = now;
    const t = (now - t0) / 1000;
    const k = INTRO ? easeOutCubic(Math.min(1, t / INTRO)) : 1;

    camera.position.lerpVectors(camStart, camEnd, k);
    if (!reducedMotion) {
      // Çok hafif salınım + imleç paralaksı
      pointerSmooth.lerp(pointer, 0.04);
      camera.position.x += Math.sin(t * 0.25) * 1.2 + pointerSmooth.x * 3;
      camera.position.y += pointerSmooth.y * 1.2;
      tailGlow.intensity = (k * 55) * (0.92 + 0.08 * Math.sin(t * 2.2));
    } else {
      tailGlow.intensity = 55;
    }
    camera.lookAt(lookAt);
    renderer.render(scene, camera);
  }

  function loop(now) {
    if (disposed || !active) return;
    render(now);
    raf = requestAnimationFrame(loop);
  }

  const ready = Promise.all([loadGarage(), loadCar()]).then(([, p]) => {
    if (disposed) return;
    car = p;
    frame();
    if (reducedMotion) render(performance.now());
    else raf = requestAnimationFrame(loop);
  });

  return {
    ready,
    resize(w, h) {
      if (!w || !h) return;
      aspect = w / h;
      renderer.setSize(w, h, false);
      camera.aspect = aspect;
      camera.fov = aspect < 1.25 ? 56 : 34; // dar ekranda araba kadraja sığsın (geri çekilince kolon araya giriyor)
      camera.updateProjectionMatrix();
      frame();
      if (car && (reducedMotion || !active)) render(performance.now());
    },
    /** Görünür değilken (sekme gizli / ekran dışı) döngüyü durdurur. */
    setActive(on) {
      if (disposed || on === active) return;
      active = on;
      if (on && car && !reducedMotion) raf = requestAnimationFrame(loop);
      else cancelAnimationFrame(raf);
    },
    /** Tema değişince ışık renklerini token'lardan yeniden alır (accent: rim/dolgu, red: arka yansıma/stop). */
    setColors(next = {}) {
      if (disposed) return;
      if (next.accent) c.accent = next.accent;
      if (next.red) c.red = next.red;
      rim.color.set(c.accent);
      topRim.color.set(c.accent);
      fill.color.copy(fillColor());
      redKick.color.set(c.red);
      tailGlow.color.set(c.red);
      tailMats.forEach((m) => {
        m.emissive.set(c.red);
        m.color.set(c.red);
      });
      if (car && (reducedMotion || !active)) render(performance.now());
    },
    /** Otopark lambalarını yakar (açık mod) veya söndürür; floresan titreşimi motion.js → lightSwitch. */
    setLit(on) {
      if (disposed) return;
      lightTl?.kill();
      lightTl = lightSwitch(lights, 'on', on, () => {
        applyLights();
        if (car && (reducedMotion || !active)) render(performance.now());
      });
    },
    /** -1..1 aralığında imleç konumu (paralaks). */
    setPointer(x, y) {
      pointer.set(x, y);
    },
    dispose() {
      disposed = true;
      lightTl?.kill();
      cancelAnimationFrame(raf);
      disposeTree(scene);
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
    },
  };
}
