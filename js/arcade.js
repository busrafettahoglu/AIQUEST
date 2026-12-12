/* AI Quest Arcade — learn → earn → play loop, adaptive questions, unlocks, achievements. */
window.AIQ_ARCADE = (function () {
  'use strict';
  const { CONCEPTS, Q } = window.AIQ_QUESTIONS;
  const { GAMES, Sound } = window.AIQ_GAMES;
  const KEY = 'ai-quest-arcade-v1';
  const NEED = 3; // correct answers in a row before a game
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const PATH = {
    sound: '<path d="M4 9.5v5h3.2L12 18.5V5.5L7.2 9.5H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 7a7 7 0 0 1 0 10"/>',
    mute: '<path d="M4 9.5v5h3.2L12 18.5V5.5L7.2 9.5H4z"/><path d="M16 10l4 4M20 10l-4 4"/>',
    star: '<path d="m12 3.2 2.2 5.6 5.8.6-4.4 3.8 1.3 5.8L12 16.2 6.9 19l1.3-5.8L3.8 9.4l5.8-.6z"/>',
    game: '<rect x="2.5" y="7" width="19" height="10.5" rx="5"/><path d="M7.2 12.2h3.2M8.8 10.6v3.2"/><circle cx="15.4" cy="11.2" r=".85" fill="currentColor" stroke="none"/><circle cx="17.5" cy="13.2" r=".85" fill="currentColor" stroke="none"/>',
    flame: '<path d="M12 2.8c.6 2.8 3.6 4.2 3.6 7.4 0 2.2-1.6 3.6-3.6 3.6S8.4 12.4 8.4 10.2c0-1 .5-1.8 1-2.6-.6 1.2-.4 2.2-.4 2.2S8 8.2 9.2 6.6C10 5.2 12 2.8 12 2.8z"/><path d="M9.2 14.2c-1.1 1.1-1.8 2.3-1.8 3.6C7.4 20.2 9.2 21.5 12 21.5s4.6-1.3 4.6-3.7c0-1.6-.9-2.8-2-3.8"/>',
    medal: '<circle cx="12" cy="15" r="5"/><path d="M8.4 14.4 6.2 4.2h3.2L12 9l2.6-4.8h3.2l-2.2 10.2"/>',
    lock: '<rect x="6" y="10.5" width="12" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    unlock: '<rect x="6" y="10.5" width="12" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.7-1.5"/>',
    book: '<path d="M5 5.2h5.8A2.6 2.6 0 0 1 13.4 7.8V19a2 2 0 0 0-2-1.5H5z"/><path d="M19 5.2h-5.8A2.6 2.6 0 0 0 10.6 7.8V19a2 2 0 0 1 2-1.5H19z"/>',
    check: '<path d="M5 12.5 9.2 17 19 7"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    trophy: '<path d="M8 4h8v5.5a4 4 0 0 1-8 0z"/><path d="M8 6H5.6A2.4 2.4 0 0 0 8 9"/><path d="M16 6h2.4A2.4 2.4 0 0 1 16 9"/><path d="M12 13.5V17M9 20h6"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4.2V9h-4.8"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="15" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="9" r=".9" fill="currentColor" stroke="none"/><circle cx="9" cy="15" r=".9" fill="currentColor" stroke="none"/>',
    spark: '<path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M6.2 6.2l2.4 2.4M15.4 15.4l2.4 2.4M17.8 6.2l-2.4 2.4M8.6 15.4 6.2 17.8"/>',
    rise: '<path d="M4 16a8 8 0 1 0 2.2-5.4"/><path d="M4 6.5V11h4.5"/>',
    brain: '<path d="M9 7.8A2.4 2.4 0 0 1 12 5.8a2.4 2.4 0 0 1 3.2 2.2A2.3 2.3 0 0 1 18 10.6c0 1-.5 1.8-1.2 2.2.5.5.8 1.2.8 2A2.5 2.5 0 0 1 15.2 17a2.5 2.5 0 0 1-3.2 1.6A2.5 2.5 0 0 1 8.8 17 2.5 2.5 0 0 1 6.4 14.8c0-.8.3-1.5.8-2A2.3 2.3 0 0 1 6 10.6 2.3 2.3 0 0 1 9 7.8z"/><path d="M12 8v10"/>',
    gem: '<path d="M4 9.5 8.2 4h7.6L20 9.5 12 20z"/><path d="M4 9.5h16M8.2 4 12 9.5 15.8 4M12 9.5V20"/>',
    bolt: '<path d="M13 2.8 5.8 13h5.2l-.8 8.2L18.4 11h-5.2z"/>',
    key: '<circle cx="8.2" cy="12" r="3.2"/><path d="M11.2 12H20l-1.8 2M16.6 12l1.6 2"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    layers: '<path d="m4 8 8-4 8 4-8 4z"/><path d="m4 12 8 4 8-4"/><path d="m4 16 8 4 8-4"/>'
  };
  const ic = (name, size) => `<svg class="ax-ic" viewBox="0 0 24 24" width="${size || 22}" height="${size || 22}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATH[name] || ''}</svg>`;
  const GAME_MARK = { star: 'star', stack: 'layers' };
  const gameMark = (g, open, size) => ic(open ? (GAME_MARK[g.id] || 'game') : 'lock', size || (open ? 26 : 20));

  /* ----- unlock tables ----- */
  const GAME_NEED = { star: 0, stack: 0 }; // sessions played
  const LOOK = { bg: ['#263E35', '#3E6756'], accent: '#D8E58B' };
  const ACH = [
    { id: 'first', i: 'spark', n: 'First Spark', d: 'Answer your first question correctly.', t: (s) => s.correct >= 1 },
    { id: 'rookie', i: 'game', n: 'Arcade Rookie', d: 'Play your first arcade session.', t: (s) => s.sessions >= 1 },
    { id: 'streak', i: 'flame', n: 'Hot Streak', d: 'Get 5 correct answers in a row.', t: (s) => s.bestStreak >= 5 },
    { id: 'comeback', i: 'rise', n: 'Comeback Kid', d: 'Correctly answer a question you missed before.', t: (s) => s.reviewed >= 1 },
    { id: 'brain', i: 'brain', n: 'Brainiac', d: 'Answer 25 questions correctly.', t: (s) => s.correct >= 25 },
    { id: 'roller', i: 'gem', n: 'High Roller', d: 'Score 400+ in a single game.', t: (s) => s.topScore >= 400 },
    { id: 'combo', i: 'bolt', n: 'Combo King', d: 'Reach a 10x combo in one game.', t: (s) => s.bestCombo >= 10 },
    { id: 'collector', i: 'key', n: 'Collector', d: 'Play two arcade sessions.', t: (s) => s.sessions >= 2 },
    { id: 'all', i: 'target', n: 'All-Rounder', d: 'Play every mini-game at least once.', t: (s) => GAMES.every((g) => s.best[g.id] !== undefined) }
  ];

  /* ----- state ----- */
  const fresh = () => ({ pending: 0, owed: 0, correct: 0, wrong: 0, streak: 0, bestStreak: 0, n: 0, sessions: 0, points: 0, best: {}, bestCombo: 0, topScore: 0, seen: {}, weak: {}, review: [], recent: [], reviewed: 0, theme: 'candy', sound: true, ach: {}, lastGame: '', lastConcept: '', lastId: '', cur: null });
  let S, root, modal, cur = null, answered = false, running = null;
  const mem = {};
  function load() { try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || mem[KEY] || '{}')); } catch (_) { S = fresh(); } Sound.on = S.sound; }
  function save() { const j = JSON.stringify(S); try { localStorage.setItem(KEY, j); } catch (_) { mem[KEY] = j; } }
  const unlockedGame = (g) => S.sessions >= GAME_NEED[g.id];

  /* ----- adaptive question selection ----- */
  function accuracy() { const r = S.recent.slice(-6); return r.length ? r.filter(Boolean).length / r.length : .6; }
  function nextQuestion() {
    let q = null, review = false;
    const due = S.review.find((r) => r.due <= S.n);
    if (due) {
      S.review = S.review.filter((r) => r !== due);
      const sameC = Q.filter((x) => x.c === due.c && x.id !== S.lastId);
      const fresher = sameC.filter((x) => x.id !== due.id && (S.seen[x.id] || 0) <= Math.min(...sameC.map((y) => S.seen[y.id] || 0)) + 0);
      const pool = fresher.length ? fresher : sameC.filter((x) => x.id !== due.id);
      q = pool.length ? pick(pool) : Q.find((x) => x.id === due.id); review = true;
    }
    if (!q) {
      const acc = accuracy(), target = S.n < 4 ? 1 : acc >= .8 ? 3 : acc >= .5 ? 2 : 1;
      let pool = Q.filter((x) => x.id !== S.lastId && x.c !== S.lastConcept);
      const minSeen = Math.min(...pool.map((x) => S.seen[x.id] || 0));
      pool = pool.filter((x) => (S.seen[x.id] || 0) === minSeen);
      const w = pool.map((x) => (1 + (S.weak[x.c] || 0) * 1.5) / (1 + Math.abs(x.d - target) * 1.4));
      let r = Math.random() * w.reduce((a, b) => a + b, 0); q = pool[pool.length - 1];
      for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) { q = pool[i]; break; } }
    }
    const order = [0, 1, 2, 3].sort(() => Math.random() - .5);
    return { id: q.id, review, order };
  }
  const qOf = (id) => Q.find((x) => x.id === id);

  /* ----- confetti hook from the main app ----- */
  const confetti = () => { try { window.AIQ_APP && window.AIQ_APP.confetti(); } catch (_) { /* ignore */ } };

  /* ----- achievements ----- */
  function checkAch() {
    const fresh = [];
    ACH.forEach((a) => { if (!S.ach[a.id] && a.t(S)) { S.ach[a.id] = Date.now(); fresh.push(a); } });
    if (fresh.length) save();
    return fresh;
  }
  const achToast = (list) => list.forEach((a, i) => setTimeout(() => window.AIQ_APP && window.AIQ_APP.toast(`<span class="t-ic">${ic(a.i, 26)}</span><div><b>Achievement: ${a.n}</b><small>${a.d}</small></div>`, 'badge'), 300 + i * 600));

  /* ====================== RENDER ====================== */
  function mount(el) {
    root = el; load();
    root.innerHTML = `
      <div class="wrap sect ax">
        <header class="ax-head">
          <div><p class="eyebrow">A short break</p><h1 class="page-h"><span class="ax-title-ic">${ic('game', 30)}</span>Arcade</h1>
          <p class="sect-p">Get 3 correct in a row, then play for 30 seconds. Star Catcher and Stack Tower.</p></div>
          <div class="ax-tools"><button class="btn small ghost ax-sound" id="axSound" aria-pressed="${S.sound}"></button></div>
        </header>
        <div class="ax-layout">
          <section class="ax-main" aria-live="polite">
            <div class="ax-meter" id="axMeter"></div>
            <div class="ax-card" id="axCard"></div>
          </section>
          <aside class="ax-side" id="axSide" aria-label="Arcade locker"></aside>
        </div>
      </div>`;
    root.querySelector('#axSound').onclick = () => { S.sound = !S.sound; Sound.on = S.sound; save(); paintSound(); if (S.sound) Sound.play('pop'); };
    paintSound(); paintMeter(); paintSide();
    if (S.owed > 0) showUnlock(); else showQuestion();
    document.addEventListener('keydown', onKey);
  }
  function unmount() {
    document.removeEventListener('keydown', onKey);
    if (running) { running.destroy(); running = null; }
    closeModal(); root = null;
  }
  function paintSound() { const b = root.querySelector('#axSound'); b.innerHTML = ic(S.sound ? 'sound' : 'mute', 20); b.setAttribute('aria-label', S.sound ? 'Sound on' : 'Sound off'); b.setAttribute('aria-pressed', S.sound); }

  function paintMeter() {
    const el = root.querySelector('#axMeter'), left = NEED - S.pending;
    el.innerHTML = `
      <div class="ax-pips" aria-hidden="true">${Array.from({ length: NEED }, (_, i) => `<span class="pip ${i < S.pending ? 'on' : ''}">${ic('star', 16)}</span>`).join('')}<span class="pip-game">${ic('game', 28)}</span></div>
      <div class="ax-meter-t"><b>${S.pending}/${NEED} in a row until Arcade Time!</b><small>${left === 1 ? 'One more in a row.' : left === NEED ? 'Three correct answers in a row.' : left + ' more, in a row.'}</small></div>
      <div class="ax-stats"><span title="Current streak">${ic('flame', 16)} ${S.streak}</span><span title="Arcade points">${ic('star', 16)} ${S.points}</span></div>`;
  }

  function paintSide() {
    const el = root.querySelector('#axSide');
    const weak = Object.entries(S.weak).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 4);
    el.innerHTML = `
      <div class="card ax-box"><h3>${ic('game', 18)} Mini-games</h3><ul class="ax-games">${GAMES.map((g) => {
        const ok = unlockedGame(g), need = GAME_NEED[g.id] - S.sessions;
        return `<li class="${ok ? '' : 'lock'}"><span class="gi">${gameMark(g, ok, 20)}</span><span class="gt"><b>${g.name}</b><small>${ok ? (S.best[g.id] !== undefined ? 'Best: ' + S.best[g.id] : 'Not played yet') : `Play ${need} more session${need === 1 ? '' : 's'} to unlock`}</small></span></li>`;
      }).join('')}</ul></div>
      <div class="card ax-box"><h3>${ic('medal', 18)} Achievements <small>${Object.keys(S.ach).length}/${ACH.length}</small></h3><div class="ax-ach">${ACH.map((a) => `<span class="ach ${S.ach[a.id] ? 'got' : ''}" title="${esc(a.n)}: ${esc(a.d)}"><i>${S.ach[a.id] ? ic(a.i, 20) : ic('lock', 18)}</i></span>`).join('')}</div></div>
      <div class="card ax-box"><h3>${ic('book', 18)} Concepts to review</h3>${weak.length ? `<ul class="ax-weak">${weak.map(([c]) => `<li><b>${CONCEPTS[c].label}</b><small>${CONCEPTS[c].mod}</small></li>`).join('')}</ul>` : '<p class="muted ax-nowk">No weak spots yet. Keep going!</p>'}
        <div class="ax-acc"><span>${ic('check', 16)} ${S.correct} correct</span><span>${ic('x', 16)} ${S.wrong} missed</span><span>${ic('trophy', 16)} Best streak ${S.bestStreak}</span></div></div>`;
  }

  /* ----- question card ----- */
  function showQuestion() {
    cur = nextQuestion(); answered = false;
    const q = qOf(cur.id), el = root.querySelector('#axCard'), cc = CONCEPTS[q.c];
    el.className = 'ax-card enter';
    el.innerHTML = `
      <div class="ax-qtop"><span class="chip-c">${cc.label}</span>${cur.review ? `<span class="chip-r">${ic('refresh', 14)} Review</span>` : ''}<span class="dots" title="Difficulty">${[1, 2, 3].map((i) => `<i class="${i <= q.d ? 'on' : ''}"></i>`).join('')}</span></div>
      <h2 class="ax-q" id="axQ">${esc(q.q)}</h2>
      <div class="ax-opts" role="group" aria-labelledby="axQ">${cur.order.map((oi, k) => `<button class="ax-opt" data-k="${oi}"><span class="q-l">${'ABCD'[k]}</span><span>${esc(q.o[oi])}</span></button>`).join('')}</div>
      <div class="ax-fb" id="axFb" role="status"></div>`;
    el.querySelectorAll('.ax-opt').forEach((b) => (b.onclick = () => answer(+b.dataset.k)));
    setTimeout(() => el.classList.remove('enter'), 400);
  }
  function answer(k) {
    if (answered) return; answered = true;
    const q = qOf(cur.id), ok = k === q.a, el = root.querySelector('#axCard');
    S.n++; S.seen[q.id] = (S.seen[q.id] || 0) + 1; S.lastId = q.id; S.lastConcept = q.c; S.recent.push(ok); S.recent = S.recent.slice(-10);
    let earned = false;
    if (ok) {
      S.correct++; S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak); S.weak[q.c] = Math.max(0, (S.weak[q.c] || 0) - 1); if (cur.review) S.reviewed++;
      S.pending++; if (S.pending >= NEED) { S.pending = 0; S.owed++; earned = true; }
      Sound.play('good');
    } else {
      S.wrong++; S.streak = 0; S.pending = 0; S.weak[q.c] = (S.weak[q.c] || 0) + 1; S.review.push({ id: q.id, c: q.c, due: S.n + 3 + Math.floor(Math.random() * 3) });
      Sound.play('bad');
    }
    save();
    el.querySelectorAll('.ax-opt').forEach((b) => { b.disabled = true; const i = +b.dataset.k; if (i === q.a) b.classList.add('right'); if (i === k && !ok) b.classList.add('wrong'); });
    const fb = el.querySelector('#axFb');
    fb.className = ok ? 'ax-fb show ax-next' : 'ax-fb show bad';
    fb.innerHTML = `${ok ? '' : `<b class="ax-mark">${ic('x', 18)} Not quite.</b> ${esc(q.e)}
      <div class="ax-note">${ic('refresh', 16)}<span>A miss resets your streak.</span></div>`}
      <button class="btn primary" id="axNext">${earned ? ic('game', 18) + ' Unlock arcade!' : 'Next question'} →</button>`;
    const nb = el.querySelector('#axNext'); nb.focus(); nb.onclick = () => (earned ? showUnlock() : showQuestion());
    paintMeter(); paintSide(); if (ok && S.pending === 1) root.querySelector('.pip.on')?.classList.add('pop');
    if (earned) { root.querySelectorAll('.pip').forEach((p) => p.classList.add('pop')); confetti(); }
    const a = checkAch(); if (a.length) { achToast(a); paintSide(); }
  }

  /* ----- modal helpers ----- */
  function openModal(html, cls) {
    closeModal(); modal = document.createElement('div'); modal.className = 'ax-modal ' + (cls || '');
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.innerHTML = `<div class="ax-modal-in">${html}</div>`;
    document.body.appendChild(modal); document.body.classList.add('gm-lock'); requestAnimationFrame(() => modal && modal.classList.add('in'));
    return modal;
  }
  function closeModal() { if (modal) { modal.remove(); modal = null; if (!running) document.body.classList.remove('gm-lock'); } }

  /* ----- Arcade Unlocked ----- */
  function showUnlock() {
    Sound.play('win'); confetti();
    const m = openModal(`
      <div class="unlock-head"><div class="unlock-ico" aria-hidden="true">${ic('game', 48)}</div><h2>Arcade Unlocked!</h2><p>You earned <b>30 seconds</b> of play${S.owed > 1 ? ` <span class="pill">${S.owed} sessions banked</span>` : ''}. Pick a game:</p></div>
      <div class="pick-grid">${GAMES.map((g) => {
        const ok = unlockedGame(g), need = GAME_NEED[g.id] - S.sessions;
        return `<button class="pick ${ok ? '' : 'lock'}" data-g="${g.id}" ${ok ? '' : 'disabled'}><span class="pi">${gameMark(g, ok, 28)}</span><b>${g.name}</b><small>${ok ? g.blurb : `Unlocks after ${need} more session${need === 1 ? '' : 's'}`}</small>${ok && S.best[g.id] !== undefined ? `<em>Best ${S.best[g.id]}</em>` : ''}</button>`;
      }).join('')}</div>
      <div class="btn-row center"><button class="btn primary big" id="axSurprise">${ic('dice', 18)} Surprise me</button></div>`, 'unlock');
    m.style.setProperty('--ac', LOOK.accent);
    m.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => startGame(b.dataset.g)));
    m.querySelector('#axSurprise').onclick = () => { const opts = GAMES.filter(unlockedGame), pool = opts.filter((g) => g.id !== S.lastGame); startGame(pick(pool.length ? pool : opts).id); };
    (m.querySelector('#axSurprise')).focus();
  }

  /* ----- run a game ----- */
  function startGame(id) {
    const def = GAMES.find((g) => g.id === id); if (!def || !unlockedGame(def)) return;
    S.owed = Math.max(0, S.owed - 1); S.lastGame = id; save();
    closeModal(); document.body.classList.add('gm-lock');
    running = window.AIQ_GAMES.play(def, LOOK, (res) => { running = null; finishGame(def, res); });
  }
  function finishGame(def, res) {
    const prevBest = S.best[def.id], newBest = prevBest === undefined || res.score > prevBest;
    const beforeGames = GAMES.filter(unlockedGame).map((g) => g.id);
    S.sessions++; S.points += res.score; if (newBest) S.best[def.id] = res.score; S.bestCombo = Math.max(S.bestCombo, res.maxCombo); S.topScore = Math.max(S.topScore, res.score); save();
    const newGames = GAMES.filter((g) => unlockedGame(g) && !beforeGames.includes(g.id));
    const ach = checkAch();
    const stat = def.id === 'stack' ? `Tower height ${res.extra || 0}` : def.id === 'hopper' ? `Climbed ${res.extra} m` : def.id === 'blocks' ? `${res.extra || 0} lines cleared` : '';
    const m = openModal(`
      <div class="res-head"><div class="unlock-ico" aria-hidden="true">${gameMark(def, true, 48)}</div><h2>${def.name}</h2><p class="muted">Time's up!</p></div>
      <div class="res-score" id="resScore">0</div>
      <div class="res-row"><span>${ic('flame', 16)} Max combo <b>${res.maxCombo}</b></span>${stat ? `<span>${stat}</span>` : ''}<span>${ic('star', 16)} Total <b>${S.points}</b></span></div>
      ${newBest ? `<div class="res-best">${ic('trophy', 16)} New personal best!</div>` : `<div class="res-best soft">Personal best: ${S.best[def.id]}</div>`}
      ${newGames.length ? `<div class="res-unl">${ic('unlock', 16)} New game unlocked: <b>${newGames.map((g) => g.name).join(', ')}</b></div>` : ''}
      ${ach.length ? `<div class="res-unl">${ic('medal', 16)} ${ach.map((a) => a.n).join(' · ')}</div>` : ''}
      <div class="btn-row center">${S.owed > 0 ? `<button class="btn primary big" id="axAgain">${ic('game', 18)} Play another (banked)</button>` : `<button class="btn primary big" id="axBack">${ic('book', 18)} Back to learning</button>`}</div>`, 'result');
    m.style.setProperty('--ac', LOOK.accent);
    // count-up
    const el = m.querySelector('#resScore'), t0 = performance.now(), dur = 900;
    (function tick(n) { const k = Math.min(1, (n - t0) / dur); el.textContent = Math.round(res.score * (1 - Math.pow(1 - k, 3))); if (k < 1 && modal) requestAnimationFrame(tick); })(t0);
    if (newBest || newGames.length) confetti();
    achToast(ach);
    const back = () => { closeModal(); if (!root) return; paintMeter(); paintSide(); showQuestion(); };
    const b = m.querySelector('#axBack'); if (b) { b.onclick = back; b.focus(); }
    const a = m.querySelector('#axAgain'); if (a) { a.onclick = () => { closeModal(); showUnlock(); }; a.focus(); }
  }

  /* number keys 1-4 answer, Enter = continue */
  function onKey(e) {
    if (!root || running || modal || answered === undefined) return;
    if (/^[1-4]$/.test(e.key) && !answered) { const btn = root.querySelectorAll('.ax-opt')[+e.key - 1]; if (btn) btn.click(); }
  }

  return { mount, unmount };
})();
