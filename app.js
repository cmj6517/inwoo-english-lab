/* 인우의 드래곤 잉글리시 놀이터 — app logic
   Zero external accounts, zero uploads, zero tracking.
   All progress is stored in localStorage under `inwoo-lab.*`. */
(function () {
  'use strict';

  const D = window.INWOO_DATA;
  const PREFIX = 'inwoo-lab.';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rand = (n) => Math.floor(Math.random() * n);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const STORE = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, val) {
      try { window.localStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch (e) { /* private mode */ }
    }
  };

  const TAB_IDS = ['adventure', 'books', 'talk', 'routine', 'guide'];

  const storedStats = STORE.get('stats', {}) || {};
  const state = {
    tab: 'adventure',
    lv: Math.max(0, Number(STORE.get('lv', 0)) || 0),
    visited: STORE.get('visited', {}) || {},
    books: Array.isArray(STORE.get('books', [])) ? STORE.get('books', []) : [],
    praise: Array.isArray(STORE.get('praise', [])) ? STORE.get('praise', []) : [],
    praiseCustom: Array.isArray(STORE.get('praiseCustom', [])) ? STORE.get('praiseCustom', []) : [],
    badges: Array.isArray(STORE.get('badges', [])) ? STORE.get('badges', []) : [],
    stats: { spoke: Number(storedStats.spoke) || 0, asked: Number(storedStats.asked) || 0, recorded: Number(storedStats.recorded) || 0 },
    bookFilter: 'all',
    storyIdx: 0,
    sceneIdx: 0,
    lastRead: null,
    noSpeechWarned: false,
    talk: { role: 0, sit: 0, starter: 0 },
    qm: { word: 'why', who: 'mom', idx: 0 }
  };
  function saveStats() { STORE.set('stats', state.stats); }

  /* ------------------------------------------------------------------ *
   * Toast
   * ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  /* ------------------------------------------------------------------ *
   * Playful Web Audio sound effects (synth only — no audio files)
   * ------------------------------------------------------------------ */
  const sfx = (function () {
    let ctx = null;
    let muted = !!STORE.get('muted', false);
    function ensure() {
      if (muted) return null;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended' && typeof ctx.resume === 'function') { try { ctx.resume(); } catch (e) { /* ignore */ } }
        return ctx;
      } catch (e) { return null; }
    }
    function tone(c, o) {
      try {
        const dur = o.dur || 0.12;
        const t0 = c.currentTime + (o.start || 0);
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = o.type || 'sine';
        osc.frequency.setValueAtTime(o.freq || 440, t0);
        if (o.slideTo) { try { osc.frequency.exponentialRampToValueAtTime(o.slideTo, t0 + dur); } catch (e) { /* ignore */ } }
        const peak = o.gain || 0.07;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(peak, t0 + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g); g.connect(c.destination);
        osc.start(t0); osc.stop(t0 + dur + 0.05);
      } catch (e) { /* ignore */ }
    }
    function seq(notes, type, gain, step) {
      const c = ensure();
      if (!c) return;
      notes.forEach((f, i) => tone(c, { freq: f, start: i * (step || 0.07), dur: 0.2, type: type || 'triangle', gain: gain || 0.07 }));
    }
    return {
      pop() { const c = ensure(); if (!c) return; tone(c, { freq: 300, slideTo: 640, dur: 0.11, type: 'sine', gain: 0.09 }); tone(c, { freq: 660, slideTo: 940, start: 0.05, dur: 0.08, type: 'triangle', gain: 0.05 }); },
      flip() { const c = ensure(); if (!c) return; tone(c, { freq: 520, slideTo: 700, dur: 0.07, type: 'triangle', gain: 0.055 }); },
      chime() { seq([523.25, 659.25, 783.99, 1046.5], 'triangle', 0.07, 0.075); },
      cheer() { seq([659.25, 783.99, 880, 987.77, 1174.66], 'triangle', 0.065, 0.062); const c = ensure(); if (c) tone(c, { freq: 196, start: 0.02, dur: 0.42, type: 'sine', gain: 0.05 }); },
      sticker() { seq([880, 1318.5], 'sine', 0.06, 0.06); },
      isMuted() { return muted; },
      setMuted(v) {
        muted = !!v; STORE.set('muted', muted);
        try { if (muted && ctx && ctx.state === 'running' && typeof ctx.suspend === 'function') ctx.suspend(); else if (!muted) ensure(); } catch (e) { /* ignore */ }
      },
      toggle() { this.setMuted(!muted); return muted; }
    };
  })();

  /* ------------------------------------------------------------------ *
   * Confetti bursts + dragon mascot reactions
   * ------------------------------------------------------------------ */
  const CONFETTI_COLORS = ['#F5B73B', '#2A8C82', '#F08A5D', '#8FD3E8', '#F28A8A', '#7CCB8A', '#FFE08A', '#5B4BB0'];
  function burstConfetti(anchor, count) {
    const layer = $('confettiLayer');
    if (!layer) return;
    try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) { /* ignore */ }
    if (layer.childElementCount > 180) return;
    count = count || 22;
    let x = window.innerWidth / 2, y = Math.min(window.innerHeight * 0.22, 170);
    const el = anchor && anchor.nodeType === 1 ? anchor : (anchor && anchor.target && anchor.target.nodeType === 1 ? anchor.target : null);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width || r.height) { x = r.left + r.width / 2; y = r.top + Math.min(r.height / 2, 70); }
    } else {
      const bar = $('evoTrack');
      if (bar) { const r = bar.getBoundingClientRect(); x = r.left + r.width / 2; y = Math.max(24, r.top + r.height / 2); }
    }
    for (let i = 0; i < count; i++) {
      const b = document.createElement('span');
      const round = Math.random() < 0.35;
      b.className = 'confetti-bit' + (round ? ' round' : '');
      const size = 6 + Math.random() * 8;
      b.style.left = (x + (Math.random() - 0.5) * 36) + 'px';
      b.style.top = (y + (Math.random() - 0.5) * 18) + 'px';
      b.style.width = size.toFixed(1) + 'px';
      b.style.height = (round ? size : size * (1.1 + Math.random() * 0.9)).toFixed(1) + 'px';
      b.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      b.style.setProperty('--dx', ((Math.random() - 0.5) * 340).toFixed(0) + 'px');
      b.style.setProperty('--dy', (-(50 + Math.random() * 200)).toFixed(0) + 'px');
      b.style.setProperty('--rot', (Math.random() * 760 - 380).toFixed(0) + 'deg');
      b.style.setProperty('--dur', (0.95 + Math.random() * 0.55).toFixed(2) + 's');
      layer.appendChild(b);
      setTimeout(() => { if (b.parentNode) b.parentNode.removeChild(b); }, 1750);
    }
  }

  const CHEER_LINES = ['Roar-some!', 'Yay! Go Inwoo!', 'High five! 🖐️', 'You did it!', 'Dragon cheer! 🎉'];
  const HAPPY_LINES = ['Happy wiggle!', 'Sparkle sparkle! ✨', 'Cozy and happy!', 'Wiggle wiggle!'];
  const WAVE_LINES = ['Hello, friend! 👋', "Let's play!", 'Hi there!'];
  let mascotTimer = null, bubbleTimer = null;
  function mascotReact(kind, text) {
    const m = $('mascot'), bub = $('mascotBubble');
    if (!m) return;
    m.classList.remove('react-cheer', 'react-happy', 'react-wave');
    void m.offsetWidth;
    const cls = kind === 'wave' ? 'react-wave' : (kind === 'happy' ? 'react-happy' : 'react-cheer');
    m.classList.add(cls);
    clearTimeout(mascotTimer);
    mascotTimer = setTimeout(() => m.classList.remove(cls), 1100);
    if (bub) {
      const lines = kind === 'wave' ? WAVE_LINES : (kind === 'happy' ? HAPPY_LINES : CHEER_LINES);
      bub.textContent = text || lines[rand(lines.length)];
      bub.classList.add('is-show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(() => bub.classList.remove('is-show'), 1750);
    }
  }

  /* ------------------------------------------------------------------ *
   * Speech engine (Web Speech API)
   * ------------------------------------------------------------------ */
  let voices = [];
  function loadVoices() {
    try { voices = window.speechSynthesis ? (window.speechSynthesis.getVoices() || []) : []; } catch (e) { voices = []; }
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
      } else {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    } catch (e) { /* ignore */ }
  }
  function pickVoice() {
    const pref = [/Samantha/i, /Google US English/i, /Microsoft Aria/i, /Microsoft Jenny/i, /Microsoft Zira/i, /Karen/i, /Moira/i, /Google UK English Female/i];
    for (let i = 0; i < pref.length; i++) {
      const v = voices.find((x) => pref[i].test(x.name) && /^en/i.test(x.lang));
      if (v) return v;
    }
    return voices.find((x) => /^en[-_]US/i.test(x.lang)) || voices.find((x) => /^en/i.test(x.lang)) || null;
  }
  function stopSpeech() {
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  }
  function speak(text, rate, btn) {
    if (!text) return false;
    rate = rate || 0.95;
    state.lastRead = { text: text, rate: rate };
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance === 'undefined') {
      if (!state.noSpeechWarned) { state.noSpeechWarned = true; showToast('이 브라우저에서는 소리내어 읽기를 쓸 수 없어요. 직접 읽어 주세요!'); }
      return false;
    }
    try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    try {
      const u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = rate;
      u.pitch = 1.03;
      const v = pickVoice();
      if (v) u.voice = v;
      const clear = () => { if (btn) btn.classList.remove('is-speaking'); };
      if (btn) btn.classList.add('is-speaking');
      u.onend = clear;
      u.onerror = clear;
      const est = clamp((text.length / 11) * 1000 / rate + 900, 1500, 30000);
      setTimeout(clear, est);
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      if (btn) btn.classList.remove('is-speaking');
      return false;
    }
  }
  function speakWithToast(text, rate, btn) {
    const ok = speak(text, rate, btn);
    if (!ok && state.noSpeechWarned) showToast('소리내어 읽기를 쓸 수 없어요. 직접 읽어 주세요!');
    return ok;
  }

  /* ------------------------------------------------------------------ *
   * Dragon LV · Evolution bar · Badges
   * ------------------------------------------------------------------ */
  const EVO_ICONS = {
    egg: '<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="23" rx="11" ry="14" fill="#FFF7E0" stroke="#E8C46A" stroke-width="2.5"/><circle cx="15" cy="19" r="2.6" fill="#F5B73B"/><circle cx="24" cy="27" r="3" fill="#2A8C82" opacity=".55"/><path d="M13 18 l4 4 -3 3 6 4" fill="none" stroke="#C99A3A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    baby: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 11 q-2 -7 6 -8 q-3 4 -1 8z" fill="#F5B73B"/><circle cx="20" cy="24" r="11" fill="#3FB5A6"/><circle cx="16" cy="22" r="2.3" fill="#1F3A33"/><circle cx="24" cy="22" r="2.3" fill="#1F3A33"/><path d="M16 28 q4 4 8 0" fill="none" stroke="#1F3A33" stroke-width="1.8" stroke-linecap="round"/></svg>',
    sky: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21 q-7 -10 1 -12 q5 4 9 8z" fill="#2A8C82"/><path d="M31 21 q7 -10 -1 -12 q-5 4 -9 8z" fill="#2A8C82"/><ellipse cx="20" cy="26" rx="10" ry="9" fill="#3FB5A6"/><circle cx="20" cy="7" r="4" fill="#FFD9B8"/><path d="M16.5 6 q3.5 -4 7 0z" fill="#2B2B2B"/><circle cx="20" cy="19" r="7" fill="#3FB5A6"/><circle cx="17" cy="18" r="1.6" fill="#1F3A33"/><circle cx="23" cy="18" r="1.6" fill="#1F3A33"/><path d="M17 23 q3 3 6 0" fill="none" stroke="#1F3A33" stroke-width="1.6" stroke-linecap="round"/></svg>',
    lv1000: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 l3 6 7 -4 -2 7 7 2 -6 5 3 7 -7 -2 -5 7 -5 -7 -7 2 3 -7 -6 -5 7 -2 -2 -7 7 4z" fill="#F5B73B" opacity=".85"/><circle cx="20" cy="22" r="10" fill="#FFD35C" stroke="#D9962B" stroke-width="2"/><circle cx="16.5" cy="21" r="2" fill="#1F3A33"/><circle cx="23.5" cy="21" r="2" fill="#1F3A33"/><path d="M16 26 q4 4 8 0" fill="none" stroke="#1F3A33" stroke-width="1.8" stroke-linecap="round"/><path d="M14 12 l6 -6 6 6z" fill="#FFF0C2"/></svg>'
  };
  function evoIndexOf(lv) {
    let idx = 0;
    for (let i = 0; i < D.EVO.length; i++) if (lv >= D.EVO[i].at) idx = i;
    return idx;
  }
  let lastEvoIdx = null;
  function renderEvoBar() {
    const host = $('evoStages');
    if (!host) return;
    const cur = evoIndexOf(state.lv);
    if (host.dataset.built !== '1') {
      host.dataset.built = '1';
      host.innerHTML = D.EVO.map((e, i) => {
        const arrow = i < D.EVO.length - 1 ? '<span class="evo-arrow" aria-hidden="true">›</span>' : '';
        return '<span class="evo-stage" data-evo="' + e.id + '"><span class="evo-ico">' + EVO_ICONS[e.id] + '</span><span class="evo-name">' + esc(e.name) + '</span></span>' + arrow;
      }).join('');
    }
    host.querySelectorAll('.evo-stage').forEach((el, i) => {
      el.classList.toggle('is-reached', i <= cur);
      el.classList.toggle('is-current', i === cur);
      if (i > cur) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden');
    });
    if (lastEvoIdx !== null && cur !== lastEvoIdx) {
      const node = host.querySelectorAll('.evo-stage')[cur];
      if (node) { node.classList.remove('is-bump'); void node.offsetWidth; node.classList.add('is-bump'); setTimeout(() => node.classList.remove('is-bump'), 700); }
    }
    lastEvoIdx = cur;
    const shown = Math.min(1000, state.lv);
    const fill = $('evoFill'), lv = $('evoLv'), track = $('evoTrack'), next = $('evoNext');
    if (fill) fill.style.width = (shown / 1000 * 100).toFixed(1) + '%';
    if (lv) lv.textContent = String(shown);
    if (track) track.setAttribute('aria-valuenow', String(shown));
    if (next) {
      const e = D.EVO[cur];
      if (e.nextId) {
        const nx = D.EVO.find((x) => x.id === e.nextId);
        next.textContent = '다음 진화: ' + nx.emoji + ' ' + nx.name + ' (LV ' + e.nextAt + ')';
      } else {
        next.textContent = '👑 최고 단계 달성! 드래곤 마스터!';
      }
    }
  }
  function bumpLv() {
    const now = $('lvNow'), evo = $('evoLv');
    if (now) { now.classList.remove('is-bump'); void now.offsetWidth; now.classList.add('is-bump'); setTimeout(() => now.classList.remove('is-bump'), 650); }
    if (evo && evo.parentElement) {
      const p = evo.parentElement;
      p.classList.remove('is-bump'); void p.offsetWidth; p.classList.add('is-bump'); setTimeout(() => p.classList.remove('is-bump'), 650);
    }
  }
  function renderLv() {
    const shown = Math.min(1000, state.lv);
    const now = $('lvNow'), fill = $('lvFill'), card = $('lvCard'), note = $('lvNote');
    if (now) now.textContent = String(shown);
    if (fill) fill.style.width = (shown / 1000 * 100).toFixed(1) + '%';
    const bar = card ? card.querySelector('.lv-bar') : null;
    if (bar) bar.setAttribute('aria-valuenow', String(shown));
    if (card) card.classList.toggle('max', state.lv >= 1000);
    if (note) {
      note.textContent = state.lv >= 1000
        ? '👑 Dragon LV 1000 달성! 인우는 드래곤 마스터예요!'
        : '말하면 +100! LV 1000까지 ' + (1000 - shown) + ' 남았어요.';
    }
    renderEvoBar();
  }
  function addLv(amount, anchor) {
    if (!amount) return;
    const beforeIdx = evoIndexOf(state.lv);
    state.lv += amount;
    STORE.set('lv', state.lv);
    renderLv();
    bumpLv();
    burstConfetti(anchor, 22);
    mascotReact('cheer');
    const afterIdx = evoIndexOf(state.lv);
    if (afterIdx > beforeIdx) {
      sfx.cheer();
      burstConfetti(anchor, 52);
      showToast('✨ 진화! ' + D.EVO[afterIdx].emoji + ' ' + D.EVO[afterIdx].name + '이(가) 되었어요!');
    } else {
      sfx.chime();
    }
    if (state.lv >= 1000 && !STORE.get('milestone', false)) {
      STORE.set('milestone', true);
      openCelebrate();
    }
    checkBadges(anchor);
  }
  function openCelebrate() {
    const el = $('celebrate');
    if (!el) return;
    el.hidden = false;
    const btn = $('celebrateBtn');
    if (btn) btn.focus();
    sfx.cheer();
    burstConfetti(null, 70);
    mascotReact('cheer', 'LV 1000! 🐉');
    setTimeout(() => { if (!el.hidden) burstConfetti(null, 46); }, 320);
  }
  function closeCelebrate() {
    const el = $('celebrate');
    if (el) el.hidden = true;
  }

  /* ----- Badge collection ----- */
  function badgeEligible() {
    const visitedKeys = Object.keys(state.visited || {}).filter((k) => state.visited[k]);
    const toastVisited = visitedKeys.some((k) => k.indexOf('toast:') === 0);
    const storyComplete = D.STORIES.some((st) => st.scenes.every((_, si) => state.visited[st.id + ':' + si]));
    return {
      'dragon-friend': visitedKeys.length > 0,
      'clue-finder': toastVisited,
      'why-master': (state.stats.asked || 0) >= 1,
      'voice-hero': (state.stats.recorded || 0) >= 1,
      'story-teller': storyComplete,
      'book-picker': state.books.length > 0,
      'role-play-star': (state.stats.spoke || 0) >= 1,
      'lv-1000-legend': state.lv >= 1000
    };
  }
  const newBadges = new Set();
  function checkBadges(anchor) {
    const elig = badgeEligible();
    const fresh = [];
    Object.keys(elig).forEach((id) => {
      if (elig[id] && state.badges.indexOf(id) === -1) { state.badges.push(id); fresh.push(id); }
    });
    if (!fresh.length) return;
    STORE.set('badges', state.badges);
    fresh.forEach((id) => newBadges.add(id));
    renderBadgeCount(true);
    renderBadgeDrawer();
    const names = fresh.map((id) => { const b = D.BADGES.find((x) => x.id === id); return b ? b.name : id; });
    showToast('🏅 새 배지 획득! ' + names.join(', '));
    burstConfetti(anchor, 34);
    sfx.cheer();
    mascotReact('cheer', 'New badge! 🏅');
  }
  function syncBadgesSilently() {
    const elig = badgeEligible();
    let changed = false;
    Object.keys(elig).forEach((id) => {
      if (elig[id] && state.badges.indexOf(id) === -1) { state.badges.push(id); changed = true; }
    });
    if (changed) STORE.set('badges', state.badges);
  }
  function renderBadgeCount(bump) {
    const el = $('badgeCount');
    if (el) el.textContent = state.badges.length + '/' + D.BADGES.length;
    const btn = $('badgeBtn');
    if (btn && bump) { btn.classList.remove('badge-btn-bump'); void btn.offsetWidth; btn.classList.add('badge-btn-bump'); setTimeout(() => btn.classList.remove('badge-btn-bump'), 700); }
    const sum = $('badgeSummary');
    if (sum) sum.textContent = state.badges.length + ' / ' + D.BADGES.length + ' 모음';
  }
  function renderBadgeDrawer() {
    const host = $('badgeGrid');
    if (!host) return;
    host.innerHTML = D.BADGES.map((b) => {
      const earned = state.badges.indexOf(b.id) !== -1;
      const isNew = newBadges.has(b.id);
      return '<article class="badge-card ' + (earned ? 'is-earned' : 'is-locked') + (isNew ? ' is-new' : '') + '" data-badge="' + b.id + '">' +
        '<div class="badge-medal">' + b.svg + '</div>' +
        '<div><h3>' + esc(b.name) + '</h3><p>' + esc(earned ? b.ko : b.how) + '</p>' +
        '<span class="badge-state">' + (earned ? '⭐ 획득!' : '🔒 아직이에요') + '</span></div>' +
      '</article>';
    }).join('');
    renderBadgeCount(false);
  }
  let badgeDrawerOpen = false;
  function openBadgeDrawer() {
    const d = $('badgeDrawer'), bd = $('badgeBackdrop');
    if (!d) return;
    renderBadgeDrawer();
    badgeDrawerOpen = true;
    d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false');
    if (bd) bd.classList.add('is-open');
    sfx.flip();
    const close = $('badgeCloseBtn'); if (close) close.focus();
  }
  function closeBadgeDrawer() {
    const d = $('badgeDrawer'), bd = $('badgeBackdrop');
    if (!d) return;
    badgeDrawerOpen = false;
    d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    if (bd) bd.classList.remove('is-open');
    newBadges.clear();
    const btn = $('badgeBtn'); if (btn) btn.focus();
  }
  function renderSfxToggle() {
    const btn = $('sfxToggle');
    if (!btn) return;
    const muted = sfx.isMuted();
    btn.textContent = muted ? '🔇' : '🔊';
    btn.setAttribute('aria-pressed', String(!muted));
    btn.setAttribute('aria-label', muted ? '효과음 켜기' : '효과음 끄기');
    btn.title = muted ? '효과음 켜기' : '효과음 끄기';
    btn.classList.toggle('is-muted', muted);
  }

  /* ------------------------------------------------------------------ *
   * Tabs
   * ------------------------------------------------------------------ */
  function setTab(tab, opts) {
    opts = opts || {};
    if (TAB_IDS.indexOf(tab) === -1) tab = 'adventure';
    state.tab = tab;
    document.querySelectorAll('.tab').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
    });
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('is-active', p.id === 'tab-' + tab));
    try { window.history.replaceState(null, '', '#' + tab); } catch (e) { /* ignore */ }
    stopSpeech();
    if (!opts.silent) { sfx.flip(); window.scrollTo(0, 0); }
  }

  /* ------------------------------------------------------------------ *
   * TAB 1 — 드래곤 어드벤처
   * ------------------------------------------------------------------ */
  function renderStoryPicker() {
    const host = $('storyPicker');
    if (!host) return;
    host.innerHTML = D.STORIES.map((st, i) => {
      const done = st.scenes.filter((_, si) => state.visited[st.id + ':' + si]).length;
      const dots = st.scenes.map((_, si) => '<span class="sp-dot ' + (state.visited[st.id + ':' + si] ? 'on' : '') + '"></span>').join('');
      const on = i === state.storyIdx;
      return '<button type="button" class="story-pick ' + (on ? 'is-active' : '') + '" data-story="' + i + '" aria-pressed="' + on + '">' +
        '<span class="sp-emoji" aria-hidden="true">' + st.emoji + '</span>' +
        '<span class="sp-title" lang="en">' + esc(st.title) + '</span>' +
        '<span class="sp-ko">' + esc(st.ko) + '</span>' +
        '<span class="sp-progress">' + dots + '<span class="sp-count">' + done + '/4</span></span>' +
        '</button>';
    }).join('');
  }

  function currentStory() { return D.STORIES[state.storyIdx]; }
  function nextLabel() {
    if (state.sceneIdx < 3) return '다음 장면 →';
    if (state.storyIdx < D.STORIES.length - 1) return '이야기 완성! 🎉 다음 이야기 →';
    return '모든 이야기 완주! 🎉';
  }

  function renderStage() {
    const host = $('stage');
    if (!host) return;
    disposeRecorder();
    const st = currentStory();
    const si = state.sceneIdx;
    const sc = st.scenes[si];
    const dots = st.scenes.map((s, i) => {
      const done = !!state.visited[st.id + ':' + i];
      const cur = i === si;
      return '<button type="button" class="scene-dot ' + (cur ? 'is-current' : '') + ' ' + (done ? 'is-done' : '') + '" data-scene="' + i + '"' + (cur ? ' aria-current="step"' : '') + '>' +
        '<span class="sd-n">' + (done && !cur ? '✓' : (i + 1)) + '</span>' +
        '<span>' + esc(s.title) + '</span></button>';
    }).join('');

    host.innerHTML =
      '<div class="stage-top"><div class="scene-dots" role="group" aria-label="장면 고르기">' + dots + '</div></div>' +
      '<div class="card stage-grid">' +
        '<div class="art-box">' + D.ART[st.id][si] + '</div>' +
        '<div class="story-panel">' +
          '<p class="section-kicker" style="margin:0;">' + st.emoji + ' ' + esc(st.title) + ' · Scene ' + (si + 1) + ' of 4</p>' +
          '<h3 class="scene-title" lang="en">' + esc(sc.title) + '</h3>' +
          '<p class="story-text" lang="en">' + esc(sc.text) + '</p>' +
          '<p class="story-ko">' + esc(sc.ko) + '</p>' +
          '<div class="read-row" role="group" aria-label="영어로 읽어주기">' +
            '<button type="button" class="btn btn-teal read-btn" data-read="normal">🔊 Read to me <small style="opacity:.85;font-weight:700;">0.95×</small></button>' +
            '<button type="button" class="btn btn-soft read-btn" data-read="slow">🐢 Slow <small style="opacity:.7;font-weight:700;">0.78×</small></button>' +
            '<button type="button" class="btn btn-soft read-btn" data-read="replay">🔁 Replay</button>' +
            '<span class="read-state" id="readState" aria-live="polite"></span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="question-card">' +
        '<span class="q-label">💬 Think &amp; Tell</span>' +
        '<p class="q-en"><span class="q-text" lang="en">' + esc(sc.question) + '</span><button type="button" class="q-read" data-read="question">🔊 질문 듣기</button></p>' +
        '<p class="q-ko">' + esc(sc.questionKo) + '</p>' +
        '<div class="choices" role="group" aria-label="생각 말하기 선택">' +
          sc.choices.map((c, i) =>
            '<button type="button" class="choice-btn" data-choice="' + i + '">' +
              '<span class="c-emoji" aria-hidden="true">' + c.emoji + '</span>' +
              '<span class="c-text"><span class="c-say" lang="en">' + esc(c.say) + '</span><span class="c-ko">' + esc(c.ko) + '</span></span>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<div class="word-helper">' +
          '<span class="wh-label">🧩 한 단어면 충분해요!<small>I can say just one word!</small></span>' +
          sc.words.map((w, i) => '<button type="button" class="chip" data-word="' + i + '" lang="en">' + esc(w.w) + '</button>').join('') +
        '</div>' +
      '</div>' +
      '<div class="recast" id="recast" hidden aria-live="polite"></div>' +
      '<div class="recorder" aria-label="내 목소리 녹음">' +
        '<span class="rec-title">🎙️ 내 목소리로 말해보기<small>녹음은 이 화면에서만 재생돼요. 어디에도 저장·전송되지 않아요.</small></span>' +
        '<div class="rec-controls">' +
          '<button type="button" class="btn btn-soft btn-sm rec-btn" id="recBtn">🎙️ 녹음 시작</button>' +
          '<audio class="rec-audio" id="recAudio" controls hidden></audio>' +
          '<button type="button" class="btn btn-gold btn-sm" id="recCheerBtn" hidden>🐉 드래곤 응원 듣기</button>' +
          '<button type="button" class="btn btn-soft btn-sm" id="recClearBtn" hidden>지우기</button>' +
        '</div>' +
        '<p class="rec-msg" id="recMsg" hidden></p>' +
      '</div>';
  }

  let readStateTimer = null;
  function showReadState(msg) {
    const el = $('readState');
    if (!el) return;
    el.textContent = msg;
    clearTimeout(readStateTimer);
    if (msg) {
      readStateTimer = setTimeout(() => {
        const e = $('readState');
        if (e) e.textContent = '';
      }, 2800);
    }
  }

  function showRecast(info) {
    const r = $('recast');
    if (!r) return;
    const st = currentStory();
    const si = state.sceneIdx;
    const saidLine = info.word
      ? 'You said just one word: <b lang="en">"' + esc(info.word) + '"</b> — great start!'
      : 'You said: <b lang="en">"' + esc(info.said) + '"</b>';
    r.innerHTML =
      '<div class="recast-avatar" aria-hidden="true">🐉</div>' +
      '<div class="recast-body">' +
        '<div class="recast-label">🐉 Dragon Recast · 이렇게 말하면 자연스러워요 <span class="lv-pop">+100 Dragon LV</span></div>' +
        '<p class="recast-said">' + saidLine + '</p>' +
        '<p class="recast-quote" lang="en">' + esc(info.recast) + '</p>' +
        '<p class="recast-praise">🌟 ' + esc(info.praise) + '</p>' +
        '<div class="recast-actions">' +
          '<button type="button" class="btn btn-teal btn-sm" data-recast-read="1">🔊 Hear the natural sentence</button>' +
          '<button type="button" class="btn btn-gold btn-sm" data-next="1">' + nextLabel() + '</button>' +
        '</div>' +
      '</div>';
    r.hidden = false;
    r.dataset.recastText = info.recast;
    sfx.pop();
    addLv(100, r);
    speak(info.recast, 0.95);
    try { r.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* ignore */ }
    // keep state clean
    void st; void si;
  }

  function pickChoice(i) {
    const st = currentStory();
    const si = state.sceneIdx;
    const sc = st.scenes[si];
    const c = sc.choices[i];
    if (!c) return;
    state.visited[st.id + ':' + si] = true;
    STORE.set('visited', state.visited);
    document.querySelectorAll('#stage .choice-btn').forEach((b, bi) => b.classList.toggle('is-picked', bi === i));
    renderStoryPicker();
    // refresh current scene dot to show ✓
    const curDot = document.querySelector('#stage .scene-dot.is-current');
    if (curDot) {
      curDot.classList.add('is-done');
      const n = curDot.querySelector('.sd-n');
      if (n) n.textContent = '✓';
    }
    showRecast({ said: c.say, recast: c.recast, praise: c.praise });
    void sc;
  }

  function pickWord(i) {
    const sc = currentStory().scenes[state.sceneIdx];
    const w = sc.words[i];
    if (!w) return;
    showRecast({
      word: w.w,
      recast: w.s,
      praise: 'You said "' + w.w + '" — one word is a great start! Now we can make a whole sentence!'
    });
  }

  function goNext() {
    if (state.sceneIdx < 3) {
      state.sceneIdx += 1;
    } else if (state.storyIdx < D.STORIES.length - 1) {
      state.storyIdx += 1;
      state.sceneIdx = 0;
    } else {
      state.storyIdx = 0;
      state.sceneIdx = 0;
      showToast('🎉 모든 이야기를 완주했어요! 처음부터 다시 놀아도 좋아요.');
    }
    stopSpeech();
    sfx.flip();
    mascotReact('wave');
    renderStoryPicker();
    renderStage();
    const stage = $('stage');
    if (stage) {
      try { stage.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { /* ignore */ }
    }
  }

  /* ----- local-only voice recorder (MediaRecorder) ----- */
  const recState = { mr: null, stream: null, chunks: [], url: null, recording: false };
  function disposeRecorder() {
    try {
      if (recState.mr && recState.mr.state !== 'inactive') {
        recState.mr.onstop = null;
        recState.mr.stop();
      }
    } catch (e) { /* ignore */ }
    try { if (recState.stream) recState.stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ }
    try { if (recState.url) URL.revokeObjectURL(recState.url); } catch (e) { /* ignore */ }
    recState.mr = null; recState.stream = null; recState.chunks = []; recState.url = null; recState.recording = false;
  }
  function setRecMsg(text) {
    const el = $('recMsg');
    if (!el) return;
    if (!text) { el.hidden = true; el.textContent = ''; }
    else { el.hidden = false; el.textContent = text; }
  }
  async function handleRecClick() {
    const btn = $('recBtn');
    if (!btn) return;
    if (recState.recording && recState.mr) {
      try { recState.mr.stop(); } catch (e) { /* ignore */ }
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function' || typeof window.MediaRecorder === 'undefined') {
      setRecMsg('이 기기에서는 녹음을 쓸 수 없어요. 괜찮아요 — 크게 소리 내어 말해보세요! 🐉');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!document.contains(btn)) {
        try { stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ }
        return;
      }
      const chunks = [];
      const mr = new window.MediaRecorder(stream);
      recState.mr = mr; recState.stream = stream; recState.chunks = chunks; recState.recording = true;
      mr.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
      mr.onstop = () => {
        recState.recording = false;
        try { stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ }
        const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
        if (recState.url) { try { URL.revokeObjectURL(recState.url); } catch (e) { /* ignore */ } }
        recState.url = URL.createObjectURL(blob);
        const audio = $('recAudio'), b = $('recBtn'), cheer = $('recCheerBtn'), clearBtn = $('recClearBtn');
        if (audio) { audio.src = recState.url; audio.hidden = false; }
        if (b) { b.textContent = '🎙️ 다시 녹음'; b.classList.remove('is-rec'); }
        if (cheer) cheer.hidden = false;
        if (clearBtn) clearBtn.hidden = false;
        setRecMsg('잘했어요! 방금 말한 문장을 들어볼까요? 🔁');
        state.stats.recorded += 1;
        saveStats();
        sfx.pop();
        burstConfetti(b, 30);
        mascotReact('cheer', 'Voice Hero! 🎙️');
        checkBadges(b);
      };
      mr.start();
      btn.textContent = '⏹ 녹음 멈추기';
      btn.classList.add('is-rec');
      setRecMsg('녹음 중… 다 말하면 멈춰 주세요! 🎙️');
    } catch (err) {
      recState.recording = false;
      setRecMsg('마이크를 켤 수 없어요. 괜찮아요 — 크게 소리 내어 말해보세요! 🐉');
    }
  }
  function handleRecCheer() {
    const p = D.TALK.praises[rand(D.TALK.praises.length)];
    setRecMsg('🐉 ' + p.en + ' ' + p.ko);
    sfx.cheer();
    burstConfetti($('recCheerBtn'), 26);
    mascotReact('cheer');
    speak(p.en, 0.95);
  }
  function handleRecClear() {
    const audio = $('recAudio'), b = $('recBtn'), cheer = $('recCheerBtn'), clearBtn = $('recClearBtn');
    disposeRecorder();
    if (audio) { audio.removeAttribute('src'); audio.hidden = true; try { audio.load(); } catch (e) { /* ignore */ } }
    if (b) { b.textContent = '🎙️ 녹음 시작'; b.classList.remove('is-rec'); }
    if (cheer) cheer.hidden = true;
    if (clearBtn) clearBtn.hidden = true;
    setRecMsg('');
  }

  /* ------------------------------------------------------------------ *
   * TAB 2 — 인우의 원서 책장
   * ------------------------------------------------------------------ */
  function groupOf(id) { return D.BOOK_GROUPS.find((g) => g.id === id); }

  function renderBookFilters() {
    const host = $('bookFilters');
    if (!host) return;
    const count = {
      all: D.BOOKS.length,
      solo: D.BOOKS.filter((b) => b.group === 'solo').length,
      together: D.BOOKS.filter((b) => b.group === 'together').length,
      tutor: D.BOOKS.filter((b) => b.group === 'tutor').length,
      saved: state.books.length
    };
    const pills = [{ id: 'all', emoji: '📚', label: '전체' }].concat(
      D.BOOK_GROUPS.map((g) => ({ id: g.id, emoji: g.emoji, label: g.label + ' (' + g.range + ')' })),
      [{ id: 'saved', emoji: '⭐', label: '내가 고른 책' }]
    );
    host.innerHTML = pills.map((p) => {
      const on = state.bookFilter === p.id;
      return '<button type="button" class="pill ' + (on ? 'is-active' : '') + '" data-filter="' + p.id + '" aria-pressed="' + on + '">' +
        p.emoji + ' ' + esc(p.label) + ' <span class="cnt">' + count[p.id] + '</span></button>';
    }).join('');
  }

  function renderBooks() {
    const host = $('bookGrid');
    if (!host) return;
    let list = D.BOOKS;
    if (state.bookFilter === 'saved') list = D.BOOKS.filter((b) => state.books.indexOf(b.id) !== -1);
    else if (state.bookFilter !== 'all') list = D.BOOKS.filter((b) => b.group === state.bookFilter);

    if (!list.length) {
      host.innerHTML = '<div class="empty-note"><span class="big">⭐</span>아직 고른 책이 없어요.<br>마음에 드는 책의 <b>☆ 내가 골랐어!</b> 버튼을 눌러 보세요.</div>';
      return;
    }
    host.innerHTML = list.map((b) => {
      const g = groupOf(b.group);
      const saved = state.books.indexOf(b.id) !== -1;
      return '<article class="book-card ' + (saved ? 'is-saved' : '') + '" data-bookcard="' + b.id + '">' +
        '<div class="book-cover" style="background:linear-gradient(140deg,' + b.c1 + ',' + b.c2 + ');">' +
          '<span class="bc-emoji" aria-hidden="true">' + b.emoji + '</span>' +
          '<span class="book-ar">' + esc(b.ar) + '</span>' +
        '</div>' +
        '<h3 class="book-title" lang="en">' + esc(b.title) + '</h3>' +
        '<p class="book-author">' + esc(b.author) + ' · ' + g.emoji + ' ' + esc(g.label) + '</p>' +
        '<div class="book-meta"><span class="tag ar">' + esc(b.ar) + '</span>' + (b.note ? '<span class="tag">' + esc(b.note) + '</span>' : '') + '</div>' +
        '<p class="book-pitch">' + esc(b.pitch) + '</p>' +
        '<div class="book-qblock">' +
          '<span class="bq-title">💬 Ask each other</span>' +
          b.qs.map((q, qi) =>
            '<button type="button" class="book-q" data-book="' + b.id + '" data-q="' + qi + '">' +
              '<span class="bq-ico" aria-hidden="true">🔊</span>' +
              '<span><span lang="en">' + esc(q.en) + '</span><span class="bq-ko">' + esc(q.ko) + '</span></span>' +
            '</button>'
          ).join('') +
        '</div>' +
        '<button type="button" class="bookmark-btn ' + (saved ? 'is-on' : '') + '" data-bookmark="' + b.id + '" aria-pressed="' + saved + '">' +
          (saved ? '⭐ 내가 골랐어!' : '☆ 내가 골랐어!') +
        '</button>' +
      '</article>';
    }).join('');
  }

  function toggleBookmark(id, anchor) {
    const i = state.books.indexOf(id);
    let saved;
    if (i === -1) { state.books.push(id); saved = true; } else { state.books.splice(i, 1); saved = false; }
    STORE.set('books', state.books);
    renderBookFilters();
    renderBooks();
    if (saved) {
      sfx.sticker();
      burstConfetti(anchor, 24);
      mascotReact('happy');
      checkBadges(anchor);
    } else {
      sfx.flip();
    }
    showToast(saved ? '⭐ 책장에 표시했어요! 인우가 고른 책이에요.' : '☆ 표시를 지웠어요. 언제든 다시 골라도 돼요!');
  }

  /* ------------------------------------------------------------------ *
   * TAB 3 — 역할극 & 질문 게임
   * ------------------------------------------------------------------ */
  function renderTalk() {
    const roleHost = $('roleOpts'), sitHost = $('sitOpts'), starterHost = $('starterOpts');
    if (!roleHost || !sitHost || !starterHost) return;

    roleHost.innerHTML = D.TALK.roles.map((r, i) =>
      '<button type="button" class="opt-btn ' + (state.talk.role === i ? 'is-active' : '') + '" data-role="' + i + '" aria-pressed="' + (state.talk.role === i) + '">' +
        '<span class="ob-emoji" aria-hidden="true">' + r.emoji + '</span>' +
        '<span><span lang="en">' + esc(r.line) + '</span><span class="ob-ko">' + esc(r.name) + ' · ' + esc(r.ko) + '</span></span>' +
      '</button>'
    ).join('');

    sitHost.innerHTML = D.TALK.situations.map((s, i) =>
      '<button type="button" class="opt-btn ' + (state.talk.sit === i ? 'is-active' : '') + '" data-sit="' + i + '" aria-pressed="' + (state.talk.sit === i) + '">' +
        '<span class="ob-emoji" aria-hidden="true">' + s.emoji + '</span>' +
        '<span><span lang="en">' + esc(s.name) + '</span><span class="ob-ko">' + esc(s.ko) + '</span></span>' +
      '</button>'
    ).join('');

    starterHost.innerHTML = D.TALK.starters.map((t, i) =>
      '<button type="button" class="opt-btn ' + (state.talk.starter === i ? 'is-active' : '') + '" data-starter="' + i + '" aria-pressed="' + (state.talk.starter === i) + '">' +
        '<span class="ob-emoji" aria-hidden="true">💬</span>' +
        '<span><span lang="en">' + esc(t.text) + '</span><span class="ob-ko">' + esc(t.ko) + '</span></span>' +
      '</button>'
    ).join('');

    renderMission();
  }

  function renderMission() {
    const host = $('missionResult');
    if (!host) return;
    const r = D.TALK.roles[state.talk.role];
    const s = D.TALK.situations[state.talk.sit];
    const t = D.TALK.starters[state.talk.starter];
    host.innerHTML =
      '<span class="mr-kicker">🎬 Today\'s Role-Play Mission</span>' +
      '<div class="mission-lines">' +
        '<div class="mission-line"><span class="ml-tag">Role</span><span class="ml-en" lang="en">' + r.emoji + ' ' + esc(r.name) + ' · ' + esc(r.line) + '</span><span class="ml-ko">' + esc(r.ko) + '</span><button type="button" class="ml-read" data-talk-read="role" aria-label="역할 문장 듣기">🔊</button></div>' +
        '<div class="mission-line"><span class="ml-tag">Situation</span><span class="ml-en" lang="en">' + s.emoji + ' ' + esc(s.name) + '</span><span class="ml-ko">' + esc(s.ko) + '</span><button type="button" class="ml-read" data-talk-read="sit" aria-label="상황 듣기">🔊</button></div>' +
        '<div class="mission-line"><span class="ml-tag">Start</span><span class="ml-en" lang="en">💬 ' + esc(t.text) + '</span><span class="ml-ko">' + esc(t.ko) + '</span><button type="button" class="ml-read" data-talk-read="starter" aria-label="첫 문장 듣기">🔊</button></div>' +
      '</div>' +
      '<div class="mission-actions">' +
        '<button type="button" class="btn btn-gold" data-talk-read="all">🔊 미션 전체 듣기</button>' +
        '<button type="button" class="btn btn-soft btn-sm" id="shuffleMissionBtn">🎲 섞어서 뽑기</button>' +
        '<button type="button" class="btn btn-teal btn-sm" id="spokeBtn">🎉 말해봤어요! 칭찬 받기</button>' +
      '</div>';
  }

  function talkRead(which, btn) {
    const r = D.TALK.roles[state.talk.role];
    const s = D.TALK.situations[state.talk.sit];
    const t = D.TALK.starters[state.talk.starter];
    let text = '';
    if (which === 'role') text = r.line;
    else if (which === 'sit') text = s.name;
    else if (which === 'starter') text = t.text.replace(/\.\.\./g, 'something');
    else text = r.line + ' … ' + s.name + ' … ' + t.text.replace(/\.\.\./g, 'something');
    speakWithToast(text, 0.92, btn);
  }

  function showCheer(hostId, amount) {
    const host = $(hostId);
    if (!host) return;
    const p = D.TALK.praises[rand(D.TALK.praises.length)];
    host.innerHTML =
      '<span class="cb-emoji" aria-hidden="true">🐉</span>' +
      '<div><span class="lv-pop">+' + amount + ' Dragon LV</span>' +
      '<p class="cb-en" lang="en">' + esc(p.en) + '</p>' +
      '<p class="cb-ko">' + esc(p.ko) + '</p></div>';
    host.hidden = false;
    addLv(amount, host);
    speak(p.en, 0.95);
  }

  function renderQuestions() {
    const pills = $('qmWordPills'), card = $('qmCard');
    if (!pills || !card) return;
    pills.innerHTML = D.TALK.questionWords.map((w) => {
      const on = state.qm.word === w.id;
      return '<button type="button" class="pill ' + (on ? 'is-active' : '') + '" data-qword="' + w.id + '" aria-pressed="' + on + '">' +
        w.emoji + ' ' + esc(w.label) + ' <small>' + esc(w.ko) + '</small></button>';
    }).join('');
    const word = D.TALK.questionWords.find((w) => w.id === state.qm.word) || D.TALK.questionWords[0];
    state.qm.idx = ((state.qm.idx % word.qs.length) + word.qs.length) % word.qs.length;
    const q = word.qs[state.qm.idx];
    const askLabel = state.qm.who === 'mom' ? 'Ask Mom' : 'Ask Tutor';
    card.innerHTML =
      '<div class="qm-who">' +
        '<span>누구에게 물어볼까요?</span>' +
        '<button type="button" class="pill ' + (state.qm.who === 'mom' ? 'is-active' : '') + '" data-qwho="mom" aria-pressed="' + (state.qm.who === 'mom') + '">👩 엄마에게</button>' +
        '<button type="button" class="pill ' + (state.qm.who === 'tutor' ? 'is-active' : '') + '" data-qwho="tutor" aria-pressed="' + (state.qm.who === 'tutor') + '">🧑‍🏫 튜터에게</button>' +
      '</div>' +
      '<p class="qm-question"><span class="qm-ask">' + askLabel + '</span><span lang="en">' + esc(q.en) + '</span></p>' +
      '<p class="qm-ko">' + esc(q.ko) + '</p>' +
      '<div class="qm-actions">' +
        '<button type="button" class="btn btn-teal btn-sm" data-qm-read="1">🔊 질문 듣기</button>' +
        '<button type="button" class="btn btn-soft btn-sm" id="qmNextBtn">🔀 다른 질문</button>' +
        '<button type="button" class="btn btn-gold btn-sm" id="qmSuccessBtn">🎉 질문 성공! 칭찬 받기</button>' +
      '</div>';
    card.dataset.qtext = q.en;
  }

  /* ------------------------------------------------------------------ *
   * TAB 4 — 30분 수업 루틴
   * ------------------------------------------------------------------ */
  function renderRoutineActs() {
    const host = $('routineActs');
    if (!host) return;
    host.innerHTML = D.ROUTINE.acts.map((a) =>
      '<article class="act-card" data-act="' + a.id + '">' +
        '<div class="ac-top"><span class="ac-emoji" aria-hidden="true">' + a.emoji + '</span><span class="ac-range">' + esc(a.range) + '</span></div>' +
        '<h3 class="ac-title">' + esc(a.title) + ' <span class="ac-mins">· ' + a.mins + '분</span></h3>' +
        '<p class="ac-ko">' + esc(a.ko) + '</p>' +
        '<ul class="ac-lines">' + a.lines.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul>' +
      '</article>'
    ).join('');
  }

  const timer = { elapsed: 0, running: false, id: null };
  function fmtTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function actAt(sec) {
    const mins = sec / 60;
    for (let i = 0; i < D.ROUTINE.acts.length; i++) {
      const a = D.ROUTINE.acts[i];
      if (mins < a.end) return a;
    }
    return null;
  }
  function buildSegBar() {
    const bar = $('segBar'), labels = $('segLabels');
    if (!bar || !labels) return;
    bar.innerHTML = D.ROUTINE.acts.map((a) =>
      '<div class="seg" data-seg="' + a.id + '" style="flex:' + a.mins + ' 1 0;"><span></span></div>'
    ).join('');
    labels.innerHTML = D.ROUTINE.acts.map((a) =>
      '<span style="flex:' + a.mins + ' 1 0;">' + esc(a.title) + '</span>'
    ).join('');
  }
  function renderTimerUI() {
    const clock = $('timerClock'), actEl = $('timerAct');
    const startBtn = $('timerStartBtn'), pauseBtn = $('timerPauseBtn');
    if (!clock || !actEl) return;
    clock.textContent = fmtTime(timer.elapsed);
    clock.classList.toggle('is-running', timer.running);
    const cur = actAt(timer.elapsed);
    if (cur) {
      actEl.textContent = cur.emoji + ' ' + cur.range + ' ' + cur.title + (timer.elapsed === 0 ? ' · 준비됐나요?' : ' 진행 중');
    } else {
      actEl.textContent = '🌈 30분이 지났어요 — 오늘도 충분해요! 자유롭게 마무리해요.';
    }
    D.ROUTINE.acts.forEach((a) => {
      const seg = document.querySelector('#segBar .seg[data-seg="' + a.id + '"]');
      if (seg) {
        const isNow = !!cur && cur.id === a.id;
        seg.classList.toggle('is-now', isNow);
        const fill = clamp((timer.elapsed - a.start * 60) / ((a.end - a.start) * 60), 0, 1);
        const span = seg.querySelector('span');
        if (span) span.style.width = (fill * 100).toFixed(1) + '%';
      }
      const card = document.querySelector('#routineActs .act-card[data-act="' + a.id + '"]');
      if (card) card.classList.toggle('is-now', !!cur && cur.id === a.id);
    });
    if (startBtn) {
      startBtn.disabled = timer.running;
      startBtn.textContent = timer.running ? '▶ 진행 중…' : (timer.elapsed > 0 ? '▶ 계속하기' : '▶ 타이머 시작');
    }
    if (pauseBtn) pauseBtn.disabled = !timer.running;
  }
  function timerStart() {
    if (timer.running) return;
    sfx.flip();
    timer.running = true;
    clearInterval(timer.id);
    timer.id = setInterval(() => {
      timer.elapsed += 1;
      renderTimerUI();
    }, 1000);
    renderTimerUI();
  }
  function timerPause() {
    timer.running = false;
    clearInterval(timer.id);
    renderTimerUI();
  }
  function timerReset() {
    timer.running = false;
    clearInterval(timer.id);
    timer.elapsed = 0;
    renderTimerUI();
  }

  /* 5-second wait helper */
  let waitId = null, waitBusy = false;
  function renderWaitPhrases() {
    const host = $('waitPhrases');
    if (!host || host.dataset.ready === '1') return;
    host.dataset.ready = '1';
    host.innerHTML = '<p style="margin:0 0 2px;font-size:.84rem;font-weight:800;color:var(--forest);">좋아요! 이제 이렇게 말해보세요:</p>' +
      D.ROUTINE.waitPhrases.map((p, i) =>
        '<div class="wait-phrase-row"><span class="wp-en" lang="en">' + esc(p) + '</span>' +
        '<button type="button" class="wp-read" data-wait-read="' + i + '">🔊 듣기</button></div>'
      ).join('');
  }
  function startWait() {
    if (waitBusy) return;
    const circle = $('waitCircle'), btn = $('waitBtn'), phrases = $('waitPhrases');
    if (!circle || !btn) return;
    waitBusy = true;
    circle.classList.add('is-ticking');
    btn.disabled = true;
    btn.textContent = '🤫 기다려 주세요…';
    if (phrases) phrases.hidden = true;
    let n = 5;
    circle.textContent = String(n);
    clearInterval(waitId);
    waitId = setInterval(() => {
      n -= 1;
      if (n > 0) {
        circle.textContent = String(n);
      } else {
        clearInterval(waitId);
        waitBusy = false;
        circle.classList.remove('is-ticking');
        circle.textContent = '😊';
        btn.disabled = false;
        btn.textContent = '🤫 다시 5초 세기';
        renderWaitPhrases();
        if (phrases) phrases.hidden = false;
        sfx.chime();
        burstConfetti(circle, 12);
        showToast('5초가 지났어요! 이제 아이의 대답을 기다려 주세요 😊');
      }
    }, 1000);
  }

  /* Praise stickers */
  function renderStickers() {
    const grid = $('stickerGrid'), countEl = $('stickerCount'), customHost = $('customStickers');
    if (!grid) return;
    const onCount = D.ROUTINE.stickers.filter((s) => state.praise.indexOf(s.id) !== -1).length;
    if (countEl) countEl.textContent = onCount + ' / ' + D.ROUTINE.stickers.length;
    grid.innerHTML = D.ROUTINE.stickers.map((s) => {
      const on = state.praise.indexOf(s.id) !== -1;
      return '<button type="button" class="sticker ' + (on ? 'is-on' : '') + '" data-sticker="' + s.id + '" aria-pressed="' + on + '">' +
        '<span class="st-emoji" aria-hidden="true">' + s.emoji + '</span>' +
        '<span class="st-text"><span class="st-en" lang="en">' + esc(s.en) + '</span><span class="st-ko">' + esc(s.ko) + '</span>' +
        '<span class="st-check">' + (on ? '⭐ 칭찬 스티커 붙임!' : '눌러서 붙이기') + '</span></span>' +
      '</button>';
    }).join('');
    if (customHost) {
      customHost.innerHTML = state.praiseCustom.map((c) =>
        '<span class="custom-sticker">⭐ <span lang="en">' + esc(c.text) + '</span> <button type="button" data-custom-del="' + esc(c.id) + '" aria-label="이 칭찬 스티커 지우기">×</button></span>'
      ).join('');
    }
  }
  function toggleSticker(id, anchor) {
    const i = state.praise.indexOf(id);
    if (i === -1) {
      state.praise.push(id);
      STORE.set('praise', state.praise);
      renderStickers();
      sfx.sticker();
      burstConfetti(anchor, 26);
      mascotReact('happy');
      showToast('🌟 칭찬 스티커를 붙였어요! 인우야 정말 멋졌어!');
    } else {
      state.praise.splice(i, 1);
      STORE.set('praise', state.praise);
      renderStickers();
      sfx.flip();
    }
  }
  function addCustomSticker() {
    const input = $('customStickerInput');
    if (!input) return;
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    state.praiseCustom.push({ id: 'c' + Date.now(), text: text });
    STORE.set('praiseCustom', state.praiseCustom);
    input.value = '';
    renderStickers();
    sfx.sticker();
    burstConfetti($('customStickerAdd'), 26);
    mascotReact('happy');
    showToast('🌟 오늘만의 칭찬 스티커를 만들었어요!');
  }

  /* ------------------------------------------------------------------ *
   * TAB 5 — 부모·튜터 가이드
   * ------------------------------------------------------------------ */
  function renderGuide() {
    const preview = $('briefPreview');
    if (preview) preview.textContent = D.TUTOR_BRIEF;

    const steps = $('audiobookSteps');
    if (steps) {
      steps.innerHTML = D.AUDIOBOOK_ROUTINE.steps.map((s, i) =>
        '<li><span class="rs-n">' + (i + 1) + '</span><span>' + esc(s) + '</span></li>'
      ).join('');
    }
    const rules = $('audiobookRules');
    if (rules) rules.innerHTML = D.AUDIOBOOK_ROUTINE.rules.map((r) => '<span>' + esc(r) + '</span>').join('');
    const apps = $('audiobookApps');
    if (apps) apps.textContent = D.AUDIOBOOK_ROUTINE.apps;

    const platforms = $('platformList');
    if (platforms) {
      platforms.innerHTML = D.PLATFORMS.map((p) =>
        '<article class="plat ' + (p.recommend ? 'is-recommend' : '') + '">' +
          '<div class="plat-head">' +
            '<h4 class="plat-name">' + esc(p.name) + ' <span class="plat-en">' + esc(p.en) + '</span></h4>' +
            '<span class="plat-stars" aria-label="별점 5점 만점에 ' + p.stars + '점">' + '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars) + '</span>' +
            '<span class="plat-badge tone-' + p.badgeTone + '">' + esc(p.badge) + '</span>' +
          '</div>' +
          '<dl class="plat-specs">' + p.specs.map((sp) => '<dt>' + esc(sp.k) + '</dt><dd>' + esc(sp.v) + '</dd>').join('') + '</dl>' +
          '<p class="plat-fit">🐉 인우 적합도: ' + esc(p.fit) + '</p>' +
        '</article>'
      ).join('');
    }
    const reasons = $('reasonsList');
    if (reasons) reasons.innerHTML = D.RECOMMEND_REASONS.map((r) => '<li>' + esc(r) + '</li>').join('');
    const tips = $('paymentTips');
    if (tips) tips.textContent = D.PAYMENT_TIPS;
    const checklist = $('firstLessonChecklist');
    if (checklist) {
      checklist.innerHTML = D.FIRST_LESSON_CHECKLIST.map((c, i) =>
        '<li><input type="checkbox" id="flc' + i + '"><label for="flc' + i + '">' + esc(c) + '</label></li>'
      ).join('');
    }
  }

  async function copyText(text, okMsg) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (e) { ok = false; }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.left = '0';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) { ok = false; }
    }
    showToast(ok ? okMsg : '복사가 안 됐어요. 미리보기를 펼쳐 길게 눌러 복사해 주세요.');
    return ok;
  }

  /* ------------------------------------------------------------------ *
   * Event wiring
   * ------------------------------------------------------------------ */
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab').forEach((btn) => {
      btn.addEventListener('click', () => setTab(btn.dataset.tab));
      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const tabs = Array.from(document.querySelectorAll('.tab'));
        const idx = tabs.indexOf(btn);
        const next = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].focus();
        setTab(tabs[next].dataset.tab);
      });
    });
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '');
      if (TAB_IDS.indexOf(h) !== -1 && h !== state.tab) setTab(h, { silent: true });
    });

    // Story picker
    const picker = $('storyPicker');
    if (picker) {
      picker.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-story]');
        if (!btn) return;
        const i = Number(btn.dataset.story);
        if (!Number.isFinite(i) || !D.STORIES[i]) return;
        state.storyIdx = i;
        state.sceneIdx = 0;
        stopSpeech();
        renderStoryPicker();
        renderStage();
        const stage = $('stage');
        if (stage) {
          try { stage.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (err) { /* ignore */ }
        }
      });
    }

    // Stage (delegated)
    const stage = $('stage');
    if (stage) {
      stage.addEventListener('click', (e) => {
        const sc = currentStory().scenes[state.sceneIdx];

        const readBtn = e.target.closest('[data-read]');
        if (readBtn) {
          const kind = readBtn.dataset.read;
          if (kind === 'normal') {
            if (speakWithToast(sc.text, 0.95, readBtn)) showReadState('🔊 읽어주는 중… (0.95×)');
          } else if (kind === 'slow') {
            if (speakWithToast(sc.text, 0.78, readBtn)) showReadState('🐢 천천히 읽어주는 중… (0.78×)');
          } else if (kind === 'replay') {
            const last = state.lastRead || { text: sc.text, rate: 0.95 };
            if (speakWithToast(last.text, last.rate, readBtn)) showReadState('🔁 다시 읽어주는 중…');
          } else if (kind === 'question') {
            if (speakWithToast(sc.question, 0.9, readBtn)) showReadState('🔊 질문을 읽어주는 중…');
          }
          return;
        }

        const sceneBtn = e.target.closest('[data-scene]');
        if (sceneBtn) {
          const i = Number(sceneBtn.dataset.scene);
          if (i === state.sceneIdx) return;
          state.sceneIdx = i;
          stopSpeech();
          renderStage();
          return;
        }

        const choiceBtn = e.target.closest('[data-choice]');
        if (choiceBtn) {
          pickChoice(Number(choiceBtn.dataset.choice));
          return;
        }

        const wordBtn = e.target.closest('[data-word]');
        if (wordBtn) {
          pickWord(Number(wordBtn.dataset.word));
          return;
        }

        if (e.target.closest('[data-recast-read]')) {
          const r = $('recast');
          speakWithToast(r && r.dataset.recastText ? r.dataset.recastText : '', 0.95, e.target.closest('[data-recast-read]'));
          return;
        }

        if (e.target.closest('[data-next]')) {
          goNext();
          return;
        }

        if (e.target.closest('#recBtn')) { handleRecClick(); return; }
        if (e.target.closest('#recCheerBtn')) { handleRecCheer(); return; }
        if (e.target.closest('#recClearBtn')) { handleRecClear(); return; }
      });
    }

    // Books
    const filters = $('bookFilters');
    if (filters) {
      filters.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        state.bookFilter = btn.dataset.filter;
        renderBookFilters();
        renderBooks();
      });
    }
    const grid = $('bookGrid');
    if (grid) {
      grid.addEventListener('click', (e) => {
        const bm = e.target.closest('[data-bookmark]');
        if (bm) { toggleBookmark(bm.dataset.bookmark, bm); return; }
        const qBtn = e.target.closest('[data-book]');
        if (qBtn) {
          const b = D.BOOKS.find((x) => x.id === qBtn.dataset.book);
          const q = b && b.qs[Number(qBtn.dataset.q)];
          if (q) speakWithToast(q.en, 0.92, qBtn);
        }
      });
    }

    // Talk
    const roleHost = $('roleOpts'), sitHost = $('sitOpts'), starterHost = $('starterOpts'), mission = $('missionResult');
    if (roleHost) roleHost.addEventListener('click', (e) => {
      const b = e.target.closest('[data-role]');
      if (!b) return;
      state.talk.role = Number(b.dataset.role);
      const cheer = $('roleCheer'); if (cheer) cheer.hidden = true;
      renderTalk();
    });
    if (sitHost) sitHost.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sit]');
      if (!b) return;
      state.talk.sit = Number(b.dataset.sit);
      const cheer = $('roleCheer'); if (cheer) cheer.hidden = true;
      renderTalk();
    });
    if (starterHost) starterHost.addEventListener('click', (e) => {
      const b = e.target.closest('[data-starter]');
      if (!b) return;
      state.talk.starter = Number(b.dataset.starter);
      const cheer = $('roleCheer'); if (cheer) cheer.hidden = true;
      renderTalk();
    });
    if (mission) mission.addEventListener('click', (e) => {
      const rd = e.target.closest('[data-talk-read]');
      if (rd) { talkRead(rd.dataset.talkRead, rd); return; }
      if (e.target.closest('#shuffleMissionBtn')) {
        state.talk.role = rand(D.TALK.roles.length);
        state.talk.sit = rand(D.TALK.situations.length);
        state.talk.starter = rand(D.TALK.starters.length);
        const cheer = $('roleCheer'); if (cheer) cheer.hidden = true;
        renderTalk();
        sfx.flip();
        showToast('🎲 새로운 미션을 뽑았어요!');
        return;
      }
      if (e.target.closest('#spokeBtn')) {
        state.stats.spoke += 1;
        saveStats();
        sfx.pop();
        showCheer('roleCheer', 50);
      }
    });

    const qmPills = $('qmWordPills'), qmCard = $('qmCard');
    if (qmPills) qmPills.addEventListener('click', (e) => {
      const b = e.target.closest('[data-qword]');
      if (!b) return;
      state.qm.word = b.dataset.qword;
      state.qm.idx = 0;
      const cheer = $('qmCheer'); if (cheer) cheer.hidden = true;
      renderQuestions();
    });
    if (qmCard) qmCard.addEventListener('click', (e) => {
      const who = e.target.closest('[data-qwho]');
      if (who) {
        state.qm.who = who.dataset.qwho;
        renderQuestions();
        return;
      }
      if (e.target.closest('[data-qm-read]')) {
        speakWithToast(qmCard.dataset.qtext || '', 0.92, e.target.closest('[data-qm-read]'));
        return;
      }
      if (e.target.closest('#qmNextBtn')) {
        state.qm.idx += 1;
        renderQuestions();
        sfx.flip();
        return;
      }
      if (e.target.closest('#qmSuccessBtn')) {
        state.stats.asked += 1;
        saveStats();
        sfx.pop();
        showCheer('qmCheer', 50);
      }
    });

    // Routine timer
    const startBtn = $('timerStartBtn'), pauseBtn = $('timerPauseBtn'), resetBtn = $('timerResetBtn');
    if (startBtn) startBtn.addEventListener('click', timerStart);
    if (pauseBtn) pauseBtn.addEventListener('click', timerPause);
    if (resetBtn) resetBtn.addEventListener('click', timerReset);

    // Wait helper
    const waitBtn = $('waitBtn');
    if (waitBtn) waitBtn.addEventListener('click', startWait);
    const waitPhrases = $('waitPhrases');
    if (waitPhrases) waitPhrases.addEventListener('click', (e) => {
      const b = e.target.closest('[data-wait-read]');
      if (!b) return;
      const i = Number(b.dataset.waitRead);
      const p = D.ROUTINE.waitPhrases[i];
      if (p) speakWithToast(p.replace(/^"|"$/g, ''), 0.92, b);
    });

    // Stickers
    const stickerGrid = $('stickerGrid');
    if (stickerGrid) stickerGrid.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sticker]');
      if (b) toggleSticker(b.dataset.sticker, b);
    });
    const addBtn = $('customStickerAdd'), input = $('customStickerInput');
    if (addBtn) addBtn.addEventListener('click', addCustomSticker);
    if (input) input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addCustomSticker(); } });
    const customHost = $('customStickers');
    if (customHost) customHost.addEventListener('click', (e) => {
      const b = e.target.closest('[data-custom-del]');
      if (!b) return;
      state.praiseCustom = state.praiseCustom.filter((c) => c.id !== b.dataset.customDel);
      STORE.set('praiseCustom', state.praiseCustom);
      renderStickers();
    });

    // Guide copy buttons
    const copyBrief = $('copyBriefBtn'), copyMsg = $('copyMessageBtn');
    if (copyBrief) copyBrief.addEventListener('click', async () => {
      const ok = await copyText(D.TUTOR_BRIEF, '📋 Tutor Brief를 복사했어요! 튜터에게 붙여넣어 보내세요.');
      if (ok) {
        copyBrief.textContent = '✅ 복사했어요!';
        setTimeout(() => { copyBrief.textContent = '📋 Copy Tutor Brief (English)'; }, 2400);
      }
    });
    if (copyMsg) copyMsg.addEventListener('click', async () => {
      const ok = await copyText(D.INTRO_MESSAGE, '💬 인우 소개 메시지를 복사했어요! 첫 메시지에 붙여넣어 보내세요.');
      if (ok) {
        copyMsg.textContent = '✅ 복사했어요!';
        setTimeout(() => { copyMsg.textContent = '💬 인사 메시지만 복사'; }, 2400);
      }
    });

    // Badge drawer + sound toggle
    const badgeBtn = $('badgeBtn'), badgeClose = $('badgeCloseBtn'), badgeBackdrop = $('badgeBackdrop'), sfxBtn = $('sfxToggle');
    if (badgeBtn) badgeBtn.addEventListener('click', openBadgeDrawer);
    if (badgeClose) badgeClose.addEventListener('click', closeBadgeDrawer);
    if (badgeBackdrop) badgeBackdrop.addEventListener('click', closeBadgeDrawer);
    if (sfxBtn) sfxBtn.addEventListener('click', () => {
      const nowMuted = sfx.toggle();
      renderSfxToggle();
      if (!nowMuted) sfx.flip();
      showToast(nowMuted ? '효과음을 껐어요 🔇 언제든 다시 켤 수 있어요.' : '효과음을 켰어요 🔊');
    });

    // Celebration
    const celBtn = $('celebrateBtn'), cel = $('celebrate');
    if (celBtn) celBtn.addEventListener('click', closeCelebrate);
    if (cel) cel.addEventListener('click', (e) => { if (e.target === cel) closeCelebrate(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (cel && !cel.hidden) closeCelebrate();
        if (badgeDrawerOpen) closeBadgeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * Init
   * ------------------------------------------------------------------ */
  function init() {
    renderLv();
    renderSfxToggle();
    renderStoryPicker();
    renderStage();
    renderBookFilters();
    renderBooks();
    renderTalk();
    renderQuestions();
    renderRoutineActs();
    buildSegBar();
    renderTimerUI();
    renderWaitPhrases();
    renderStickers();
    renderGuide();
    syncBadgesSilently();
    renderBadgeDrawer();
    bindEvents();

    const h = window.location.hash.replace('#', '');
    if (TAB_IDS.indexOf(h) !== -1 && h !== 'adventure') setTab(h, { silent: true });
    else setTab('adventure', { silent: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
