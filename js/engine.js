/* =========================================================
   The Memory Stage — presentation engine (no dependencies)
   ========================================================= */
(function () {
  'use strict';

  /* ---------- tiny DOM builder ---------- */
  function h(tag, attrs, ...kids) {
    const parts = tag.split(/(?=[.#])/);
    const el = document.createElement(parts[0] || 'div');
    parts.slice(1).forEach(p => p[0] === '.' ? el.classList.add(p.slice(1)) : (el.id = p.slice(1)));
    if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    kids.flat(Infinity).forEach(k => { if (k == null || k === false) return; el.appendChild(k instanceof Node ? k : document.createTextNode(String(k))); });
    return el;
  }
  const svgNS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(svgNS, tag);
    if (attrs) for (const k in attrs) { if (attrs[k] != null) { if (k === 'text') el.textContent = attrs[k]; else if (k.startsWith('on')) el.addEventListener(k.slice(2), attrs[k]); else el.setAttribute(k, attrs[k]); } }
    kids.flat().forEach(k => k && el.appendChild(k));
    return el;
  }
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---------- Java syntax highlighter ---------- */
  const KW = new Set('public private protected static final void class new return if else for while do switch case default break continue this null true false throws extends implements import package abstract try catch finally throw super instanceof'.split(' '));
  const TYPES = new Set('int long short byte double float char boolean String Object System Throwable'.split(' '));
  function highlight(line) {
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)')|(@\w+)|(\b\d+(?:\.\d+)?[LFDf]?\b)|(\b[A-Za-z_]\w*\b)(\s*\()?|([^\w"'\/@]+|\/)/g;
    let out = '', m;
    while ((m = re.exec(line))) {
      if (m[1]) out += `<span class="t-com">${esc(m[1])}</span>`;
      else if (m[2] || m[3]) out += `<span class="t-str">${esc(m[2] || m[3])}</span>`;
      else if (m[4]) out += `<span class="t-ann">${esc(m[4])}</span>`;
      else if (m[5]) out += `<span class="t-num">${esc(m[5])}</span>`;
      else if (m[6]) {
        const w = m[6];
        let cls = KW.has(w) ? 't-kw' : TYPES.has(w) || /^[A-Z]/.test(w) ? 't-type' : m[7] ? 't-fn' : '';
        out += cls ? `<span class="${cls}">${esc(w)}</span>` : esc(w);
        if (m[7]) out += esc(m[7]);
      } else out += esc(m[0]);
    }
    return out;
  }

  /* ---------- Code block ----------
     UI.code(src, {size:'sm'|'xs', gutter:true, marks:{key:'regexOrText'}})
     returns element with .focus(lines) / .unfocus() / .mark(key,on)       */
  function code(src, opt = {}) {
    const lines = src.replace(/^\n+|\s+$/g, '').split('\n');
    const el = h('div.code' + (opt.size ? '.' + opt.size : ''));
    lines.forEach((ln, i) => {
      let html = highlight(ln);
      const row = h('span.ln', { html: (opt.gutter === false ? '' : `<span class="gut">${i + 1}</span>`) + (html || ' ') });
      el.appendChild(row);
    });
    el.lines = [...el.querySelectorAll('.ln')];
    el.focus = (which) => {
      const set = new Set([].concat(which).filter(x => x != null && x >= 0));
      el.classList.toggle('focusing', set.size > 0);
      el.lines.forEach((l, i) => l.classList.toggle('on', set.has(i)));
    };
    el.unfocus = () => el.focus([]);
    /* wrap the first occurrence of `text` on line `li` in a .mark span (returns it) */
    el.markText = (li, text, key) => {
      const row = el.lines[li]; if (!row) return null;
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      let n; const full = row.textContent; const at = full.indexOf(text); if (at < 0) return null;
      // simple approach: rebuild line with mark around plain text range
      let pos = 0, startNode, startOff, endNode, endOff;
      while ((n = walker.nextNode())) {
        const len = n.nodeValue.length;
        if (!startNode && at < pos + len) { startNode = n; startOff = at - pos; }
        if (startNode && at + text.length <= pos + len) { endNode = n; endOff = at + text.length - pos; break; }
        pos += len;
      }
      if (!startNode || !endNode) return null;
      const r = document.createRange(); r.setStart(startNode, startOff); r.setEnd(endNode, endOff);
      const span = h('span.mark'); if (key) span.dataset.key = key;
      try { r.surroundContents(span); } catch (e) { const frag = r.extractContents(); span.appendChild(frag); r.insertNode(span); }
      return span;
    };
    return el;
  }

  /* ---------- Console ---------- */
  function consoleBox(lines, opt = {}) {
    const el = h('div.console');
    el.rows = lines.map(t => { const r = h('span.o', { text: t }); el.appendChild(r); return r; });
    el.show = (n, highlightLast = true) => {
      el.rows.forEach((r, i) => { r.classList.toggle('on', i < n); r.classList.toggle('new', highlightLast && i === n - 1); });
    };
    el.set = (arr) => { // replace contents fully
      el.querySelectorAll('.o').forEach(o => o.remove());
      el.rows = arr.map((t, i) => { const r = h('span.o.on', { text: t }); el.appendChild(r); return r; });
    };
    if (opt.minHeight) el.style.minHeight = opt.minHeight + 'px';
    el.show(opt.shown ?? 0);
    return el;
  }

  /* ---------- Memory trace (code ↔ memory stepper) ----------
     UI.trace(root, {
       code: 'java source', size: 'sm',
       frames: [ { line: 3 | [3,4], stack:[{name,type,val} | {name,type,ref:'o1'} | {name,type,nul:true}],
                   heap:[{id:'o1', cls:'Student', fields:[['id','101']], eligible:true}],
                   statics:[{cls:'Student', name:'totalStudents', val:'3'}],
                   out:['line', ...], cap:'caption' } ],
       stackLabel:'Stack (variables)', heapLabel:'Heap (objects)', noHeap:false
     })  → returns { steps: frames.length, go(i) }                  */
  function trace(root, cfg) {
    const wrap = h('div.trace');
    const left = h('div.left');
    const cd = code(cfg.code, { size: cfg.size });
    const allOut = [];
    cfg.frames.forEach(f => (f.out || []).forEach(o => { if (!allOut.includes(o) || true) {} }));
    const con = consoleBox([], { minHeight: cfg.consoleHeight || 150 });
    left.append(cd, con);
    const mem = h('div.mem');
    const stackH = h('div.mem-h', { text: cfg.stackLabel || 'Stack · variables' });
    const heapH = h('div.mem-h', { text: cfg.noHeap ? '' : (cfg.heapLabel || 'Heap · objects') });
    const stack = h('div.stack');
    const right = h('div', { style: { display: 'flex', flexDirection: 'column', gap: '22px', minWidth: 0 } });
    const statics = h('div.statics');
    const heap = h('div.heap');
    right.append(statics, heap);
    const svg = s('svg', { class: 'arrows' });
    const cap = h('div.caption');
    mem.append(stackH, heapH, stack, right, cap, svg);
    if (cfg.noHeap) { mem.style.gridTemplateColumns = '1fr'; heapH.remove(); right.remove(); }
    wrap.append(left, mem);
    root.appendChild(wrap);

    const nodes = { v: new Map(), o: new Map(), st: new Map() };
    let prev = null;

    function upsert(map, key, parent, make, update, index) {
      let el = map.get(key);
      if (!el) { el = make(); el.classList.add('enter'); map.set(key, el); parent.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('enter'))); }
      else if (el.parentNode !== parent) parent.appendChild(el);
      update(el);
      return el;
    }
    function sweep(map, keep) {
      for (const [k, el] of map) if (!keep.has(k)) { map.delete(k); el.classList.add('leave'); setTimeout(() => el.remove(), 450); }
    }
    function setVal(node, txt, cls) {
      if (node.textContent !== txt) { const changed = node.dataset.init === '1'; node.textContent = txt; if (changed) { node.classList.remove('flash'); void node.offsetWidth; node.classList.add('flash'); } }
      node.dataset.init = '1';
      node.className = node.className.replace(/\b(ref|null)\b/g, '').trim(); if (cls) node.classList.add(cls);
    }

    function render(i, instant) {
      const f = cfg.frames[i] || {};
      cd.focus(f.line == null ? [] : f.line);
      // console: cumulative output = out of this frame (frames carry full output so far)
      const out = f.out || [];
      const old = con.rows ? con.rows.map(r => r.textContent) : [];
      con.querySelectorAll('.o').forEach(o => o.remove());
      con.rows = out.map((t, k) => { const r = h('span.o', { text: t }); con.appendChild(r); return r; });
      requestAnimationFrame(() => con.rows.forEach((r, k) => { r.classList.add('on'); if (k >= old.length || old[k] !== out[k]) r.classList.add('new'); }));
      // stack vars
      const keepV = new Set();
      (f.stack || []).forEach(v => {
        const key = v.key || v.name; keepV.add(key);
        upsert(nodes.v, key, stack, () => {
          const el = h('div.var', h('span.vt', v.type || ''), h('span.vn', v.name), h('span.vv'));
          return el;
        }, el => {
          el.querySelector('.vt').textContent = v.type || '';
          const vv = el.querySelector('.vv');
          if (v.ref) { setVal(vv, '', 'ref'); el.dataset.ref = v.ref; }
          else if (v.nul) { setVal(vv, 'null', 'null'); delete el.dataset.ref; }
          else { setVal(vv, String(v.val ?? ''), ''); delete el.dataset.ref; }
        });
      });
      sweep(nodes.v, keepV);
      // statics
      const keepS = new Set();
      (f.statics || []).forEach(st => {
        const key = st.cls + '.' + st.name; keepS.add(key);
        upsert(nodes.st, key, statics, () => h('div.static-box', h('span', h('span.sl', 'static · shared by all ' + st.cls + ' objects'), h('span.sn', st.cls + '.' + st.name)), h('span.sv')), el => setVal(el.querySelector('.sv'), String(st.val), ''));
      });
      sweep(nodes.st, keepS);
      // heap objects
      const keepO = new Set();
      (f.heap || []).forEach(o => {
        keepO.add(o.id);
        upsert(nodes.o, o.id, heap, () => h('div.obj', { 'data-id': o.id }, h('div.oc'), h('div.fs')), el => {
          el.querySelector('.oc').textContent = o.label || (o.cls + ' object');
          el.classList.toggle('eligible', !!o.eligible);
          const fs = el.querySelector('.fs');
          const have = [...fs.children];
          (o.fields || []).forEach(([n, val], k) => {
            let row = have[k];
            if (!row) { row = h('div.f', h('span.fn'), h('span.fv')); fs.appendChild(row); }
            row.querySelector('.fn').textContent = n;
            setVal(row.querySelector('.fv'), String(val), '');
          });
          have.slice((o.fields || []).length).forEach(r => r.remove());
        });
      });
      sweep(nodes.o, keepO);
      cap.innerHTML = f.cap || '';
      // arrows after layout settles
      clearTimeout(render._t);
      const draw = (anim) => drawArrows(anim);
      requestAnimationFrame(() => requestAnimationFrame(() => draw(true)));
      render._t = setTimeout(() => draw(false), 650);
      prev = f;
    }

    const scaleOf = () => Deck.scale || 1;
    let drawn = new Map();
    function drawArrows(anim) {
      const sc = scaleOf();
      const base = mem.getBoundingClientRect();
      const want = new Map();
      nodes.v.forEach((el, key) => {
        if (!el.dataset.ref || el.classList.contains('leave')) return;
        const o = nodes.o.get(el.dataset.ref); if (!o) return;
        const dot = el.querySelector('.vv').getBoundingClientRect();
        const ob = o.getBoundingClientRect();
        const x1 = (dot.left + dot.width / 2 - base.left) / sc, y1 = (dot.top + dot.height / 2 - base.top) / sc;
        const x2 = (ob.left - base.left) / sc - 4, y2 = (ob.top + Math.min(ob.height / 2, 40) - base.top) / sc;
        const dx = Math.max(60, (x2 - x1) * .5);
        want.set(key + '>' + el.dataset.ref, `M${x1.toFixed(1)},${y1.toFixed(1)} C${(x1 + dx).toFixed(1)},${y1.toFixed(1)} ${(x2 - dx).toFixed(1)},${y2.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`);
      });
      // remove stale
      drawn.forEach((p, k) => { if (!want.has(k)) { p.remove(); drawn.delete(k); } });
      want.forEach((d, k) => {
        let p = drawn.get(k);
        if (!p) {
          p = s('path', { d, 'marker-end': 'url(#ah)' }); svg.appendChild(p); drawn.set(k, p);
          const len = p.getTotalLength(); p.style.setProperty('--len', len); if (anim) p.classList.add('draw');
        } else p.setAttribute('d', d);
      });
      if (!svg.querySelector('defs')) svg.prepend(s('defs', null, s('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' }, s('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill:var(--ref);stroke:none' }))));
    }
    window.addEventListener('resize', () => drawArrows(false));

    return { steps: cfg.frames.length, go: (i) => render(i), code: cd, console: con, mem };
  }

  /* ---------- fragments helper ----------
     mark elements with data-step="n": visible when step >= n          */
  function frags(root, step) {
    root.querySelectorAll('[data-step]').forEach(el => {
      const n = +el.dataset.step;
      const until = el.dataset.until != null ? +el.dataset.until : Infinity;
      const on = step >= n && step <= until;
      el.classList.add('frag'); el.classList.toggle('on', on);
    });
  }

  /* =========================================================
     DECK
     ========================================================= */
  const Deck = {
    slides: [], i: 0, step: 0, scale: 1, mounted: [],
    weeks: {
      intro: { name: 'OOP · Quiz 1 Revision', color: 'var(--ink-2)' },
      W02: { name: 'Programming Concepts', color: 'var(--w02)' },
      W03: { name: 'Classes, Objects and Methods I', color: 'var(--w03)' },
      W04: { name: 'Classes, Objects and Methods II', color: 'var(--w04)' },
      end: { name: 'Review', color: 'var(--ink-2)' }
    },
    add(def) { this.slides.push(def); },
  };

  function fit() {
    const st = document.getElementById('stage');
    const sc = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    Deck.scale = sc;
    st.style.transform = `translate(-50%, -50%) scale(${sc})`;
    st.style.transformOrigin = 'center center';
    st.style.left = '50%'; st.style.top = '50%';
    st.style.marginLeft = '0'; st.style.marginTop = '0';
    st.style.translate = '0 0';
  }

  function mount(idx) {
    const def = Deck.slides[idx];
    if (Deck.mounted[idx]) return Deck.mounted[idx];
    const el = h('section.slide', { 'data-week': def.week, 'data-id': def.id });
    if (def.title && !def.noTitle) el.appendChild(h('h2.s-title', { html: def.title }));
    if (def.sub) el.appendChild(h('p.s-sub', { html: def.sub }));
    const body = h('div.fill.col', { style: { gap: '0' } });
    el.appendChild(body);
    document.getElementById('slides').appendChild(el);
    let api = {};
    try { api = (def.build && def.build(body, { h, s, UI: window.UI, Deck, slide: el })) || {}; }
    catch (e) { console.error('slide build failed', def.id, e); body.appendChild(h('pre', { text: 'Build error in ' + def.id + ': ' + e.message })); }
    const steps = api.steps != null ? api.steps : (def.steps || 1);
    const m = { el, api, steps: Math.max(1, steps) };
    Deck.mounted[idx] = m;
    return m;
  }

  function chrome() {
    const def = Deck.slides[Deck.i];
    const wk = Deck.weeks[def.week] || Deck.weeks.intro;
    const stage = document.getElementById('stage');
    stage.style.setProperty('--accent-c', wk.color);
    document.querySelector('#chrome .where').innerHTML = def.week === 'intro' || def.week === 'end'
      ? `<span>${wk.name}</span>`
      : `<span class="wk">${def.week}</span><span>${wk.name}</span>${def.station ? `<span class="muted">· ${def.station}</span>` : ''}`;
    document.querySelector('#chrome .src').textContent = def.ref || '';
    document.getElementById('progress').style.width = ((Deck.i + 1) / Deck.slides.length * 100) + '%';
    const m = Deck.mounted[Deck.i];
    const dots = document.querySelector('.stepdots');
    dots.innerHTML = '';
    if (m && m.steps > 1) for (let k = 0; k < m.steps; k++) dots.appendChild(h('i' + (k <= Deck.step ? '.on' : '')));
    document.querySelectorAll('#metro-overlay .stn').forEach(n => n.classList.toggle('cur', n.dataset.station === def.week + '|' + (def.station || '')));
  }

  function show(idx, step, dir) {
    idx = Math.max(0, Math.min(Deck.slides.length - 1, idx));
    const m = mount(idx);
    // preload neighbours
    if (idx + 1 < Deck.slides.length) setTimeout(() => mount(idx + 1), 50);
    step = Math.max(0, Math.min(m.steps - 1, step === 'last' ? m.steps - 1 : step));
    const prevIdx = Deck.i;
    if (prevIdx !== idx || !m.el.classList.contains('is-active')) {
      Deck.mounted.forEach((mm, k) => { if (!mm) return; mm.el.classList.toggle('is-active', k === idx); mm.el.classList.toggle('is-past', k < idx); });
      if (Deck.mounted[prevIdx] && Deck.mounted[prevIdx].api.leave) Deck.mounted[prevIdx].api.leave();
      if (m.api.enter) m.api.enter();
    }
    Deck.i = idx; Deck.step = step;
    if (m.api.go) m.api.go(step, dir);
    frags(m.el, step);
    chrome();
    const id = Deck.slides[idx].id;
    history.replaceState(null, '', '#' + id + (step ? '/' + step : ''));
  }
  Deck.show = show;
  Deck.next = () => { const m = Deck.mounted[Deck.i]; if (Deck.step < m.steps - 1) show(Deck.i, Deck.step + 1, 1); else if (Deck.i < Deck.slides.length - 1) show(Deck.i + 1, 0, 1); };
  Deck.prev = () => { if (Deck.step > 0) show(Deck.i, Deck.step - 1, -1); else if (Deck.i > 0) show(Deck.i - 1, 'last', -1); };
  Deck.goto = (id) => { const k = Deck.slides.findIndex(x => x.id === id); if (k >= 0) show(k, 0, 1); };

  /* ---------- Metro map (used as a slide and as the overlay) ---------- */
  function metro(opt = {}) {
    const lines = ['W02', 'W03', 'W04'].map(w => {
      const st = []; const seen = new Set();
      Deck.slides.forEach(d => { if (d.week === w && d.station && !seen.has(d.station)) { seen.add(d.station); st.push({ name: d.station, id: d.id }); } });
      return { w, st };
    });
    const W = 1664, rowH = opt.rowH || 230, x0 = 330, x1 = W - 40;
    const svg = s('svg', { viewBox: `0 0 ${W} ${rowH * 3 + 20}` });
    lines.forEach((L, r) => {
      const y = 60 + r * rowH;
      const col = `var(--${L.w.toLowerCase()})`;
      const n = L.st.length;
      const gap = (x1 - x0) / Math.max(1, n - 1);
      // line + connector to next week
      svg.appendChild(s('text', { x: 0, y: y - 14, class: 'lweek', style: `fill:${col}`, text: L.w }));
      svg.appendChild(s('text', { x: 0, y: y + 26, class: 'lname', style: 'fill:var(--ink)', text: '' }));
      const nameEl = s('text', { x: 0, y: y + 24, class: 'lname', style: 'fill:var(--ink)' });
      const words = Deck.weeks[L.w].name.split(' ');
      const t1 = words.slice(0, Math.ceil(words.length / 2)).join(' '), t2 = words.slice(Math.ceil(words.length / 2)).join(' ');
      nameEl.appendChild(s('tspan', { x: 0, dy: 0, text: t1 })); nameEl.appendChild(s('tspan', { x: 0, dy: 36, text: t2 }));
      svg.appendChild(nameEl);
      let d = `M${x0},${y} L${x1},${y}`;
      if (r < 2) d += ` Q${x1 + 40},${y} ${x1 + 40},${y + 40} L${x1 + 40},${y + rowH - 40} Q${x1 + 40},${y + rowH} ${x1},${y + rowH}`;
      const path = s('path', { d, class: 'mline', style: `stroke:${col}` });
      svg.appendChild(path);
      if (opt.animate) { const len = 4000; path.style.strokeDasharray = len; path.style.strokeDashoffset = len; path.style.transition = `stroke-dashoffset 1.6s cubic-bezier(.16,1,.3,1) ${r * .35}s`; requestAnimationFrame(() => requestAnimationFrame(() => { path.style.strokeDashoffset = 0; })); }
      L.st.forEach((stn, k) => {
        const x = x0 + k * gap;
        const up = k % 2 === 0;
        const g = s('g', { class: 'stn', style: `color:${col}`, 'data-station': L.w + '|' + stn.name, onclick: () => { document.getElementById('metro-overlay').classList.remove('on'); Deck.goto(stn.id); } });
        g.appendChild(s('circle', { cx: x, cy: y, r: 15, style: `stroke:${col}` }));
        const tx = s('text', { x, y: up ? y - 34 : y + 56, 'text-anchor': 'middle', text: stn.name });
        g.appendChild(tx);
        if (opt.animate) { g.style.opacity = 0; g.style.transition = `opacity .6s ease ${r * .35 + .3 + k * .05}s`; requestAnimationFrame(() => requestAnimationFrame(() => { g.style.opacity = 1; })); }
        svg.appendChild(g);
      });
    });
    return h('div.metro', svg);
  }

  /* ---------- boot ---------- */
  function boot() {
    const stage = document.getElementById('stage');
    stage.append(
      h('div#slides'),
      h('div.stepdots'),
      h('div#chrome', h('div.where'), h('div.src')),
      h('div#progress'),
      h('div#nav',
        h('button.btn', { 'aria-label': 'Previous', onclick: (e) => { e.stopPropagation(); Deck.prev(); }, html: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>' }),
        h('button.btn', { 'aria-label': 'Next', onclick: (e) => { e.stopPropagation(); Deck.next(); }, html: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>' }),
        h('button.btn', { 'aria-label': 'Map', onclick: (e) => { e.stopPropagation(); toggleMap(); }, html: '<svg viewBox="0 0 24 24"><circle cx="5" cy="7" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="19" cy="7" r="2"/><path d="M7 7h3M14 7h3M5 9v6a2 2 0 0 0 2 2h12"/></svg>' })
      ),
      h('div#help', h('span', h('kbd', '→'), 'next'), h('span', h('kbd', '←'), 'back'), h('span', h('kbd', 'M'), 'map'), h('span', h('kbd', 'F'), 'fullscreen'), h('span', h('kbd', 'T'), 'theme'))
    );
    const ov = h('div#metro-overlay', h('h2.s-title', 'Course map'), h('p.s-sub', { style: { marginBottom: '56px' } }, 'Choose any station to jump straight to it.'));
    stage.appendChild(ov);
    ov.appendChild(metro());
    ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('on'); });

    // theme
    let theme = 'dark';
    try { theme = localStorage.getItem('oop-theme') || 'dark'; } catch (e) {}
    document.documentElement.dataset.theme = theme;

    fit(); window.addEventListener('resize', fit);
    const hash = location.hash.slice(1).split('/');
    const start = Math.max(0, Deck.slides.findIndex(x => x.id === hash[0]));
    show(start, +hash[1] || 0, 1);

    window.addEventListener('hashchange', () => {
      const p = location.hash.slice(1).split('/');
      const k = Deck.slides.findIndex(x => x.id === p[0]);
      if (k >= 0 && (k !== Deck.i || (+p[1] || 0) !== Deck.step)) show(k, +p[1] || 0, 1);
    });
    let helpT;
    const flashHelp = () => { const hp = document.getElementById('help'); hp.classList.add('on'); clearTimeout(helpT); helpT = setTimeout(() => hp.classList.remove('on'), 3200); };
    if (start === 0) setTimeout(flashHelp, 1200);

    document.addEventListener('keydown', e => {
      const t = e.target;
      if (t && (t.tagName === 'INPUT' && t.type !== 'range' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); if (t && t.tagName === 'BUTTON' && (k === ' ' || k === 'Enter')) return; Deck.next(); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); Deck.prev(); }
      else if (k === 'Home') show(0, 0, -1);
      else if (k === 'End') show(Deck.slides.length - 1, 0, 1);
      else if (k === 'm' || k === 'M' || k === 'Escape') { if (k === 'Escape') ov.classList.remove('on'); else toggleMap(); }
      else if (k === 'f' || k === 'F') { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.(); }
      else if (k === 't' || k === 'T') { theme = theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme; try { localStorage.setItem('oop-theme', theme); } catch (e) {} }
      else if (k === '?' || k === 'h' || k === 'H') flashHelp();
      // keep range inputs from eating arrows: blur them
      if (t && t.tagName === 'INPUT' && t.type === 'range') t.blur();
    });
    // touch swipe
    let tx = null;
    stage.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 60) (dx < 0 ? Deck.next : Deck.prev)(); tx = null; });
    function toggleMap() { ov.classList.toggle('on'); chrome(); }
  }

  window.UI = { h, s, code, console: consoleBox, trace, frags, metro, highlight, esc };
  window.Deck = Deck;
  window.addEventListener('DOMContentLoaded', boot);
})();
