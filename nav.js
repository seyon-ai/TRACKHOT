/* nav.js — injects nav + footer into every page */
(function(){
  const NAV_HTML = `
<nav class="topnav">
  <a class="nav-logo" href="index.html">TRACK HOT <span>🔥</span></a>
  <div class="nav-links">
    <a href="index.html">Home</a>
    <a href="dashboard.html">Dashboard</a>
    <a href="routines.html">Routines</a>
    <a href="scheduler.html">Scheduler</a>
    <a href="grind.html">Grind Mode</a>
    <a href="challenge.html">Challenges</a>
    <a href="pmo.html">Anti-PMO</a>
    <a href="habits.html">Habits</a>
    <a href="goals.html">Goals</a>
    <a href="progress.html">Progress</a>
    <a href="journal.html">Journal</a>
    <a href="stats.html">Stats</a>
    <a href="leaderboard.html">Ranks</a>
    <a href="timer.html">Timer</a>
    <a href="calendar.html">Calendar</a>
    <a href="settings.html">Settings</a>
    <a href="profile.html">Profile</a>
    <a href="auto.html">Auto Mode</a>
    <a href="manual.html">Manual Mode</a>
    <a href="motivate.html">Motivate</a>
  </div>
  <div class="nav-right">
    <button class="btn-mode" id="grind-toggle" onclick="toggleGrindBanner()">🔥 Grind</button>
  </div>
  <div class="hamburger" onclick="document.querySelector('.mobile-menu').classList.toggle('open')">
    <span></span><span></span><span></span>
  </div>
</nav>
<div class="mobile-menu">
  <a href="index.html">🏠 Home</a>
  <a href="dashboard.html">📊 Dashboard</a>
  <a href="routines.html">📋 Routines</a>
  <a href="scheduler.html">⏰ Scheduler</a>
  <a href="grind.html">💪 Grind Mode</a>
  <a href="challenge.html">🏆 Challenges</a>
  <a href="pmo.html">🛡️ Anti-PMO</a>
  <a href="habits.html">⚡ Habits</a>
  <a href="goals.html">🎯 Goals</a>
  <a href="progress.html">📈 Progress</a>
  <a href="journal.html">📝 Journal</a>
  <a href="stats.html">🔢 Stats</a>
  <a href="leaderboard.html">🥇 Ranks</a>
  <a href="timer.html">⏱️ Timer</a>
  <a href="calendar.html">📅 Calendar</a>
  <a href="settings.html">⚙️ Settings</a>
  <a href="profile.html">👤 Profile</a>
  <a href="auto.html">🤖 Auto Mode</a>
  <a href="manual.html">🎮 Manual Mode</a>
  <a href="motivate.html">🌟 Motivate</a>
</div>
<div id="grind-banner" style="display:none;position:fixed;top:64px;left:0;right:0;z-index:900;padding:10px 24px;background:linear-gradient(90deg,#3D0000,#8B0000,#3D0000);border-bottom:1px solid #DC143C;text-align:center;font-family:'Orbitron',monospace;font-size:11px;letter-spacing:3px;color:#FFD700;text-transform:uppercase;animation:flicker 2s infinite;">
  ⚔️ GRIND MODE ACTIVE — NO EXCUSES — EXECUTE ⚔️
</div>`;

  const FOOTER_HTML = `
<footer class="site-footer">
  TRACK HOT 🔥 &nbsp;|&nbsp; DOMINATE YOUR LIFE &nbsp;|&nbsp; NO DAYS OFF
</footer>
<div id="toast-container"></div>`;

  document.body.insertAdjacentHTML('afterbegin', NAV_HTML);
  document.body.insertAdjacentHTML('beforeend', FOOTER_HTML);

  // Grind banner toggle
  window.toggleGrindBanner = function(){
    const s = TH.getSettings();
    s.grindMode = !s.grindMode;
    TH.saveSettings(s);
    document.getElementById('grind-banner').style.display = s.grindMode ? 'block' : 'none';
    document.querySelector('.page')?.style.setProperty('padding-top', s.grindMode ? '116px' : '80px');
    toast(s.grindMode ? '🔥 GRIND MODE ON!' : 'Grind mode off', s.grindMode ? 'success' : 'info');
  };

  // Init grind banner state
  const s = TH?.getSettings ? TH.getSettings() : {};
  if (s.grindMode) {
    document.getElementById('grind-banner').style.display = 'block';
    setTimeout(() => document.querySelector('.page')?.style.setProperty('padding-top','116px'), 50);
  }

  // Set nav active
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
})();
