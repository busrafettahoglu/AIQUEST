/* AI Quest — interactive lesson activities.
   Each widget is: function (root, ctx) where ctx.done() marks the activity complete. */
window.AIQ_WIDGETS = (function () {
  'use strict';

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));

  /* Model output is P(bring an umbrella). The two shown percents always sum to 100. */
  function umbrellaReadout(p) {
    const x = Number(p);
    const bring = clamp(Math.round(Number.isFinite(x) ? x * 100 : 0), 0, 100);
    const leave = 100 - bring;
    const uncertain = bring >= 45 && bring <= 55;
    const choice = bring > leave ? 'bring' : bring < leave ? 'leave' : 'uncertain';
    return { bring, leave, uncertain, choice };
  }

  /* ---------- Generic "one card at a time" choice deck ---------- */
  function choiceDeck(root, ctx, cfg) {
    let i = 0, score = 0, answered = false;
    function draw() {
      if (i >= cfg.items.length) {
        const pct = Math.round((score / cfg.items.length) * 100);
        root.innerHTML = `
          <div class="deck-end">
            <div class="big-score" aria-hidden="true">${score}/${cfg.items.length}</div>
            <p><strong>${pct >= 80 ? 'Excellent work!' : pct >= 50 ? 'Nice effort!' : 'Good start!'}</strong> You got ${score} of ${cfg.items.length} right.</p>
            <button class="btn ghost" data-w="restart">Try again</button>
          </div>`;
        ctx.done();
        root.querySelector('[data-w=restart]').onclick = () => { i = 0; score = 0; draw(); };
        return;
      }
      const it = cfg.items[i];
      answered = false;
      root.innerHTML = `
        <div class="deck-top"><span>${cfg.prompt}</span><span class="pill">${i + 1} / ${cfg.items.length}</span></div>
        <div class="deck-card" aria-live="polite">${it.html || esc(it.text)}</div>
        <div class="deck-opts" role="group" aria-label="Choose an answer">
          ${cfg.options.map((o) => `<button class="btn opt ${o.cls || ''}" data-id="${o.id}">${o.label}</button>`).join('')}
        </div>
        <div class="deck-fb" role="status"></div>`;
      root.querySelectorAll('.opt').forEach((b) => {
        b.onclick = () => {
          if (answered) return;
          answered = true;
          const ok = b.dataset.id === it.answer;
          if (ok) score++;
          root.querySelectorAll('.opt').forEach((x) => {
            x.disabled = true;
            if (x.dataset.id === it.answer) x.classList.add('right');
          });
          if (!ok) b.classList.add('wrong');
          const fb = root.querySelector('.deck-fb');
          const next = `<div><button class="btn small" data-w="next">${i + 1 === cfg.items.length ? 'See results' : 'Next'} →</button></div>`;
          if (ok) {
            fb.className = 'deck-fb q-next';
            fb.innerHTML = next;
          } else {
            fb.className = 'deck-fb show bad';
            fb.innerHTML = `<strong>Not quite.</strong> ${it.why}${next}`;
          }
          const nb = fb.querySelector('[data-w=next]');
          nb.onclick = () => { i++; draw(); };
          nb.focus();
        };
      });
    }
    draw();
  }

  /* ---------- Foundations 1: AI or not AI ---------- */
  function sortAI(root, ctx) {
    choiceDeck(root, ctx, {
      prompt: 'Is this an example of AI?',
      options: [{ id: 'ai', label: 'Uses AI', cls: 'o1' }, { id: 'not', label: 'Not AI', cls: 'o2' }],
      items: [
        { text: 'A spam filter that learns to spot junk email from millions of examples.', answer: 'ai', why: 'It learned patterns from examples. That\'s machine learning.' },
        { text: 'A pocket calculator adding 247 + 389.', answer: 'not', why: 'It follows fixed math rules. It doesn\'t learn.' },
        { text: 'Your phone unlocking when it recognizes your face.', answer: 'ai', why: 'Face unlock uses a model trained on images.' },
        { text: 'A hallway light switch.', answer: 'not', why: 'It\'s a switch. Nothing is learned.' },
        { text: 'A streaming service suggesting shows you might like.', answer: 'ai', why: 'It learned from what you watch, and from everyone else.' },
        { text: 'A thermostat that heats to exactly 70°F every day at 6 AM.', answer: 'not', why: 'A timer plus a set temperature is a rule, not learning.' },
        { text: 'A voice assistant turning your spoken words into text.', answer: 'ai', why: 'Speech-to-text uses a trained model.' },
        { text: 'A video game enemy that walks back and forth on a fixed path.', answer: 'not', why: 'It follows a script. It doesn\'t learn or adapt.' }
      ]
    });
  }

  /* ---------- Foundations 2: train a neuron ---------- */
  function neuron(root, ctx) {
    const names = ['Cloud cover', 'Rain chance', 'Wind'];
    const data = [[.9, .8, .4, 1], [.2, .1, .3, 0], [.7, .9, .1, 1], [.1, .05, .6, 0], [.6, .7, .8, 1], [.4, .2, .5, 0]];
    let w, b, steps, test = [50, 50, 50];
    const sig = (z) => 1 / (1 + Math.exp(-z));
    const pred = (x) => sig(x[0] * w[0] + x[1] * w[1] + x[2] * w[2] + b);
    const loss = () => data.reduce((s, d) => { const p = clamp(pred(d), 1e-6, 1 - 1e-6); return s - (d[3] ? Math.log(p) : Math.log(1 - p)); }, 0) / data.length;
    function reset() { w = [0, 0, 0]; b = 0; steps = 0; }
    function train(n) {
      for (let k = 0; k < n; k++) {
        const gw = [0, 0, 0]; let gb = 0;
        data.forEach((d) => { const e = pred(d) - d[3]; for (let j = 0; j < 3; j++) gw[j] += e * d[j]; gb += e; });
        for (let j = 0; j < 3; j++) w[j] -= 2 * gw[j] / data.length;
        b -= 2 * gb / data.length;
        steps++;
      }
    }
    reset();
    root.innerHTML = `
      <p class="w-intro">Predict: <strong>should I bring an umbrella?</strong> The neuron starts knowing nothing (all weights = 0). It sees 6 past days. Click <em>Train</em> to adjust its weights and watch the <strong>loss</strong> (its error) fall.</p>
      <div class="neuron-grid">
        <div>
          <h4>Weights <small>(how much each input matters)</small></h4>
          <div class="wbars"></div>
          <div class="stats"><span>Training steps: <b data-s="steps">0</b></span><span>Loss: <b data-s="loss">0.69</b></span></div>
          <div class="loss-track" aria-hidden="true"><div class="loss-fill" data-s="lossbar"></div></div>
          <div class="btn-row">
            <button class="btn small" data-w="t1">Train ×1</button>
            <button class="btn small primary" data-w="t25">Train ×25</button>
            <button class="btn small ghost" data-w="rs">Reset</button>
          </div>
          <p class="hint" data-s="goal">Goal: get the loss below 0.30.</p>
        </div>
        <div>
          <h4>Test it <small>(drag the sliders)</small></h4>
          ${names.map((n, j) => `<label class="slide">${n}: <b data-v="${j}">50</b>%<input type="range" min="0" max="100" value="50" data-t="${j}"></label>`).join('')}
          <div class="verdict" data-s="verdict" aria-live="polite"></div>
        </div>
      </div>`;
    const $ = (s) => root.querySelector(s);
    function paint() {
      const L = loss();
      $('[data-s=steps]').textContent = steps;
      $('[data-s=loss]').textContent = L.toFixed(2);
      $('[data-s=lossbar]').style.width = clamp((L / 0.7) * 100, 2, 100) + '%';
      $('.wbars').innerHTML = names.map((n, j) => {
        const pct = clamp(Math.abs(w[j]) / 6 * 50, 0, 50);
        return `<div class="wrow"><span>${n}</span><div class="wtrack"><div class="wfill ${w[j] < 0 ? 'neg' : ''}" style="${w[j] < 0 ? 'right:50%' : 'left:50%'};width:${pct}%"></div></div><b>${w[j].toFixed(1)}</b></div>`;
      }).join('');
      const p = pred(test.map((v) => v / 100));
      const read = umbrellaReadout(p);
      const title = read.choice === 'bring' ? 'Bring an umbrella' : read.choice === 'leave' ? 'Leave it home' : 'Uncertain';
      const row = (which, label, pct) => `<div class="umb-row${read.choice === which ? ' hi' : ''}"><div class="umb-lab"><span>${label}</span><b>${pct}%</b></div><div class="umb-bar" aria-hidden="true"><i style="width:${pct}%"></i></div></div>`;
      $('[data-s=verdict]').innerHTML = `<div class="umb"><p class="umb-call">Model prediction: <b>${title}</b></p>${read.uncertain ? '<p class="umb-flag">Uncertain</p>' : ''}${row('bring', 'Bring an umbrella', read.bring)}${row('leave', 'Leave it home', read.leave)}</div>`;
      if (L < 0.3) { $('[data-s=goal]').textContent = 'Trained. The rain-chance weight grew the most. It best predicts the outcome.'; ctx.done(); }
    }
    $('[data-w=t1]').onclick = () => { train(1); paint(); };
    $('[data-w=t25]').onclick = () => { train(25); paint(); };
    $('[data-w=rs]').onclick = () => { reset(); paint(); };
    root.querySelectorAll('[data-t]').forEach((r) => {
      r.oninput = () => { test[+r.dataset.t] = +r.value; root.querySelector(`[data-v="${r.dataset.t}"]`).textContent = r.value; paint(); };
    });
    paint();
  }

  /* ---------- Foundations 3: next-word predictor ---------- */
  const NEXT_LM = {
    'sky is': { blue: .55, clear: .15, cloudy: .1, gray: .08, beautiful: .1, falling: .02 },
    'is blue': { and: .35, '.': .4, because: .15, today: .1 },
    'i love': { pizza: .22, music: .2, learning: .18, it: .15, you: .1, coding: .15 },
    'love to': { learn: .3, play: .2, read: .2, travel: .15, eat: .15 },
    'artificial intelligence': { is: .3, can: .25, will: .2, helps: .15, learns: .1 },
    'intelligence is': { changing: .3, everywhere: .25, a: .25, transforming: .2 },
    'intelligence can': { help: .4, write: .2, learn: .2, make: .2 },
    'can help': { students: .4, people: .3, doctors: .15, us: .15 },
    'my teacher': { said: .4, is: .3, gave: .15, asked: .15 },
    'teacher said': { we: .35, that: .25, to: .2, the: .2 },
    students: { learn: .3, use: .3, can: .2, '.': .2 },
    learn: { faster: .3, new: .3, more: .2, '.': .2 },
    the: { future: .25, world: .25, best: .25, answer: .25 },
    and: { the: .3, then: .25, it: .25, learn: .2 },
    a: { great: .3, new: .3, big: .2, simple: .2 },
    is: { a: .3, the: .3, very: .2, not: .2 },
    we: { will: .3, can: .3, should: .2, learn: .2 },
    will: { change: .3, help: .3, be: .2, learn: .2 },
    '.': { '.': 0 }
  };
  const NEXT_FALLBACK = { the: .3, and: .3, to: .2, '.': .2 };

  function nextBase(text) {
    const ws = String(text || '').toLowerCase().trim().split(/\s+/).filter(Boolean);
    const k2 = ws.slice(-2).join(' ');
    const k1 = ws[ws.length - 1];
    let d = NEXT_LM[k2] || NEXT_LM[k1] || NEXT_FALLBACK;
    d = Object.entries(d).filter((e) => e[1] > 0);
    if (!d.length) d = Object.entries(NEXT_FALLBACK);
    return d;
  }

  /* Largest remainder so the labels always add to 100. Sampling still uses the raw shares. */
  function sharePercents(weights) {
    const exact = weights.map((p) => p * 100);
    const floors = exact.map((n) => Math.floor(n));
    let left = 100 - floors.reduce((a, b) => a + b, 0);
    const order = exact.map((n, i) => ({ i, frac: n - floors[i] })).sort((a, b) => b.frac - a.frac || a.i - b.i);
    const pct = floors.slice();
    for (let k = 0; k < left; k++) pct[order[k].i]++;
    return pct;
  }

  function nextTokenDist(text, temp) {
    const base = nextBase(text);
    const t = Math.max(0.15, Number(temp) || 1);
    const powered = base.map(([w, p]) => [w, Math.pow(p, 1 / t)]);
    const sum = powered.reduce((a, e) => a + e[1], 0);
    const rows = powered.map(([w, p]) => [w, p / sum]).sort((a, b) => b[1] - a[1]);
    const pct = sharePercents(rows.map((r) => r[1]));
    return rows.map(([w, p], i) => ({ w, p, pct: pct[i] }));
  }

  function nextWord(root, ctx) {
    const starters = ['The sky is', 'I love', 'Artificial intelligence', 'My teacher'];
    let text = starters[0], temp = 1, added = 0;
    function dist() { return nextTokenDist(text, temp); }
    function pick(word) {
      text += (word === '.' ? '' : ' ') + word;
      added++;
      if (added >= 4) ctx.done();
      paint();
    }
    function paint() {
      const d = dist().slice(0, 6);
      const lead = Math.max(...d.map((r) => r.pct));
      root.querySelector('.nw-text').textContent = text;
      root.querySelector('.nw-bars').innerHTML = d.map((r) => `
        <button class="nw-row${r.pct === lead ? ' hi' : ''}" data-word="${esc(r.w)}" aria-label="Choose ${esc(r.w)}, ${r.pct} percent">
          <span class="nw-w">${esc(r.w)}</span><span class="nw-track"><span style="width:${r.pct}%"></span></span><b>${r.pct}%</b>
        </button>`).join('');
      root.querySelectorAll('.nw-row').forEach((r) => (r.onclick = () => pick(r.dataset.word)));
      const top = d[0];
      const note = temp <= 0.6
        ? `Low temperature concentrates the chance on “${top.w}” (${top.pct}%).`
        : temp >= 1.6
          ? `Higher temperature gives less likely words a bigger share. “${top.w}” still leads at ${top.pct}%, so the chances are more varied, not equal.`
          : `At ${temp.toFixed(1)}, “${top.w}” is most likely (${top.pct}%). Lower settings concentrate that lead. Higher settings vary the chances without making them equal.`;
      root.querySelector('.nw-temp-note').textContent = note;
      root.querySelector('.nw-prog').textContent = added >= 4 ? 'You built the sentence one word at a time.' : `Add ${4 - added} more word${4 - added === 1 ? '' : 's'} to finish.`;
      const reflect = root.querySelector('.nw-reflect');
      reflect.hidden = added < 4;
    }
    function restart(next) {
      text = next;
      added = 0;
      const fb = root.querySelector('.nw-reflect-fb');
      if (fb) fb.innerHTML = '';
      paint();
    }
    root.innerHTML = `
      <p class="w-intro">A language model scores every possible next word for the text so far. <strong>Click a bar</strong> to choose that word, or press <em>Sample</em> to let the model pick by chance. Move <strong>temperature</strong> and the bars update right away. Lower settings concentrate chance on the most likely word. Higher settings raise the chance of less likely words, without making every word equally likely.</p>
      <div class="starter-row">${starters.map((s) => `<button class="chip" data-start="${s}">${s}</button>`).join('')}</div>
      <div class="nw-text" aria-live="polite"></div>
      <p class="hint nw-seq">These bars are only for the next token after the sequence above. They are recalculated after every word.</p>
      <div class="nw-bars"></div>
      <p class="nw-temp-note" aria-live="polite"></p>
      <div class="nw-controls">
        <label class="slide">Temperature: <b data-s="temp">1.0</b> <small>(lower = more concentrated · higher = more varied)</small><input type="range" min="0.2" max="3" step="0.1" value="1" data-w="temp" aria-describedby="nw-temp-note"></label>
        <div class="btn-row"><button class="btn small primary" data-w="sample">Sample next word</button><button class="btn small ghost" data-w="reset">Reset</button></div>
      </div>
      <p class="hint nw-prog"></p>
      <div class="nw-reflect" hidden>
        <p class="nw-q">If a language model selects the most likely next token, does that guarantee its answer is true?</p>
        <div class="btn-row">
          <button class="btn small ghost" type="button" data-reflect="yes">Yes</button>
          <button class="btn small ghost" type="button" data-reflect="no">No</button>
        </div>
        <div class="nw-reflect-fb" aria-live="polite"></div>
      </div>
      <p class="hint">This toy model looks at only the last word or two. Real language models consider many more tokens within their context window. A likely next word is still not a fact that was checked.</p>`;
    root.querySelector('.nw-temp-note').id = 'nw-temp-note';
    root.querySelectorAll('[data-start]').forEach((b) => (b.onclick = () => restart(b.dataset.start)));
    root.querySelector('[data-w=temp]').oninput = (e) => { temp = +e.target.value; root.querySelector('[data-s=temp]').textContent = temp.toFixed(1); paint(); };
    root.querySelector('[data-w=reset]').onclick = () => restart(starters[0]);
    root.querySelector('[data-w=sample]').onclick = () => {
      const d = dist(); let r = Math.random();
      for (const row of d) { r -= row.p; if (r <= 0) return pick(row.w); }
      pick(d[0].w);
    };
    root.querySelectorAll('[data-reflect]').forEach((b) => (b.onclick = () => {
      const ok = b.dataset.reflect === 'no';
      root.querySelector('.nw-reflect-fb').innerHTML = ok
        ? ''
        : '<p class="nw-fb"><b>Not quite.</b> The most likely next word can still be wrong. The model is guessing text, not checking facts.</p>';
    }));
    paint();
  }

  /* ---------- Foundations 4: spot the hallucination ---------- */
  function hallucination(root, ctx) {
    choiceDeck(root, ctx, {
      prompt: 'An AI wrote this. Reliable or suspicious?',
      options: [{ id: 'ok', label: 'Reliable', cls: 'o1' }, { id: 'bad', label: 'Suspicious', cls: 'o2' }],
      items: [
        { text: '"Python was created by Guido van Rossum."', answer: 'ok', why: 'That\'s a well-known fact. Still worth a quick check if it matters.' },
        { text: '"Humans only use 10% of their brains."', answer: 'bad', why: 'That\'s a myth. Brain scans show we use far more than 10%.' },
        { html: '"According to Dr. Helen Marwick (2019), <em>Neural Learning in Teens</em>, Journal of Cognitive Futures, vol. 44, p. 212."', answer: 'bad', why: 'If you can\'t find a citation that specific, don\'t use it.' },
        { text: '"Water boils at 100°C (212°F) at sea level."', answer: 'ok', why: 'That\'s a standard science fact.' },
        { text: '"Thomas Edison invented the first email system in 1890."', answer: 'bad', why: 'Email didn\'t exist in 1890. The model mixed up two different things.' },
        { text: '"The Pacific is the largest ocean on Earth."', answer: 'ok', why: 'Right. The Pacific is the largest ocean.' }
      ]
    });
  }

  /* ---------- Tools 1: tool explorer ---------- */
  function toolTypes(root, ctx) {
    const ic = (path) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
    const icons = {
      chat: ic('<path d="M6 16.5 4 19V7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v6A2.5 2.5 0 0 1 17.5 16H8z"/>'),
      write: ic('<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13 7 4 4"/>'),
      search: ic('<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>'),
      media: ic('<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.4"/><path d="m4 16 4.5-3.5 3 2.5 3-2.5L20 16"/>'),
      code: ic('<path d="m8 8-4 4 4 4M16 8l4 4-4 4"/>')
    };
    const T = [
      { icon: icons.chat, name: 'Chat assistants', does: 'Explain concepts, brainstorm ideas, and answer questions through conversation.', practice: 'Ask for an explanation of a difficult chemistry concept.', limit: 'Responses may contain incorrect information.', x: 50, y: 16 },
      { icon: icons.write, name: 'Writing assistants', does: 'Provide feedback on grammar, clarity, organization, and tone.', practice: 'Identify unclear sentences in an essay you wrote.', limit: 'Suggestions may change your intended meaning or personal voice.', x: 84, y: 40 },
      { icon: icons.search, name: 'Research assistants', does: 'Help locate, organize, and summarize information from sources.', practice: 'Find published research for a science project.', limit: 'Sources may be misrepresented or unreliable. Open them yourself.', x: 70, y: 78 },
      { icon: icons.media, name: 'Media generators', does: 'Create or modify images, audio, and video.', practice: 'Create a conceptual illustration for a presentation.', limit: 'Generated media may be misleading or require disclosure.', x: 30, y: 78 },
      { icon: icons.code, name: 'Coding and math assistants', does: 'Explain code, identify errors, and assist with mathematical problems.', practice: 'Understand why a Python program produces an error.', limit: 'Suggested code and calculations may be incorrect.', x: 16, y: 40 }
    ];
    const seen = new Set([0]);
    let cur = 0;
    const spots = [[50, 16], [84, 40], [70, 78], [30, 78], [16, 40]];
    function draw() {
      const t = T[cur];
      root.innerHTML = `
        <div class="tb-hub">
          <svg class="tb-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${spots.map((p) => `<line x1="50" y1="50" x2="${p[0]}" y2="${p[1]}"/>`).join('')}</svg>
          <div class="tb-core">The AI Toolbox</div>
          ${T.map((x, i) => `<button type="button" class="tb-node${i === cur ? ' on' : ''}" style="left:${x.x}%;top:${x.y}%" data-i="${i}" aria-pressed="${i === cur}">${String(i + 1).padStart(2, '0')}</button>`).join('')}
        </div>
        <div class="tb-pills" role="tablist">${T.map((x, i) => `<button type="button" role="tab" aria-selected="${i === cur}" class="${i === cur ? 'on' : ''}" data-i="${i}">${x.icon} ${x.name}</button>`).join('')}</div>
        <p class="tb-count">Open each tool · ${seen.size} of ${T.length}</p>
        <article class="tb-detail">
          <h4>${t.icon} ${t.name}</h4>
          <p>${t.does}</p>
          <p class="tb-prac">In practice</p>
          <p>${t.practice}</p>
          <p class="tb-limit">Limitation: ${t.limit}</p>
        </article>`;
      root.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { cur = +b.dataset.i; seen.add(cur); draw(); }));
      if (seen.size === T.length) ctx.done();
    }
    draw();
    const box = document.getElementById('tbChallenge');
    if (box && !box.dataset.ready) {
      box.dataset.ready = '1';
      const none = ic('<path d="M12 3.5 14.2 9H20l-4.6 3.4L17.2 18 12 14.8 6.8 18l1.8-5.6L4 9h5.8z"/>');
      const choices = [
        { id: 'chat', name: 'Chat assistants', icon: icons.chat },
        { id: 'write', name: 'Writing assistants', icon: icons.write },
        { id: 'search', name: 'Research assistants', icon: icons.search },
        { id: 'media', name: 'Media generators', icon: icons.media },
        { id: 'code', name: 'Coding and math assistants', icon: icons.code },
        { id: 'none', name: 'No AI needed', icon: none }
      ];
      const scenes = [
        { q: 'You need published evidence for a history research paper.', a: 'search', why: 'A research tool can help you find sources. Open them yourself.' },
        { q: 'You want unclear sentences in an essay you wrote pointed out.', a: 'write', why: 'A writing tool can flag unclear sentences. You decide what to keep.' },
        { q: 'You need a difficult chemistry concept explained in conversation.', a: 'chat', why: 'A chat tool can explain it. Check that against your class notes.' },
        { q: 'You want a conceptual illustration for a presentation, and your teacher allows it.', a: 'media', why: 'A media tool can draft the picture. Say it was AI if your teacher asks.' },
        { q: 'You need to understand why a Python program produces an error.', a: 'code', why: 'A coding tool can help you read the error. Test the fix before you trust it.' },
        { q: 'You need 18 × 24, and your teacher expects you to calculate it yourself.', a: 'none', why: 'You can do 18 × 24 yourself. You don\'t need an AI tool.' }
      ];
      let step = 0;
      const prompt = box.querySelector('[data-tb="prompt"]');
      const opts = box.querySelector('[data-tb="opts"]');
      const fb = box.querySelector('[data-tb="fb"]');
      const nEl = box.querySelector('[data-tb="n"]');
      const dots = box.querySelector('[data-tb="dots"]');
      function paint() {
        const s = scenes[step];
        nEl.textContent = step + 1;
        prompt.textContent = s.q;
        dots.innerHTML = scenes.map((_, i) => `<i class="${i < step ? 'done' : ''} ${i === step ? 'on' : ''}"></i>`).join('');
        opts.innerHTML = choices.map((c) => `<button type="button" data-id="${c.id}">${c.icon} ${c.name}</button>`).join('');
        fb.hidden = true;
        opts.querySelectorAll('button').forEach((b) => (b.onclick = () => {
          const ok = b.dataset.id === s.a;
          opts.querySelectorAll('button').forEach((x) => { x.disabled = true; if (x.dataset.id === s.a) x.classList.add('good'); });
          if (!ok) b.classList.add('bad');
          fb.hidden = ok;
          fb.textContent = ok ? '' : s.why;
          setTimeout(() => { if (step < scenes.length - 1) { step += 1; paint(); } else { prompt.textContent = 'You worked through every scenario.'; opts.innerHTML = ''; fb.hidden = true; nEl.textContent = scenes.length; } }, 900);
        }));
      }
      paint();
    }
  }

  /* ---------- Tools 2: prompt lab ---------- */
  function promptLab(root, ctx) {
    const parts = [
      { id: 'task', name: 'Task', ex: 'Explain photosynthesis.', say: 'Explain photosynthesis.' },
      { id: 'context', name: 'Context', ex: "I'm a 10th-grade biology student.", say: "I'm a 10th-grade biology student." },
      { id: 'role', name: 'Role', ex: 'Act as a biology tutor.', say: 'Act as a biology tutor.' },
      { id: 'format', name: 'Format', ex: 'Use three bullet points and one example.', say: 'Use three bullet points and one example.' },
      { id: 'constraints', name: 'Constraints', ex: 'Finish with a practice question without revealing its answer.', say: 'Finish with a practice question without revealing its answer.' }
    ];
    const hints = {
      context: 'Add who you are or what class this is for.',
      role: 'Say what kind of helper it should be.',
      format: 'Say how the answer should be organized.',
      constraints: 'Add a limit, like length or what it shouldn\'t do.',
      task: 'Start with what you want it to do.'
    };
    const on = new Set(['task']);
    root.innerHTML = `
      <h3>Build your instructions</h3>
      <p class="pr-lead">Select the components relevant to your task.</p>
      <div class="pr-parts">${parts.map((p) => `<button type="button" data-id="${p.id}" aria-pressed="false"><span aria-hidden="true"></span><span><b>${p.name}</b><small>${p.ex}</small></span></button>`).join('')}</div>
      <p class="pr-count">Select 4 or more · <b data-n>1</b> of 5</p>
      <div class="pr-out">
        <p class="pr-out-k">Your prompt</p>
        <p class="pr-out-text" data-out></p>
      </div>
      <p class="pr-hint" data-hint></p>
      <button type="button" class="pr-reset">Reset</button>`;
    function paint() {
      const n = on.size;
      root.querySelector('[data-n]').textContent = n;
      root.querySelectorAll('.pr-parts button').forEach((btn) => {
        const active = on.has(btn.dataset.id);
        btn.classList.toggle('on', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      const text = parts.filter((p) => on.has(p.id)).map((p) => p.say).join(' ');
      root.querySelector('[data-out]').textContent = text || 'Select a component to start your prompt.';
      const missing = ['context', 'role', 'format', 'constraints', 'task'].find((id) => !on.has(id));
      root.querySelector('[data-hint]').textContent = missing ? hints[missing] : 'You included every part. You still have to check the answer.';
      if (n >= 4) ctx.done('promptpro' + (n === 5 ? '5' : ''));
    }
    root.querySelectorAll('.pr-parts button').forEach((btn) => {
      btn.onclick = () => { on.has(btn.dataset.id) ? on.delete(btn.dataset.id) : on.add(btn.dataset.id); paint(); };
    });
    root.querySelector('.pr-reset').onclick = () => { on.clear(); on.add('task'); paint(); };
    paint();
  }

  /* ---------- Tools 3: study lab ---------- */
  function studyCards(root, ctx) {
    const problems = [
      { eq: '2x + 7 = 15', ans: '4', hint: 'Start by isolating the term containing x. What operation would undo the +7?' },
      { eq: '3x + 7 = 22', ans: '5', hint: '' }
    ];
    let step = 0;
    root.innerHTML = `
      <h3>Can you solve it on your own?</h3>
      <p class="sc-lab-lead" data-lead>Solve the equation. You can request a hint if you need one.</p>
      <p class="sc-lab-eq" data-eq></p>
      <label class="sc-lab-field">Enter the value of x
        <input type="text" inputmode="decimal" autocomplete="off" data-ans aria-label="Enter the value of x">
      </label>
      <div class="sc-lab-actions">
        <button type="button" class="sc-hint-btn" data-hint-btn>Request a hint</button>
        <button type="button" class="sc-check" data-check>Check answer</button>
      </div>
      <p class="sc-lab-hint" data-hint hidden></p>
      <p class="sc-lab-fb" data-fb hidden></p>
      <p class="sc-fine">A scripted educational simulation. No external AI service is used.</p>`;
    const lead = root.querySelector('[data-lead]');
    const eq = root.querySelector('[data-eq]');
    const input = root.querySelector('[data-ans]');
    const hintBtn = root.querySelector('[data-hint-btn]');
    const hint = root.querySelector('[data-hint]');
    const fb = root.querySelector('[data-fb]');
    function norm(v) { return String(v || '').trim().toLowerCase().replace(/^x\s*=\s*/, '').replace(/\.0$/, ''); }
    function show() {
      const p = problems[step];
      eq.textContent = p.eq;
      lead.textContent = step === 0
        ? 'Solve the equation. You can request a hint if you need one.'
        : 'Now solve a similar problem on your own.';
      hintBtn.hidden = !p.hint;
      hint.hidden = true;
      fb.hidden = true;
      input.value = '';
    }
    hintBtn.onclick = () => {
      const p = problems[step];
      if (!p.hint) return;
      hint.hidden = false;
      hint.textContent = p.hint;
    };
    function check() {
      const p = problems[step];
      const ok = norm(input.value) === p.ans;
      fb.hidden = false;
      if (!ok) {
        fb.textContent = 'Not yet. Work through the steps yourself.';
        return;
      }
      fb.hidden = true;
      if (step === 0) {
        step = 1;
        setTimeout(show, 400);
        return;
      }
      ctx.done();
    }
    root.querySelector('[data-check]').onclick = check;
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    show();
    const box = document.getElementById('scCompare');
    if (box && !box.dataset.ready) {
      box.dataset.ready = '1';
      const modes = {
        answer: {
          student: 'Give me the answer to this equation.',
          ai: 'x = 4.',
          note: 'You got the answer, but you still have to solve the next one yourself.'
        },
        guide: {
          student: "I'm stuck. Give me a hint without solving it for me.",
          ai: 'Start by isolating the term containing x. What operation would undo the +7?',
          note: 'The hint leaves the work with you.'
        }
      };
      let mode = 'guide';
      const student = box.querySelector('[data-student]');
      const ai = box.querySelector('[data-ai]');
      const note = box.querySelector('[data-note]');
      function paint() {
        const m = modes[mode];
        student.textContent = m.student;
        ai.textContent = m.ai;
        note.textContent = m.note;
        box.querySelectorAll('[data-mode]').forEach((b) => {
          const on = b.dataset.mode === mode;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', String(on));
        });
      }
      box.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => { mode = b.dataset.mode; paint(); }; });
      paint();
    }
  }

  /* ---------- Tools 4: verification lab ---------- */
  function sift(root, ctx) {
    const icon = (path) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
    const pieces = [
      { id: 'ai', name: 'AI response', icon: icon('<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>'), text: 'The chatbot states the claim but provides no citation, link, or author.' },
      { id: 'pub', name: 'Publisher information', icon: icon('<path d="M4 20V6.5A2.5 2.5 0 0 1 6.5 4H14l6 6v10"/><path d="M14 4v6h6M8 13h8M8 17h5"/>'), text: 'The paper was published in the Proceedings of the National Academy of Sciences (PNAS), a peer-reviewed scientific journal. The source is real.' },
      { id: 'find', name: 'Study findings', icon: icon('<path d="M6 4h9l3 3v13H6z"/><path d="M15 4v3h3M8 11h8M8 15h6"/>'), text: 'Students using an AI chatbot scored 48% higher during practice. The study did not report a 48% improvement on independent exams.' },
      { id: 'exam', name: 'Independent exam results', icon: icon('<path d="M5 19V10M10 19V6M15 19v-7M20 19V8"/>'), text: 'When the chatbot was removed, those students scored 17% lower on an independent exam than students who had practiced without AI.' }
    ];
    const choices = [
      { id: 'yes', name: 'The claim is supported.' },
      { id: 'mis', name: 'The claim misrepresents a real study.' },
      { id: 'no', name: 'The study does not exist.' }
    ];
    const open = new Set();
    let picked = '';
    root.innerHTML = `
      <h3>Follow the evidence</h3>
      <article class="vf-claim">
        <p class="vf-claim-k">Simulated AI claim</p>
        <p>"A 2025 study proved that students who use AI perform 48% better on independent exams."</p>
      </article>
      <p class="vf-lead">Investigate the four pieces of evidence before reaching a conclusion.</p>
      <div class="vf-pieces">${pieces.map((p) => `<button type="button" data-id="${p.id}" aria-expanded="false"><span>${p.icon}<b>${p.name}</b></span><i aria-hidden="true"></i></button><p data-for="${p.id}" hidden></p>`).join('')}</div>
      <p class="vf-count">Evidence opened <b data-n>0</b>/4</p>
      <p class="vf-pick-k">Select your conclusion</p>
      <div class="vf-picks">${choices.map((c) => `<button type="button" data-pick="${c.id}">${c.name}</button>`).join('')}</div>
      <p class="vf-fb" data-fb hidden></p>
      <p class="sc-fine">The AI claim is fictional. The research findings are from an actual published study.</p>`;
    const notes = {
      yes: 'The exam didn\'t show a 48% gain.',
      no: 'The paper is real. The problem is how the claim uses it.',
      early: 'Open all four pieces of evidence before you decide.',
      mis: 'The study is real, but the claim treats the practice gain as an exam result.'
    };
    function paint() {
      root.querySelector('[data-n]').textContent = open.size;
      root.querySelectorAll('[data-id]').forEach((b) => {
        const on = open.has(b.dataset.id);
        b.classList.toggle('on', on);
        b.setAttribute('aria-expanded', String(on));
      });
      root.querySelectorAll('[data-pick]').forEach((b) => b.classList.toggle('on', b.dataset.pick === picked));
    }
    root.querySelectorAll('[data-id]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.id;
        const panel = root.querySelector(`[data-for="${id}"]`);
        const show = panel.hidden;
        panel.hidden = !show;
        if (show) {
          panel.textContent = pieces.find((p) => p.id === id).text;
          open.add(id);
        }
        paint();
      };
    });
    root.querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => {
        picked = b.dataset.pick;
        const fb = root.querySelector('[data-fb]');
        fb.hidden = false;
        const ready = open.size === pieces.length;
        if (picked === 'mis' && ready) {
          fb.hidden = true;
          ctx.done();
        } else if (picked === 'mis') fb.textContent = notes.early;
        else fb.textContent = notes[picked];
        paint();
      };
    });
    paint();
  }

  /* ---------- Ethics 1: classroom decision lab ---------- */
  function integrity(root, ctx) {
    const icon = (d) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const cases = [
      { title: 'English essay', policy: 'AI may be used for brainstorming, but all submitted writing must be your own. AI assistance must be disclosed.', action: 'A student generates a list of potential topics, writes the essay independently, and acknowledges the brainstorming assistance.', answer: 'ok' },
      { title: 'Grammar pass', policy: 'AI may point out grammar in a draft you wrote. It may not rewrite sentences or add ideas.', action: 'A student asks the AI to rewrite the weak sentences, then submits that version.', answer: 'no' },
      { title: 'History project', policy: 'Ask the teacher before using AI. Brainstorming may be allowed if you disclose it.', action: 'A student wants AI to list possible topics and has not asked yet.', answer: 'ask' },
      { title: 'Math homework', policy: 'AI may explain a concept from class. It may not provide answers to graded problems.', action: 'A student asks for an explanation of a missed lesson, then solves the homework without AI.', answer: 'ok' },
      { title: 'Closed assessment', policy: 'No AI tools during this assessment.', action: 'A student uses a chatbot to draft two short answers.', answer: 'no' }
    ];
    const picks = [
      { id: 'ok', name: 'Permitted', icon: icon('<circle cx="12" cy="12" r="8"/><path d="m8.2 12.2 2.4 2.4 5-5.2"/>') },
      { id: 'ask', name: 'Ask first', icon: icon('<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.2 2.4c-.7.4-1.2.9-1.2 1.8V14"/><path d="M12 17h.01"/>') },
      { id: 'no', name: 'Not permitted', icon: icon('<circle cx="12" cy="12" r="8"/><path d="m9 9 6 6M15 9l-6 6"/>') }
    ];
    let step = 0;
    root.innerHTML = `
      <h3>The Classroom Decision Lab</h3>
      <p class="ig-case-n">Case <b data-n>1</b> of ${cases.length}</p>
      <article class="ig-case">
        <h4 data-title></h4>
        <p class="ig-k">Teacher's AI policy</p>
        <p data-policy></p>
        <p class="ig-k">Student's action</p>
        <p data-action></p>
      </article>
      <div class="ig-picks">${picks.map((p) => `<button type="button" data-pick="${p.id}">${p.icon} ${p.name}</button>`).join('')}</div>
      <p class="ig-fb" data-fb hidden></p>
      <p class="sc-fine">Fictional classroom scenarios created for educational purposes.</p>`;
    const fb = root.querySelector('[data-fb]');
    function show() {
      const c = cases[step];
      root.querySelector('[data-n]').textContent = step + 1;
      root.querySelector('[data-title]').textContent = c.title;
      root.querySelector('[data-policy]').textContent = c.policy;
      root.querySelector('[data-action]').textContent = c.action;
      fb.hidden = true;
      root.querySelectorAll('[data-pick]').forEach((b) => { b.disabled = false; b.classList.remove('on'); });
    }
    root.querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => {
        const c = cases[step];
        const ok = b.dataset.pick === c.answer;
        fb.hidden = false;
        root.querySelectorAll('[data-pick]').forEach((x) => x.classList.toggle('on', x === b));
        if (!ok) {
          fb.textContent = 'That doesn\'t match the policy. Read what the teacher allowed.';
          return;
        }
        fb.hidden = true;
        if (step < cases.length - 1) {
          root.querySelectorAll('[data-pick]').forEach((x) => { x.disabled = true; });
          step += 1;
          setTimeout(show, 400);
          return;
        }
        ctx.done();
      };
    });
    show();
  }

  /* ---------- Ethics 2: fairness lab ---------- */
  function bias(root, ctx) {
    const sets = {
      uneven: { a: 90, b: 10, aOk: 90, bOk: 5, note: 'Group A is 100%. Group B is 50%. The 95% average hides the smaller group.' },
      balanced: { a: 50, b: 50, aOk: 50, bOk: 25, note: 'The group results are unchanged. With equal groups, the average falls to 75%.' }
    };
    let mode = 'uneven';
    const seen = new Set();
    root.innerHTML = `
      <h3>Look beyond the average</h3>
      <p class="bf-lead">Imagine testing an image-classification system on two groups of examples. Compare two hypothetical sets of test results.</p>
      <div class="bf-tabs" role="tablist">
        <button type="button" data-mode="uneven" aria-pressed="true">Uneven test set</button>
        <button type="button" data-mode="balanced" aria-pressed="false">Balanced test set</button>
      </div>
      <div class="bf-panel">
        <p class="bf-k">Test data composition</p>
        <div class="bf-dots" data-dots></div>
        <p class="bf-legend"><span><i class="a"></i> Group A: <b data-a></b></span><span><i class="b"></i> Group B: <b data-b></b></span></p>
      </div>
      <div class="bf-score">
        <p class="bf-k">Overall accuracy</p>
        <p class="bf-pct" data-pct></p>
        <p data-line></p>
      </div>
      <button type="button" class="bf-reveal" data-reveal>Reveal individual group results</button>
      <p class="bf-note" data-note hidden></p>
      <p class="sc-fine">Hypothetical test results for educational purposes. No real model is being trained or evaluated.</p>`;
    function paint() {
      const s = sets[mode];
      const total = s.a + s.b;
      const correct = s.aOk + s.bOk;
      root.querySelector('[data-dots]').innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i < s.a ? 'a' : 'b'}"></i>`).join('');
      root.querySelector('[data-a]').textContent = s.a;
      root.querySelector('[data-b]').textContent = s.b;
      root.querySelector('[data-pct]').textContent = Math.round(correct / total * 100) + '%';
      root.querySelector('[data-line]').textContent = correct + ' of ' + total + ' correct predictions';
      const open = seen.has(mode);
      const reveal = root.querySelector('[data-reveal]');
      const note = root.querySelector('[data-note]');
      reveal.hidden = open;
      note.hidden = !open;
      note.textContent = s.note;
      root.querySelectorAll('[data-mode]').forEach((b) => {
        const on = b.dataset.mode === mode;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
    }
    root.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => { mode = b.dataset.mode; paint(); }; });
    root.querySelector('[data-reveal]').onclick = () => {
      seen.add(mode);
      paint();
      if (seen.size === 2) ctx.done('bias');
    };
    paint();
  }

  /* ---------- Ethics 3: privacy editor ---------- */
  function privacy(root, ctx) {
    const eye = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
    const fields = [
      { id: 'name', label: 'Full name', value: 'Alex Morgan', keep: false },
      { id: 'school', label: 'School', value: 'Westfield High School', keep: false },
      { id: 'id', label: 'Student ID', value: 'ST-004821', keep: false },
      { id: 'grade', label: 'Grade level', value: '11th grade', keep: true },
      { id: 'address', label: 'Home address', value: '123 Example Lane', keep: false },
      { id: 'subject', label: 'Subject', value: 'AP Biology', keep: true },
      { id: 'topic', label: 'Study topic', value: 'Cellular respiration', keep: true },
      { id: 'goal', label: 'Study goal', value: "Prepare for Friday's test", keep: true }
    ];
    const on = new Set(fields.map((f) => f.id));
    root.innerHTML = `
      <h3>The Privacy Editor</h3>
      <p class="pv-lead">A student wants AI to help prepare for a biology test. Remove unnecessary personal details while keeping the information that makes the request useful.</p>
      <div class="pv-sheet">
        <p class="pv-k">Information to share</p>
        ${fields.map((f) => `<button type="button" class="pv-row" data-id="${f.id}" aria-pressed="true"><span><small>${f.label}</small><b>${f.value}</b></span>${eye}</button>`).join('')}
      </div>
      <div class="pv-out">
        <p class="pv-k">Revised prompt</p>
        <p data-prompt></p>
      </div>
      <button type="button" class="pv-review" data-review>Review my prompt</button>
      <button type="button" class="pv-reset" data-reset>Reset activity</button>
      <p class="pv-fb" data-fb hidden></p>
      <p class="sc-fine">All personal details in this activity are fictional. No actual information is collected or submitted to an AI service.</p>`;
    const has = (id) => on.has(id);
    function prompt() {
      const bits = [];
      if (has('name')) bits.push('My name is Alex Morgan.');
      if (has('school')) bits.push('I attend Westfield High School.');
      if (has('id')) bits.push('My student ID is ST-004821.');
      if (has('grade')) bits.push("I'm in 11th grade.");
      if (has('address')) bits.push('I live at 123 Example Lane.');
      const study = [];
      if (has('subject')) study.push('Help me study AP Biology');
      if (has('topic')) study.push(has('subject') ? 'specifically cellular respiration' : 'Help me study cellular respiration');
      if (has('goal')) study.push('for my test on Friday');
      if (study.length) bits.push(study.join(', ') + '. Create practice questions.');
      return bits.join(' ') || 'Nothing is left to send. Add back the details the study request needs.';
    }
    function paint() {
      root.querySelector('[data-prompt]').textContent = prompt();
      root.querySelectorAll('.pv-row').forEach((b) => {
        const active = on.has(b.dataset.id);
        b.classList.toggle('off', !active);
        b.setAttribute('aria-pressed', String(active));
      });
    }
    root.querySelectorAll('.pv-row').forEach((b) => {
      b.onclick = () => { on.has(b.dataset.id) ? on.delete(b.dataset.id) : on.add(b.dataset.id); paint(); };
    });
    root.querySelector('[data-reset]').onclick = () => {
      fields.forEach((f) => on.add(f.id));
      root.querySelector('[data-fb]').hidden = true;
      paint();
    };
    root.querySelector('[data-review]').onclick = () => {
      const extra = fields.filter((f) => !f.keep && on.has(f.id));
      const missing = fields.filter((f) => f.keep && !on.has(f.id));
      const fb = root.querySelector('[data-fb]');
      fb.hidden = false;
      if (!extra.length && !missing.length) {
        fb.hidden = true;
        ctx.done();
        return;
      }
      const notes = [];
      if (extra.length) notes.push('Remove the name, school, student ID, and address. The study request doesn\'t need them.');
      if (missing.length) notes.push('Keep the grade, subject, topic, and study goal.');
      fb.textContent = notes.join(' ');
    };
    paint();
  }

  /* ---------- Ethics 4: digital newsroom ---------- */
  function cite(root, ctx) {
    const cases = [
      {
        kind: 'Video submission',
        title: 'School closure announcement',
        text: 'A video circulating in a student group chat appears to show the principal announcing that school is canceled tomorrow.',
        evidence: [
          { id: 'up', label: 'Original uploader', body: 'The clip was posted by an account named School Updates that was created this week. It is not the district’s verified account.' },
          { id: 'off', label: 'Official announcement', body: 'The district website and the principal’s usual email list say school is in session tomorrow. There is no closure notice.' },
          { id: 'hist', label: 'Content history', body: 'The file has no content credentials, and the same clip does not appear on the school site.' }
        ],
        answer: 'hold'
      },
      {
        kind: 'Image submission',
        title: 'Roman marketplace illustration',
        text: 'A student submits an image of a Roman marketplace and asks the paper to publish it as an illustration, with a note that an AI tool generated it.',
        evidence: [
          { id: 'up', label: 'Original uploader', body: 'The student made the file, names the image tool, and does not claim it is a photograph or a historical record.' },
          { id: 'off', label: 'Independent source', body: 'The image does not match a museum photograph or another historical record of a Roman marketplace.' },
          { id: 'hist', label: 'Content history', body: 'The student gives the tool name and the date the image was generated, and asks for that credit in the caption.' }
        ],
        answer: 'disclose'
      },
      {
        kind: 'Graphic submission',
        title: 'Published study chart',
        text: 'A reporter wants to include a chart from a published education study in a story about homework habits.',
        evidence: [
          { id: 'up', label: 'Original uploader', body: 'The chart is a figure from a named journal article. The reporter has the author, the title, and the year.' },
          { id: 'off', label: 'Independent source', body: 'The journal page shows the same chart and asks readers to cite the article when they reuse it.' },
          { id: 'hist', label: 'Content history', body: 'The image matches the published figure. The file is not described as AI-generated.' }
        ],
        answer: 'credit'
      },
      {
        kind: 'Audio submission',
        title: 'Fundraiser voice message',
        text: 'An audio clip that sounds like a club advisor asks students to send money to a new account for a fundraiser.',
        evidence: [
          { id: 'up', label: 'Original uploader', body: 'The clip was forwarded in a group chat. It did not come from the advisor’s known number or school email.' },
          { id: 'off', label: 'Official announcement', body: 'The advisor says the club has no new payment account and did not record this request.' },
          { id: 'hist', label: 'Content history', body: 'The file has no content credentials, and the message was not sent through the club’s usual channel.' }
        ],
        answer: 'hold'
      }
    ];
    const picks = [
      { id: 'credit', name: 'Approve with appropriate credit' },
      { id: 'disclose', name: 'Use with clear AI disclosure' },
      { id: 'hold', name: 'Hold for further verification' }
    ];
    let step = 0;
    let seen = new Set();
    root.innerHTML = `
      <h3>The Digital Newsroom</h3>
      <p class="df-lead">You’re responsible for reviewing submitted content. Examine the evidence before making an editorial decision.</p>
      <div class="df-casehead"><p>Case <b data-n>1</b> of ${cases.length}</p><span class="df-dots" data-dots></span></div>
      <article class="df-sub"><p class="df-kind" data-kind></p><h4 data-title></h4><p data-text></p></article>
      <div data-ev></div>
      <p class="df-count" data-count></p>
      <div class="df-picks">${picks.map((p) => `<button type="button" data-pick="${p.id}"><i></i>${p.name}</button>`).join('')}</div>
      <p class="df-fb" data-fb hidden></p>
      <p class="sc-fine">Fictional scenarios created for educational purposes. This is not a live deepfake detection tool.</p>`;
    const fb = root.querySelector('[data-fb]');
    function show() {
      seen = new Set();
      const c = cases[step];
      root.querySelector('[data-n]').textContent = step + 1;
      root.querySelector('[data-kind]').textContent = c.kind;
      root.querySelector('[data-title]').textContent = c.title;
      root.querySelector('[data-text]').textContent = c.text;
      root.querySelector('[data-dots]').innerHTML = cases.map((_, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('');
      root.querySelector('[data-ev]').innerHTML = c.evidence.map((ev) => `<button type="button" class="df-ev" data-ev="${ev.id}" aria-expanded="false"><span>${ev.label}</span><b>+</b></button><p class="df-ev-body" data-body="${ev.id}" hidden></p>`).join('');
      c.evidence.forEach((ev) => { root.querySelector(`[data-body="${ev.id}"]`).textContent = ev.body; });
      root.querySelector('[data-count]').textContent = '0/3 evidence records reviewed';
      fb.hidden = true;
      root.querySelectorAll('.df-ev').forEach((b) => {
        b.onclick = () => {
          const id = b.dataset.ev;
          const body = root.querySelector(`[data-body="${id}"]`);
          const opening = body.hidden;
          body.hidden = !opening;
          b.setAttribute('aria-expanded', String(opening));
          b.querySelector('b').textContent = opening ? '–' : '+';
          if (opening) seen.add(id);
          root.querySelector('[data-count]').textContent = `${seen.size}/3 evidence records reviewed`;
        };
      });
    }
    root.querySelectorAll('[data-pick]').forEach((b) => {
      b.onclick = () => {
        const c = cases[step];
        fb.hidden = false;
        if (seen.size < 3) {
          fb.textContent = 'Open all three records before you decide.';
          return;
        }
        if (b.dataset.pick !== c.answer) {
          fb.textContent = 'That doesn\'t match the records. Read them again.';
          return;
        }
        if (step === cases.length - 1) {
          fb.hidden = true;
          ctx.done();
          return;
        }
        step += 1;
        show();
      };
    });
    show();
  }

  return { sortAI, neuron, nextWord, hallucination, toolTypes, promptLab, studyCards, sift, integrity, bias, privacy, cite, umbrellaReadout, nextTokenDist };
})();
