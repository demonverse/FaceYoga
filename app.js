'use strict';

/* ===========================================================================
   EXERCISES
   ---------------------------------------------------------------------------
   Each exercise has:
     id        unique name used by routines
     name      shown on screen
     area      Forehead, Eyes, Cheeks, Lips, Jaw, Neck or Relaxation
     level     'gentle' or 'active' (shown as "Challenging")
     kind      'rest'  – one steady instruction for the whole time
               'cycle' – repeat: `work` seconds of `cue`, then `rest` seconds
                         of `releaseCue` (default "Release & relax")
     pattern   (optional, instead of work/rest) a repeating list of steps,
               each { s: seconds, cue: 'text', move: true if it's a
               movement rather than a hold }
     sides     true = left side for the first half, right side for the second
     seconds   how long it lasts (default 60)
     art       which drawing to use (default: the id)
     desc, steps, cue  the text
   =========================================================================== */

const EXERCISES = [
  // ---------- Gentle ----------
  {
    id: 'reset', name: 'Relax & reset', area: 'Relaxation', level: 'gentle', kind: 'rest',
    desc: 'Release tension before or after exercise.',
    steps: [
      'Sit comfortably with your head balanced over your shoulders.',
      'Let your lips rest softly and keep your teeth apart.',
      'Breathe naturally. Relax your brow, cheeks and jaw.',
    ],
    cue: 'Breathe softly',
  },
  {
    id: 'brow', name: 'Soften the face', area: 'Relaxation', level: 'gentle', kind: 'rest', art: 'palms',
    desc: 'Rest warm, cupped hands over the face.',
    steps: [
      'Rub your palms together briskly until they feel warm.',
      'Cup your hands and rest them on your face, one on each side: fingertips at the top of your face, palms over your eyes and cheeks, leaving your nose and mouth free.',
      'Breathe gently and hold, feeling the warm embrace. Let your whole face soften under your hands.',
    ],
    cue: 'Breathe gently, feel the warmth',
  },
  {
    id: 'eyes', name: 'Gentle eye rest', area: 'Eyes', level: 'gentle', kind: 'cycle', work: 5, rest: 5,
    desc: 'A gentle rest for the muscles around the eyes.',
    steps: [
      'Look straight ahead with your head still.',
      'Close your eyes gently, without squeezing.',
      'Open them normally during the release phase. Do not press on your eyes.',
    ],
    cue: 'Close gently', releaseCue: 'Open your eyes',
  },
  {
    id: 'cheek', name: 'Small cheek lift', area: 'Cheeks', level: 'gentle', kind: 'cycle', work: 5, rest: 5,
    desc: 'Practise a small, controlled smile.',
    steps: [
      'Keep the jaw relaxed and teeth apart. Relax your eyes and gaze gently ahead.',
      'Lift the corners of your mouth into a small, comfortable smile, using just your cheek and mouth muscles.',
      'Let the smile go completely during the release phase.',
    ],
    cue: 'Smile softly',
  },
  {
    id: 'cheek2', name: 'Cheek awareness', area: 'Cheeks', level: 'gentle', kind: 'cycle', work: 5, rest: 5,
    desc: 'Use light touch to notice cheek movement.',
    steps: [
      'Rest two clean fingertips lightly on each upper cheek, away from the eyes.',
      'Make a small smile and notice the cheek muscles move.',
      'Release the smile; do not push or drag your skin.',
    ],
    cue: 'Lift gently',
  },
  {
    id: 'lips', name: 'Soft lip closure', area: 'Lips', level: 'gentle', kind: 'cycle', work: 5, rest: 5,
    desc: 'Practise relaxed, controlled lip movement.',
    steps: [
      'Keep your jaw loose and teeth apart.',
      'Bring your lips together very lightly without pursing or pressing.',
      'Release to a natural resting position.',
    ],
    cue: 'Close lips lightly',
  },
  {
    id: 'jaw', name: 'Jaw release', area: 'Jaw', level: 'gentle', kind: 'cycle', work: 5, rest: 5,
    desc: 'Practise a small, comfortable jaw movement.',
    steps: [
      'Keep your tongue resting comfortably and shoulders relaxed.',
      'Allow the lower jaw to open just a little, without forcing it.',
      'Return to a relaxed position with teeth apart. Skip if it causes clicking with pain or discomfort.',
    ],
    cue: 'Open a little',
  },
  {
    // One twist each way: 5 s turn right (half a turn, from the centre), 20 s hold,
    // 10 s turn left (all the way across), 20 s hold, 5 s back to the centre = 60 s
    id: 'neck', name: 'Head alignment', area: 'Neck', level: 'gentle', kind: 'cycle',
    pattern: [
      { s: 5, cue: 'Turn slowly to the right', move: true },
      { s: 20, cue: 'Hold, looking over your right shoulder' },
      { s: 10, cue: 'Turn slowly to the left', move: true },
      { s: 20, cue: 'Hold, looking over your left shoulder' },
      { s: 5, cue: 'Slowly return to the centre', move: true },
    ],
    desc: 'Slow turns to each side with a long neck.',
    steps: [
      'Sit upright and make sure your neck is long.',
      'Slowly twist your head as far as you can to the right, as though you are looking over your right shoulder. Only twist as far as is comfortable.',
      'Keep your shoulders facing forward and your face relaxed.',
      'Repeat to the left. Take 5 seconds for the first turn and a slow 10 seconds to turn across to the left, then hold for 20 seconds on each side. Finish by slowly returning your head to the centre. Skip if you have neck pain or dizziness.',
    ],
  },
  {
    id: 'blink', name: 'Natural blink', area: 'Eyes', level: 'gentle', kind: 'rest',
    desc: 'A quiet break from staring or screen time.',
    steps: [
      'Keep your head still and gaze comfortably forward.',
      'Blink normally a few times, then rest your gaze.',
      'Avoid squeezing your eyelids or forcing a blink.',
    ],
    cue: 'Blink naturally',
  },
  {
    id: 'shoulders', name: 'Shoulder softening', area: 'Neck', level: 'gentle', kind: 'rest',
    desc: 'Finish by letting go of upper-body tension.',
    steps: [
      'Sit or stand in a comfortable position.',
      'Allow your shoulders to settle naturally, without pushing them down.',
      'Breathe normally and let your face and jaw relax.',
    ],
    cue: 'Relax shoulders',
  },

  // ---------- Challenging ----------
  {
    id: 'lion', name: 'Lion breath', area: 'Relaxation', level: 'active', kind: 'cycle', work: 4, rest: 4, art: 'lion',
    desc: 'A big, energising stretch for the whole face.',
    steps: [
      'Sit tall and breathe in deeply through your nose.',
      'Open your mouth wide, stick your tongue out towards your chin, widen your eyes and breathe out strongly with a "ha" sound.',
      'Relax and repeat. A good way to start or finish.',
    ],
    cue: 'Breathe in through your nose', releaseCue: 'Breathe out: tongue out, eyes wide',
  },
  {
    id: 'forehead-smoother', name: 'Forehead smoother', area: 'Forehead', level: 'active', kind: 'cycle', work: 4, rest: 2, art: 'smoother',
    desc: 'Smooth outwards across the forehead to release frown tension.',
    steps: [
      'Place the fingertips of both hands in the centre of your forehead, just above the brows.',
      'Press lightly and slide them outwards to your temples, keeping your eyebrows still.',
      'Lift off, return to the centre and repeat. A little face oil helps if your skin drags.',
    ],
    cue: 'Slide out to the temples', releaseCue: 'Back to the centre',
  },
  {
    id: 'brow-lift', name: 'Brow lift with resistance', area: 'Forehead', level: 'active', kind: 'cycle', work: 5, rest: 5, art: 'browlift',
    desc: 'Work the brow muscles against your own fingers.',
    steps: [
      'Rest your index fingers horizontally just above your eyebrows.',
      'Try to raise your brows while your fingers gently hold the skin down, so the muscle works against them.',
      'Hold, then relax completely. Keep the pressure light.',
    ],
    cue: 'Lift brows, fingers resist',
  },
  {
    id: 'v-eyes', name: 'The V', area: 'Eyes', level: 'active', kind: 'cycle', work: 10, rest: 5, art: 'v',
    desc: 'A classic hold for the muscles around the eyes.',
    steps: [
      'Place your middle fingers on the bridge of your nose at the inner corners of your eyes, and your index fingers at the outer corners of your eyes, so each hand makes a V.',
      'Look up towards the ceiling and squint, lifting your lower eyelids upwards.',
      'Hold, then relax and blink. Never press on the eyeballs.',
    ],
    cue: 'Look up, lift lower lids',
  },
  {
    id: 'wide-eyes', name: 'Wide eyes', area: 'Eyes', level: 'active', kind: 'cycle', work: 8, rest: 4, art: 'wide',
    desc: 'Open the eyes wide while keeping the forehead still.',
    steps: [
      'Place your palm lightly across your forehead.',
      'Open your eyes as wide as you can without letting your forehead wrinkle into your hand.',
      'Hold, then soften your eyes and blink.',
    ],
    cue: 'Eyes wide, forehead still',
  },
  {
    id: 'cheek-lifter', name: 'Cheek lifter', area: 'Cheeks', level: 'active', kind: 'cycle', work: 6, rest: 4, art: 'o',
    desc: 'Lift the upper cheeks with an O-shaped smile.',
    steps: [
      'Make a long O shape with your mouth, folding your upper lip over your teeth.',
      'Smile with the corners of your mouth while keeping the O, so your upper cheeks lift towards your eyes.',
      'Rest a fingertip lightly on each cheekbone to feel the lift, then release.',
    ],
    cue: 'O mouth, smile cheeks up',
  },
  {
    id: 'fish-face', name: 'Fish face', area: 'Cheeks', level: 'active', kind: 'cycle', work: 10, rest: 5, art: 'fish',
    desc: 'Hollow the cheeks and smile against the stretch.',
    steps: [
      'Suck your cheeks in between your teeth, so your lips push forward like a fish.',
      'Keeping the cheeks in, try to lift the corners of your mouth into a smile.',
      'Hold, then release and let your face relax.',
    ],
    cue: 'Cheeks in, try to smile',
  },
  {
    id: 'air-transfer', name: 'Air transfer', area: 'Cheeks', level: 'active', kind: 'cycle', work: 3, rest: 3, art: 'puff',
    desc: 'Move a mouthful of air around to work the cheeks and lips.',
    steps: [
      'Close your lips and fill your mouth with air.',
      'Push the air into one cheek, then the other, keeping your lips sealed.',
      'Then try above the upper lip and below the lower lip. Breathe through your nose and take a breath whenever you need one.',
    ],
    cue: 'Air into the left cheek', releaseCue: 'Air into the right cheek',
  },
  {
    id: 'kiss-smile', name: 'Kiss and smile', area: 'Lips', level: 'active', kind: 'cycle', work: 3, rest: 3, art: 'pucker',
    desc: 'Alternate a firm pucker and a wide smile.',
    steps: [
      'Push your lips forward into a firm pucker, as if blowing a kiss.',
      'Then stretch them into a wide smile with your lips closed.',
      'Keep alternating at a steady pace with your jaw relaxed.',
    ],
    cue: 'Pucker forward', releaseCue: 'Wide closed smile',
  },
  {
    id: 'jaw-massage', name: 'Jaw massage', area: 'Jaw', level: 'active', kind: 'rest', art: 'massage',
    desc: 'Release the chewing muscles that hold most tension.',
    steps: [
      'Find the big chewing muscle on each side of your jaw. It bulges when you clench.',
      'Let your mouth hang slightly open and make slow circles over the muscle with your knuckles or fingertips.',
      'Use firm but comfortable pressure, working up towards your cheekbones.',
    ],
    cue: 'Small, slow circles',
  },
  {
    id: 'jaw-jut', name: 'Jaw jut', area: 'Jaw', level: 'active', kind: 'cycle', work: 10, rest: 5, art: 'jut',
    desc: 'Stretch along the jawline and under the chin.',
    steps: [
      'Sit tall and tilt your head back to look at the ceiling, without crunching the back of your neck.',
      'Push your lower jaw forward until you feel a stretch under your chin and along the jawline.',
      'Hold, then bring the jaw back and your head level. Skip if you have jaw pain or clicking.',
    ],
    cue: 'Look up, jaw forward', releaseCue: 'Head level, jaw back',
  },
  {
    id: 'tongue-press', name: 'Tongue press', area: 'Jaw', level: 'active', kind: 'cycle', work: 10, rest: 5, art: 'tongue',
    desc: 'Engage the muscles under the chin.',
    steps: [
      'Sit tall with your lips closed and teeth slightly apart.',
      'Press the whole of your tongue firmly against the roof of your mouth. You should feel the muscles under your chin tighten.',
      'Hold, then release. Keep your shoulders and face relaxed.',
    ],
    cue: 'Tongue to the roof of your mouth',
  },
  {
    id: 'kiss-ceiling', name: 'Kiss the ceiling', area: 'Neck', level: 'active', kind: 'cycle', work: 10, rest: 5, art: 'kissup',
    desc: 'Stretch the front of the neck.',
    steps: [
      'Sit tall and tilt your head back to look at the ceiling.',
      'Pucker your lips as if kissing the ceiling, feeling the stretch along the front of your neck.',
      'Hold, then relax your lips and bring your head level. Skip if you have neck pain or dizziness.',
    ],
    cue: 'Look up and pucker', releaseCue: 'Head level, relax',
  },
  {
    id: 'side-neck', name: 'Side neck stretch', area: 'Neck', level: 'active', kind: 'rest', sides: true, art: 'side',
    desc: 'A long, slow stretch down each side of the neck.',
    steps: [
      'Sit tall and relax your shoulders.',
      'Tilt one ear towards the same shoulder and reach the opposite hand down towards the floor.',
      'Breathe and hold. A chime tells you when to switch sides.',
    ],
    cue: 'Ear towards shoulder',
  },
  {
    id: 'lymph-sweep', name: 'Lymphatic sweep', area: 'Neck', level: 'active', kind: 'cycle', work: 4, rest: 2, art: 'sweep',
    desc: 'Light strokes out and down to finish a routine.',
    steps: [
      'Place your flat fingers in the centre of your face, beside the nose.',
      'Sweep lightly out across the cheeks to just in front of the ears, then down the sides of the neck to the collarbone.',
      'Use very light pressure, as if stroking a cat. Ideal for ending a routine.',
    ],
    cue: 'Sweep out and down', releaseCue: 'Back to the centre',
  },
];

const AREAS = ['All', 'Forehead', 'Eyes', 'Cheeks', 'Lips', 'Jaw', 'Neck', 'Relaxation'];
const LEVEL_NAMES = { gentle: 'Gentle', active: 'Challenging', mixed: 'Mixed' };

/* ===========================================================================
   ROUTINES — lists of exercise ids, played in order. Minutes are worked out
   from the exercises' lengths.
   =========================================================================== */

const ROUTINES = [
  {
    id: 'daily-reset', level: 'gentle', name: 'Daily reset',
    desc: 'A gentle introduction for busy days.',
    ids: ['reset', 'brow', 'eyes', 'cheek', 'jaw'],
  },
  {
    id: 'full-face', level: 'gentle', name: 'Full face',
    desc: 'Work through every area at an easy pace.',
    ids: ['reset', 'brow', 'eyes', 'cheek', 'cheek2', 'lips', 'jaw', 'neck', 'blink', 'shoulders'],
  },
  {
    id: 'slow-ritual', level: 'gentle', name: 'Slow ritual',
    desc: 'A longer routine with extra relaxation breaks.',
    ids: ['reset', 'brow', 'eyes', 'cheek', 'reset', 'cheek2', 'lips', 'jaw', 'reset', 'neck', 'blink', 'shoulders', 'brow', 'cheek', 'reset'],
  },
  {
    id: 'wake-up', level: 'active', name: 'Wake-up workout',
    desc: 'A brisk all-over routine to start the day.',
    ids: ['lion', 'forehead-smoother', 'brow-lift', 'v-eyes', 'cheek-lifter', 'fish-face', 'kiss-smile', 'jaw-jut', 'kiss-ceiling', 'lymph-sweep'],
  },
  {
    id: 'eyes-forehead', level: 'active', name: 'Eyes & forehead',
    desc: 'Focused work on the upper face.',
    ids: ['forehead-smoother', 'brow-lift', 'v-eyes', 'wide-eyes', 'eyes', 'v-eyes', 'forehead-smoother', 'lymph-sweep'],
  },
  {
    id: 'jawline', level: 'active', name: 'Jawline & neck',
    desc: 'Under the chin, along the jaw and down the neck.',
    ids: ['jaw-massage', 'tongue-press', 'jaw-jut', 'kiss-ceiling', 'side-neck', 'tongue-press', 'kiss-smile', 'lymph-sweep'],
  },
  {
    id: 'full-workout', level: 'active', name: 'Full workout',
    desc: 'Every area, with short recovery breaks.',
    ids: [
      'lion', 'forehead-smoother', 'brow-lift', 'v-eyes', 'wide-eyes', 'reset',
      'cheek-lifter', 'fish-face', 'air-transfer', 'kiss-smile', 'reset',
      'jaw-massage', 'tongue-press', 'jaw-jut', 'kiss-ceiling', 'side-neck', 'reset',
      'cheek-lifter', 'v-eyes', 'lymph-sweep',
    ],
  },
];

/* ===========================================================================
   SMALL HELPERS
   =========================================================================== */

const $ = selector => document.querySelector(selector);
const byId = id => EXERCISES.find(e => e.id === id);
const secs = e => e.seconds || 60;
const totalSeconds = ids => ids.reduce((sum, id) => sum + secs(byId(id)), 0);

function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, c => map[c]);
}

/** "2 min" or "2.5 min" (to the nearest half minute) */
function mins(seconds) {
  const m = Math.max(0.5, Math.round(seconds / 30) / 2);
  return `${Number.isInteger(m) ? m : m.toFixed(1)} min`;
}

/** Today's date as YYYY-MM-DD in local time. */
function day(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* ===========================================================================
   SAVED DATA (kept in this browser only)
   =========================================================================== */

const STORAGE_KEY = 'face-ritual-v1';
const DEFAULT_SETTINGS = {
  sound: true,
  vibrate: true,
  autoNext: false,
  reminderTime: '08:00',
  reminderDays: 'daily',
};

let storageWarning = false;
let data = { history: [], photos: [], settings: { ...DEFAULT_SETTINGS } };

try {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (stored && Array.isArray(stored.history) && Array.isArray(stored.photos)) {
    data = { ...stored, settings: { ...DEFAULT_SETTINGS, ...(stored.settings || {}) } };
  }
} catch {
  storageWarning = true;
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    storageWarning = true;
    return false;
  }
}

/** Adds a finished (or partly finished) routine to the activity log. */
function logActivity(seconds, name, partial) {
  if (!seconds) return;
  const entry = { day: day(), name, seconds };
  if (partial) entry.partial = true;
  data.history.unshift(entry);
  save();
}

/* ===========================================================================
   SCREEN STATE
   =========================================================================== */

let page = 'home';
let libraryArea = 'All';
let libraryLevel = 'all';
let targets = ['Cheeks', 'Eyes'];
let customLevel = 'gentle';
let duration = 10;
let session = null;
let tickHandle = null;
let installPrompt = null;

const main = $('#main');
const PREP_SECONDS = 5; // "Get ready" pause before an auto-continued exercise

/* ===========================================================================
   SOUND, VIBRATION AND KEEPING THE SCREEN ON
   =========================================================================== */

let audio = null;

// Browsers only allow sound after a tap, so this runs from the Start button.
function unlockAudio() {
  if (!data.settings.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
  } catch {
    audio = null;
  }
}

function tone(freq, startAt, length) {
  const t = audio.currentTime + startAt;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

// [frequency, start offset, length] for each note, plus a vibration pattern.
const SIGNALS = {
  work: { notes: [[660, 0, 0.35]], buzz: [60] },
  rest: { notes: [[440, 0, 0.35]], buzz: [30] },
  side: { notes: [[523, 0, 0.25], [523, 0.3, 0.25]], buzz: [60, 80, 60] },
  done: { notes: [[523, 0, 0.3], [659, 0.18, 0.3], [784, 0.36, 0.6]], buzz: [200, 100, 200] },
};

function signal(kind) {
  const s = SIGNALS[kind];
  if (data.settings.sound && audio && audio.state === 'running') {
    s.notes.forEach(([freq, at, len]) => tone(freq, at, len));
  }
  if (data.settings.vibrate && navigator.vibrate) navigator.vibrate(s.buzz);
}

let wakeLock = null;
let wakeLockPending = false;

async function keepScreenOn() {
  if (!('wakeLock' in navigator) || wakeLock || wakeLockPending) return;
  wakeLockPending = true;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeLock.addEventListener('release', () => { wakeLock = null; });
  } catch {
    // Not allowed right now (for example, battery saver). The app still works.
  } finally {
    wakeLockPending = false;
  }
}

function allowScreenOff() {
  if (wakeLock) wakeLock.release().catch(() => {});
  wakeLock = null;
}

// The browser drops the wake lock when you switch apps; take it back on return.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && session) keepScreenOn();
});

/* ===========================================================================
   DRAWINGS
   =========================================================================== */

// Colours for the person in the drawings
const SKIN = '#b98161';        // mid-tone skin
const SKIN_LIGHT = '#dcaa88';  // fingertips and palms
const HAIR = '#33241d';
const HAIR_SHINE = '#6b4c3b';  // curl texture
const SHIRT = '#a9c4b6';
const LINE = '#243b36';

function art(id = 'reset') {
  const key = byId(id)?.art || id;
  const accent = 'stroke="#a95e47" stroke-width="2.5"';
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${SKIN_LIGHT}" stroke="#a95e47" stroke-width="1.6"/>`;
  const upArrow = `<path d="M110 14V2m-5 5 5-5 5 5" ${accent}/>`;
  const pucker = '<path d="M100 125q10-9 20 0q-10 9-20 0"/>';
  const wideEyes = '<ellipse cx="80" cy="78" rx="10" ry="6"/><ellipse cx="140" cy="78" rx="10" ry="6"/>';
  const cheekArrows = `<path d="M66 111l7-13 8 8m58 0 8-8 7 13" ${accent}/>`;

  let eyes = '<path d="M70 79q10 5 20 0m40 0q10 5 20 0"/>';
  let mouth = '<path d="M97 124q13 7 26 0"/>';
  let extra = '';

  switch (key) {
    case 'brow':
      extra = `<path d="M70 57q10-5 20-2m40 0q10-3 20 2" ${accent}/>${dot(76, 51)}${dot(144, 51)}`;
      break;
    case 'palms':
      // cupped hands over eyes and cheeks, nose and mouth left free
      extra = `<g fill="${SKIN_LIGHT}" stroke="#a95e47" stroke-width="2.2">` +
        '<path d="M98 58q-4-16-24-16q-26 4-26 36q0 32 28 42q14 3 20-6q-6-30 2-56Z"/>' +
        '<path d="M122 58q4-16 24-16q26 4 26 36q0 32-28 42q-14 3-20-6q6-30-2-56Z"/></g>' +
        `<path d="M62 46v-10m10 8V32m10 10V32m56 10V32m10 12V32m10 14V36" ${accent}/>`;
      break;
    case 'eyes':
    case 'blink':
      extra = `<path d="M66 68q13-5 27 0m34 0q13-5 27 0" ${accent}/>`;
      break;
    case 'cheek':
    case 'cheek2':
      mouth = '<path d="M93 119q17 16 34 0"/>';
      extra = cheekArrows + (key === 'cheek2' ? dot(76, 112) + dot(144, 112) : '');
      break;
    case 'lips':
      mouth = '<path d="M98 123q12-3 24 0m-24 0q12 5 24 0"/>';
      extra = `<path d="M92 115v-5m36 5v-5" ${accent}/>`;
      break;
    case 'jaw':
      mouth = '<ellipse cx="110" cy="125" rx="9" ry="5"/>';
      extra = `<path d="M86 136v12m-4-5 4 5 4-5m44-7v12m-4-5 4 5 4-5" ${accent}/>`;
      break;
    case 'neck':
      // curved two-way arrow around the neck: turning left and right
      extra = `<path d="M74 160q36 16 72 0m-10-4 10 4-7 8M84 156l-10 4 7 8" stroke="#a95e47" stroke-width="3"/>`;
      break;
    case 'shoulders':
      extra = `<path d="M43 165v15m-5-5 5 5 5-5m129-10v15m-5-5 5 5 5-5" ${accent}/>`;
      break;
    case 'smoother':
      extra = `<path d="M104 46H80m6-5-6 5 6 5m30-5h24m-6-5 6 5-6 5" ${accent}/>${dot(110, 46)}`;
      break;
    case 'browlift':
      extra = `<path d="M68 62q11-8 22-3m40 0q11-5 22 3M79 50V38m-4 4 4-4 4 4m57 8V38m-4 4 4-4 4 4" ${accent}/>`;
      break;
    case 'v':
      eyes = '<path d="M70 80q10-4 20 0m40 0q10-4 20 0"/>';
      // fingertips at the inner and outer corners of the eyes
      extra = dot(95, 80) + dot(64, 80) + dot(125, 80) + dot(156, 80);
      break;
    case 'wide':
      eyes = wideEyes;
      extra = `<rect x="66" y="34" width="88" height="14" rx="7" fill="${SKIN_LIGHT}" stroke="#a95e47" stroke-width="1.6"/>`;
      break;
    case 'o':
      mouth = '<ellipse cx="110" cy="127" rx="7" ry="10"/>';
      extra = cheekArrows;
      break;
    case 'fish':
      mouth = '<path d="M103 125q7-7 14 0q-7 7-14 0"/>';
      extra = `<path d="M72 102q7 12 2 26m74-26q-7 12-2 26" ${accent}/>`;
      break;
    case 'puff':
      mouth = '<path d="M100 125h20"/>';
      extra = `<path d="M55 98q-10 16 3 34m107-34q10 16-3 34" ${accent}/>`;
      break;
    case 'pucker':
      mouth = pucker;
      extra = `<path d="M84 120l6 5-6 5m52-10-6 5 6 5" ${accent}/>`;
      break;
    case 'kissup':
      mouth = pucker;
      extra = upArrow + `<path d="M96 160q14 7 28 0" ${accent}/>`;
      break;
    case 'jut':
      mouth = '<path d="M100 127q10 3 20 0"/>';
      extra = upArrow + `<path d="M110 160v12m-5-5 5 5 5-5" ${accent}/>`;
      break;
    case 'tongue':
      mouth = '<path d="M100 125h20"/>';
      extra = `<path d="M110 120v-8m-4 4 4-4 4 4M96 160q14 7 28 0" ${accent}/>`;
      break;
    case 'side':
      extra = `<path d="M150 20q22 8 26 32m-9-3 9 3 3-9" ${accent}/>`;
      break;
    case 'massage':
      extra = `<circle cx="68" cy="130" r="8" ${accent}/><circle cx="152" cy="130" r="8" ${accent}/>`;
      break;
    case 'sweep':
      extra = `<path d="M92 108q-34 4-38 40l-6 26m76-66q34 4 38 40l6 26" ${accent}/>`;
      break;
    case 'lion':
      eyes = wideEyes;
      mouth = '<ellipse cx="110" cy="127" rx="12" ry="9"/><path d="M104 131q6 16 12 0" fill="#d9777a"/>';
      break;
    default:
      extra = `<path d="M33 82q-10 16 0 32m154-32q10 16 0 32" ${accent}/>`;
  }

  const label = escapeHtml(byId(id)?.name || 'Relaxation');
  return `<svg class="art" viewBox="0 0 220 205" role="img" aria-label="Schematic illustration: ${label}">
    <g fill="none" stroke="${LINE}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M38 194q26-18 52-23h40q26 5 52 23Z" fill="${SHIRT}" stroke="none"/>
      <path d="M90 140v31h40v-31Z" fill="${SKIN}" stroke="none"/>
      <path d="M48 86q-12-10-10 9t13 14m120-23q12-10 10 9t-13 14" fill="${SKIN}"/>
      <path d="M49 76c0-37 23-57 61-57s61 20 61 57v14c0 39-29 67-61 67S49 129 49 90Z" fill="${SKIN}"/>
      <path d="M50 76A9 9 0 0 1 44 58A10 10 0 0 1 48 41A10 10 0 0 1 59 27A11 11 0 0 1 75 16A11 11 0 0 1 92 9A11 11 0 0 1 110 6A11 11 0 0 1 128 9A11 11 0 0 1 145 16A11 11 0 0 1 161 27A10 10 0 0 1 172 41A10 10 0 0 1 176 58A9 9 0 0 1 170 76C166 66 162 58 152 52A10 10 0 0 0 132 47A10 10 0 0 0 110 48A10 10 0 0 0 88 47A10 10 0 0 0 68 52C58 58 54 66 50 76Z" fill="${HAIR}" stroke="${HAIR}"/>
      <path d="M68 32a4 4 0 1 1 6 4M94 20a4 4 0 1 1 6 4M120 20a4 4 0 1 1 6 4M146 32a4 4 0 1 1 6 4M80 42a4 4 0 1 1 6 4M134 42a4 4 0 1 1 6 4M107 33a4 4 0 1 1 6 4M56 50a4 4 0 1 1 6 4M158 50a4 4 0 1 1 6 4" stroke="${HAIR_SHINE}" stroke-width="1.8"/>
      <path d="M90 153v18q-26 5-48 19m88-37v18q26 5 48 19M106 88l-6 19q10 5 19 0"/>
      ${eyes}${mouth}
      <g class="halo">${extra}</g>${extra}
    </g>
  </svg>`;
}

/* ===========================================================================
   NAVIGATION
   =========================================================================== */

const NAV_ICONS = {
  home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3Z"/>',
  library: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
  progress: '<path d="M4 20V10m8 10V4m8 16v-7"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
};
const NAV_LABELS = { home: 'Today', library: 'Exercises', progress: 'Progress', about: 'About' };

function nav() {
  $('#nav').innerHTML = Object.entries(NAV_LABELS).map(([p, label]) => `
    <button class="navbtn" data-nav="${p}" ${page === p ? 'aria-current="page"' : ''}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAV_ICONS[p]}</svg>
      ${label}
    </button>`).join('');
  $('.nav').hidden = page === 'session';
}

function go(p) {
  if (session && page === 'session' && p !== 'session' && !leaveSession()) return;
  page = p;
  render();
  window.scrollTo(0, 0);
}

function render() {
  nav();
  if (page === 'home') home();
  if (page === 'library') library();
  if (page === 'progress') progress();
  if (page === 'about') about();
  if (page === 'session') showSession();
}

/* ===========================================================================
   SCREENS
   =========================================================================== */

function settingChips() {
  const items = [['sound', 'Sound cues']];
  if ('vibrate' in navigator) items.push(['vibrate', 'Vibration']);
  items.push(['autoNext', 'Auto-continue']);
  return items.map(([k, label]) =>
    `<button class="chip" data-setting="${k}" aria-pressed="${data.settings[k]}">${label}</button>`).join('');
}

function routineCards(level) {
  return ROUTINES.filter(r => r.level === level).map(r => `
    <button class="card routine ${level === 'active' ? 'challenging' : ''}" data-plan="${r.id}">
      <span class="mins">${Math.round(totalSeconds(r.ids) / 60)} <span class="small">min</span></span>
      <h3>${r.name}</h3>
      <p>${r.desc}</p>
      <span class="startlabel">Start routine →</span>
    </button>`).join('');
}

function customPool() {
  return EXERCISES
    .filter(e => targets.includes(e.area) && (customLevel === 'mixed' || e.level === customLevel))
    .map(e => e.id);
}

function home() {
  const poolEmpty = !customPool().length;
  main.innerHTML = `
    <section class="hero">
      <div>
        <div class="micro">A little time for yourself</div>
        <h1>Move gently.<br>Feel present.</h1>
        <p>Free guided face yoga, at your own pace. No pressure to look younger.</p>
      </div>
      ${art('reset')}
    </section>

    <section class="section">
      <div class="section-head"><h2>Gentle routines</h2><span class="micro">Beginner friendly</span></div>
      <div class="grid">${routineCards('gentle')}</div>
    </section>

    <section class="section">
      <div class="section-head"><h2>Challenging routines</h2><span class="micro">For regular practice</span></div>
      <div class="grid">${routineCards('active')}</div>
    </section>

    <section class="section card">
      <h2>Make it yours</h2>
      <p>Choose your focus areas, intensity and session length.</p>
      <div class="chips formline">
        ${AREAS.slice(1).map(a => `<button class="chip" data-target="${a}" aria-pressed="${targets.includes(a)}">${a}</button>`).join('')}
      </div>
      <div class="formline">
        <label for="level">Intensity</label>
        <select id="level">
          ${Object.entries(LEVEL_NAMES).map(([v, n]) => `<option value="${v}" ${v === customLevel ? 'selected' : ''}>${n}</option>`).join('')}
        </select>
        <label for="duration">Length</label>
        <select id="duration">
          ${[5, 10, 15, 20].map(n => `<option value="${n}" ${n === duration ? 'selected' : ''}>${n} minutes</option>`).join('')}
        </select>
      </div>
      ${poolEmpty && targets.length ? `<p class="hint">No ${LEVEL_NAMES[customLevel].toLowerCase()} exercises for those areas yet. Try another area or intensity.</p>` : ''}
      <div class="actions"><button class="primary" data-custom ${poolEmpty ? 'disabled' : ''}>Start my routine</button></div>
    </section>

    <section class="section card">
      <h2>During a session</h2>
      <p>Chimes mark each change, so you can follow along with your eyes closed.</p>
      <div class="chips formline">${settingChips()}</div>
    </section>

    <section class="section card">
      <h2>Practice reminder</h2>
      <p>Add a repeating event to your calendar. Tapping it on your phone brings you back here.</p>
      <div class="formline">
        <label for="remTime">Time</label>
        <input id="remTime" type="time" value="${escapeHtml(data.settings.reminderTime)}">
        <label for="remDays">Repeat</label>
        <select id="remDays">
          ${Object.entries(REMINDER_DAYS).map(([v, o]) => `<option value="${v}" ${v === data.settings.reminderDays ? 'selected' : ''}>${o.label}</option>`).join('')}
        </select>
      </div>
      <div class="actions">
        <button class="primary" data-reminder="google">Add to Google Calendar</button>
        <button class="secondary" data-reminder="ics">Other calendars (iPhone, Outlook…)</button>
      </div>
      <p id="reminderStatus" role="status" class="hint"></p>
    </section>

    <footer>Stop if anything hurts. Build up to the challenging routines gradually.
      <button class="quiet" data-nav="about">Read safety and evidence</button>.</footer>`;
}

function library() {
  const list = EXERCISES.filter(e =>
    (libraryArea === 'All' || e.area === libraryArea) &&
    (libraryLevel === 'all' || e.level === libraryLevel));
  const levels = { all: 'All levels', gentle: 'Gentle', active: 'Challenging' };

  main.innerHTML = `
    <div class="micro">Find your focus</div>
    <h1>Exercise library</h1>
    <p class="muted">${EXERCISES.length} movements with illustrated instructions, from gentle to challenging.</p>
    <div class="chips section">
      ${AREAS.map(a => `<button class="chip" data-area="${a}" aria-pressed="${libraryArea === a}">${a}</button>`).join('')}
    </div>
    <div class="chips formline">
      ${Object.entries(levels).map(([v, n]) => `<button class="chip" data-level="${v}" aria-pressed="${libraryLevel === v}">${n}</button>`).join('')}
    </div>
    <div class="grid section">
      ${list.map(e => `
        <article class="card exercise">
          ${art(e.id)}
          <div>
            <div class="micro">${e.area}</div>
            <h3>${e.name}</h3>
            ${e.level === 'active' ? '<span class="tag">Challenging</span>' : ''}
            <p>${e.desc}</p>
          </div>
          <button class="secondary small" data-ex="${e.id}">View & practise</button>
        </article>`).join('') || '<p class="empty">No exercises match those filters.</p>'}
    </div>`;
}

function streak() {
  const days = new Set(data.history.map(h => h.day));
  const d = new Date();
  let n = 0;
  if (!days.has(day(d))) d.setDate(d.getDate() - 1);
  while (days.has(day(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function progress() {
  const total = data.history.reduce((sum, h) => sum + h.seconds, 0);
  const validPhoto = src => /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(src) ? src : '';

  main.innerHTML = `
    <div class="micro">At your pace</div>
    <h1>Your progress</h1>
    <p class="muted">Consistency, not perfection.</p>
    ${storageWarning ? '<p class="alert">Local storage is unavailable or full. Recent changes might not survive closing the app.</p>' : ''}

    <div class="stats section">
      <div class="card stat"><strong>${data.history.length}</strong>Sessions</div>
      <div class="card stat"><strong>${Math.round(total / 60)}</strong>Minutes</div>
      <div class="card stat"><strong>${streak()}</strong>Day streak</div>
    </div>

    <section class="card section">
      <h2>Activity</h2>
      ${data.history.length ? `<ul class="history">${data.history.slice(0, 30).map(h => `
        <li>
          <span>${escapeHtml(h.name)}<br><span class="small muted">${escapeHtml(h.day)}${h.partial ? ' · ended early' : ''}</span></span>
          <span>${mins(h.seconds)}</span>
        </li>`).join('')}</ul>` : '<p class="empty">Your completed routines will appear here.</p>'}
    </section>

    <section class="section card">
      <h2>Private photo journal</h2>
      <p>Optional. Photos are resized and stored only in this browser. They are never uploaded. Keep up to 12; clearing browser data removes them. Not a secure or backed-up vault.</p>
      <div class="actions">
        <label for="photo" class="small">Choose a photo</label>
        <input id="photo" type="file" accept="image/*" ${data.photos.length >= 12 ? 'disabled' : ''}>
      </div>
      <p id="photoStatus" role="status" class="small"></p>
      <div class="photos section">
        ${data.photos.map((p, i) => `
          <div>
            <img src="${validPhoto(p.src)}" alt="Personal journal photo from ${escapeHtml(p.day)}">
            <div class="small muted">${escapeHtml(p.day)}</div>
            <button class="secondary" data-delphoto="${i}">Delete</button>
          </div>`).join('')}
      </div>
    </section>

    <div class="actions">
      <button class="secondary" data-export>Export activity</button>
      <button class="quiet" data-clear>Clear all personal data</button>
    </div>`;
}

function about() {
  main.innerHTML = `
    <div class="micro">Free & open</div>
    <h1>About Face Ritual</h1>

    <section class="section card">
      <h2>What the evidence says</h2>
      <p>Facial exercise research is still limited. A small uncontrolled 2018 study reported improved cheek fullness after 20 weeks; a 2025 systematic review found some promising results but insufficient robust evidence for firm conclusions. This app's original routines are not the studied protocol or a clinically validated treatment. They are designed for movement awareness, muscle work and relaxation, not guaranteed lifting, wrinkle removal or fat loss.</p>
      <p><a href="https://doi.org/10.1001/jamadermatol.2017.5142" target="_blank" rel="noopener">2018 JAMA Dermatology study</a><br>
         <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12658320/" target="_blank" rel="noopener">2025 systematic review</a></p>
    </section>

    <section class="section card">
      <h2>Practise safely</h2>
      <p>Start with the gentle routines. The challenging ones use longer holds, resistance and bigger movements; build up to them over a few weeks. Never press on the eyes, drag the skin hard or clench your jaw. Stop if you feel pain, dizziness, headache, eye discomfort or jaw symptoms. If you have facial paralysis, a jaw disorder, neck or eye conditions, or recent facial surgery, fillers or injections, ask your clinician before practising. This is a general adult wellness app, not medical advice.</p>
    </section>

    <section class="section card">
      <h2>Privacy & installation</h2>
      <p>No account, adverts, analytics or app-owned server. Activity and optional photos stay in this browser. Your hosting provider may process ordinary web requests. Clearing site data or changing browsers can remove or separate your progress.</p>
      <p>On Android Chrome, open the browser menu and choose Install app or Add to Home screen. On iPhone Safari, use Share → Add to Home Screen. Offline use becomes available after the app files have been cached on a supported browser over HTTPS.</p>
      <p>Sound cues follow your phone's volume; on iPhone the silent switch mutes them. Vibration works on Android only.</p>
      <div class="actions"><button class="primary" data-share>Share this app</button></div>
      <p id="shareStatus" role="status" class="small"></p>
    </section>

    <footer>Face Ritual · version 1.1</footer>`;
}

/* ===========================================================================
   SESSION (the timer screen)
   =========================================================================== */

const current = () => byId(session.ids[session.index]);

function start(ids, name) {
  session = {
    ids, name,
    index: 0,
    remaining: secs(byId(ids[0])),
    running: false,
    deadline: 0,     // when the current exercise ends (ms)
    prepUntil: 0,    // end of the "Get ready" countdown, 0 when not counting
    phase: null,     // the last phase seen, to know when to chime
    done: 0,         // seconds of finished exercises
  };
  page = 'session';
  render();
  window.scrollTo(0, 0);
}

/** What should happen `t` seconds into exercise `e`. */
function phaseAt(e, t) {
  let side = '';
  let local = t;
  if (e.sides) {
    const half = secs(e) / 2;
    side = t < half ? 'left' : 'right';
    if (t >= half) local = t - half;
  }
  const sideLabel = side ? (side === 'left' ? 'Left side · ' : 'Right side · ') : '';

  if (e.pattern) {
    const period = e.pattern.reduce((sum, step) => sum + step.s, 0);
    const into = local % period;
    let i = 0;
    let acc = 0;
    while (i < e.pattern.length - 1 && into >= acc + e.pattern[i].s) acc += e.pattern[i++].s;
    const step = e.pattern[i];
    return {
      cue: sideLabel + step.cue,
      work: !step.move,
      side,
      key: `${side}-${Math.floor(local / period)}-${i}`,
    };
  }

  let work = true;
  let round = 0;
  if (e.kind === 'cycle') {
    const period = e.work + e.rest;
    round = Math.floor(local / period);
    work = local % period < e.work;
  }
  return {
    cue: sideLabel + (work ? e.cue : (e.releaseCue || 'Release & relax')),
    work,
    side,
    key: `${side}-${round}-${work}`,
  };
}

function rhythmText(e) {
  let text;
  if (e.pattern) {
    text = `Pattern: ${e.pattern.map(step => `${step.s} s “${step.cue}”`).join(', then ')}. Repeat only while comfortable.`;
  } else if (e.kind === 'cycle') {
    text = `Pattern: ${e.work} s “${e.cue}”, then ${e.rest} s “${e.releaseCue || 'Release & relax'}”. Repeat only while comfortable.`;
  } else {
    text = e.level === 'gentle' ? 'Rest or move naturally for the minute.' : 'Keep going steadily for the whole time.';
  }
  if (e.sides) text += ' Switch sides at the chime halfway through.';
  text += data.settings.autoNext
    ? ' The next exercise starts by itself after a short pause.'
    : ' The next exercise waits for you to start.';
  return text;
}

function showSession() {
  if (!session) return;
  const e = current();
  const fresh = session.remaining === secs(e);
  const playLabel = session.running ? 'Pause' : fresh ? 'Start exercise' : 'Resume';

  main.innerHTML = `
    <section class="session">
      <div class="section-head">
        <button class="quiet" data-nav="home">Exit</button>
        <span class="micro">${escapeHtml(session.name)} · ${session.index + 1} of ${session.ids.length}</span>
      </div>
      <div class="progress" role="progressbar" aria-label="Routine progress"
           aria-valuemin="0" aria-valuemax="${totalSeconds(session.ids)}"><div id="bar"></div></div>
      <div class="micro">${e.area}${e.level === 'active' ? ' · Challenging' : ''}</div>
      <h1>${e.name}</h1>
      ${art(e.id)}
      <div id="clock" class="clock" aria-label="Time remaining"></div>
      <div id="cue" class="cue" aria-live="polite"></div>
      <div class="actions">
        <button id="play" class="primary" data-play>${playLabel}</button>
        <button class="secondary" data-skip>Skip exercise</button>
      </div>
      <div class="chips settings">${settingChips()}</div>
      <article class="card section">
        <h3>How to do it</h3>
        <ol class="steps">${e.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        <p class="small muted">${rhythmText(e)}</p>
      </article>
    </section>`;
  updateClock();
}

function updateClock() {
  if (!session || page !== 'session') return;
  const e = current();
  const s = session.remaining;
  $('#clock').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  let cue;
  let release = false;
  if (session.prepUntil) {
    cue = `Get ready · ${Math.max(1, Math.ceil((session.prepUntil - Date.now()) / 1000))}`;
  } else if (!session.running) {
    cue = s === secs(e) ? 'Read the instructions, then start' : 'Paused';
  } else {
    const p = phaseAt(e, secs(e) - s);
    cue = p.cue;
    release = !p.work;
  }
  const cueEl = $('#cue');
  if (cueEl.textContent !== cue) cueEl.textContent = cue;
  cueEl.classList.toggle('release', release);

  const before = totalSeconds(session.ids.slice(0, session.index));
  const doneSoFar = before + secs(e) - s;
  $('#bar').style.width = `${(doneSoFar / totalSeconds(session.ids)) * 100}%`;
  $('.progress').setAttribute('aria-valuenow', doneSoFar);
}

function stopTimer() {
  clearInterval(tickHandle);
  tickHandle = null;
  if (session) session.running = false;
}

function beginTimer(withPrep) {
  const now = Date.now();
  session.running = true;
  session.phase = null;
  if (withPrep) {
    session.prepUntil = now + PREP_SECONDS * 1000;
  } else {
    session.prepUntil = 0;
    session.deadline = now + session.remaining * 1000;
  }
  clearInterval(tickHandle);
  tickHandle = setInterval(tick, 150);
}

function tick() {
  if (!session || !session.running) return;
  const now = Date.now();

  if (session.prepUntil) {
    if (now < session.prepUntil) {
      updateClock();
      return;
    }
    session.prepUntil = 0;
    session.deadline = now + session.remaining * 1000;
    signal('work');
  }

  session.remaining = Math.max(0, Math.ceil((session.deadline - now) / 1000));
  if (session.remaining === 0) {
    finishExercise();
    return;
  }

  const e = current();
  const p = phaseAt(e, secs(e) - session.remaining);
  if (session.phase && p.key !== session.phase.key) {
    signal(p.side !== session.phase.side ? 'side' : p.work ? 'work' : 'rest');
  }
  session.phase = p;
  updateClock();
}

function play() {
  if (!session) return;
  if (session.running) {
    // Pause
    if (!session.prepUntil) {
      session.remaining = Math.max(0, Math.ceil((session.deadline - Date.now()) / 1000));
    }
    session.prepUntil = 0;
    stopTimer();
    if (session.remaining === 0) {
      finishExercise();
      return;
    }
    showSession();
    return;
  }
  unlockAudio();
  keepScreenOn();
  beginTimer(false);
  showSession();
}

function finishExercise() {
  stopTimer();
  session.done += secs(current());
  signal('done');
  nextExercise(data.settings.autoNext);
}

function nextExercise(autoStart) {
  stopTimer();
  if (session.index + 1 < session.ids.length) {
    session.index++;
    session.remaining = secs(current());
    session.phase = null;
    if (autoStart) beginTimer(true);
    showSession();
    window.scrollTo(0, 0);
    return;
  }
  finishRoutine();
}

function endSession() {
  stopTimer();
  session = null;
  allowScreenOff();
}

/** Asks before leaving a started routine, and saves whatever was finished. */
function leaveSession() {
  const e = current();
  const started = session.done > 0 || session.running || session.index > 0 || session.remaining < secs(e);
  if (started) {
    const msg = session.done
      ? `End this routine? The ${mins(session.done)} you finished will be saved.`
      : 'End this routine?';
    if (!confirm(msg)) return false;
  }
  logActivity(session.done, session.name, true);
  endSession();
  return true;
}

function finishRoutine() {
  const { done, name } = session;
  logActivity(done, name, false);
  endSession();
  page = 'complete';
  nav();
  main.innerHTML = `
    <section class="session card section">
      ${art('reset')}
      <div class="micro">${done ? 'Routine finished' : 'Routine ended'}</div>
      <h1>${done ? 'Time well spent.' : 'Take it easy.'}</h1>
      <p>${done
        ? `${mins(done)} of completed exercise.${storageWarning ? ' Local storage may not be available.' : ' Saved on this device.'}`
        : 'No completed exercises to log.'}</p>
      <div class="actions">
        <button class="primary" data-nav="progress">View progress</button>
        <button class="secondary" data-nav="home">Home</button>
      </div>
    </section>`;
  window.scrollTo(0, 0);
}

function customRoutine() {
  const pool = customPool();
  if (!pool.length) return;
  const opener = customLevel === 'gentle' ? 'reset' : 'lion';
  const closer = customLevel === 'gentle' ? 'reset' : 'lymph-sweep';
  const ids = [opener];
  for (let i = 0; i < duration - 2; i++) ids.push(pool[i % pool.length]);
  ids.push(closer);
  start(ids, 'My routine');
}

/* ===========================================================================
   PHOTOS AND EXPORT
   =========================================================================== */

async function addPhoto(file) {
  if (!file || data.photos.length >= 12) return;
  const status = $('#photoStatus');
  try {
    const img = new Image();
    const url = URL.createObjectURL(file);
    try {
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = url;
      });
      const scale = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      data.photos.unshift({ day: day(), src: canvas.toDataURL('image/jpeg', 0.72) });
      if (!save()) {
        data.photos.shift();
        throw Error('Storage full');
      }
      if (page === 'progress') progress();
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    if (status) status.textContent = 'Could not save this image. Try a smaller JPEG or free up browser storage.';
  }
}

function exportHistory() {
  const blob = new Blob([JSON.stringify(data.history, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'face-ritual-activity.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ===========================================================================
   PRACTICE REMINDER
   A web app can't reliably send notifications at a set time without a server,
   so instead we add a repeating event to the person's own calendar.
   =========================================================================== */

// days: JavaScript day numbers (0 = Sunday) the event falls on.
const REMINDER_DAYS = {
  daily: { label: 'Every day', rule: 'FREQ=DAILY', days: [0, 1, 2, 3, 4, 5, 6] },
  weekdays: { label: 'Monday to Friday', rule: 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR', days: [1, 2, 3, 4, 5] },
  mwf: { label: 'Mon, Wed & Fri', rule: 'FREQ=WEEKLY;BYDAY=MO,WE,FR', days: [1, 3, 5] },
};
const REMINDER_MINUTES = 10;

/** Date-time in the phone's own time zone, like 20261207T080000. */
function calendarTime(d) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
}

function icsEscape(text) {
  return text.replace(/[\\;,]/g, c => '\\' + c).replace(/\n/g, '\\n');
}

/** Works out the first reminder and builds both calendar formats. */
function buildReminder(now = new Date()) {
  const plan = REMINDER_DAYS[data.settings.reminderDays] || REMINDER_DAYS.daily;
  const [h, m] = (data.settings.reminderTime || '08:00').split(':').map(Number);

  // First occurrence: the next matching day whose time hasn't passed yet.
  const start = new Date(now);
  start.setHours(h, m, 0, 0);
  if (start <= now) start.setDate(start.getDate() + 1);
  while (!plan.days.includes(start.getDay())) start.setDate(start.getDate() + 1);
  const end = new Date(start.getTime() + REMINDER_MINUTES * 60000);

  const appUrl = location.origin + location.pathname;
  const details = `Time for your face yoga. Open Face Ritual: ${appUrl}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');

  // Times have no time zone ("floating"), so the event stays at, say, 8:00
  // wherever the phone is.
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Face Ritual//Reminder//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@face-ritual`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${calendarTime(start)}`,
    `DTEND:${calendarTime(end)}`,
    `RRULE:${plan.rule}`,
    'SUMMARY:Face yoga',
    `DESCRIPTION:${icsEscape(details)}`,
    `URL:${appUrl}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Face yoga',
    'TRIGGER:-PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n') + '\r\n';

  const google = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Face yoga',
    dates: `${calendarTime(start)}/${calendarTime(end)}`,
    ctz: Intl.DateTimeFormat().resolvedOptions().timeZone,
    recur: `RRULE:${plan.rule}`,
    details,
  });

  return { start, plan, ics, google };
}

function addReminder(kind) {
  const r = buildReminder();
  const status = $('#reminderStatus');
  if (kind === 'google') {
    window.open(r.google, '_blank', 'noopener');
    status.textContent = 'Google Calendar opened in a new tab. Check the details and tap Save.';
    return;
  }
  const blob = new Blob([r.ics], { type: 'text/calendar' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'face-ritual-reminder.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Calendar file saved. Open it to add the reminder to your calendar.';
}

async function shareApp() {
  const msg = $('#shareStatus');
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Face Ritual', text: 'Free guided face yoga', url: location.href });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(location.href);
      msg.textContent = 'Link copied.';
    } else {
      msg.textContent = location.href;
    }
  } catch (err) {
    if (err.name !== 'AbortError') msg.textContent = location.href;
  }
}

/* ===========================================================================
   BUTTONS AND INPUTS
   =========================================================================== */

document.addEventListener('click', ev => {
  const b = ev.target.closest('button');
  if (!b) return;
  const d = b.dataset;

  if (d.nav) go(d.nav);
  else if (d.plan) {
    const r = ROUTINES.find(x => x.id === d.plan);
    start(r.ids, r.name);
  } else if (d.target) {
    targets = targets.includes(d.target) ? targets.filter(t => t !== d.target) : [...targets, d.target];
    home();
    main.querySelector(`[data-target="${d.target}"]`)?.focus();
  } else if (d.area) {
    libraryArea = d.area;
    library();
    main.querySelector(`[data-area="${d.area}"]`)?.focus();
  } else if (d.level) {
    libraryLevel = d.level;
    library();
    main.querySelector(`[data-level="${d.level}"]`)?.focus();
  } else if (d.setting) {
    data.settings[d.setting] = !data.settings[d.setting];
    save();
    if (d.setting === 'sound' && data.settings.sound) unlockAudio();
    render();
    main.querySelector(`[data-setting="${d.setting}"]`)?.focus();
  } else if (d.ex) start([d.ex], byId(d.ex).name);
  else if ('custom' in d) customRoutine();
  else if ('play' in d) play();
  else if ('skip' in d) nextExercise(false);
  else if ('export' in d) exportHistory();
  else if ('delphoto' in d) {
    if (confirm('Delete this photo from this browser?')) {
      data.photos.splice(Number(d.delphoto), 1);
      save();
      progress();
    }
  } else if ('clear' in d) {
    if (confirm('Permanently delete all activity and photos from this browser?')) {
      data = { history: [], photos: [], settings: { ...DEFAULT_SETTINGS } };
      try {
        localStorage.removeItem(STORAGE_KEY);
        storageWarning = false;
      } catch {
        storageWarning = true;
      }
      progress();
    }
  } else if ('share' in d) shareApp();
  else if (d.reminder) addReminder(d.reminder);
});

document.addEventListener('change', ev => {
  const id = ev.target.id;
  if (id === 'duration') duration = Number(ev.target.value);
  if (id === 'level') {
    customLevel = ev.target.value;
    home();
    $('#level')?.focus();
  }
  if (id === 'photo') addPhoto(ev.target.files[0]);
  if (id === 'remTime' && /^\d\d:\d\d$/.test(ev.target.value)) {
    data.settings.reminderTime = ev.target.value;
    save();
  }
  if (id === 'remDays') {
    data.settings.reminderDays = ev.target.value;
    save();
  }
});

/* ===========================================================================
   INSTALLING AND OFFLINE
   =========================================================================== */

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  installPrompt = e;
  $('#install').hidden = false;
  $('#freeLabel').hidden = true;
});

$('#install').addEventListener('click', async () => {
  if (!installPrompt) return;
  await installPrompt.prompt();
  installPrompt = null;
  $('#install').hidden = true;
  $('#freeLabel').hidden = false;
});

window.addEventListener('appinstalled', () => {
  $('#install').hidden = true;
  $('#freeLabel').hidden = false;
});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

render();
