import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---------- Playlist & messages secrets ----------
  // ---------- Playlist : Tif, ancien raï, style mongol + tes 2 chansons ----------

  // ---------- Playlist : tes 2 chansons + messages personnels ----------
  // ---------- Playlist : Tif, ancien raï, mongol + tes 2 chansons ----------
// ---------- Playlist (4 chansons) ----------
const TRACKS = [
  {
    side: 'A',
    title: 'HINATA',
    artist: 'TIF',
    url: './audio/tif.mp3',
    note: "Le son de Tif qu'on met quand l'ambiance change et qu'on a juste besoin de se poser ensemble."
  },
  {
    side: 'B',
    title: 'Khatfate galbi',
    artist: 'Cheb Hasni',
    url: './audio/hasni.mp3',
    note: "Parce qu'il y a des morceaux qui prennent le cœur dès les premières notes et ne le lâchent plus."
  },
  {
    side: 'C',
    title: 'High School Sweethearts',
    artist: 'Melanie Martinez',
    url: './audio/melanie.mp3',
    note: 'Parce qu’elle me rappelle de toi.'
  },
  {
    side: 'D',
    title: 'Lhubi-iw amezwaru',
    artist: 'Mohamed Allaoua',
    url: './audio/allaoua.mp3',
    note: "Je ne suis pas le premier amour, mais j'espère être la dernière(fallait que je mette cette pépite pour que tu rigomes chwiya)."
  }
];
 
  


// ---------- Scène, Caméra, Renderer & OrbitControls ----------
const container = document.getElementById('canvas-wrap');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf1f3f6);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.01, 20);
camera.position.set(0.14, 0.16, 0.35);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 0.18;
controls.maxDistance = 0.85;
controls.target.set(0.01, 0.01, 0);

// ---------- Matériaux PBR ----------
const acrylicMat = new THREE.MeshPhysicalMaterial({
  color: 0xdbe6f0,
  transmission: 0.92,
  opacity: 1,
  transparent: true,
  roughness: 0.06,
  metalness: 0.02,
  ior: 1.49,
  thickness: 0.018,
  envMapIntensity: 1.1
});

const glassLidMat = new THREE.MeshPhysicalMaterial({
  color: 0xeaf2f8,
  transmission: 0.95,
  opacity: 1,
  transparent: true,
  roughness: 0.04,
  metalness: 0.0,
  ior: 1.49,
  thickness: 0.004
});

const iceKeyMat = new THREE.MeshPhysicalMaterial({
  color: 0xdce7ef,
  roughness: 0.28,
  metalness: 0.04,
  clearcoat: 0.25
});

const darkMechMat = new THREE.MeshStandardMaterial({
  color: 0x161920,
  roughness: 0.35,
  metalness: 0.55
});

const chromeMat = new THREE.MeshStandardMaterial({
  color: 0xc8d0d8,
  roughness: 0.18,
  metalness: 0.9
});

const tapeMat = new THREE.MeshStandardMaterial({
  color: 0x1b1512,
  roughness: 0.34,
  metalness: 0.2
});

const spoolMat = new THREE.MeshStandardMaterial({
  color: 0xf5f7fa,
  roughness: 0.24,
  metalness: 0.05
});

const markerMat = new THREE.MeshStandardMaterial({
  color: 0x64748b,
  roughness: 0.3,
  metalness: 0.4
});

// ---------- Texture symbole pour chaque touche ----------
function makeKeyCapMaterial(symbol) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#dce7ef';
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, 120, 120);

  ctx.fillStyle = '#14171c';
  ctx.font = 'bold 62px "Segoe UI Symbol", "Apple Symbols", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 64, 68);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.32,
    metalness: 0.05
  });
}

// ---------- Étiquette cassette dynamique ----------
const labelCanvas = document.createElement('canvas');
labelCanvas.width = 1024;
labelCanvas.height = 180;
const labelCtx = labelCanvas.getContext('2d');
const labelTex = new THREE.CanvasTexture(labelCanvas);
labelTex.colorSpace = THREE.SRGBColorSpace;

function updateLabelTexture(track) {
  labelCtx.fillStyle = '#f6f7f9';
  labelCtx.fillRect(0, 0, labelCanvas.width, labelCanvas.height);

  labelCtx.strokeStyle = '#cbd5e1';
  labelCtx.lineWidth = 4;
  labelCtx.strokeRect(8, 8, labelCanvas.width - 16, labelCanvas.height - 16);

  labelCtx.fillStyle = '#14171c';
  labelCtx.fillRect(36, 36, 92, 108);
  labelCtx.fillStyle = '#ffffff';
  labelCtx.font = 'bold 56px sans-serif';
  labelCtx.textAlign = 'center';
  labelCtx.textBaseline = 'middle';
  labelCtx.fillText(track.side, 82, 92);

  labelCtx.textAlign = 'left';
  labelCtx.fillStyle = '#14171c';
  labelCtx.font = '600 44px sans-serif';
  labelCtx.fillText(track.title, 156, 70);

  labelCtx.fillStyle = '#475569';
  labelCtx.font = '400 28px sans-serif';
  labelCtx.fillText(track.artist, 156, 122);

  labelTex.needsUpdate = true;
}
updateLabelTexture(TRACKS[0]);

const labelMat = new THREE.MeshStandardMaterial({
  map: labelTex,
  roughness: 0.65,
  metalness: 0.0
});

// ---------- Lecteur Walkman & mécanique ----------
const playerGroup = new THREE.Group();
playerGroup.position.set(-0.065, 0, 0);
playerGroup.rotation.y = 0.22;
scene.add(playerGroup);

function addBox(parent, w, h, d, mat, x, y, z, name = '') {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  if (name) mesh.name = name;
  parent.add(mesh);
  return mesh;
}

const pw = 0.145, ph = 0.102, pd = 0.036, wall = 0.004;
addBox(playerGroup, pw, wall, pd, acrylicMat, 0, ph / 2 - wall / 2, 0);
addBox(playerGroup, pw, wall, pd, acrylicMat, 0, -ph / 2 + wall / 2, 0);
addBox(playerGroup, wall, ph - wall * 2, pd, acrylicMat, -pw / 2 + wall / 2, 0, 0);
addBox(playerGroup, wall, ph - wall * 2, pd, acrylicMat, pw / 2 - wall / 2, 0, 0);
addBox(playerGroup, pw - wall * 2, ph - wall * 2, 0.002, acrylicMat, 0, 0, -pd / 2 + 0.002);

const doorPivot = new THREE.Group();
doorPivot.position.set(0, -ph / 2 + wall, pd / 2 - 0.002);
addBox(doorPivot, pw - wall * 2, ph - wall * 2, 0.0015, glassLidMat, 0, (ph - wall * 2) / 2, 0);
playerGroup.add(doorPivot);

const headAssembly = new THREE.Group();
headAssembly.position.set(0, -0.024, -0.009);
addBox(headAssembly, 0.082, 0.016, 0.008, darkMechMat, 0, 0, 0);

const pinchRollers = [];
for (const rx of [-0.032, 0.032]) {
  const rollerGroup = new THREE.Group();
  rollerGroup.position.set(rx, 0.006, 0.003);
  const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.011, 20), chromeMat);
  roller.rotation.x = Math.PI / 2;
  rollerGroup.add(roller);
  // Petit repère pour voir tourner le galet
  const pin = new THREE.Mesh(new THREE.BoxGeometry(0.0012, 0.0115, 0.006), darkMechMat);
  rollerGroup.add(pin);
  headAssembly.add(rollerGroup);
  pinchRollers.push(rollerGroup);
}
playerGroup.add(headAssembly);

const spindles = [];
for (const sx of [-0.025, 0.025]) {
  const spindleGroup = new THREE.Group();
  spindleGroup.position.set(sx, 0.003, -0.002);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.015, 24), chromeMat);
  shaft.rotation.x = Math.PI / 2;
  spindleGroup.add(shaft);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.002, 0.016), darkMechMat);
  spindleGroup.add(bar);
  playerGroup.add(spindleGroup);
  spindles.push(spindleGroup);
}

const keyDefs = [
  { id: 'stop',  symbol: '⏹', x: -0.048, w: 0.0155 },
  { id: 'prev',  symbol: '⏮', x: -0.029, w: 0.0135 },
  { id: 'play',  symbol: '▶', x: -0.011, w: 0.0135 },
  { id: 'next',  symbol: '⏭', x:  0.007, w: 0.0135 },
  { id: 'pause', symbol: '⏸', x:  0.025, w: 0.0135 },
  { id: 'eject', symbol: '⏏', x:  0.045, w: 0.0155 }
];

const interactiveMeshes = [];
const keyMeshes = {};

for (const k of keyDefs) {
  const capMat = makeKeyCapMaterial(k.symbol);
  const mats = [iceKeyMat, iceKeyMat, capMat, iceKeyMat, iceKeyMat, iceKeyMat];
  const keyMesh = new THREE.Mesh(new THREE.BoxGeometry(k.w, 0.011, 0.026), mats);
  keyMesh.position.set(k.x, ph / 2 + 0.0045, 0);
  keyMesh.userData = { action: k.id, baseY: keyMesh.position.y };
  playerGroup.add(keyMesh);
  interactiveMeshes.push(keyMesh);
  keyMeshes[k.id] = keyMesh;
}

const volumeWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.005, 28), chromeMat);
volumeWheel.rotation.z = Math.PI / 2;
volumeWheel.position.set(pw / 2 + 0.0025, 0.018, 0.002);
volumeWheel.userData = { action: 'volume_egg' };
playerGroup.add(volumeWheel);
interactiveMeshes.push(volumeWheel);

// ---------- Cassette amovible ----------
const cassetteGroup = new THREE.Group();
const EJECTED_POS = new THREE.Vector3(0.095, -0.006, 0.02);
const INSERTED_POS = new THREE.Vector3(-0.065, 0.002, 0.002);
cassetteGroup.position.copy(EJECTED_POS);
cassetteGroup.rotation.y = -0.14;
scene.add(cassetteGroup);

const cw = 0.112, ch = 0.072, cd = 0.014, cWall = 0.003;
addBox(cassetteGroup, cw, cWall, cd, acrylicMat, 0, ch / 2 - cWall / 2, 0);
addBox(cassetteGroup, cw, cWall, cd, acrylicMat, 0, -ch / 2 + cWall / 2, 0);
addBox(cassetteGroup, cWall, ch - cWall * 2, cd, acrylicMat, -cw / 2 + cWall / 2, 0, 0);
addBox(cassetteGroup, cWall, ch - cWall * 2, cd, acrylicMat, cw / 2 - cWall / 2, 0, 0);
addBox(cassetteGroup, cw - cWall * 2, ch - cWall * 2, 0.0015, glassLidMat, 0, 0, cd / 2 - 0.001);
addBox(cassetteGroup, cw - cWall * 2, ch - cWall * 2, 0.0015, glassLidMat, 0, 0, -cd / 2 + 0.001);
addBox(cassetteGroup, cw - 0.01, 0.017, 0.001, labelMat, 0, ch / 2 - 0.013, cd / 2 + 0.0005);

function createReel(xPos, initialScaleXZ) {
  const pivot = new THREE.Group();
  pivot.position.set(xPos, 0.003, 0);

  const tapePack = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.007, 48), tapeMat);
  tapePack.rotation.x = Math.PI / 2;
  tapePack.scale.set(initialScaleXZ, 1, initialScaleXZ);
  pivot.add(tapePack);

  // Petit repère visible sur la bande pour rendre la rotation très lisible
  const tapeTick = new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.0074, 0.005), markerMat);
  tapeTick.position.set(0, 0.016, 0);
  pivot.add(tapeTick);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.0105, 0.0105, 0.0085, 36), spoolMat);
  hub.rotation.x = Math.PI / 2;
  pivot.add(hub);

  const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.0092, 24), darkMechMat);
  hole.rotation.x = Math.PI / 2;
  pivot.add(hole);

  // 6 rayons/crans sombres bien marqués qui tournent
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.0024, 0.0096, 0.0016), darkMechMat);
    tooth.position.set(Math.cos(a) * 0.0072, Math.sin(a) * 0.0072, 0);
    tooth.rotation.z = a;
    pivot.add(tooth);
  }

  cassetteGroup.add(pivot);
  return { pivot, tapePack };
}

const leftReel = createReel(-0.025, 0.96);
const rightReel = createReel(0.025, 0.66);

const bottomTape = addBox(cassetteGroup, 0.068, 0.0012, 0.006, tapeMat, 0, -ch / 2 + 0.006, 0);

cassetteGroup.traverse((obj) => {
  if (obj.isMesh) {
    obj.userData = { action: 'toggle_insert' };
    interactiveMeshes.push(obj);
  }
});

// ---------- Moteur Audio ----------
const audioEl = new Audio();
audioEl.crossOrigin = 'anonymous';
let audioCtx = null;
let gainNode = null;
let synthOsc = null;
let synthGain = null;
let currentVolume = 0.7;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    gainNode = audioCtx.createGain();
    gainNode.gain.value = currentVolume;
    gainNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function startAmbientFallback() {
  initAudio();
  stopAmbientFallback();
  synthOsc = audioCtx.createOscillator();
  synthGain = audioCtx.createGain();
  synthOsc.type = 'sine';
  synthOsc.frequency.value = 220;
  synthGain.gain.value = 0.03 * currentVolume;
  synthOsc.connect(synthGain);
  synthGain.connect(gainNode);
  synthOsc.start();
}

function stopAmbientFallback() {
  if (synthOsc) {
    try { synthOsc.stop(); synthOsc.disconnect(); } catch (_) {}
    synthOsc = null;
  }
}

// ---------- État & mécanique ----------
let currentTrackIdx = 0;
let isPlaying = false;
let isPaused = false;
let isInserted = false;
let currentSpinSpeed = 0;
let targetSpinSpeed = 0;
let simProgress = 0.25;
let volumeClicks = 0;
let noteTimer = null;

const titleEl = document.getElementById('track-title');
const artistEl = document.getElementById('track-artist');
const playlistEl = document.getElementById('playlist');
const playBtn = document.getElementById('btn-play');
const secretNoteEl = document.getElementById('secret-note');
const secretTextEl = document.getElementById('secret-text');
const volumeSlider = document.getElementById('volume-slider');

function showNote(text, duration = 6500) {
  secretTextEl.textContent = text;
  secretNoteEl.classList.remove('hidden');
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => {
    secretNoteEl.classList.add('hidden');
  }, duration);
}

function updateKeyLatchState() {
  for (const [id, mesh] of Object.entries(keyMeshes)) {
    const latched = (id === 'play' && isPlaying) || (id === 'pause' && isPaused);
    mesh.position.y = mesh.userData.baseY - (latched ? 0.003 : 0);
  }
}

function pulseKey(action) {
  const m = keyMeshes[action];
  if (!m) return;
  m.position.y = m.userData.baseY - 0.0045;
  setTimeout(() => {
    updateKeyLatchState();
  }, 160);
}

function loadTrack(index, autoPlay = false) {
  currentTrackIdx = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[currentTrackIdx];
  if (titleEl) titleEl.textContent = track.title;
  if (artistEl) artistEl.textContent = track.artist;
  updateLabelTexture(track);

  if (playlistEl) {
    [...playlistEl.children].forEach((li, i) => {
      li.classList.toggle('active', i === currentTrackIdx);
    });
  }

  if (track.url) {
    audioEl.src = track.url;
    audioEl.load();
  } else {
    audioEl.removeAttribute('src');
  }

  if (autoPlay) {
    playMusic();
  }
}

function playMusic() {
  if (!isInserted) {
    setInserted(true);
  }
  const track = TRACKS[currentTrackIdx];
  isPlaying = true;
  isPaused = false;
  targetSpinSpeed = 5.5;
  if (playBtn) playBtn.textContent = '⏸';
  updateKeyLatchState();
  pulseKey('play');

  if (track.url) {
    audioEl.volume = currentVolume;
    audioEl.play().catch(() => startAmbientFallback());
  } else {
    startAmbientFallback();
  }

  if (track.note) {
    showNote(track.note);
  }
}

function pauseMusic() {
  if (!isPlaying && !isPaused) return;
  isPlaying = false;
  isPaused = true;
  targetSpinSpeed = 0;
  if (playBtn) playBtn.textContent = '▶';
  updateKeyLatchState();
  pulseKey('pause');
  audioEl.pause();
  stopAmbientFallback();
}

function stopMusic() {
  isPlaying = false;
  isPaused = false;
  targetSpinSpeed = 0;
  if (playBtn) playBtn.textContent = '▶';
  updateKeyLatchState();
  pulseKey('stop');
  audioEl.currentTime = 0;
  audioEl.pause();
  stopAmbientFallback();
}

function setInserted(val) {
  isInserted = val;
  if (!isInserted && (isPlaying || isPaused)) {
    stopMusic();
  }
}

function triggerAction(action) {
  if (action === 'toggle_insert') {
    setInserted(!isInserted);
  } else if (action === 'play') {
    isPlaying ? pauseMusic() : playMusic();
  } else if (action === 'pause') {
    pauseMusic();
  } else if (action === 'stop') {
    stopMusic();
  } else if (action === 'prev') {
    pulseKey('prev');
    currentSpinSpeed = -11.0;
    targetSpinSpeed = isPlaying ? 5.5 : 0;
    simProgress = Math.max(0.05, simProgress - 0.12);
    setTimeout(() => loadTrack(currentTrackIdx - 1, true), 180);
  } else if (action === 'next') {
    pulseKey('next');
    currentSpinSpeed = 11.0;
    targetSpinSpeed = isPlaying ? 5.5 : 0;
    simProgress = Math.min(0.95, simProgress + 0.12);
    setTimeout(() => loadTrack(currentTrackIdx + 1, true), 180);
  } else if (action === 'eject') {
    pulseKey('eject');
    setInserted(!isInserted);
  } else if (action === 'volume_egg') {
    volumeWheel.rotation.x += 0.5;
    volumeClicks += 1;
    if (volumeClicks >= 5) {
      volumeClicks = 0;
      showNote("Surprise trouvée : ce lecteur a été imaginé rien que pour toi ✨", 7500);
    }
  }
}

// ---------- UI secondaire ----------
if (playlistEl) {
  TRACKS.forEach((t, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${t.side}. ${t.title}</span><span>${t.artist}</span>`;
    li.addEventListener('click', () => loadTrack(idx, true));
    playlistEl.appendChild(li);
  });
}

if (playBtn) playBtn.addEventListener('click', () => (isPlaying ? pauseMusic() : playMusic()));
const stopBtn = document.getElementById('btn-stop');
const prevBtn = document.getElementById('btn-prev');
const nextBtn = document.getElementById('btn-next');
const ejectBtn = document.getElementById('btn-eject');

if (stopBtn) stopBtn.addEventListener('click', stopMusic);
if (prevBtn) prevBtn.addEventListener('click', () => triggerAction('prev'));
if (nextBtn) nextBtn.addEventListener('click', () => triggerAction('next'));
if (ejectBtn) ejectBtn.addEventListener('click', () => triggerAction('eject'));

if (volumeSlider) {
  volumeSlider.addEventListener('input', () => {
    currentVolume = Number(volumeSlider.value);
    audioEl.volume = currentVolume;
    if (gainNode) gainNode.gain.value = currentVolume;
    if (synthGain) synthGain.gain.value = 0.03 * currentVolume;
  });
}

// ---------- Raycaster sur les touches 3D et la cassette ----------
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = { x: 0, y: 0 };

function updatePointer(e) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

renderer.domElement.addEventListener('pointermove', (e) => {
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactiveMeshes, false);
  renderer.domElement.style.cursor = hits.length ? 'pointer' : 'grab';
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  downPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointerup', (e) => {
  const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  if (dist > 8) return;

  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactiveMeshes, false);
  if (!hits.length) return;

  const action = hits[0].object.userData.action;
  if (action) triggerAction(action);
});

// ---------- Boucle d'animation mécanique ----------
const clock = new THREE.Clock();
const targetCasPos = new THREE.Vector3();
const targetCasRotY = { value: -0.14 };

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // 1. Insertion / éjection de la cassette + ouverture du clapet vitré
  targetCasPos.copy(isInserted ? INSERTED_POS : EJECTED_POS);
  cassetteGroup.position.lerp(targetCasPos, 1 - Math.exp(-8 * dt));

  const desiredRotY = isInserted ? 0.22 : -0.14;
  targetCasRotY.value += (desiredRotY - targetCasRotY.value) * (1 - Math.exp(-8 * dt));
  cassetteGroup.rotation.y = targetCasRotY.value;

  const desiredDoorAngle = isInserted ? 0 : 0.45;
  doorPivot.rotation.x += (desiredDoorAngle - doorPivot.rotation.x) * (1 - Math.exp(-8 * dt));

  // 2. Engagement de la tête de lecture / galets quand la cassette est insérée
  const desiredHeadY = isInserted && isPlaying ? -0.017 : -0.024;
  headAssembly.position.y += (desiredHeadY - headAssembly.position.y) * (1 - Math.exp(-10 * dt));

  // 3. Vitesse de rotation fluide (accélération / freinage naturel)
  currentSpinSpeed += (targetSpinSpeed - currentSpinSpeed) * (1 - Math.exp(-7 * dt));

  if (Math.abs(currentSpinSpeed) > 0.01) {
    if (isPlaying) {
      simProgress = (simProgress + dt * 0.008) % 1;
    }

    const leftScale = 0.62 + (1 - simProgress) * 0.36;
    const rightScale = 0.62 + simProgress * 0.36;
    leftReel.tapePack.scale.set(leftScale, 1, leftScale);
    rightReel.tapePack.scale.set(rightScale, 1, rightScale);

    // Rotation continue des deux bobines, des axes et des galets
    leftReel.pivot.rotation.z -= currentSpinSpeed * dt;
    rightReel.pivot.rotation.z -= currentSpinSpeed * 1.18 * dt;
    spindles[0].rotation.z = leftReel.pivot.rotation.z;
    spindles[1].rotation.z = rightReel.pivot.rotation.z;
    pinchRollers[0].rotation.z -= currentSpinSpeed * 1.6 * dt;
    pinchRollers[1].rotation.z -= currentSpinSpeed * 1.6 * dt;

    // Légère vibration de la bande en bas
    bottomTape.position.y = -ch / 2 + 0.006 + Math.sin(elapsed * 50) * 0.0003;
  } else {
    bottomTape.position.y = -ch / 2 + 0.006;
  }

  controls.update();
  renderer.render(scene, camera);
}

loadTrack(0, false);
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});