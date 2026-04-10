/* ============================================================
   TRACK HOT 🔥 — SHARED UTILITIES (shared.js)
   ============================================================ */

/* ---- LOCAL STORAGE HELPERS ---- */
const TH = {
  get(key, def = null) {
    try { const v = localStorage.getItem('th_' + key); return v ? JSON.parse(v) : def; } catch { return def; }
  },
  set(key, val) {
    try { localStorage.setItem('th_' + key, JSON.stringify(val)); } catch {}
  },
  del(key) { localStorage.removeItem('th_' + key); },

  /* ---- ROUTINES ---- */
  getRoutines() { return this.get('routines', []); },
  saveRoutines(r) { this.set('routines', r); },
  addRoutine(r) { const a = this.getRoutines(); a.push(r); this.saveRoutines(a); },

  /* ---- TASKS ---- */
  getTasks(date) { return this.get('tasks_' + date, []); },
  saveTasks(date, t) { this.set('tasks_' + date, t); },

  /* ---- STREAKS ---- */
  getStreak() { return this.get('streak', { current: 0, best: 0, last: null }); },
  saveStreak(s) { this.set('streak', s); },

  /* ---- PMO ---- */
  getPMO() { return this.get('pmo', { days: 0, start: null, level: 'noob', relapses: 0, log: [] }); },
  savePMO(p) { this.set('pmo', p); },

  /* ---- GRIND SESSIONS ---- */
  getGrindSessions() { return this.get('grind_sessions', []); },
  saveGrindSession(s) { const a = this.getGrindSessions(); a.unshift(s); this.set('grind_sessions', a.slice(0, 200)); },

  /* ---- CHALLENGES ---- */
  getChallenges() { return this.get('challenges', []); },
  saveChallenges(c) { this.set('challenges', c); },

  /* ---- GOALS ---- */
  getGoals() { return this.get('goals', []); },
  saveGoals(g) { this.set('goals', g); },

  /* ---- JOURNAL ---- */
  getJournal() { return this.get('journal', []); },
  addJournalEntry(e) { const a = this.getJournal(); a.unshift(e); this.set('journal', a.slice(0, 500)); },

  /* ---- HABITS ---- */
  getHabits() { return this.get('habits', []); },
  saveHabits(h) { this.set('habits', h); },

  /* ---- STATS ---- */
  getStats() { return this.get('stats', { totalDays: 0, tasksCompleted: 0, grindMinutes: 0, xp: 0 }); },
  addXP(n) { const s = this.getStats(); s.xp = (s.xp || 0) + n; this.set('stats', s); },

  /* ---- SETTINGS ---- */
  getSettings() { return this.get('settings', { darkMode: true, soundOn: true, autoMode: false, grindMode: false }); },
  saveSettings(s) { this.set('settings', s); },

  /* ---- PROFILE ---- */
  getProfile() { return this.get('profile', { name: 'Warrior', avatar: '🔥', title: 'Noob', joined: new Date().toISOString() }); },
  saveProfile(p) { this.set('profile', p); },
};

/* ---- DATE UTILS ---- */
function todayStr() { return new Date().toISOString().split('T')[0]; }
function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
function daysBetween(a, b) {
  return Math.round((new Date(b) - new Date(a)) / 86400000);
}
function formatTime(secs) {
  const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60;
  if (h > 0) return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

/* ---- TOAST ---- */
function toast(msg, type = 'info', dur = 3000) {
  let c = document.getElementById('toast-container');
  if (!c) { c = document.createElement('div'); c.id = 'toast-container'; document.body.appendChild(c); }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(20px)'; t.style.transition = 'all .3s'; setTimeout(() => t.remove(), 300); }, dur);
}

/* ---- MODAL ---- */
function openModal(id) { const m = document.getElementById(id); if (m) m.classList.add('open'); }
function closeModal(id) { const m = document.getElementById(id); if (m) m.classList.remove('open'); }
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('open');
});

/* ---- CONFIRM ---- */
function confirmAction(msg) { return confirm(msg); }

/* ---- NAV ACTIVE ---- */
function setNavActive() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
}

/* ---- HAMBURGER ---- */
function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
  if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('open'));
}

/* ---- BG CANVAS PARTICLES ---- */
function initBG(canvasId = 'bg-canvas') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function spawn() {
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - .5) * .3, vy: -Math.random() * .5 - .1,
        alpha: Math.random() * .5 + .1,
        color: Math.random() > .5 ? '#FFD700' : '#DC143C',
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      p.x += p.vx; p.y += p.vy; p.alpha -= .001;
      if (p.alpha <= 0 || p.y < 0) {
        particles[i] = {
          x: Math.random() * W, y: H + 5,
          r: Math.random() * 1.5 + .3,
          vx: (Math.random() - .5) * .3, vy: -Math.random() * .5 - .1,
          alpha: Math.random() * .5 + .2,
          color: Math.random() > .5 ? '#FFD700' : '#DC143C',
        };
      }
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize(); spawn(); draw();
  window.addEventListener('resize', resize);
}

/* ---- PMO LEVEL SYSTEM ---- */
const PMO_LEVELS = [
  { name: 'Noob',       days: 0,   class: 'lv-noob',       emoji: '🌱' },
  { name: 'Average',    days: 7,   class: 'lv-avg',        emoji: '💪' },
  { name: 'Advance',    days: 21,  class: 'lv-advance',    emoji: '⚡' },
  { name: 'Pro',        days: 30,  class: 'lv-pro',        emoji: '🔮' },
  { name: 'Terror',     days: 60,  class: 'lv-terror',     emoji: '🔥' },
  { name: 'Lv Extreme', days: 90,  class: 'lv-extreme',    emoji: '💀' },
  { name: 'Lv God',     days: 180, class: 'lv-god',        emoji: '👑' },
  { name: 'Unbeatable', days: 365, class: 'lv-unbeatable', emoji: '⚔️' },
  { name: 'Lv Error',   days: 999, class: 'lv-error',      emoji: '❌' },
];
function getPMOLevel(days) {
  let l = PMO_LEVELS[0];
  for (const lv of PMO_LEVELS) { if (days >= lv.days) l = lv; }
  return l;
}

/* ---- XP LEVEL ---- */
function getXPLevel(xp) {
  const lvls = [
    { lvl: 1, name: 'Recruit',   xp: 0 },
    { lvl: 2, name: 'Soldier',   xp: 100 },
    { lvl: 3, name: 'Fighter',   xp: 300 },
    { lvl: 4, name: 'Warrior',   xp: 700 },
    { lvl: 5, name: 'Hunter',    xp: 1500 },
    { lvl: 6, name: 'Elite',     xp: 3000 },
    { lvl: 7, name: 'Legend',    xp: 6000 },
    { lvl: 8, name: 'Myth',      xp: 10000 },
    { lvl: 9, name: 'God Mode',  xp: 20000 },
    { lvl: 10, name: 'Lv Error', xp: 50000 },
  ];
  let cur = lvls[0], nxt = lvls[1];
  for (let i = 0; i < lvls.length; i++) {
    if (xp >= lvls[i].xp) { cur = lvls[i]; nxt = lvls[i + 1] || null; }
  }
  return { cur, nxt };
}

/* ---- SOUND EFFECTS ---- */
function playBeep(freq = 440, dur = 0.1, type = 'square') {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.3, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + dur);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch {}
}
function playSuccess() { playBeep(880, .15); setTimeout(() => playBeep(1100, .1), 120); }
function playFail()    { playBeep(200, .3, 'sawtooth'); }
function playTick()    { playBeep(1200, .05, 'square'); }

/* ---- STREAK UPDATER ---- */
function updateStreak() {
  const s = TH.getStreak();
  const today = todayStr();
  if (s.last !== today) {
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const yday = yesterday.toISOString().split('T')[0];
    if (s.last === yday) s.current++;
    else if (s.last !== today) s.current = 1;
    if (s.current > s.best) s.best = s.current;
    s.last = today;
    TH.saveStreak(s);
  }
  return s;
}

/* ---- DOM READY ---- */
document.addEventListener('DOMContentLoaded', () => {
  setNavActive();
  initHamburger();
  initBG();
});
