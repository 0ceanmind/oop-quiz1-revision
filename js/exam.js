/* Mock exam: 10 MCQ + 5 definitions drawn from window.BANK */
(function () {
  'use strict';
  const app = document.getElementById('app');
  const WEEK_NAME = { W02: 'Programming Concepts', W03: 'Classes, Objects and Methods I', W04: 'Classes, Objects and Methods II' };
  const N_MCQ = 10, N_DEF = 5, DEF_MARKS = 2;
  const state = { weeks: ['W02', 'W03', 'W04'], instant: true, items: [], i: 0 };

  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const KW = new Set('public private protected static final void class new return if else for while do switch case default break continue this null true false throws extends'.split(' '));
  const TY = new Set('int long short byte double float char boolean String Object System'.split(' '));
  function hl(src) {
    return src.split('\n').map(line => {
      const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)')|(\b\d+(?:\.\d+)?[LFDf]?\b)|(\b[A-Za-z_]\w*\b)(\s*\()?|([^\w"'\/]+|\/)/g;
      let o = '', m;
      while ((m = re.exec(line))) {
        if (m[1]) o += `<span class="t-com">${esc(m[1])}</span>`;
        else if (m[2] || m[3]) o += `<span class="t-str">${esc(m[2] || m[3])}</span>`;
        else if (m[4]) o += `<span class="t-num">${esc(m[4])}</span>`;
        else if (m[5]) { const w = m[5]; const c = KW.has(w) ? 't-kw' : (TY.has(w) || /^[A-Z]/.test(w)) ? 't-type' : m[6] ? 't-fn' : ''; o += c ? `<span class="${c}">${esc(w)}</span>` : esc(w); if (m[6]) o += esc(m[6]); }
        else o += esc(m[0]);
      }
      return o;
    }).join('\n');
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* Draw a balanced paper: round-robin across chosen weeks, spreading topics */
  function draw() {
    const pick = (pool, n, keyFn) => {
      const byWeek = {};
      state.weeks.forEach(w => byWeek[w] = shuffle(pool.filter(q => q.week === w)));
      const out = [], usedKey = new Set();
      let guard = 0;
      while (out.length < n && guard++ < 500) {
        let added = false;
        for (const w of shuffle(state.weeks)) {
          if (out.length >= n) break;
          const list = byWeek[w];
          let k = list.findIndex(q => !usedKey.has(keyFn(q)));
          if (k < 0) k = list.length ? 0 : -1;
          if (k < 0) continue;
          const q = list.splice(k, 1)[0];
          usedKey.add(keyFn(q)); out.push(q); added = true;
        }
        if (!added) break;
      }
      return out;
    };
    const mcq = pick(BANK.mcq, N_MCQ, q => q.week + '|' + q.topic).map(q => {
      const order = shuffle([0, 1, 2, 3]);
      return { kind: 'mcq', q, options: order.map(k => q.options[k]), answer: order.indexOf(q.answer), chosen: null, done: false };
    });
    const defs = pick(BANK.def, N_DEF, d => d.term.toLowerCase()).map(d => ({ kind: 'def', q: d, text: '', grade: null, hits: [], done: false }));
    mcq.sort((a, b) => a.q.week.localeCompare(b.q.week));
    defs.sort((a, b) => a.q.week.localeCompare(b.q.week));
    state.items = mcq.concat(defs);
    state.i = 0;
  }

  /* Keyword matching for definitions (prefix-tolerant for plurals/tenses) */
  const STOP = new Set(['the', 'a', 'an', 'of', 'to', 'and', 'or', 'in', 'on', 'is', 'by', 'for', 'its', 'it', 'be', 'as', 'at', 'with', 'from']);
  const words = t => t.toLowerCase().replace(/[^a-z0-9()._+\-*/%=!<>&|^?: ]+/g, ' ').split(/\s+/).filter(Boolean);
  function hit(answer, kw) {
    const a = ' ' + answer.toLowerCase().replace(/\s+/g, ' ') + ' ';
    const k = kw.toLowerCase().trim();
    if (a.includes(k)) return true;
    const aw = words(answer);
    const kws = words(k).filter(w => !STOP.has(w));
    if (!kws.length) return false;
    return kws.every(w => { const p = w.slice(0, Math.max(3, Math.min(5, w.length - 1))); return aw.some(x => x.startsWith(p) || (w.length <= 3 && x === w)); });
  }

  /* ---------- views ---------- */
  function start() {
    const n = { mcq: BANK.mcq.length, def: BANK.def.length };
    app.innerHTML = `
      <h1>Mock Exam</h1>
      <p class="lead">Ten multiple-choice questions and five definitions, drawn at random from a bank of ${n.mcq + n.def} questions written from the Week 02–04 lectures.</p>
      <div class="recipe">
        <div><b>10</b><span>MCQ · 1 mark each</span></div>
        <div><b>5</b><span>definitions · 2 marks each</span></div>
        <div><b>20</b><span>marks in total</span></div>
      </div>
      <div class="opts">
        <div><div class="opt-label">Lectures</div>
          <div class="seg" id="wk">
            <button data-v="all">All three</button><button data-v="W02">W02</button><button data-v="W03">W03</button><button data-v="W04">W04</button>
          </div></div>
        <div><div class="opt-label">Feedback</div>
          <div class="seg" id="fb"><button data-v="1">After each question</button><button data-v="0">At the end</button></div></div>
      </div>
      <button class="cta" id="go">Start the exam <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
      <p class="note">Every answer cites the lecture page it comes from. These are practice questions written from the lecture slides, re-checked against them question by question, and every code question was compiled and run with Java; none of them is taken from a past paper.</p>`;
    const wk = app.querySelector('#wk'), fb = app.querySelector('#fb');
    const sync = () => {
      const all = state.weeks.length === 3;
      wk.querySelectorAll('button').forEach(b => b.classList.toggle('on', all ? b.dataset.v === 'all' : (state.weeks.length === 1 && state.weeks[0] === b.dataset.v)));
      fb.querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.v === '1') === state.instant));
    };
    wk.onclick = e => { const v = e.target.dataset.v; if (!v) return; state.weeks = v === 'all' ? ['W02', 'W03', 'W04'] : [v]; sync(); };
    fb.onclick = e => { const v = e.target.dataset.v; if (!v) return; state.instant = v === '1'; sync(); };
    sync();
    app.querySelector('#go').onclick = () => { draw(); question(); };
  }

  function rail() {
    return '<div class="rail">' + state.items.map((it, k) => {
      let c = k === state.i ? 'cur' : it.done ? 'done' : '';
      if (it.done && state.instant && k !== state.i) c = score(it) === max(it) ? 'good' : score(it) > 0 ? 'done' : 'bad';
      return `<i class="${c}"></i>`;
    }).join('') + '</div>';
  }
  const max = it => it.kind === 'mcq' ? 1 : DEF_MARKS;
  const score = it => it.kind === 'mcq' ? (it.chosen === it.answer ? 1 : 0) : (it.grade || 0);

  function question() {
    const it = state.items[state.i];
    const q = it.q;
    const num = state.i + 1, total = state.items.length;
    const head = `${rail()}<div class="meta"><span>Question ${num} of ${total}</span><span class="wk ${q.week}">${q.week}</span><span>${it.kind === 'mcq' ? 'Multiple choice · 1 mark' : 'Definition · 2 marks'}</span></div>`;
    if (it.kind === 'mcq') {
      app.innerHTML = `<div class="q-card">${head}<h2>${esc(q.question)}</h2>${q.code ? `<pre class="code">${hl(q.code.trim())}</pre>` : ''}
        <div class="choices">${it.options.map((o, k) => `<button class="choice" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
        <div id="fbk"></div>
        <div class="actions"><button class="cta" id="next" disabled>${state.instant ? 'Check answer' : (num === total ? 'Finish' : 'Next question')}</button><span class="hint">Keys <kbd>A</kbd>–<kbd>D</kbd> to choose, <kbd>Enter</kbd> to continue</span></div></div>`;
      const btns = [...app.querySelectorAll('.choice')], next = app.querySelector('#next');
      const paint = () => {
        btns.forEach((b, k) => { b.classList.toggle('sel', it.chosen === k && !(it.done && state.instant)); });
        next.disabled = it.chosen == null;
        if (it.done && state.instant) {
          btns.forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === it.answer); b.classList.toggle('wrong', k === it.chosen && k !== it.answer); });
          const good = it.chosen === it.answer;
          app.querySelector('#fbk').innerHTML = `<div class="explain"><span class="verdict ${good ? 'ok' : 'bad'}" style="color:var(--${good ? 'ok' : 'bad'})">${good ? 'Correct' : 'Not quite — the answer is ' + 'ABCD'[it.answer]}</span>${esc(q.explanation)}<span class="src">Source · ${esc(q.slideRef)}</span></div>`;
          next.textContent = num === total ? 'See my result' : 'Next question';
        }
      };
      btns.forEach((b, k) => b.onclick = () => { if (it.done && state.instant) return; it.chosen = k; paint(); });
      next.onclick = () => {
        if (it.chosen == null) return;
        if (state.instant && !it.done) { it.done = true; paint(); next.focus(); return; }
        it.done = true; advance();
      };
      keyHandler = e => {
        const k = 'abcd'.indexOf(e.key.toLowerCase()); const d = '1234'.indexOf(e.key);
        const idx = k >= 0 ? k : d;
        if (idx >= 0 && !(it.done && state.instant)) { it.chosen = idx; paint(); }
        else if (e.key === 'Enter' && !next.disabled) { e.preventDefault(); next.click(); }
      };
      paint();
    } else {
      app.innerHTML = `<div class="q-card">${head}<h2>${esc(q.prompt)}</h2>
        <textarea id="ans" placeholder="Write your definition in one or two sentences…" spellcheck="true">${esc(it.text)}</textarea>
        <div id="fbk"></div>
        <div class="actions"><button class="cta" id="next">${(it.done || !state.instant) ? (num === total ? (state.instant ? 'See my result' : 'Finish') : 'Next question') : 'Check my definition'}</button><span class="hint">${state.instant ? 'Your answer is compared with the key ideas of the lecture definition' : 'Answers and marks appear at the end'}</span></div></div>`;
      const ta = app.querySelector('#ans'), next = app.querySelector('#next');
      ta.oninput = () => { it.text = ta.value; };
      if (!it.done) setTimeout(() => ta.focus(), 50);
      const showKey = () => {
        it.hits = q.keywords.map(kw => hit(it.text, kw));
        const cov = it.hits.filter(Boolean).length / q.keywords.length;
        if (it.grade == null) it.grade = cov >= .75 ? 2 : cov >= .4 ? 1 : 0;
        ta.readOnly = true;
        app.querySelector('#fbk').innerHTML = `<div class="explain"><span class="verdict">Lecture definition</span>${esc(q.modelAnswer)}
          <div class="kws">${q.keywords.map((kw, k) => `<span class="kw ${it.hits[k] ? 'hit' : ''}">${esc(kw)}</span>`).join('')}</div>
          <span class="src">Source · ${esc(q.slideRef)}</span>
          <div class="grade" id="gr"><span class="muted" style="align-self:center;margin-right:6px">Your mark</span>${[2, 1, 0].map(g => `<button data-g="${g}" class="${it.grade === g ? 'on' : ''}">${g} / 2</button>`).join('')}</div></div>`;
        app.querySelector('#gr').onclick = e => { const g = e.target.dataset.g; if (g == null) return; it.grade = +g; app.querySelectorAll('#gr button').forEach(b => b.classList.toggle('on', +b.dataset.g === it.grade)); };
      };
      if (it.done && state.instant) showKey();
      next.onclick = () => {
        if (!state.instant) { it.done = true; it.grade = null; advance(); return; }
        if (!it.done) { it.done = true; showKey(); next.textContent = num === total ? 'See my result' : 'Next question'; return; }
        advance();
      };
      keyHandler = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || document.activeElement !== ta)) { e.preventDefault(); next.click(); } };
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function advance() {
    if (state.i < state.items.length - 1) { state.i++; question(); }
    else results();
  }

  function results(keep) {
    keyHandler = null;
    state.items.forEach(it => { if (it.kind === 'def' && it.grade == null) { it.hits = it.q.keywords.map(kw => hit(it.text, kw)); const cov = it.hits.filter(Boolean).length / it.q.keywords.length; it.grade = cov >= .75 ? 2 : cov >= .4 ? 1 : 0; } });
    const total = state.items.reduce((n, it) => n + score(it), 0), out = state.items.reduce((n, it) => n + max(it), 0);
    const pct = total / out;
    const line = pct >= .85 ? 'Ready for Quiz 1.' : pct >= .6 ? 'Nearly there. Review the questions you missed below.' : 'Revisit the lecture stations below, then take a new paper.';
    const per = state.weeks.map(w => { const its = state.items.filter(it => it.q.week === w); return { w, got: its.reduce((n, it) => n + score(it), 0), of: its.reduce((n, it) => n + max(it), 0) }; }).filter(p => p.of);
    app.innerHTML = `<h1>Your result</h1>
      <div class="score"><b>${total}</b><span>/ ${out}</span></div>
      <p class="verdict-line">${line}</p>
      <div class="bars">${per.map(p => `<div class="barrow"><span class="lab" style="color:var(--${p.w.toLowerCase()})">${p.w}</span><div class="track"><i data-w="${p.of ? p.got / p.of * 100 : 0}" style="background:var(--${p.w.toLowerCase()})"></i></div><span class="val">${p.got} / ${p.of}</span></div>`).join('')}</div>
      <div class="actions" style="margin-bottom:56px"><button class="cta" id="again">Take a new paper</button><a class="ghost" href="index.html" style="text-decoration:none">Back to the presentation</a></div>
      <h2>Review</h2>
      <div class="review">${state.items.map((it, k) => {
        const q = it.q, sc = score(it), mx = max(it);
        const res = sc === mx ? '<span class="res" style="color:var(--ok)">Correct</span>' : sc > 0 ? '<span class="res">Partly correct</span>' : '<span class="res" style="color:var(--bad)">Missed</span>';
        if (it.kind === 'mcq') return `<div class="rv"><div class="rv-h"><span>Q${k + 1}</span><span class="wk ${q.week}">${q.week}</span>${res}<span>${sc} / ${mx}</span></div>
          <p class="rv-q">${esc(q.question)}</p>${q.code ? `<pre class="code">${hl(q.code.trim())}</pre>` : ''}
          <p><span class="lbl">Your answer · </span>${it.chosen == null ? '—' : esc(it.options[it.chosen])}</p>
          ${sc ? '' : `<p><span class="lbl">Correct answer · </span>${esc(it.options[it.answer])}</p>`}
          <p class="muted">${esc(q.explanation)}</p><p class="muted mono" style="font-size:.8em;font-family:var(--mono)">Source · ${esc(q.slideRef)}</p></div>`;
        return `<div class="rv"><div class="rv-h"><span>Q${k + 1}</span><span class="wk ${q.week}">${q.week}</span>${res}<span>${sc} / ${mx}</span></div>
          <p class="rv-q">${esc(q.prompt)}</p>
          <p><span class="lbl">Your answer · </span>${it.text.trim() ? esc(it.text) : '—'}</p>
          <p><span class="lbl">Lecture definition · </span>${esc(q.modelAnswer)}</p>
          <div class="kws">${q.keywords.map((kw, j) => `<span class="kw ${it.hits && it.hits[j] ? 'hit' : ''}">${esc(kw)}</span>`).join('')}</div>
          <div class="grade" data-item="${k}"><span class="muted" style="align-self:center;margin-right:6px">Adjust your mark</span>${[2, 1, 0].map(g => `<button data-g="${g}" class="${it.grade === g ? 'on' : ''}">${g} / 2</button>`).join('')}</div>
          <p class="muted" style="font-size:.8em;font-family:var(--mono)">Source · ${esc(q.slideRef)}</p></div>`;
      }).join('')}</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => app.querySelectorAll('.track i').forEach(i => i.style.width = i.dataset.w + '%')));
    app.querySelector('#again').onclick = () => { draw(); question(); };
    app.querySelectorAll('.grade[data-item]').forEach(gr => gr.onclick = e => {
      const g = e.target.dataset.g; if (g == null) return;
      state.items[+gr.dataset.item].grade = +g;
      const y = window.scrollY; results(true); window.scrollTo(0, y);
    });
    if (!keep) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  let keyHandler = null;
  document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });
  document.getElementById('theme').onclick = () => {
    const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = t; try { localStorage.setItem('oop-theme', t); } catch (e) {}
  };
  start();
})();
