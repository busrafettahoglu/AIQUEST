/* AI Quest — app shell: routing, gamification state, views. No dependencies. */
(function () {
  'use strict';

  const { MODULES, GLOSSARY } = window.AIQ_DATA;
  const WIDGETS = window.AIQ_WIDGETS;

  /* ============================== Helpers ============================== */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = $('#app');

  const XP_LESSON = 50, XP_ACTIVITY = 20, XP_PER_QUIZ_POINT = 20, PASS_SCORE = 3;
  const LEVELS = [
    { xp: 0, name: 'Curious Bot' },
    { xp: 100, name: 'Data Detective' },
    { xp: 250, name: 'Prompt Apprentice' },
    { xp: 450, name: 'Neural Navigator' },
    { xp: 700, name: 'Model Whisperer' },
    { xp: 1000, name: 'AI Sage' }
  ];
  const allLessons = MODULES.flatMap((m) => m.lessons.map((l) => ({ ...l, mod: m })));
  const findLesson = (id) => allLessons.find((l) => l.id === id);
  const findModule = (id) => MODULES.find((m) => m.id === id);
  const MAX_XP = allLessons.length * (XP_LESSON + XP_ACTIVITY) + MODULES.length * MODULES[0].quiz.length * XP_PER_QUIZ_POINT;

  /* ============================== State ============================== */
  const KEY = 'ai-quest-v1';
  const mem = {};
  const store = {
    get() { try { return localStorage.getItem(KEY); } catch (_) { return mem[KEY] || null; } },
    set(v) { try { localStorage.setItem(KEY, v); } catch (_) { mem[KEY] = v; } },
    clear() { try { localStorage.removeItem(KEY); } catch (_) { /* ignore */ } delete mem[KEY]; }
  };
  const fresh = () => ({ name: '', xp: 0, lessons: {}, acts: {}, quiz: {}, badges: {}, flags: {}, log: [], streak: { count: 0, last: '' }, best: 0, theme: '' });
  let S;
  try { S = Object.assign(fresh(), JSON.parse(store.get() || '{}')); } catch (_) { S = fresh(); }
  const save = () => store.set(JSON.stringify(S));

  const dayStr = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  (function touchStreak() {
    const today = dayStr(new Date());
    if (S.streak.last === today) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    S.streak.count = S.streak.last === dayStr(y) ? S.streak.count + 1 : 1;
    S.streak.last = today;
    S.best = Math.max(S.best, S.streak.count);
    save();
  })();

  const levelOf = (xp) => { let i = 0; LEVELS.forEach((l, k) => { if (xp >= l.xp) i = k; }); return i; };
  const lessonsDone = (m) => m.lessons.filter((l) => S.lessons[l.id]).length;
  const quizBest = (m) => (S.quiz[m.id] ? S.quiz[m.id].best : -1);
  const quizPassed = (m) => quizBest(m) >= PASS_SCORE;
  const moduleDone = (m) => lessonsDone(m) === m.lessons.length && quizPassed(m);
  const totalSteps = allLessons.length + MODULES.length;
  const stepsDone = () => allLessons.filter((l) => S.lessons[l.id]).length + MODULES.filter(quizPassed).length;
  const pctDone = () => Math.round((stepsDone() / totalSteps) * 100);
  const allDone = () => stepsDone() === totalSteps;

  /* ============================== Badges ============================== */
  const BADGES = [
    { id: 'first', icon: '⚡', name: 'First Spark', desc: 'Complete your first lesson.', test: () => allLessons.some((l) => S.lessons[l.id]) },
    { id: 'found', icon: '🧠', name: 'Foundations Pro', desc: 'Finish every AI Foundations lesson.', test: () => lessonsDone(findModule('foundations')) === 4 },
    { id: 'tools', icon: '🛠️', name: 'Tool Master', desc: 'Finish every AI Tools lesson.', test: () => lessonsDone(findModule('tools')) === 4 },
    { id: 'ethics', icon: '🛡️', name: 'Ethics Guardian', desc: 'Finish every Ethical AI lesson.', test: () => lessonsDone(findModule('ethics')) === 4 },
    { id: 'prompt', icon: '✍️', name: 'Prompt Pro', desc: 'Write a perfect 5/5 prompt in the Prompt Lab.', test: () => !!S.flags.promptpro5 },
    { id: 'bias', icon: '⚖️', name: 'Bias Buster', desc: 'Balance the data to close the fairness gap.', test: () => !!S.acts['ethics-2'] },
    { id: 'perfect', icon: '🎯', name: 'Perfect Score', desc: 'Get 5/5 on any module quiz.', test: () => MODULES.some((m) => quizBest(m) === m.quiz.length) },
    { id: 'quizzes', icon: '🏆', name: 'Quiz Champion', desc: 'Pass all three module quizzes.', test: () => MODULES.every(quizPassed) },
    { id: 'streak', icon: '🔥', name: 'On a Roll', desc: 'Learn 3 days in a row.', test: () => S.best >= 3 },
    { id: 'rising', icon: '⭐', name: 'Rising Star', desc: 'Reach Level 4.', test: () => levelOf(S.xp) >= 3 },
    { id: 'grad', icon: '🎓', name: 'AI Graduate', desc: 'Complete every lesson and pass every quiz.', test: () => allDone() }
  ];

  function stepsLeft(b) {
    const found = lessonsDone(findModule('foundations'));
    const tools = lessonsDone(findModule('tools'));
    const ethics = lessonsDone(findModule('ethics'));
    switch (b.id) {
      case 'first': return allLessons.some((l) => S.lessons[l.id]) ? 0 : 1;
      case 'found': return 4 - found;
      case 'tools': return 4 - tools;
      case 'ethics': return 4 - ethics;
      case 'prompt': return S.flags.promptpro5 ? 0 : (S.lessons['tools-2'] ? 1 : 5);
      case 'bias': return S.acts['ethics-2'] ? 0 : (S.lessons['ethics-2'] ? 1 : 6);
      case 'perfect': return Math.max(-1, ...MODULES.map(quizBest)) < 0 ? 5 : Math.max(0, MODULES[0].quiz.length - Math.max(...MODULES.map(quizBest)));
      case 'quizzes': return MODULES.reduce((n, m) => n + (quizPassed(m) ? 0 : (m.lessons.length - lessonsDone(m) + 1)), 0);
      case 'streak': return Math.max(0, 3 - (S.best || 0));
      case 'rising': { const need = LEVELS[3].xp - S.xp; return need <= 0 ? 0 : Math.ceil(need / 80); }
      case 'grad': return totalSteps - stepsDone();
      default: return 99;
    }
  }
  function badgeHint(b) {
    const n = stepsLeft(b);
    if (b.id === 'streak') return n === 1 ? '1 more day' : `${n} more days`;
    if (b.id === 'first') return 'Finish 1 lesson';
    if (b.id === 'found') return n === 1 ? '1 Foundations lesson left' : `${n} Foundations lessons left`;
    if (b.id === 'tools') return n === 1 ? '1 Tools lesson left' : `${n} Tools lessons left`;
    if (b.id === 'ethics') return n === 1 ? '1 Ethics lesson left' : `${n} Ethics lessons left`;
    if (b.id === 'rising') return n === 1 ? '1 level to go' : `${n} levels to go`;
    if (n <= 1) return 'Almost there';
    return `${n} steps away`;
  }
  const BADGE_MARK = {
    first: '<path d="M13 2.8 6.2 13h4.6l-1 8.2L18.2 10h-4.8z"/>',
    found: '<path d="M12 5a3 3 0 0 0-3 2.6A2.8 2.8 0 0 0 6.2 10a2.8 2.8 0 0 0 1.4 4.2A2.6 2.6 0 0 0 10 18.2V19h1"/><path d="M12 5a3 3 0 0 1 3 2.6A2.8 2.8 0 0 1 17.8 10a2.8 2.8 0 0 1-1.4 4.2A2.6 2.6 0 0 1 14 18.2V19h-1"/><path d="M12 8.5v7"/>',
    tools: '<path d="M15 4 20 9"/><path d="m14 5-9 9 2 5 5-2 9-9"/><path d="M5 6v3M3.5 7.5h3"/>',
    ethics: '<path d="M12 3.2 19.2 6v6.2c0 4-3 6.6-7.2 8.2C7.8 18.8 4.8 16.2 4.8 12.2V6z"/><path d="m8.6 12.2 2.3 2.3 4.5-4.6"/>',
    prompt: '<path d="M4 20h4L18.5 9.5 14.5 5.5 4 16z"/><path d="m13.2 6.8 4 4"/>',
    bias: '<path d="M12 3v18"/><path d="M12 7h5.2l1.8 3.2-1.8 3.2H12"/><path d="M12 7H6.8L5 10.2 6.8 13.4H12"/><path d="M8.5 21h7"/>',
    perfect: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    quizzes: '<path d="M8 4h8v6a4 4 0 0 1-8 0z"/><path d="M8 6.5H5.2A2.4 2.4 0 0 0 7.6 10"/><path d="M16 6.5h2.8A2.4 2.4 0 0 1 16.4 10"/><path d="M12 14v3M9 20h6"/>',
    streak: '<path d="M12 21a6 6 0 0 0 6-6c0-3.2-2.2-5.2-2.2-5.2s.2 2-1.2 2.8C14.2 10.2 13 7 12 5c-1.6 2.4-4.2 4.6-4.2 8A6 6 0 0 0 12 21z"/>',
    rising: '<path d="M12 3.5 13.6 9H19l-4.4 3.2 1.7 5.3L12 14.8 7.7 17.5l1.7-5.3L5 9h5.4z"/>',
    grad: '<path d="m3 9 9-5 9 5-9 5z"/><path d="M7 11.2V16c0 1.4 2.2 2.8 5 2.8s5-1.4 5-2.8v-4.8"/>'
  };
  const badgeGlyph = (paths) => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const BADGE_LOCK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const BADGE_CHECK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  function badgeCard(b, extra) {
    const got = !!S.badges[b.id];
    const status = got ? 'Earned' : 'Locked';
    const hint = !got && extra === 'next' ? ` ${badgeHint(b)}.` : '';
    return `<div class="mil ${got ? 'got' : ''}"><span class="ach-ic" aria-hidden="true">${badgeGlyph(BADGE_MARK[b.id] || BADGE_MARK.first)}</span><b>${esc(b.name)}</b><small>${status}</small><span class="sr">${esc(b.desc)}.${hint}</span></div>`;
  }
  function continuePlan() {
    const nl = nextLesson();
    if (nl) {
      const idx = nl.mod.lessons.findIndex((l) => l.id === nl.id) + 1;
      const begun = stepsDone() > 0 || S.xp > 0;
      return { href: `#/lesson/${nl.id}`, tail: 'pick up here', title: nl.title, meta: `${nl.mod.title} · Lesson ${idx} of ${nl.mod.lessons.length}`, label: begun ? 'Continue learning' : 'Start learning' };
    }
    const quizMod = MODULES.find((m) => lessonsDone(m) === m.lessons.length && !quizPassed(m));
    if (quizMod) return { href: `#/quiz/${quizMod.id}`, tail: "you're ready for a quiz", title: `${quizMod.title} quiz`, meta: 'Every lesson in this module is done', label: 'Take the quiz' };
    if (allDone()) return { href: '#/certificate', tail: 'you finished AI Quest', title: 'Your certificate is ready', meta: 'Every lesson and quiz', label: 'View certificate' };
    return { href: '#/modules', tail: 'choose a module', title: 'Pick up a module', meta: '', label: 'Browse modules' };
  }
  function checkBadges() {
    BADGES.forEach((b) => {
      if (!S.badges[b.id] && b.test()) {
        S.badges[b.id] = Date.now();
        save();
        toast(`<span class="t-ic">${b.icon}</span><div><b>New badge unlocked! You earned ${esc(b.name)}!</b><small>${esc(b.desc)}</small></div>`, 'badge', { celebrate: true });
      }
    });
  }

  /* ============================== XP + toasts ============================== */
  function addXP(n, label, opts) {
    if (n <= 0) return;
    const before = levelOf(S.xp);
    S.xp += n;
    S.log.unshift({ t: Date.now(), label, n });
    S.log = S.log.slice(0, 25);
    save();
    const after = levelOf(S.xp);
    const announce = () => {
      toast(`<span class="t-ic">✨</span><div><b>+${n} XP</b><small>${esc(label)}</small></div>`);
      if (after > before) {
        toast(`<span class="t-ic">🚀</span><div><b>Level up! You're officially getting smarter about AI!</b><small>${LEVELS[after].name}</small></div>`, 'badge', { celebrate: true });
      }
      checkBadges();
    };
    updateChip();
    const wait = opts && opts.defer;
    if (wait) setTimeout(announce, wait);
    else announce();
  }

  const toastQ = [];
  let toastOn = false;
  function toast(html, kind, extra) {
    toastQ.push({ html, kind: kind || '', celebrate: !!(extra && extra.celebrate) });
    if (toastQ.length > 12) toastQ.splice(0, toastQ.length - 12);
    pumpToast();
  }
  function pumpToast() {
    if (toastOn || !toastQ.length) return;
    const box = $('#toasts');
    if (!box) return;
    toastOn = true;
    const item = toastQ.shift();
    const t = document.createElement('div');
    t.className = 'toast ' + item.kind;
    t.innerHTML = item.html;
    box.replaceChildren(t);
    requestAnimationFrame(() => t.classList.add('in'));
    if (item.celebrate) confetti();
    const life = item.kind === 'badge' ? 2400 : 1500;
    setTimeout(() => {
      t.classList.remove('in');
      setTimeout(() => { t.remove(); toastOn = false; pumpToast(); }, 320);
    }, life);
  }

  function updateChip() {
    const lv = levelOf(S.xp), cur = LEVELS[lv], nxt = LEVELS[lv + 1];
    const pct = nxt ? ((S.xp - cur.xp) / (nxt.xp - cur.xp)) * 100 : 100;
    const days = S.streak.count || 0;
    $('#xpChip').innerHTML = `<span class="chip-lv">Lv ${lv + 1}</span><span class="chip-bar" aria-hidden="true"><i style="width:${pct}%"></i></span><span class="chip-xp">${S.xp} XP</span><span class="chip-streak">🔥 ${days}</span>`;
    $('#xpChip').setAttribute('aria-label', `Level ${lv + 1}, ${S.xp} experience points, ${days} day streak. Open dashboard.`);
  }

  /* ============================== Confetti ============================== */
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function confetti() {
    if (reduceMotion) return;
    const c = $('#confetti'), ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const colors = ['#D8E58B', '#88A895', '#F1EBD9', '#5E8A74', '#3E6B58'];
    const ps = Array.from({ length: 90 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * 0.35, vx: (Math.random() - .5) * 12, vy: Math.random() * -10 - 3, s: 4 + Math.random() * 6, c: colors[(Math.random() * colors.length) | 0], r: Math.random() * 6, vr: (Math.random() - .5) * .4 }));
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .28; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); ctx.restore(); });
      if (++f < 110) requestAnimationFrame(tick); else ctx.clearRect(0, 0, c.width, c.height);
    })();
  }

  /* ============================== Hero background ============================== */
  const heroSlot = { id: 0 }, whySlot = { id: 0 }, pathSlot = { id: 0 };
  const themeDark = () => {
    const t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  };
  function netCanvas(canvas, rafSlot, opts) {
    cancelAnimationFrame(rafSlot.id);
    if (rafSlot.ro) { rafSlot.ro.disconnect(); rafSlot.ro = null; }
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = () => devicePixelRatio || 1;
    const weight = opts.weight == null ? 1 : opts.weight;
    let W, H, nodes;
    const makeNodes = (w, h, ratio, cssW) => Array.from({ length: Math.max(1, Math.round(Math.min(opts.max, cssW / opts.spread))) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * opts.speed * ratio,
      vy: (Math.random() - .5) * opts.speed * ratio
    }));
    const size = (rescale) => {
      const r = canvas.getBoundingClientRect();
      const ratio = dpr();
      if (opts.live) {
        if (r.width < 2 || r.height < 2) return;
        const bw = Math.max(1, Math.round(r.width * ratio));
        const bh = Math.max(1, Math.round(r.height * ratio));
        if (nodes && nodes.length && canvas.width === bw && canvas.height === bh) return;
        const prevW = W, prevH = H;
        W = canvas.width = bw;
        H = canvas.height = bh;
        if (rescale && nodes && prevW && prevH) {
          const sx = W / prevW, sy = H / prevH;
          nodes.forEach((n) => { n.x *= sx; n.y *= sy; });
        } else nodes = makeNodes(W, H, ratio, r.width);
        return;
      }
      W = canvas.width = r.width * ratio;
      H = canvas.height = r.height * ratio;
      nodes = makeNodes(W, H, ratio, r.width);
    };
    size(false);
    if (opts.live && typeof ResizeObserver !== 'undefined') {
      rafSlot.ro = new ResizeObserver(() => { size(true); if (reduceMotion) draw(); });
      rafSlot.ro.observe(canvas);
    }
    const draw = () => {
      if (!nodes || !W || !H) {
        if (!reduceMotion && document.body.contains(canvas)) rafSlot.id = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      const ratio = dpr();
      const lim = opts.link * ratio;
      nodes.forEach((a, i) => {
        if (!reduceMotion) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < lim) { ctx.strokeStyle = opts.line(1 - d / lim); ctx.lineWidth = ratio * weight; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = typeof opts.dot === 'function' ? opts.dot(i) : opts.dot; ctx.beginPath(); ctx.arc(a.x, a.y, opts.radius * ratio, 0, Math.PI * 2); ctx.fill();
      });
      if (!document.body.contains(canvas)) {
        if (rafSlot.ro) { rafSlot.ro.disconnect(); rafSlot.ro = null; }
        return;
      }
      if (!reduceMotion) rafSlot.id = requestAnimationFrame(draw);
    };
    draw();
  }
  function heroNet() {
    netCanvas($('#heroCanvas'), heroSlot, { max: 32, spread: 32, speed: .22, link: 118, radius: 1.5, weight: .65, live: true, dot: 'rgba(216,229,139,.4)', line: (t) => `rgba(136,168,149,${t * .22})` });
    netCanvas($('#whyCanvas'), whySlot, { max: 48, spread: 26, speed: .22, link: 180, radius: 3.1, dot: 'rgba(136,168,149,.72)', line: (t) => `rgba(136,168,149,${0.2 + t * .45})` });
    mountMachine();
  }
  let machineKeys = false;
  function mountMachine() {
    const root = document.querySelector('.machine');
    if (!root) return;
    if (!machineKeys) {
      machineKeys = true;
      document.addEventListener('keyup', (e) => {
        if (e.key !== 'Tab') return;
        const live = document.querySelector('.machine');
        const slab = document.activeElement && document.activeElement.closest && document.activeElement.closest('.slab');
        if (live && slab && live.contains(slab)) live.dataset.on = slab.dataset.layer;
      });
    }
    const stage = root.querySelector('.machine-stage');
    const tilt = root.querySelector('.machine-tilt');
    const coarse = window.matchMedia('(hover: none)').matches;
    const show = (id) => { root.dataset.on = id || 'judgment'; };
    root.querySelectorAll('.slab').forEach((slab) => {
      slab.addEventListener('pointerenter', () => show(slab.dataset.layer));
      slab.addEventListener('pointerleave', () => { if (root.dataset.on === slab.dataset.layer) show(''); });
      slab.addEventListener('focus', () => show(slab.dataset.layer));
      slab.addEventListener('focusin', () => show(slab.dataset.layer));
      slab.addEventListener('blur', () => { if (root.dataset.on === slab.dataset.layer) show(''); });
      slab.addEventListener('click', (e) => {
        if (coarse && root.dataset.on !== slab.dataset.layer) { e.preventDefault(); show(slab.dataset.layer); }
      });
    });
    if (stage && tilt) {
      stage.addEventListener('pointermove', (e) => {
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        tilt.style.setProperty('--py', (x * 4).toFixed(2) + 'deg');
        tilt.style.setProperty('--px', (y * -2.5).toFixed(2) + 'deg');
      });
      stage.addEventListener('pointerleave', () => { tilt.style.removeProperty('--py'); tilt.style.removeProperty('--px'); });
    }
  }

  /* ============================== Views ============================== */
  const ring = (pct, size = 120, label = '') => {
    const r = 46, c = 2 * Math.PI * r;
    return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${pct}% complete">
      <circle cx="60" cy="60" r="${r}" class="ring-bg"/>
      <circle cx="60" cy="60" r="${r}" class="ring-fg" stroke-dasharray="${(c * pct) / 100} ${c}" transform="rotate(-90 60 60)"/>
      <text x="60" y="58" text-anchor="middle" class="ring-t">${pct}%</text>
      <text x="60" y="76" text-anchor="middle" class="ring-s">${label}</text></svg>`;
  };

  const nextLesson = () => allLessons.find((l) => !S.lessons[l.id]);
  const modProgressHTML = (m) => {
    const d = lessonsDone(m), tot = m.lessons.length + 1, done = d + (quizPassed(m) ? 1 : 0);
    return `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${done}" aria-label="${m.title} progress"><i style="width:${(done / tot) * 100}%"></i></div>`;
  };

  const SLAB_MARK = {
    data: '<svg class="slab-net" viewBox="0 0 120 120" aria-hidden="true"><g fill="currentColor"><circle cx="28" cy="78" r="5"/><circle cx="48" cy="66" r="4"/><circle cx="68" cy="82" r="5.5"/><circle cx="88" cy="70" r="4"/><circle cx="40" cy="96" r="3.5"/><circle cx="78" cy="98" r="4.5"/></g></svg>',
    patterns: '<svg class="slab-net" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M22 86 46 62 74 84 100 58"/></g><g fill="currentColor"><circle cx="22" cy="86" r="5"/><circle cx="46" cy="62" r="5"/><circle cx="74" cy="84" r="5"/><circle cx="100" cy="58" r="5"/></g></svg>',
    prediction: '<svg class="slab-net" viewBox="0 0 120 120" aria-hidden="true"><g fill="currentColor"><rect x="18" y="68" width="14" height="28" rx="3"/><rect x="40" y="48" width="14" height="48" rx="3"/><rect x="62" y="58" width="14" height="38" rx="3"/><rect x="84" y="36" width="14" height="60" rx="3"/></g></svg>',
    judgment: '<svg class="slab-net" viewBox="0 0 120 120" aria-hidden="true"><path d="M30 62 50 82 92 36" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const MACHINE = [
    { id: 'data', i: 0, name: 'Data', href: '#/lesson/foundations-2', fill: '#5E8A74', ink: '#F1EBD9', text: 'Models learn from the examples they are given.' },
    { id: 'patterns', i: 1, name: 'Patterns', href: '#/lesson/foundations-1', fill: '#F1EBD9', ink: '#5E8A74', text: 'Training finds relationships. It does not understand them.' },
    { id: 'prediction', i: 2, name: 'Prediction', href: '#/lesson/foundations-3', fill: '#88A895', ink: '#263E35', text: 'A chatbot guesses the next likely word.' },
    { id: 'judgment', i: 3, name: 'Human Judgment', href: '#/lesson/foundations-4', fill: '#D8E58B', ink: '#263E35', text: 'People decide how to use AI responsibly.' }
  ];

  function viewHome() {
    const nl = nextLesson();
    const started = stepsDone() > 0 || S.xp > 0;
    const questHref = nl ? '#/lesson/' + nl.id : '#/dashboard';
    const questLabel = !nl ? 'See your results →' : started ? 'Continue your quest →' : 'Start your quest →';
    return `
    <section class="hero">
      <canvas id="heroCanvas" aria-hidden="true"></canvas>
      <div class="wrap hero-in">
        <div class="hero-copy">
          <p class="eyebrow">A journey into intelligence</p>
          <h1><span class="hero-line">Understand AI.</span><em>Use it wisely.</em></h1>
          <p class="lead">Discover how AI works, experiment with its possibilities, and learn to use it responsibly.</p>
          <div class="hero-cta">
            <a class="btn primary big" href="${questHref}">${questLabel}</a>
            <a class="hero-quiet" href="#/modules">Browse modules</a>
          </div>
        </div>
        <div class="machine" data-on="judgment">
          <div class="machine-stage">
            <div class="machine-tilt">
              <div class="machine-float">
                <div class="machine-rig">
                  ${MACHINE.map((layer) => `<a class="slab" data-layer="${layer.id}" href="${layer.href}" style="--i:${layer.i};--fill:${layer.fill};--ink:${layer.ink}"><span class="slab-plate"><span class="slab-face">${SLAB_MARK[layer.id]}</span><span class="slab-side" aria-hidden="true"></span></span><span class="sr">${layer.name}. ${layer.text} Open the lesson.</span></a>`).join('')}
                </div>
              </div>
            </div>
          </div>
          <div class="machine-copy">
            <p class="machine-k">Discover what's inside</p>
            ${MACHINE.map((layer) => `<p class="machine-tip" data-tip="${layer.id}"><b>${layer.name}</b><span>${layer.text}</span></p>`).join('')}
          </div>
        </div>
      </div>
      <ul class="hero-stats">
        <li><b>${MODULES.length}</b><span>Learning modules</span></li>
        <li><b>${allLessons.length}</b><span>Interactive lessons</span></li>
        <li><b>${BADGES.length}</b><span>Badges to earn</span></li>
        <li><b>${MAX_XP.toLocaleString()}</b><span>XP available</span></li>
      </ul>
    </section>

    <section class="band band-cream" aria-labelledby="why-h">
      <div class="why-orbs" aria-hidden="true"></div>
      <canvas id="whyCanvas" aria-hidden="true"></canvas>
      <div class="why">
        <h2 id="why-h">Why we created AI Quest</h2>
        <div class="why-copy">
          <p>AI is becoming more common in schools, but many students are introduced to AI tools without being taught much about the technology behind them. We can ask a chatbot for an explanation or use it to study for a test, but its answers aren't always reliable.</p>
          <p>We created AI Quest to help students better understand the technology they're using. Our website covers how AI works, where it makes mistakes, and how it can be used in school. Instead of relying entirely on reading, we've included interactive activities that allow students to experiment with the concepts themselves.</p>
        </div>
      </div>
    </section>

    <section class="band band-plain band-path" aria-labelledby="learn-h">
      <div class="wrap learn">
        <h2 class="learn-h" id="learn-h">What you'll learn.</h2>
        <div class="learn-row">${MODULES.map(learnItem).join('')}</div>
      </div>
    </section>

    <section class="wrap sect">
      <div class="arcade-note">
        <span class="arcade-note-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#D8E58B" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6.5" width="19" height="11" rx="5.5"/><path d="M7.5 12h3.5M9.25 10.25v3.5"/><circle cx="15.5" cy="11" r=".9" fill="#D8E58B" stroke="none"/><circle cx="17.6" cy="13.1" r=".9" fill="#D8E58B" stroke="none"/></svg></span>
        <div class="arcade-note-copy">
          <h2 class="arcade-note-h">Time for a brain break?</h2>
          <p>Two quick games unlock after three correct answers in a row.</p>
        </div>
        <a class="arcade-note-go" href="#/arcade">Explore Arcade →</a>
      </div>
    </section>

    <section class="wrap sect">
      <h2 class="sect-h">How it works</h2>
      <ol class="flow">
        <li><span class="flow-n">1</span><h3>Learn</h3><p>Short, clear lessons explain one big idea at a time, written for high school students.</p></li>
        <li><span class="flow-n">2</span><h3>Play</h3><p>Every lesson has a hands-on activity: train a neuron, craft prompts, spot hallucinations, redact private data.</p></li>
        <li><span class="flow-n">3</span><h3>Earn</h3><p>Collect XP, level up, unlock badges, keep a streak, and earn a certificate for completing everything.</p></li>
      </ol>
    </section>

    <section class="wrap sect">
      <div class="know-cta">
        <span class="know-cta-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#D8E58B" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.8h10.2A3.3 3.3 0 0 1 18.5 8.1V19H8.2A3.2 3.2 0 0 0 5 15.8z"/><path d="M5 4.8V15.8"/><path d="M8.4 8.2h6.2M8.4 11.4h6.2"/></svg></span>
        <div class="know-cta-copy">
          <h2 class="know-cta-h">Ready to find out what you really know?</h2>
          <p>Your progress saves automatically in this browser. No account, no sign-up, and no data leaves your device.</p>
        </div>
        <a class="know-cta-go" href="${nl ? '#/lesson/' + nl.id : '#/dashboard'}">${nl ? 'Begin your first lesson' : 'See your dashboard'}</a>
      </div>
    </section>`;
  }

  const LEARN_ART = {
    foundations: `<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#263E35" stroke-width="2.3" stroke-linecap="round"><path d="M60 60 60 24"/><path d="M60 60 96 42"/><path d="M60 60 86 90"/><path d="M60 60 34 90"/><path d="M60 60 24 42"/></g><circle cx="60" cy="60" r="13" fill="#F1EBD9" stroke="#263E35" stroke-width="2.3"/><g fill="#263E35"><circle cx="60" cy="24" r="6.5"/><circle cx="96" cy="42" r="6.5"/><circle cx="86" cy="90" r="6.5"/><circle cx="34" cy="90" r="6.5"/><circle cx="24" cy="42" r="6.5"/></g></svg>`,
    tools: `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="18" y="30" width="84" height="60" rx="8" fill="none" stroke="#263E35" stroke-width="2.4"/><path d="M18 48h84" fill="none" stroke="#263E35" stroke-width="2.4"/><path d="M34 68 44 76 34 84" fill="none" stroke="#263E35" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 84h22" fill="none" stroke="#263E35" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    ethics: `<svg viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#263E35" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M60 24v58"/><path d="M40 82h40"/><path d="M28 44h64"/><circle cx="60" cy="44" r="4.5" fill="#263E35" stroke="none"/><path d="M28 44 20 64"/><path d="M28 44 36 64"/><path d="M17 64h22l-4 10H21z"/><path d="M92 44l8 20"/><path d="M92 44l-8 20"/><path d="M81 64h22l-4 10H85z"/></g></svg>`
  };
  const LEARN_LINE = {
    foundations: 'The essentials of AI.',
    tools: 'Practical ways to use AI.',
    ethics: 'Use AI responsibly.'
  };
  const LEARN_TONE = { foundations: 'lime', tools: 'sage', ethics: 'lime' };
  function learnItem(m, i) {
    return `<a class="learn-item ${LEARN_TONE[m.id] || 'lime'}" href="#/module/${m.id}">
      <span class="learn-n">${String(i + 1).padStart(2, '0')}</span>
      <span class="learn-art">${LEARN_ART[m.id] || LEARN_ART.foundations}</span>
      <span class="learn-t">${esc(m.title)}</span>
      <span class="learn-d">${LEARN_LINE[m.id] || ''}</span>
      <span class="learn-go">Explore →</span>
    </a>`;
  }

  const MOD_LEVEL = {
    foundations: { n: 1, label: 'Beginner', note: 'Start here' },
    tools: { n: 2, label: 'Intermediate', note: 'Hands-on' },
    ethics: { n: 2, label: 'Intermediate', note: 'Real choices' }
  };
  const PATH_TONE = { foundations: 'ivory', tools: 'sage', ethics: 'lime' };
  const PATH_LINE = {
    foundations: 'Discover how AI thinks and learns.',
    tools: 'Master AI tools for everyday learning.',
    ethics: 'Make smarter, more responsible AI decisions.'
  };
  const PATH_ICON = {
    foundations: '<path d="M12 5a3 3 0 0 0-3 2.6A2.8 2.8 0 0 0 6.2 10a2.8 2.8 0 0 0 1.4 4.2A2.6 2.6 0 0 0 10 18.2V19h1"/><path d="M12 5a3 3 0 0 1 3 2.6A2.8 2.8 0 0 1 17.8 10a2.8 2.8 0 0 1-1.4 4.2A2.6 2.6 0 0 1 14 18.2V19h-1"/><path d="M12 8.5v7M9.6 11.2c.7.5 1.5.7 2.4.7s1.7-.2 2.4-.7"/>',
    tools: '<path d="M15 4 20 9"/><path d="m14 5-9 9 2 5 5-2 9-9"/><path d="M5 6v3M3.5 7.5h3M19 14v3M17.5 15.5h3"/>',
    ethics: '<path d="M12 3.2 19.2 6v6.2c0 4-3 6.6-7.2 8.2C7.8 18.8 4.8 16.2 4.8 12.2V6z"/><path d="m8.6 12.2 2.3 2.3 4.5-4.6"/>'
  };
  const pathIcon = (id) => `<svg class="path-ic" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATH_ICON[id] || PATH_ICON.foundations}</svg>`;
  function journeyCard(m, i) {
    const d = lessonsDone(m);
    const best = quizBest(m);
    const quiz = best >= 0 ? `${best}/${m.quiz.length}${quizPassed(m) ? ' · passed' : ''}` : '—';
    return `<article class="path-card ${PATH_TONE[m.id] || 'ivory'}">
      <div class="path-top">${pathIcon(m.id)}<span class="path-num">${String(i + 1).padStart(2, '0')}</span></div>
      <h3>${esc(m.title)}</h3>
      <p class="path-blurb">${esc(PATH_LINE[m.id] || '')}</p>
      <hr class="path-rule">
      <p class="path-meta">Lessons ${d}/${m.lessons.length}</p>
      <p class="path-count">Quiz ${quiz}</p>
      ${modProgressHTML(m)}
      <a class="path-go" href="#/module/${m.id}">${moduleDone(m) ? 'Review module' : d ? 'Continue' : 'Open module'} →</a>
    </article>`;
  }
  function moduleDetailCard(m, i) {
    const d = lessonsDone(m);
    const mins = m.lessons.reduce((n, l) => n + (l.minutes || 0), 0);
    const lv = MOD_LEVEL[m.id] || { n: 1, label: 'Beginner', note: '' };
    const line = PATH_LINE[m.id] || String(m.blurb).split(/(?<=[.!?])\s/)[0];
    const listId = `path-lessons-${m.id}`;
    return `<article class="path-card ${PATH_TONE[m.id] || 'ivory'}">
      <div class="path-top">${pathIcon(m.id)}<span class="path-num">${String(i + 1).padStart(2, '0')}</span></div>
      <h2>${m.title}</h2>
      <p class="path-blurb">${line}</p>
      <hr class="path-rule">
      <p class="path-meta">${lv.label} · ${mins} min</p>
      <p class="path-count">${m.lessons.length} lessons + quiz</p>
      <p class="path-done">${d}/${m.lessons.length} done${quizPassed(m) ? ' · quiz passed' : ''}</p>
      ${modProgressHTML(m)}
      <button type="button" class="path-toggle" aria-expanded="false" aria-controls="${listId}">Lessons <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
      <ol class="path-list" id="${listId}" hidden>${m.lessons.map((l, n) => `<li class="${S.lessons[l.id] ? 'done' : ''}"><a href="#/lesson/${l.id}"><span class="n">${S.lessons[l.id] ? '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>' : n + 1}</span><b>${esc(l.title)}</b><small>${l.minutes} min</small></a></li>`).join('')}</ol>
      <a class="path-go" href="#/module/${m.id}">Explore module →</a>
    </article>`;
  }

  function viewModules() {
    const lines = {
      foundations: 'Machine learning, chatbots, and AI limitations.',
      tools: 'Prompt writing, study methods, and fact-checking.',
      ethics: 'Academic integrity, bias, privacy, and deepfakes.'
    };
    const tones = ['ivory', 'sage', 'lime'];
    const arrow = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16 16 8"/><path d="M10 8h6v6"/></svg>';
    const lessons = MODULES.reduce((n, m) => n + m.lessons.length, 0);
    return `<div class="wrap sect mods-page">
      <p class="cur-k">The curriculum</p>
      <h1 class="cur-h">A closer look at<br><em>artificial intelligence</em></h1>
      <p class="cur-lead">${MODULES.length} modules · ${lessons} lessons</p>
      <div class="cur-list">${MODULES.map((m, i) => `<a class="cur-row" href="#/module/${m.id}">
        <span class="cur-n ${tones[i] || 'ivory'}">${String(i + 1).padStart(2, '0')}</span>
        <span class="cur-copy"><b>${esc(m.title)}</b><span>${lines[m.id]}</span><small>${m.lessons.length} lessons · 1 quiz.</small></span>
        <span class="cur-go">${arrow}</span>
      </a>`).join('')}</div>
    </div>`;
  }
  function mountModules() {
    $$('.path-toggle').forEach((btn) => {
      btn.onclick = () => {
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        const open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        if (panel) panel.hidden = !open;
      };
    });
  }

  const MOD_LABEL = { foundations: 'Foundations', tools: 'AI Tools', ethics: 'Ethics' };
  const CHECK_IC = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 9.2 17 19 7"/></svg>';
  const ARROW_IC = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const QUIZ_IC = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/></svg>';

  function viewModule(id) {
    const m = findModule(id);
    if (!m) return viewNotFound();
    const idx = MODULES.findIndex((x) => x.id === m.id);
    const doneCount = lessonsDone(m);
    const unlocked = doneCount === m.lessons.length;
    const passed = quizPassed(m);
    const best = quizBest(m);
    const quizMeta = !unlocked ? 'Finish all four lessons to unlock' : (best >= 0 ? `Best score: ${best}/${m.quiz.length}` : `${m.quiz.length} questions`);
    const quizInner = `<span class="mod-mark">${passed ? CHECK_IC : QUIZ_IC}</span><span class="mod-copy"><b>Module quiz</b><small>${quizMeta}</small></span><span class="mod-go">${ARROW_IC}</span>`;
    return `<div class="wrap sect mod-page">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#/modules">Modules</a> <span aria-hidden="true">/</span> <span>${m.title}</span></nav>
      <p class="mod-kicker">Module ${String(idx + 1).padStart(2, '0')} · ${MOD_LABEL[m.id] || m.title}</p>
      <h1 class="mod-title">${m.title}</h1>
      <p class="mod-blurb">${m.blurb}</p>
      <div class="mod-prog">
        <span>Your progress</span>
        <span>${doneCount}/${m.lessons.length} lessons completed</span>
      </div>
      <div class="mod-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${m.lessons.length}" aria-valuenow="${doneCount}" aria-label="${m.title} progress"><i style="width:${m.lessons.length ? (doneCount / m.lessons.length) * 100 : 0}%"></i></div>
      <ol class="mod-list">${m.lessons.map((l, i) => `
        <li><a class="mod-row ${S.lessons[l.id] ? 'done' : ''}" href="#/lesson/${l.id}">
          <span class="mod-mark">${S.lessons[l.id] ? CHECK_IC : i + 1}</span>
          <span class="mod-copy"><b>${l.title}</b><small>${l.minutes} min${S.lessons[l.id] ? ' · Completed' : ''}</small></span>
          <span class="mod-go">${ARROW_IC}</span></a></li>`).join('')}
        <li>${unlocked
          ? `<a class="mod-row ${passed ? 'done' : ''}" href="#/quiz/${m.id}">${quizInner}</a>`
          : `<div class="mod-row locked" aria-disabled="true">${quizInner}</div>`}
        </li>
      </ol></div>`;
  }

  const SIDE_ICONS = {
    foundations: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="2.1"/><circle cx="6" cy="7" r="1.5"/><circle cx="18" cy="7" r="1.5"/><circle cx="7" cy="17.5" r="1.5"/><circle cx="17" cy="17.5" r="1.5"/><path d="M7.4 8 10.2 10.6M16.6 8 13.8 10.6M8.3 16.4l2.4-2.8M15.7 16.4l-2.4-2.8"/></svg>',
    tools: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a3.2 3.2 0 0 0-4.4 4.4L4.5 16.5 7.5 19.5l5.8-5.8a3.2 3.2 0 0 0 4.4-4.4L15.2 11.8 12.2 8.8l2.5-2.5Z"/></svg>',
    ethics: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 19 6.4v5.3c0 3.9-2.7 6.4-7 8.3-4.3-1.9-7-4.4-7-8.3V6.4L12 3.5Z"/></svg>'
  };

  function foldSources(html) {
    return html.replace(
      /<h3(?: class="tb-src-h")?>Sources &amp; further reading<\/h3>\s*(<(?:ol|ul) class="l-sources[\s\S]*?<\/(?:ol|ul)>)/,
      '<details class="src-fold"><summary>Sources</summary>$1</details>'
    );
  }

  function viewLesson(id) {
    const l = findLesson(id);
    if (!l) return viewNotFound();
    const m = l.mod, idx = m.lessons.findIndex((x) => x.id === id);
    const done = !!S.lessons[id], actDone = !!S.acts[id];
    const prev = m.lessons[idx - 1], next = m.lessons[idx + 1];
    const nextHref = next ? `#/lesson/${next.id}` : `#/quiz/${m.id}`;
    const nextLabel = next ? `Next: ${next.title}` : 'Take the module quiz';
    const icon = SIDE_ICONS[m.id] || SIDE_ICONS.foundations;
    return `<div class="wrap sect lesson-layout" style="--mc:${m.color}">
      <aside class="side" aria-label="Lessons in this module">
        <a class="side-mod" href="#/module/${m.id}">${icon}<span>${m.title}</span></a>
        <ol>${m.lessons.map((x, i) => `<li><a href="#/lesson/${x.id}" class="${x.id === id ? 'cur' : ''} ${S.lessons[x.id] ? 'done' : ''}" ${x.id === id ? 'aria-current="page"' : ''}><span>${S.lessons[x.id] ? '✓' : i + 1}</span>${x.title}</a></li>`).join('')}</ol>
      </aside>
      <article class="lesson">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#/modules">Modules</a> › <a href="#/module/${m.id}">${m.title}</a> › <span>Lesson ${idx + 1}</span></nav>
        <p class="eyebrow">${m.title} · Lesson ${String(idx + 1).padStart(2, '0')} of ${String(m.lessons.length).padStart(2, '0')}</p>
        <h1 class="page-h">${l.title}</h1>
        <div class="prose">${foldSources(l.body)}</div>
        <section class="activity" aria-labelledby="act-h">
          <div class="act-head"><h2 id="act-h"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"/><path d="M10 3v5.2L6.2 16a3.2 3.2 0 0 0 2.8 4.8h6a3.2 3.2 0 0 0 2.8-4.8L14 8.2V3"/><path d="M8.2 14h7.6"/></svg> Try it: activity</h2><span class="pill ${actDone ? 'ok' : ''}" id="actPill">${actDone ? 'Completed' : `+${XP_ACTIVITY} XP`}</span></div>
          <div id="widget" class="widget"></div>
        </section>
        <div class="complete-row">
          <button class="btn primary big" id="completeBtn" ${done ? 'disabled' : actDone ? '' : 'disabled'}>${done ? '✓ Lesson complete' : actDone ? `Mark lesson complete (+${XP_LESSON} XP)` : 'Finish the activity to complete this lesson'}</button>
        </div>
        <div class="pager">
          ${prev ? `<a class="btn ghost" href="#/lesson/${prev.id}">← ${prev.title}</a>` : '<span></span>'}
          <a class="btn ${done ? 'primary' : 'ghost'}" id="nextBtn" href="${nextHref}">${nextLabel} →</a>
        </div>
      </article>
    </div>`;
  }

  function mountLesson(id) {
    const l = findLesson(id);
    const root = $('#widget');
    const make = WIDGETS[l.activity];
    if (!root || !make) return;
    const slot = document.getElementById('labSlot');
    if (slot) {
      slot.appendChild(root);
      const act = document.querySelector('.lesson .activity');
      if (act) act.hidden = true;
    }
    make(root, {
      done(tag) {
        if (tag) { if (!S.flags[tag]) { S.flags[tag] = true; save(); checkBadges(); } }
        if (S.acts[id]) return;
        S.acts[id] = true; save();
        addXP(XP_ACTIVITY, `Activity: ${l.title}`);
        const pill = $('#actPill'); if (pill) { pill.textContent = 'Completed'; pill.classList.add('ok'); }
        const btn = $('#completeBtn');
        if (btn && !S.lessons[id]) { btn.disabled = false; btn.textContent = `Mark lesson complete (+${XP_LESSON} XP)`; }
      }
    });
    $('#completeBtn').onclick = () => {
      if (S.lessons[id] || !S.acts[id]) return;
      S.lessons[id] = Date.now(); save();
      const btn = $('#completeBtn'); btn.disabled = true; btn.textContent = '✓ Lesson complete';
      addXP(XP_LESSON, `Completed: ${l.title}`, { defer: 900 });
      const nb = $('#nextBtn'); nb.classList.remove('ghost'); nb.classList.add('primary');
      $$('.side a.cur').forEach((a) => { a.classList.add('done'); a.firstElementChild.textContent = '✓'; });
      confetti();
    };
  }

  /* ---------- Quiz ---------- */
  function viewQuiz(id) {
    const m = findModule(id);
    if (!m) return viewNotFound();
    if (lessonsDone(m) !== m.lessons.length) {
      return `<div class="wrap sect narrow"><h1 class="page-h">🔒 Quiz locked</h1><p class="sect-p">Complete all ${m.lessons.length} lessons in <b>${m.title}</b> to unlock this quiz.</p><a class="btn primary" href="#/module/${m.id}">Back to module</a></div>`;
    }
    return `<div class="wrap sect narrow" style="--mc:${m.color}"><nav class="crumbs"><a href="#/module/${m.id}">${m.title}</a> › <span>Quiz</span></nav><h1 class="page-h">${m.icon} ${m.title} quiz</h1><div id="quiz" class="quiz"></div></div>`;
  }

  function mountQuiz(id) {
    const m = findModule(id), root = $('#quiz');
    if (!m || !root) return;
    let i = 0, score = 0;
    const N = m.quiz.length;
    function q() {
      if (i >= N) return end();
      const it = m.quiz[i];
      root.innerHTML = `
        <div class="bar" aria-hidden="true"><i style="width:${(i / N) * 100}%"></i></div>
        <p class="eyebrow">Question ${i + 1} of ${N}</p>
        <h2 class="q-text" id="qt">${it.q}</h2>
        <div class="q-opts" role="radiogroup" aria-labelledby="qt">${it.options.map((o, k) => `<button class="q-opt" role="radio" aria-checked="false" data-k="${k}"><span class="q-l">${'ABCD'[k]}</span>${esc(o)}</button>`).join('')}</div>
        <div class="q-fb" role="status"></div>`;
      $$('.q-opt', root).forEach((b) => {
        b.onclick = () => {
          const k = +b.dataset.k, ok = k === it.answer;
          if (ok) score++;
          $$('.q-opt', root).forEach((x) => { x.disabled = true; if (+x.dataset.k === it.answer) x.classList.add('right'); });
          if (!ok) b.classList.add('wrong');
          b.setAttribute('aria-checked', 'true');
          const fb = $('.q-fb', root);
          const next = `<div><button class="btn primary" id="qNext">${i + 1 === N ? 'See results' : 'Next question'} →</button></div>`;
          if (ok) {
            fb.className = 'q-fb q-next';
            fb.innerHTML = next;
          } else {
            fb.className = 'q-fb show bad';
            fb.innerHTML = `<b>Not quite.</b> ${it.explain}${next}`;
          }
          const nb = $('#qNext'); nb.focus(); nb.onclick = () => { i++; q(); };
        };
      });
    }
    function end() {
      const prevBest = quizBest(m);
      const gain = Math.max(0, score - Math.max(prevBest, 0)) * XP_PER_QUIZ_POINT;
      S.quiz[m.id] = { best: Math.max(prevBest, score), last: score };
      save();
      const passed = score >= PASS_SCORE;
      root.innerHTML = `
        <div class="results">
          <div class="big-score ${passed ? 'ok' : ''}" aria-hidden="true">${score}/${N}</div>
          <h2>${score === N ? 'Perfect.' : passed ? 'You passed.' : 'Not yet.'}</h2>
          <p>${passed ? `You know <b>${m.title}</b>.` : `You need ${PASS_SCORE}/${N} to pass. Review the lessons, then try again.`}
          ${gain ? `<br><b>+${gain} XP</b> earned.` : prevBest >= 0 ? '<br>Beat your best score to earn more XP.' : ''}</p>
          <div class="btn-row center">
            <button class="btn ghost" id="retry">↻ Retry quiz</button>
            ${passed ? `<a class="btn primary" href="${nextAfterModule(m)}">${allDone() ? '🎓 Get your certificate' : 'Continue →'}</a>` : `<a class="btn primary" href="#/module/${m.id}">Review lessons</a>`}
          </div>
        </div>`;
      $('#retry').onclick = () => { i = 0; score = 0; q(); };
      if (gain) addXP(gain, `Quiz: ${m.title} (${score}/${N})`);
      if (passed) { confetti(); checkBadges(); }
    }
    q();
  }
  function nextAfterModule(m) {
    if (allDone()) return '#/certificate';
    const idx = MODULES.indexOf(m);
    const nxt = MODULES.slice(idx + 1).concat(MODULES.slice(0, idx)).find((x) => !moduleDone(x));
    return nxt ? '#/module/' + nxt.id : '#/dashboard';
  }

  /* ---------- Dashboard ---------- */
  function viewDashboard() {
    const lv = levelOf(S.xp), cur = LEVELS[lv], nxt = LEVELS[lv + 1];
    const pct = nxt ? Math.round(((S.xp - cur.xp) / (nxt.xp - cur.xp)) * 100) : 100;
    const earned = BADGES.filter((b) => S.badges[b.id]).length;
    const next = continuePlan();
    const kicker = S.name ? `${S.name}, ${next.tail}` : next.tail.charAt(0).toUpperCase() + next.tail.slice(1);
    const earnedBadges = BADGES.filter((b) => S.badges[b.id]);
    const locked = BADGES.map((b, i) => ({ b, i, left: stepsLeft(b) })).filter((x) => !S.badges[x.b.id]).sort((a, c) => a.left - c.left || a.i - c.i);
    const next3 = locked.slice(0, 3).map((x) => x.b);
    const later = locked.slice(3).map((x) => x.b);
    const ic = (paths) => `<svg class="dash-ic" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    const flame = ic('<path d="M12 21a6 6 0 0 0 6-6c0-3.2-2.2-5.2-2.2-5.2s.2 2-1.2 2.8C14.2 10.2 13 7 12 5c-1.6 2.4-4.2 4.6-4.2 8A6 6 0 0 0 12 21z"/>');
    const medal = ic('<circle cx="12" cy="14.5" r="4.5"/><path d="M9.2 10.2 8 3.5h3.2L12 7l.8-3.5H16l-1.2 6.7"/>');
    const check = ic('<circle cx="12" cy="12" r="8"/><path d="m8.2 12.2 2.4 2.4 5-5.2"/>');
    return `<div class="wrap sect dash">
      <h1 class="page-h">Your dashboard</h1>
      <div class="card dash-next">
        <div>
          <p class="eyebrow" id="dashKicker" data-tail="${esc(next.tail)}">${esc(kicker)}</p>
          <h2>${esc(next.title)}</h2>
          ${next.meta ? `<p>${esc(next.meta)}</p>` : ''}
        </div>
        <a class="dash-go" href="${next.href}">${esc(next.label)} →</a>
      </div>
      <div class="dash-top">
        <div class="card dcard dash-level">
          <p class="dash-k">Your level</p>
          <p class="dash-num">${String(lv + 1).padStart(2, '0')}</p>
          <p class="dash-name">${esc(cur.name)}</p>
          <div class="bar thick" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progress to next level"><i style="width:${pct}%"></i></div>
          <p class="dash-xp">${S.xp} / ${nxt ? nxt.xp : S.xp} XP</p>
          <p class="dash-sub">${nxt ? `${nxt.xp - S.xp} XP to Level ${lv + 2} (${esc(nxt.name)})` : 'Max level reached. You are an AI Sage!'}</p>
          <label class="namebox">Your name <input id="nameIn" maxlength="40" placeholder="Enter your name" value="${esc(S.name)}"></label>
        </div>
        <div class="card dcard center dash-progress">${ring(pctDone(), 220, 'Complete')}<p class="dash-steps">${stepsDone()} of ${totalSteps} steps</p></div>
        <div class="card dcard dash-achieve">
          <h2 class="dash-ah">Achievements</h2>
          <ul class="dash-stats">
            <li>${flame}<span><b>${S.streak.count}</b> day streak</span></li>
            <li>${medal}<span><b>${earned}/${BADGES.length}</b> badges</span></li>
            <li>${check}<span><b>${Object.keys(S.acts).length}/${allLessons.length}</b> activities</span></li>
          </ul>
        </div>
      </div>

      <section class="dash-block">
        <h2 class="sect-h">Your learning journey</h2>
        <div class="path-grid dash-journey">${MODULES.map(journeyCard).join('')}</div>
      </section>

      <section class="dash-block ach-block">
        <div class="ach-head">
          <h2>Your achievements</h2>
          <p>${earned} of ${BADGES.length} earned</p>
        </div>
        <div class="ach-grid">${earnedBadges.map((b) => badgeCard(b)).join('')}${next3.map((b) => badgeCard(b, 'next')).join('')}${later.length ? `<div class="ach-more" id="badgeMore" hidden>${later.map((b) => badgeCard(b)).join('')}</div>` : ''}</div>
        ${later.length ? `<button type="button" class="ach-all" id="badgeAllBtn" aria-expanded="false" aria-controls="badgeMore">View all achievements →</button>` : ''}
      </section>

      ${allDone() ? `<div class="cta-band"><div><h2>You completed AI Quest</h2><p>Download your certificate of completion.</p></div><a class="btn primary big" href="#/certificate">View certificate</a></div>` : ''}

      <section class="dash-block">
        <h2 class="sect-h">Recent activity</h2>
        ${S.log.length ? `<ul class="log">${S.log.slice(0, 8).map((e) => `<li><b>+${e.n} XP</b> ${esc(e.label)}<time>${new Date(e.t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time></li>`).join('')}</ul>` : `<div class="dash-empty">
          <span class="dash-empty-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M15 4.5V8h4"/><path d="M8 12h8M8 15.5h5"/></svg></span>
          <h3>Nothing here yet</h3>
          <p>Finish a lesson and the XP you earn will show up in this space.</p>
          <a class="dash-empty-go" href="${next.href}">Start Learning</a>
        </div>`}
      </section>

      <section class="dash-block dash-settings">
        <details>
          <summary>Settings</summary>
          <p>Progress stays in this browser. Resetting clears your name, XP, lessons, and badges.</p>
          <button class="btn ghost small" id="resetBtn" type="button">Reset progress</button>
        </details>
      </section>
    </div>`;
  }

  function mountDashboard() {
    const n = $('#nameIn');
    if (n) n.oninput = () => {
      S.name = n.value.trim(); save();
      const k = $('#dashKicker');
      if (k) k.textContent = S.name ? `${S.name}, ${k.dataset.tail}` : k.dataset.tail.charAt(0).toUpperCase() + k.dataset.tail.slice(1);
    };
    const allBtn = $('#badgeAllBtn'), more = $('#badgeMore');
    if (allBtn && more) allBtn.onclick = () => {
      const open = more.hidden;
      more.hidden = !open;
      allBtn.setAttribute('aria-expanded', String(open));
      allBtn.textContent = open ? 'Show less' : 'View all achievements →';
    };
    const r = $('#resetBtn');
    if (r) r.onclick = () => {
      if (confirm('Reset ALL progress, XP and badges? This cannot be undone.')) {
        const theme = S.theme; store.clear(); S = fresh(); S.theme = theme; S.streak = { count: 1, last: dayStr(new Date()) }; S.best = 1; save(); updateChip(); render();
      }
    };
  }

  /* ---------- Certificate ---------- */
  function viewCertificate() {
    if (!allDone()) return `<div class="wrap sect narrow"><h1 class="page-h">🔒 Certificate locked</h1><p class="sect-p">Complete every lesson and pass every quiz to earn your certificate. You're ${pctDone()}% there.</p><a class="btn primary" href="#/dashboard">Back to dashboard</a></div>`;
    const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    return `<div class="wrap sect narrow">
      <div class="cert-actions no-print"><label class="namebox">Name on certificate <input id="certName" maxlength="40" value="${esc(S.name)}" placeholder="Your name"></label><button class="btn primary" id="printBtn">🖨️ Print / Save as PDF</button></div>
      <div class="cert" id="cert">
        <div class="cert-in">
          <p class="cert-k">AI Quest · Certificate of Completion</p>
          <p>This certifies that</p>
          <h2 id="certNameOut">${esc(S.name || 'Your Name')}</h2>
          <p>has completed all modules of the AI learning portal, covering <b>AI Foundations</b>, <b>AI Tools &amp; Techniques</b>, and <b>Ethical AI Use</b>, earning <b>${S.xp} XP</b> and <b>${Object.keys(S.badges).length} badges</b>.</p>
          <div class="cert-foot"><span>${date}</span><span class="cert-seal" aria-hidden="true">🎓</span><span>Level ${levelOf(S.xp) + 1} · ${LEVELS[levelOf(S.xp)].name}</span></div>
        </div></div></div>`;
  }
  function mountCertificate() {
    const i = $('#certName');
    if (i) i.oninput = () => { S.name = i.value.trim(); save(); $('#certNameOut').textContent = S.name || 'Your Name'; };
    const p = $('#printBtn'); if (p) p.onclick = () => window.print();
  }

  /* ---------- References ---------- */
  function viewReferences() {
    const items = [
      { n: 1, cite: 'Pew Research Center (2025). Teens, Social Media and AI Chatbots 2025.', lesson: 'foundations-1' },
      { n: 2, cite: 'OECD. Recommendation of the Council on Artificial Intelligence.', lesson: 'foundations-1' },
      { n: 3, cite: 'Google. Introduction to Machine Learning.', lesson: 'foundations-1' },
      { n: 4, cite: 'Google. The Founding and Future of AI.', lesson: 'foundations-1' },
      { n: 3, cite: 'Google. What Is Machine Learning?', lesson: 'foundations-2' },
      { n: 5, cite: 'Fisher, R. A. Iris Dataset (1936).', lesson: 'foundations-2' },
      { n: 6, cite: 'Google. Neural Network Training.', lesson: 'foundations-2' },
      { n: 7, cite: 'Google. Overfitting.', lesson: 'foundations-2' },
      { n: 8, cite: 'Pew Research Center. How Teens Use and View AI.', lesson: 'foundations-3' },
      { n: 9, cite: 'Google. What\'s a Large Language Model?', lesson: 'foundations-3' },
      { n: 10, cite: 'OpenAI. Understanding and Counting Tokens.', lesson: 'foundations-3' },
      { n: 11, cite: 'Google Cloud. Generative AI Glossary.', lesson: 'foundations-3' },
      { n: 12, cite: 'NIST. Generative AI Risk Management Profile.', lesson: 'foundations-4' },
      { n: 13, cite: 'Walters & Wilder. Fabrication and Errors in ChatGPT Citations.', lesson: 'foundations-4' },
      { n: 14, cite: 'OpenAI. Why Language Models Hallucinate.', lesson: 'foundations-4' },
      { n: 15, cite: 'Stanford — AI Tools in Teaching and Learning', lesson: 'tools-1' },
      { n: 16, cite: 'Stanford — Exploring the Pedagogical Uses of AI Chatbots', lesson: 'tools-1' },
      { n: 17, cite: 'UNESCO — Guidance for Generative AI in Education and Research', lesson: 'tools-1' },
      { n: 18, cite: 'Google — Prompt design strategies', lesson: 'tools-2' },
      { n: 19, cite: 'Google — Components of a prompt', lesson: 'tools-2' },
      { n: 20, cite: 'Brown et al. — Language Models are Few-Shot Learners', lesson: 'tools-2' },
      { n: 21, cite: 'Sclar et al. — Quantifying Language Models\' Sensitivity to Spurious Features in Prompt Design, ICLR 2024', lesson: 'tools-2' },
      { n: 16, cite: 'Stanford — Exploring the Pedagogical Uses of AI Chatbots', lesson: 'tools-3' },
      { n: 22, cite: 'Bastani et al. — Generative AI Without Guardrails Can Harm Learning', lesson: 'tools-3' },
      { n: 23, cite: 'Dunlosky et al. — Improving Students\' Learning With Effective Learning Techniques', lesson: 'tools-3' },
      { n: 22, cite: 'Bastani et al. — Generative AI Without Guardrails Can Harm Learning', lesson: 'tools-4' },
      { n: 24, cite: 'Caulfield — SIFT (The Four Moves)', lesson: 'tools-4' },
      { n: 25, cite: 'Princeton University — Media Literacy: SIFT', lesson: 'tools-4' },
      { n: 26, cite: 'Brodsky et al. — Lateral Reading Strategies', lesson: 'tools-4' },
      { n: 8, cite: 'Pew Research Center — How Teens Use and View AI', lesson: 'ethics-1' },
      { n: 27, cite: 'ICAI — Fundamental Values of Academic Integrity', lesson: 'ethics-1' },
      { n: 28, cite: 'Stanford — Academic Honesty and Stanford\'s Honor Code', lesson: 'ethics-1' },
      { n: 29, cite: 'MIT — Transparency & Purpose', lesson: 'ethics-1' },
      { n: 30, cite: 'Buolamwini & Gebru — Gender Shades', lesson: 'ethics-2' },
      { n: 31, cite: 'NIST — Demographic Effects in Face Recognition', lesson: 'ethics-2' },
      { n: 32, cite: 'Google — Identifying Bias', lesson: 'ethics-2' },
      { n: 33, cite: 'Google — Evaluating for Bias', lesson: 'ethics-2' },
      { n: 34, cite: 'Common Sense Media — Talk, Trust, and Trade-Offs', lesson: 'ethics-3' },
      { n: 35, cite: 'Stanford — User Privacy and Large Language Models', lesson: 'ethics-3' },
      { n: 36, cite: 'OpenAI — Data Controls in ChatGPT', lesson: 'ethics-3' },
      { n: 37, cite: 'FTC — AI Chatbot Inquiry', lesson: 'ethics-3' },
      { n: 38, cite: 'Diel et al. — Human Performance in Detecting Deepfakes', lesson: 'ethics-4' },
      { n: 39, cite: 'FTC — AI Family Emergency Scams', lesson: 'ethics-4' },
      { n: 40, cite: 'C2PA — Content Credentials Explainer', lesson: 'ethics-4' },
      { n: 41, cite: 'MLA — Citing Generative AI', lesson: 'ethics-4' }
    ];
    void items;
    const mla = [
      '[1] Pew Research Center. "Teens, Social Media and AI Chatbots 2025." 9 Dec. 2025, <a href="https://www.pewresearch.org/internet/2025/12/09/teens-social-media-and-ai-chatbots-2025/">https://www.pewresearch.org/internet/2025/12/09/teens-social-media-and-ai-chatbots-2025/</a>.',
      '[2] Organisation for Economic Co-operation and Development. <em>Recommendation of the Council on Artificial Intelligence</em>. OECD, 22 May 2019, <a href="https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449">https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449</a>.',
      '[3] Google. "What Is Machine Learning?" <em>Machine Learning</em>, Google for Developers, <a href="https://developers.google.com/machine-learning/intro-to-ml/what-is-ml">https://developers.google.com/machine-learning/intro-to-ml/what-is-ml</a>.',
      '[4] Google. "The Founding and Future of AI." Google.',
      '[5] Fisher, R. A. <em>Iris</em>. 1936. UCI Machine Learning Repository, <a href="https://archive.ics.uci.edu/dataset/53/iris">https://archive.ics.uci.edu/dataset/53/iris</a>.',
      '[6] Google. "Neural Networks: Training." <em>Machine Learning Crash Course</em>, Google for Developers, <a href="https://developers.google.com/machine-learning/crash-course/neural-networks">https://developers.google.com/machine-learning/crash-course/neural-networks</a>.',
      '[7] Google. "Overfitting." <em>Machine Learning Crash Course</em>, Google for Developers, <a href="https://developers.google.com/machine-learning/crash-course/overfitting">https://developers.google.com/machine-learning/crash-course/overfitting</a>.',
      '[8] Pew Research Center. "How Teens Use and View AI." 24 Feb. 2026, <a href="https://www.pewresearch.org/internet/2026/02/24/how-teens-use-and-view-ai/">https://www.pewresearch.org/internet/2026/02/24/how-teens-use-and-view-ai/</a>.',
      '[9] Google. "What\'s a Large Language Model?" Google.',
      '[10] OpenAI. "What Are Tokens and How to Count Them?" <em>OpenAI Help Center</em>, <a href="https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them">https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them</a>.',
      '[11] Google Cloud. "Generative AI Glossary." <em>Vertex AI</em>, <a href="https://cloud.google.com/vertex-ai/generative-ai/docs/glossary">https://cloud.google.com/vertex-ai/generative-ai/docs/glossary</a>.',
      '[12] National Institute of Standards and Technology. <em>Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile</em>. NIST AI 600-1, July 2024, <a href="https://doi.org/10.6028/NIST.AI.600-1">https://doi.org/10.6028/NIST.AI.600-1</a>.',
      '[13] Walters, William H., and Esther Isabelle Wilder. "Fabrication and Errors in the Bibliographic Citations Generated by ChatGPT." <em>Scientific Reports</em>, vol. 13, 2023, article 14045, <a href="https://doi.org/10.1038/s41598-023-41032-5">https://doi.org/10.1038/s41598-023-41032-5</a>.',
      '[14] OpenAI. "Why Language Models Hallucinate." 5 Sept. 2025, <a href="https://openai.com/index/why-language-models-hallucinate/">https://openai.com/index/why-language-models-hallucinate/</a>.',
      '[15] Stanford University. "AI Tools in Teaching and Learning." Stanford Teaching Commons.',
      '[16] Stanford University. "Exploring the Pedagogical Uses of AI Chatbots." Stanford Teaching Commons.',
      '[17] UNESCO. <em>Guidance for Generative AI in Education and Research</em>. UNESCO, 2023, <a href="https://unesdoc.unesco.org/ark:/48223/pf0000386693">https://unesdoc.unesco.org/ark:/48223/pf0000386693</a>.',
      '[18] Google. "Prompt Design Strategies." <em>Vertex AI</em>, Google Cloud, <a href="https://cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/prompt-design-strategies">https://cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/prompt-design-strategies</a>.',
      '[19] Google. "Components of a Prompt." <em>Vertex AI</em>, Google Cloud.',
      '[20] Brown, Tom B., et al. "Language Models Are Few-Shot Learners." <em>Advances in Neural Information Processing Systems</em>, vol. 33, 2020, pp. 1877–1901, <a href="https://arxiv.org/abs/2005.14165">https://arxiv.org/abs/2005.14165</a>.',
      '[21] Sclar, Melanie, et al. "Quantifying Language Models\' Sensitivity to Spurious Features in Prompt Design or: How I Learned to Start Worrying about Prompt Formatting." <em>International Conference on Learning Representations</em>, 2024, <a href="https://arxiv.org/abs/2310.11324">https://arxiv.org/abs/2310.11324</a>.',
      '[22] Bastani, Hamsa, et al. "Generative AI without Guardrails Can Harm Learning: Evidence from High School Mathematics." <em>Proceedings of the National Academy of Sciences</em>, vol. 122, no. 26, 2025, e2422633122, <a href="https://doi.org/10.1073/pnas.2422633122">https://doi.org/10.1073/pnas.2422633122</a>.',
      '[23] Dunlosky, John, et al. "Improving Students\' Learning with Effective Learning Techniques: Promising Directions from Cognitive and Educational Psychology." <em>Psychological Science in the Public Interest</em>, vol. 14, no. 1, 2013, pp. 4–58.',
      '[24] Caulfield, Mike. "SIFT (The Four Moves)." <em>Hapgood</em>, 19 June 2019, <a href="https://hapgood.us/2019/06/19/sift-the-four-moves/">https://hapgood.us/2019/06/19/sift-the-four-moves/</a>.',
      '[25] Princeton University Library. "Media Literacy: SIFT." Princeton University Library.',
      '[26] Brodsky, Jessica E., et al. "Instruction Increases Canadian Students\' Preference for and Use of Lateral Reading Strategies to Fact-Check Online Information." <em>AERA Open</em>, vol. 9, 2023, <a href="https://doi.org/10.1177/23328584231192106">https://doi.org/10.1177/23328584231192106</a>.',
      '[27] International Center for Academic Integrity. <em>The Fundamental Values of Academic Integrity</em>. 3rd ed., ICAI, 2021, <a href="https://academicintegrity.org/">https://academicintegrity.org/</a>.',
      '[28] Stanford University. "Honor Code." Office of Community Standards, <a href="https://communitystandards.stanford.edu/policies-and-guidance/honor-code">https://communitystandards.stanford.edu/policies-and-guidance/honor-code</a>.',
      '[29] Massachusetts Institute of Technology. "Transparency and Purpose." MIT.',
      '[30] Buolamwini, Joy, and Timnit Gebru. "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification." <em>Proceedings of Machine Learning Research</em>, vol. 81, 2018, pp. 77–91.',
      '[31] Grother, Patrick, et al. <em>Face Recognition Vendor Test (FRVT) Part 3: Demographic Effects</em>. NIST Interagency Report 8280, National Institute of Standards and Technology, Dec. 2019, <a href="https://doi.org/10.6028/NIST.IR.8280">https://doi.org/10.6028/NIST.IR.8280</a>.',
      '[32] Google. "Identifying Bias." <em>Machine Learning Crash Course</em>, Google for Developers, <a href="https://developers.google.com/machine-learning/crash-course/fairness/identifying-bias">https://developers.google.com/machine-learning/crash-course/fairness/identifying-bias</a>.',
      '[33] Google. "Evaluating for Bias." <em>Machine Learning Crash Course</em>, Google for Developers, <a href="https://developers.google.com/machine-learning/crash-course/fairness/evaluating-for-bias">https://developers.google.com/machine-learning/crash-course/fairness/evaluating-for-bias</a>.',
      '[34] Common Sense Media. <em>Talk, Trust, and Trade-Offs: How and Why Teens Use AI Companions</em>. Common Sense Media, 2025.',
      '[35] Stanford University. "User Privacy and Large Language Models." Stanford University, 2025.',
      '[36] OpenAI. "Data Controls FAQ." <em>OpenAI Help Center</em>, <a href="https://help.openai.com/en/articles/7730893-data-controls-faq">https://help.openai.com/en/articles/7730893-data-controls-faq</a>.',
      '[37] Federal Trade Commission. "FTC Launches Inquiry into AI Chatbots." Federal Trade Commission, Sept. 2025, <a href="https://www.ftc.gov/">https://www.ftc.gov/</a>.',
      '[38] Diel, Alexander, et al. "Human Performance in Detecting Deepfakes: A Systematic Review and Meta-Analysis of 56 Papers." <em>Computers in Human Behavior Reports</em>, vol. 16, 2024, article 100538, <a href="https://doi.org/10.1016/j.chbr.2024.100538">https://doi.org/10.1016/j.chbr.2024.100538</a>.',
      '[39] Federal Trade Commission. "Family Emergency Scams." <em>FTC Consumer Advice</em>, <a href="https://consumer.ftc.gov/articles/family-emergency-scams">https://consumer.ftc.gov/articles/family-emergency-scams</a>.',
      '[40] Coalition for Content Provenance and Authenticity. "Content Credentials." C2PA, <a href="https://c2pa.org/">https://c2pa.org/</a>.',
      '[41] Modern Language Association. "How Do I Cite Generative AI in MLA Style?" <em>MLA Style Center</em>, <a href="https://style.mla.org/citing-generative-ai/">https://style.mla.org/citing-generative-ai/</a>.'
    ];
    const slot = (n, cls) => Array.from({ length: n }, () => `<article class="${cls}"></article>`).join('');
    const docIcon = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M14 3.5V8h4.5"/></svg>';
    const linkIcon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/></svg>';
    const codeIcon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4M16 8l4 4-4 4"/></svg>';
    const globeIcon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.2 2.4 3.3 5.1 3.3 8S14.2 17.6 12 20c-2.2-2.4-3.3-5.1-3.3-8S9.8 6.4 12 4Z"/></svg>';
    return `<div class="wrap sect ref-page">
      <h1 class="sr">References</h1>
      <section class="ref-block">
        <h2 class="ref-h">${docIcon} TSA Documents</h2>
        <p class="ref-lead">These PDFs are embedded for judging and documentation review.</p>
        <div class="ref-docs">
          <article class="ref-doc"><div class="ref-doc-top"><h3></h3><p class="ref-acts"><span>Open in New Tab</span><span>Download PDF</span></p></div><p class="ref-empty"></p></article>
          <article class="ref-doc"><div class="ref-doc-top"><h3></h3><p class="ref-acts"><span>Open in New Tab</span><span>Download PDF</span></p></div><p class="ref-empty"></p></article>
        </div>
      </section>
      <section class="ref-block">
        <h2 class="ref-h">${linkIcon} Research Sources</h2>
        <p class="ref-lead">Works cited in the lessons, in MLA format. The numbers match the citations in each lesson.</p>
        <ol class="ref-mla">${mla.map((c) => `<li>${c}</li>`).join('')}</ol>
      </section>
      <section class="ref-block">
        <h2 class="ref-h">${linkIcon} Organization Information Sources</h2>
        <p class="ref-lead"></p>
        <div class="ref-grid">${slot(8, 'ref-card ref-card-line')}</div>
      </section>
      <section class="ref-block">
        <div class="ref-grid">${slot(4, 'ref-card ref-card-line')}</div>
        <h2 class="ref-h">Published Content Image Citations</h2>
        <p class="ref-lead"></p>
        <p class="ref-note"></p>
        <h2 class="ref-h">Homepage Testimonial Image Citations</h2>
        <p class="ref-lead"></p>
        <div class="ref-grid">${slot(4, 'ref-card ref-card-tall')}</div>
      </section>
      <section class="ref-split">
        <div>
          <h2 class="ref-h">${codeIcon} Code Stack &amp; Docs</h2>
          <p class="ref-lead ref-copy"></p>
          <div class="ref-grid">${slot(4, 'ref-card ref-card-line')}</div>
        </div>
        <div>
          <h2 class="ref-h">${globeIcon} Image Sources</h2>
          <p class="ref-lead ref-copy"></p>
          <div class="ref-grid">${slot(6, 'ref-card ref-card-url')}</div>
        </div>
      </section>
    </div>`;
  }

  /* ---------- Glossary ---------- */
  function viewGlossary() {
    const labels = { foundations: 'Foundations', tools: 'AI Tools', ethics: 'Ethics' };
    return `<div class="gl-page">
      <header class="gl-hero">
        <div class="wrap">
          <p class="gl-kicker">Your guide to AI terminology</p>
          <h1>The AI Glossary</h1>
          <p class="gl-lead">Understand the language behind the machine.</p>
          <label class="sr" for="gq">Search glossary</label>
          <div class="gl-search">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16.5 20 20.5"/></svg>
            <input id="gq" type="search" placeholder="Search for a term..." autocomplete="off">
          </div>
        </div>
      </header>
      <div class="wrap gl-main">
        <div class="gl-filters" id="glFilters" role="group" aria-label="Filter by module">
          <button type="button" class="on" data-mod="all" aria-pressed="true">All terms</button>
          ${MODULES.map((m) => `<button type="button" data-mod="${m.id}" aria-pressed="false">${esc(labels[m.id] || m.title)}</button>`).join('')}
        </div>
        <div id="gl"></div>
      </div>
    </div>`;
  }
  function mountGlossary() {
    const gl = $('#gl'), gq = $('#gq');
    const buttons = [...document.querySelectorAll('#glFilters button')];
    let mod = 'all';
    const draw = () => {
      const q = gq.value.toLowerCase().trim();
      const rows = GLOSSARY.map((g) => ({ ...g, lesson: findLesson(g.lesson) })).filter((g) => g.lesson && (mod === 'all' || g.lesson.mod.id === mod) && (!q || g.t.toLowerCase().includes(q) || g.d.toLowerCase().includes(q) || g.lesson.title.toLowerCase().includes(q))).sort((a, b) => a.t.localeCompare(b.t));
      const groups = new Map();
      rows.forEach((g) => {
        const letter = (g.t.match(/[A-Za-z]/) || ['#'])[0].toUpperCase();
        if (!groups.has(letter)) groups.set(letter, []);
        groups.get(letter).push(g);
      });
      if (!rows.length) { gl.innerHTML = '<p class="gl-empty">No matching terms.</p>'; return; }
      gl.innerHTML = [...groups.keys()].sort().map((letter) => `<section class="gl-letter">
        <div class="gl-mark"><h2>${letter}</h2><span></span></div>
        <div class="gl-grid">${groups.get(letter).map((g) => `<article class="gl-entry">
          <p class="gl-mod">${esc(g.lesson.mod.title)}</p>
          <h3>${esc(g.t)}</h3>
          <p>${esc(g.d)}</p>
          <a href="#/lesson/${g.lesson.id}">Explore lesson →</a>
        </article>`).join('')}</div>
      </section>`).join('');
    };
    buttons.forEach((b) => (b.onclick = () => {
      mod = b.dataset.mod;
      buttons.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      draw();
    }));
    gq.oninput = draw; draw();
  }

  function viewNotFound() {
    return `<div class="wrap sect narrow"><h1 class="page-h">Page not found</h1><p class="sect-p">That page doesn't exist.</p><a class="btn primary" href="#/home">Go home</a></div>`;
  }

  /* ============================== Router ============================== */
  const TITLE = 'AI Quest: Learn AI, Use It Wisely';
  function render() {
    const parts = (location.hash.replace(/^#\/?/, '') || 'home').split('/');
    const [r, id] = parts;
    let html, mount, title = TITLE, nav = r;
    switch (r) {
      case 'home': html = viewHome(); mount = heroNet; break;
      case 'modules': html = viewModules(); mount = mountModules; title = 'Modules · ' + TITLE; break;
      case 'module': html = viewModule(id); title = (findModule(id) || {}).title + ' · ' + TITLE; nav = 'modules'; break;
      case 'lesson': html = viewLesson(id); mount = () => mountLesson(id); title = ((findLesson(id) || {}).title || 'Lesson') + ' · ' + TITLE; nav = 'modules'; break;
      case 'quiz': html = viewQuiz(id); mount = () => mountQuiz(id); title = 'Quiz · ' + TITLE; nav = 'modules'; break;
      case 'dashboard': html = viewDashboard(); mount = mountDashboard; title = 'Dashboard · ' + TITLE; break;
      case 'certificate': html = viewCertificate(); mount = mountCertificate; title = 'Certificate · ' + TITLE; nav = 'dashboard'; break;
      case 'arcade': html = '<div id="arcadeRoot"></div>'; mount = () => window.AIQ_ARCADE.mount($('#arcadeRoot')); title = 'Arcade · ' + TITLE; break;
      case 'glossary': html = viewGlossary(); mount = mountGlossary; title = 'Glossary · ' + TITLE; break;
      case 'references': html = viewReferences(); title = 'References · ' + TITLE; break;
      default: html = viewNotFound(); nav = '';
    }
    cancelAnimationFrame(heroSlot.id);
    cancelAnimationFrame(whySlot.id);
    cancelAnimationFrame(pathSlot.id);
    if (pathSlot.ro) { pathSlot.ro.disconnect(); pathSlot.ro = null; }
    window.AIQ_ARCADE.unmount();
    app.innerHTML = html;
    document.body.classList.toggle('page-dash', r === 'dashboard');
    document.body.classList.toggle('page-mods', r === 'modules');
    document.body.classList.toggle('page-arcade', r === 'arcade');
    document.body.classList.toggle('page-glos', r === 'glossary');
    document.body.classList.toggle('page-lesson', r === 'lesson');
    document.body.classList.toggle('page-mod', r === 'module');
    document.body.classList.toggle('page-ref', r === 'references');
    document.body.classList.toggle('nav-forest', ivoryPage(r));
    document.title = title;
    $$('.nav a').forEach((a) => { const on = a.dataset.nav === nav; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    $('#nav').classList.remove('open'); $('#navBtn').setAttribute('aria-expanded', 'false');
    if (mount) mount();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', render);

  /* ============================== Chrome ============================== */
  function ivoryPage(route) {
    if (route === 'lesson' || route === 'module' || route === 'glossary' || route === 'references') return true;
    if (route === 'home' || route === 'dashboard' || route === 'modules' || route === 'arcade') return false;
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') return true;
    if (theme === 'dark') return false;
    return !matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function setTheme(t) {
    if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
    const dark = t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    $('#themeBtn').textContent = dark ? '☀️' : '🌙';
    $('#themeBtn').setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    const route = (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0];
    document.body.classList.toggle('nav-forest', ivoryPage(route));
  }
  $('#themeBtn').onclick = () => {
    const dark = document.documentElement.getAttribute('data-theme') ? document.documentElement.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    S.theme = dark ? 'light' : 'dark'; save(); setTheme(S.theme);
  };
  $('#navBtn').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#navBtn').setAttribute('aria-expanded', o); };
  $('#yr').textContent = new Date().getFullYear();

  window.AIQ_APP = { confetti, toast };
  setTheme(S.theme);
  updateChip();
  checkBadges();
  render();
})();
