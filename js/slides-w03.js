/* =========================================================
   W03 — Classes, Objects and Methods I   (accent: blue)
   Source: W03 lecture deck (pages cited per slide).
   Every program and output shown here was compiled and run
   with JDK 21 (see .verify/w03/log.txt).
   ========================================================= */
(function () {
  'use strict';
  const { h, s } = UI;
  const W = 1664;
  let uid = 0;
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const tog = (el, cls, on) => { if (el) el.classList.toggle(cls, !!on); };
  const hl = UI.highlight;

  /* ---------- helpers ---------- */
  function markers(svg) {
    const id = 'w03m' + (++uid) + '-';
    const d = s('defs');
    const out = {};
    [['ref', 'var(--ref)'], ['acc', 'var(--accent)'], ['ok', 'var(--ok)'], ['bad', 'var(--bad)'], ['ink', 'var(--ink-3)'], ['warn', 'var(--warn)']].forEach(([k, c]) => {
      d.appendChild(s('marker', { id: id + k, viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 4.2, markerHeight: 4.2, orient: 'auto-start-reverse' },
        s('path', { d: 'M0,0 L10,5 L0,10 z', style: 'fill:' + c + ';stroke:none' })));
      out[k] = 'url(#' + id + k + ')';
    });
    svg.appendChild(d);
    return out;
  }
  /* fixed-coordinate board: HTML pieces are placed in px, SVG shares the same coordinate space */
  function board(root, height) {
    const b = h('div.w03-board', { style: { height: height + 'px' } });
    const svg = s('svg', { class: 'w03-svg', viewBox: '0 0 ' + W + ' ' + height, width: W, height: height });
    b.appendChild(svg);
    b.svg = svg;
    b.mk = markers(svg);
    root.appendChild(b);
    return b;
  }
  function place(el, x, y, w, hh) {
    el.classList.add('w03-abs');
    el.style.left = x + 'px'; el.style.top = y + 'px';
    if (w != null) el.style.width = w + 'px';
    if (hh != null) el.style.height = hh + 'px';
    return el;
  }
  function path(svg, d, cls, marker) {
    const p = s('path', { d: d, class: 'w03-path ' + (cls || ''), pathLength: 1, 'marker-end': marker || null });
    svg.appendChild(p);
    return p;
  }
  function curve(x1, y1, x2, y2, bend) {
    const dx = (x2 - x1) * (bend == null ? 0.5 : bend);
    return 'M' + x1 + ',' + y1 + ' C' + (x1 + dx) + ',' + y1 + ' ' + (x2 - dx) + ',' + y2 + ' ' + x2 + ',' + y2;
  }
  function vcurve(x1, y1, x2, y2) {
    const dy = (y2 - y1) * 0.5;
    return 'M' + x1 + ',' + y1 + ' C' + x1 + ',' + (y1 + dy) + ' ' + x2 + ',' + (y2 - dy) + ' ' + x2 + ',' + y2;
  }
  function caption(parent, x, y, w) {
    const c = h('div.w03-cap');
    if (x != null) place(c, x, y, w);
    parent.appendChild(c);
    let last = null;
    c.set = (html) => {
      html = html || '';
      if (html === last) return;
      last = html;
      c.classList.remove('in'); void c.offsetWidth;
      c.innerHTML = html;
      c.classList.add('in');
    };
    return c;
  }
  function tween(el, to, fmt) {
    fmt = fmt || (v => String(Math.round(v)));
    const from = el.dataset.v != null ? parseFloat(el.dataset.v) : to;
    el.dataset.v = to;
    cancelAnimationFrame(el._raf);
    if (reduced() || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), dur = 750;
    const f = (now) => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = k >= 1 ? fmt(to) : fmt(from + (to - from) * e);
      if (k < 1) el._raf = requestAnimationFrame(f);
    };
    el._raf = requestAnimationFrame(f);
  }
  function flash(el) { if (!el) return; el.classList.remove('w03-flash'); void el.offsetWidth; el.classList.add('w03-flash'); }
  /* segmented control: every option is a step, so the clicker and the mouse share one state */
  function seg(labels, onPick) {
    const wrap = h('div.seg.w03-seg');
    const btns = labels.map((l, k) => h('button.btn', {
      html: l,
      onclick: (e) => { e.stopPropagation(); e.currentTarget.blur(); onPick(k); }
    }));
    wrap.append(...btns);
    wrap.set = (k) => btns.forEach((b, i) => tog(b, 'on', i === k));
    wrap.btns = btns;
    return wrap;
  }
  const jump = (k) => Deck.show(Deck.i, k, 1);
  const click = (fn) => (e) => { e.stopPropagation(); if (e.currentTarget.blur) e.currentTarget.blur(); fn(e); };
  /* code↔memory trace with the console moved under the memory, so code gets the full height */
  function trace(root, cfg) {
    root.classList.add('w03-tr');
    const t = UI.trace(root, cfg);
    t.mem.appendChild(t.console);
    return t;
  }
  /* custom code block from lines of HTML (for diagrams that morph code) */
  function codeLines(lines, opt) {
    opt = opt || {};
    const el = h('div.code.w03-code' + (opt.size ? '.' + opt.size : ''));
    el.rows = lines.map((html, i) => {
      const r = h('span.ln', { html: (opt.gutter === false ? '' : '<span class="gut">' + (i + 1) + '</span>') + (html || ' ') });
      el.appendChild(r);
      return r;
    });
    return el;
  }
  const k = (t) => '<span class="t-kw">' + t + '</span>';
  const ty = (t) => '<span class="t-type">' + t + '</span>';
  const fn = (t) => '<span class="t-fn">' + t + '</span>';
  const num = (t) => '<span class="t-num">' + t + '</span>';
  const str = (t) => '<span class="t-str">' + t + '</span>';
  /* an object card: title + rows of [name, value] */
  function objCard(title, rows, opt) {
    opt = opt || {};
    const card = h('div.w03-obj' + (opt.cls ? '.' + opt.cls : ''),
      h('div.w03-oh', { html: title }),
      opt.sub ? h('div.w03-osub', opt.sub) : null);
    card.rows = rows.map(([n, v]) => {
      const r = h('div.w03-or', h('span.w03-on', n), h('span.w03-eq', '='), h('span.w03-ov', { html: v }));
      card.appendChild(r);
      return r;
    });
    return card;
  }

  /* =========================================================
     STATION 1 · Why classes
     ========================================================= */

  /* 1 — Why do we need classes? (p4) */
  Deck.add({
    id: 'w03-why', week: 'W03', station: 'Why classes',
    title: 'Why do we need <span class="acc">classes</span>?',
    sub: 'Large programs contain many related pieces of data and behavior.',
    ref: 'W03 p4',
    build(root) {
      const B = board(root, 640);
      const G = [[40, 30, 190], [300, 0, 130], [520, 60, 220], [900, 10, 160], [1130, 60, 240], [1440, 10, 170], [30, 230, 150], [1260, 230, 200],
        [1480, 320, 150], [90, 410, 230], [420, 480, 170], [760, 470, 130], [1060, 480, 210], [1390, 450, 180], [240, 300, 120], [1190, 370, 110]];
      const ghosts = G.map(([x, y, w]) => { const g = place(h('div.w03-ghost'), x, y, w); B.appendChild(g); return g; });
      // the class card and two copies
      const CW = 460, CH = 300, CY = 150;
      const mkCard = () => place(h('div.w03-why-card', h('div.w03-oh', 'StudentProfile object')), 602, CY, CW, CH);
      const copies = [mkCard(), mkCard()];
      copies.forEach(c => { c.classList.add('copy'); c.append(h('div.w03-why-slot', 'Student_Name'), h('div.w03-why-slot', 'Student_ID')); B.appendChild(c); });
      const card = mkCard(); B.appendChild(card);
      const chips = [h('div.w03-why-chip', 'Student_Name'), h('div.w03-why-chip', 'Student_ID')];
      chips.forEach(c => B.appendChild(place(c, 0, 0)));
      const loose = [[250, 170], [880, 290]];
      // benefits
      const BEN = [['organization', 160, 110, 602, 170], ['reuse', 1170, 110, 1062, 170], ['readability', 160, 400, 602, 420], ['maintenance', 1170, 400, 1062, 420]];
      const ben = BEN.map(([t, x, y, cx, cy]) => {
        const left = x < 602;
        const el = place(h('div.w03-ben', t), left ? x - 60 : x, y, 300);
        if (left) el.style.textAlign = 'right';
        B.appendChild(el);
        const lx = left ? x + 250 : x - 10;
        const p = path(B.svg, 'M' + lx + ',' + (y + 30) + ' L' + cx + ',' + cy, 'p-acc thin');
        return { el, p };
      });
      const cap = caption(B, 0, 560, W);
      const CAPS = [
        'Separate variables such as <b class="mono">Student_Name</b> and <b class="mono">Student_ID</b> …',
        'A class groups related data and operations into a meaningful type.',
        'Classes improve organization, reuse, readability, and maintenance.',
        'Once a class is defined, many independent objects can be created from it.'
      ];
      return {
        steps: 4,
        go(st) {
          const cx = st >= 3 ? 102 : 602;
          ghosts.forEach((g, i) => { tog(g, 'gone', st >= 1); g.style.transitionDelay = (st >= 1 ? i * 18 : 0) + 'ms'; });
          tog(card, 'on', st >= 1);
          card.style.left = cx + 'px';
          chips.forEach((c, i) => {
            const [x, y] = st >= 1 ? [cx + 40, CY + 96 + i * 92] : loose[i];
            c.style.left = x + 'px'; c.style.top = y + 'px';
            tog(c, 'in', st >= 1);
          });
          copies.forEach((c, i) => { tog(c, 'on', st >= 3); c.style.left = (st >= 3 ? 602 + i * 500 : 602) + 'px'; });
          ben.forEach((b, i) => { tog(b.el, 'on', st === 2); tog(b.p, 'on', st === 2); b.el.style.transitionDelay = (st === 2 ? i * 120 : 0) + 'ms'; });
          cap.set(CAPS[st]);
        }
      };
    }
  });

  /* 2 — Concept map (p3) */
  Deck.add({
    id: 'w03-map', week: 'W03', station: 'Why classes',
    title: 'Six ideas, <span class="acc">one map</span>',
    ref: 'W03 p3',
    build(root) {
      const B = board(root, 740);
      const N = [
        { t: 'Class', x: 430, y: 360, w: 240, d: 'describes the available data and behavior of a group of objects.' },
        { t: 'Object', x: 430, y: 110, w: 240, d: 'an instance created from a class.' },
        { t: 'Attributes', x: 125, y: 360, w: 240, d: 'values that describe the current state of an object.' },
        { t: 'Methods', x: 760, y: 360, w: 230, d: 'operations that an object can perform.' },
        { t: 'Access specifiers', x: 430, y: 620, w: 340, d: 'control access to the members of a class.' },
        { t: 'this', x: 810, y: 110, w: 170, d: 'refers to the current object inside an instance method.', mono: true }
      ];
      const E = [
        [1, 'M430,320 L430,152', 'instance', 452, 245, 'start'],
        [2, 'M310,360 L247,360', 'state', 278, 338, 'middle'],
        [3, 'M550,360 L643,360', 'behavior', 597, 338, 'middle'],
        [4, 'M430,400 L430,578', 'controls access', 452, 498, 'start'],
        [5, 'M550,110 L723,110', 'current object', 637, 88, 'middle']
      ];
      const edges = [];
      E.forEach(([to, d, lab, lx, ly, anchor]) => {
        const p = path(B.svg, d, 'p-line');
        const t = s('text', { x: lx, y: ly, 'text-anchor': anchor, class: 'w03-elab', text: lab });
        B.svg.appendChild(t);
        edges[to] = { p, t };
      });
      const nodes = N.map((n, i) => {
        const el = place(h('button.w03-node' + (n.mono ? '.mono' : ''), { text: n.t, onclick: click(() => jump(i)) }), n.x - n.w / 2, n.y - 40, n.w, 80);
        B.appendChild(el);
        return el;
      });
      const term = h('div.w03-def-t');
      const def = h('div.w03-def-d');
      const panel = place(h('div.w03-def', term, def, h('div.w03-hint', 'Click any concept to revisit it.')), 1010, 150, 654);
      B.appendChild(panel);
      return {
        steps: 6,
        go(st) {
          nodes.forEach((el, i) => { tog(el, 'on', i <= st); tog(el, 'cur', i === st); });
          edges.forEach((e, i) => { if (!e) return; tog(e.p, 'on', i <= st); tog(e.t, 'on', i <= st); });
          term.textContent = N[st].t;
          tog(term, 'mono', !!N[st].mono);
          def.textContent = N[st].d.charAt(0).toUpperCase() + N[st].d.slice(1);
          panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
        }
      };
    }
  });

  /* =========================================================
     STATION 2 · Class & object
     ========================================================= */

  /* 3 — One design, many objects (p5) */
  Deck.add({
    id: 'w03-one-design', week: 'W03', station: 'Class & object',
    title: 'One design, <span class="acc">many objects</span>',
    ref: 'W03 p5',
    build(root) {
      const B = board(root, 740);
      const cls = place(h('div.w03-class',
        h('div.w03-ch', 'StudentProfile class'),
        h('div.w03-cl', 'Defines:'),
        h('div.w03-cf', ...['name', 'gpa', 'active'].map(t => h('div.w03-fld', t))),
        h('div.w03-cm', ...['registerCourse()', 'updateGpa()'].map(t => h('div.w03-mth', t)))
      ), 40, 70, 500, 540);
      B.appendChild(cls);
      const VALS = [['student1', [['name', str('"Ahmad"')], ['gpa', num('80')], ['active', k('true')]]],
        ['student2', [['name', str('"Sara"')], ['gpa', num('70')], ['active', k('false')]]]];
      const objs = VALS.map(([nm, rows], i) => {
        const o = objCard(nm, rows, { cls: 'big' });
        place(o, 1000, 40 + i * 330, 600);
        o.rows.forEach((r, j) => { r.style.transitionDelay = (250 + j * 160) + 'ms'; });
        B.appendChild(o);
        return o;
      });
      const arrows = [path(B.svg, curve(540, 340, 990, 160), 'p-ref', B.mk.ref), path(B.svg, curve(540, 340, 990, 490), 'p-ref', B.mk.ref)];
      const cap = caption(B, 0, 670, W);
      const CAPS = ['The class defines three attributes and two methods.', '<b class="mono">student1</b> is created from the design, with its own values.',
        '<b class="mono">student2</b> uses the same design, with different values.', '<b>Same design → different object state</b>'];
      return {
        steps: 4,
        go(st) {
          objs.forEach((o, i) => { tog(o, 'on', st >= i + 1); tog(arrows[i], 'on', st >= i + 1); tog(o, 'state', st >= 3); });
          tog(cls, 'state', st >= 3);
          cap.set(CAPS[st]);
        }
      };
    }
  });

  /* =========================================================
     STATION 3 · Class structure
     ========================================================= */

  /* 4 — Basic class structure (p6) */
  Deck.add({
    id: 'w03-class-structure', week: 'W03', station: 'Class structure',
    title: 'Basic Java class structure',
    ref: 'W03 p6',
    build(root) {
      const B = board(root, 740);
      const L = [
        '<span class="w03-hk" data-g="1">' + k('class') + ' ' + ty('ClassName') + '</span> <span class="w03-hk" data-g="2">{</span>',
        '    <span class="w03-ph" data-g="3">Attribute1;</span>',
        '    <span class="w03-ph" data-g="3">Attribute2;</span>',
        '    <span class="w03-ph" data-g="4">Method1();</span>',
        '    <span class="w03-ph" data-g="4">Method2();</span>',
        '<span class="w03-hk" data-g="2">}</span>'
      ];
      const sk = place(codeLines(L, { gutter: false }), 0, 30, 600);
      sk.classList.add('w03-skel');
      B.appendChild(sk);
      const groups = [1, 2, 3, 4].map(g => [...sk.querySelectorAll('[data-g="' + g + '"]')]);
      // line centres: top 30 + pad 36 + 32 + 64*i
      const ly = (i) => 30 + 36 + 32 + 64 * i;
      const call = (txt, y) => place(h('div.w03-call', { html: txt }), 690, y - 24, 520);
      const C = [
        { el: call('<b>class</b> keyword + class name', ly(0)), p: path(B.svg, 'M610,' + ly(0) + ' L675,' + ly(0), 'p-acc') },
        { el: place(h('div.w03-call', { html: 'The class body sits between <b class="mono">{</b> and <b class="mono">}</b>' }), 40, 540, 620), p: null },
        { el: call('Attributes go inside the body', (ly(1) + ly(2)) / 2), p: path(B.svg, 'M560,' + (ly(1) - 24) + ' Q600,' + (ly(1) - 24) + ' 600,' + ((ly(1) + ly(2)) / 2) + ' Q600,' + (ly(2) + 24) + ' 560,' + (ly(2) + 24) + ' M600,' + ((ly(1) + ly(2)) / 2) + ' L675,' + ((ly(1) + ly(2)) / 2), 'p-acc') },
        { el: call('Methods go inside the body too', (ly(3) + ly(4)) / 2), p: path(B.svg, 'M560,' + (ly(3) - 24) + ' Q600,' + (ly(3) - 24) + ' 600,' + ((ly(3) + ly(4)) / 2) + ' Q600,' + (ly(4) + 24) + ' 560,' + (ly(4) + 24) + ' M600,' + ((ly(3) + ly(4)) / 2) + ' L675,' + ((ly(3) + ly(4)) / 2), 'p-acc') }
      ];
      C.forEach(c => B.appendChild(c.el));
      // PascalCase
      const pc = (name) => h('div.w03-pc', { html: name.replace(/([A-Z])/g, '<b>$1</b>') });
      const pascal = place(h('div.w03-side', h('div.w03-side-h', 'Class names normally use PascalCase'), pc('StudentProfile'), pc('CourseEnrollment'), pc('StudentAttendance')), 860, 30, 520);
      B.appendChild(pascal);
      const heap = place(h('div.w03-side.w03-heap', h('div.w03-side-h', 'Heap · objects'), h('div.w03-empty', 'no objects')), 860, 370, 520, 230);
      B.appendChild(heap);
      const cap = caption(B, 0, 670, W);
      return {
        steps: 7,
        go(st) {
          groups.forEach((g, i) => g.forEach(el => tog(el, 'hot', st === i + 1)));
          C.forEach((c, i) => { tog(c.el, 'on', st >= i + 1 && st <= 4); if (c.p) tog(c.p, 'on', st >= i + 1 && st <= 4); tog(c.el, 'cur', st === i + 1); });
          tog(sk, 'dimmed', st >= 5);
          tog(pascal, 'on', st >= 5); tog(pascal, 'cur', st === 5);
          tog(heap, 'on', st >= 6);
          cap.set(st === 6 ? 'Defining a class does <b>not</b> automatically create an object.' : st === 0 ? 'The <b class="mono">class</b> keyword followed by the class name.' : '');
        }
      };
    }
  });

  /* 5 — Example 1: StudentProfile (p7, explanation corrected) */
  Deck.add({
    id: 'w03-example1', week: 'W03', station: 'Class structure',
    title: 'Example 1 · a simple <span class="acc">StudentProfile</span>',
    ref: 'W03 p7',
    build(root) {
      const B = board(root, 740);
      // each row has a template version and a real version
      const R = [
        [k('class') + ' ' + ty('ClassName') + ' {', k('class') + ' ' + ty('StudentProfile') + ' {', 1],
        ['    <i class="w03-phi">Attribute1;</i>', '    ' + ty('String') + ' name;', 2],
        ['    <i class="w03-phi">Attribute2;</i>', '    ' + ty('int') + ' gpa;', 2],
        [null, '    ' + ty('boolean') + ' active;', 2],
        ['    <i class="w03-phi">Method1();</i>', null, 2],
        ['    <i class="w03-phi">Method2();</i>', null, 2],
        ['}', '}', 9]
      ];
      const blk = place(h('div.code.w03-morph'), 0, 30, 760);
      const rows = R.map(([a, b, at]) => {
        const r = h('div.w03-mr', h('span.w03-ma', { html: a || '' }), h('span.w03-mb', { html: b || '' }));
        r.dataset.a = a == null ? '0' : '1'; r.dataset.b = b == null ? '0' : '1'; r.at = at;
        blk.appendChild(r);
        return r;
      });
      B.appendChild(blk);
      const exp = place(h('div.w03-side',
        h('div.w03-side-h', 'Explanation'),
        h('p.w03-p', { html: 'The class defines a student profile: <b class="mono">name</b>, <b class="mono">gpa</b> and <b class="mono">active</b>.' })), 880, 30, 784);
      const res = place(h('div.w03-side', h('div.w03-side-h', 'Result'), h('div.w03-noout', 'No output of the code')), 880, 300, 784);
      const note = place(h('div.w03-call', { html: 'Defining a class does not automatically create an object.' }), 880, 520, 784);
      [exp, res, note].forEach(e => B.appendChild(e));
      const cap = caption(B, 0, 670, W);
      return {
        steps: 4,
        go(st) {
          rows.forEach(r => {
            const real = st >= r.at;
            tog(r, 'real', real);
            const visible = real ? r.dataset.b === '1' : r.dataset.a === '1';
            tog(r, 'gone', !visible);
          });
          tog(exp, 'on', st >= 3); tog(res, 'on', st >= 3); tog(note, 'on', st >= 3);
          cap.set(['Start from the template…', 'Class name in PascalCase: <b class="mono">StudentProfile</b>.', 'Attributes: a type and a name. This class declares no methods.', ''][st]);
        }
      };
    }
  });

  /* 6 — Choosing good attributes (p8: only the CourseEnrollment line + the general rules) */
  Deck.add({
    id: 'w03-attributes', week: 'W03', station: 'Class structure',
    title: 'Choosing good attributes',
    ref: 'W03 p8, p11',
    build(root) {
      const B = board(root, 740);
      const RULES = ['Attributes should describe <b>important properties</b> of the object.', 'Use a <b>suitable Java data type</b> for each attribute.', 'Avoid storing information that <b>does not belong</b> to the object.'];
      const rules = RULES.map((t, i) => { const el = place(h('div.w03-rule', h('span.w03-rn', String(i + 1)), h('span', { html: t })), 0, 60 + i * 190, 780); B.appendChild(el); return el; });
      const card = place(h('div.w03-obj.big.on', h('div.w03-oh', 'CourseEnrollment')), 920, 60, 620);
      const A = [['String', 'courseName'], ['int', 'studentId'], ['double', 'creditHours']];
      const arows = A.map(([t, n], i) => { const r = h('div.w03-ar', h('span.w03-at', t), h('span.w03-an', n)); r.style.transitionDelay = (i * 140) + 'ms'; card.appendChild(r); return r; });
      B.appendChild(card);
      const out = place(h('div.w03-outsider', h('span.w03-x'), h('span', 'information that does not belong')), 1000, 470, 560);
      B.appendChild(out);
      const cap = caption(B, 0, 670, W);
      return {
        steps: 3,
        go(st) {
          rules.forEach((r, i) => { tog(r, 'on', st >= i); tog(r, 'cur', st === i); });
          arows.forEach(r => { tog(r, 'on', true); tog(r, 'typed', st >= 1); });
          tog(out, 'on', st >= 2);
          cap.set(['For <b class="mono">CourseEnrollment</b>: courseName, studentId, creditHours.', 'Types as used in Example 2: <b class="mono">String</b>, <b class="mono">int</b>, <b class="mono">double</b>.', ''][st]);
        }
      };
    }
  });

  /* =========================================================
     STATION 4 · Objects
     ========================================================= */

  /* 7 — What is an object? identity / state / behavior (p10) */
  Deck.add({
    id: 'w03-object', week: 'W03', station: 'Objects',
    title: 'What is an <span class="acc">object</span>?',
    sub: 'An object is an instance created from a class.',
    ref: 'W03 p5, p10',
    build(root) {
      const B = board(root, 650);
      const o1 = objCard('student1', [['name', str('"Ahmad"')], ['gpa', num('80')], ['active', k('true')]], { cls: 'big', sub: 'StudentProfile object' });
      o1.appendChild(h('div.w03-ometh', h('span.w03-mchip', 'registerCourse()'), h('span.w03-mchip', 'updateGpa()')));
      place(o1, 600, 40, 500); B.appendChild(o1);
      const o2 = objCard('student2', [['name', str('"Sara"')], ['gpa', num('70')], ['active', k('false')]], { sub: 'StudentProfile object' });
      place(o2, 70, 250, 400); B.appendChild(o2);
      const sat = (t, d, x, y) => { const el = place(h('div.w03-sat', h('div.w03-sat-t', t), h('div.w03-sat-d', d)), x, y, 460); B.appendChild(el); return el; };
      const sId = sat('Identity', 'Any object can be distinguished from another.', 40, 20);
      const sSt = sat('State', 'The current values of its attributes.', 1200, 60);
      const sBe = sat('Behavior', 'The methods it can execute.', 1200, 330);
      const pSt = path(B.svg, curve(1190, 120, 1100, 200), 'p-acc', B.mk.acc);
      const pBe = path(B.svg, curve(1190, 390, 1100, 440), 'p-acc', B.mk.acc);
      const cap = caption(B, 0, 590, W);
      return {
        steps: 4,
        go(st) {
          tog(o1, 'on', true); tog(o1, 'pop', st === 0);
          tog(o2, 'on', st >= 1); tog(sId, 'on', st >= 1);
          tog(o1, 'ident', st === 1); tog(o2, 'ident', st === 1);
          tog(sSt, 'on', st >= 2); tog(pSt, 'on', st >= 2); tog(o1, 'state', st === 2);
          tog(sBe, 'on', st >= 3); tog(pBe, 'on', st >= 3); tog(o1, 'behave', st === 3);
          [sId, sSt, sBe].forEach((e, i) => tog(e, 'cur', st === i + 1));
          cap.set(['Objects are the actual instances that exist while the program runs.', 'A class describes what objects will contain; each object stores its own values.', '', ''][st]);
        }
      };
    }
  });

  /* 8 — State changes over time (p9; "Afternoavailable" corrected to Afternoon) */
  Deck.add({
    id: 'w03-state-time', week: 'W03', station: 'Objects',
    title: 'State changes <span class="acc">over time</span>',
    sub: 'The object is the same; its attribute value changes as the program runs.',
    ref: 'W03 p9',
    build(root) {
      const B = board(root, 650);
      const val = h('span.w03-big-v', '1200');
      const when = h('div.w03-when', 'Morning');
      const card = place(h('div.w03-obj.big.on.w03-st-card', h('div.w03-oh', 'StudentProgress object'), when,
        h('div.w03-or', h('span.w03-on', 'completedCredits'), h('span.w03-eq', '='), val)), 532, 10, 600);
      B.appendChild(card);
      const T = [['Morning', 1200], ['Afternoon', 5200], ['Evening', 9100]];
      const X = [200, 832, 1464], Y = 440;
      B.svg.appendChild(s('path', { d: 'M' + X[0] + ',' + Y + ' L' + X[2] + ',' + Y, class: 'w03-track' }));
      const fillP = s('path', { d: 'M' + X[0] + ',' + Y + ' L' + X[2] + ',' + Y, class: 'w03-track-fill', pathLength: 1 });
      B.svg.appendChild(fillP);
      const stops = T.map(([t, v], i) => {
        const el = place(h('button.w03-stop', { onclick: click(() => jump(i)) }, h('span.w03-stop-t', t), h('span.w03-stop-dot'), h('span.w03-stop-v', 'completedCredits = ' + v)), X[i] - 200, Y - 78, 400);
        B.appendChild(el);
        return el;
      });
      const marker = place(h('div.w03-marker'), X[0] - 22, Y - 22);
      B.appendChild(marker);
      return {
        steps: 3,
        go(st) {
          tween(val, T[st][1]);
          flash(val);
          when.textContent = T[st][0];
          marker.style.left = (X[st] - 22) + 'px';
          fillP.style.strokeDashoffset = String(1 - st / 2);
          stops.forEach((el, i) => { tog(el, 'past', i <= st); tog(el, 'cur', i === st); });
        }
      };
    }
  });

  /* =========================================================
     STATION 5 · Creating objects
     ========================================================= */

  /* trace with highlighted tokens: cfg.marks = [[line, text]], frame.hot = [mark indices] */
  function run(root, cfg) {
    const t = trace(root, cfg);
    const spans = (cfg.marks || []).map(([ln, txt]) => t.code.markText(ln, txt));
    return {
      steps: t.steps,
      go(i) {
        t.go(i);
        const hot = cfg.frames[i].hot || [];
        spans.forEach((sp, j) => tog(sp, 'hot', hot.includes(j)));
      }
    };
  }

  /* 9 — Example 2: creating an object (p11) */
  Deck.add({
    id: 'w03-create', week: 'W03', station: 'Creating objects',
    title: 'Example 2 · <span class="acc">creating</span> an object',
    ref: 'W03 p11 · W04 p6',
    build(root) {
      const O = (cn, id, ch) => [{ id: 'o1', cls: 'CourseEnrollment', fields: [['courseName', cn], ['studentId', id], ['creditHours', ch]] }];
      const S = [{ name: 'enrollment1', type: 'CourseEnrollment', ref: 'o1' }];
      const OOP = '"Object Oriented Programming"';
      root.classList.add('w03-r150');
      return run(root, {
        size: 'sm',
        code: `class CourseEnrollment {
  String courseName;
  int studentId;
  double creditHours;
}
public class Demo {
  public static void main(String[] args) {
    CourseEnrollment enrollment1 = new CourseEnrollment();
    enrollment1.courseName = "Object Oriented Programming";
    enrollment1.studentId = 12;
    enrollment1.creditHours = 4.5;
    System.out.println(enrollment1.courseName);
  }
}`,
        marks: [[7, 'new CourseEnrollment()'], [7, 'enrollment1']],
        frames: [
          { line: [0, 1, 2, 3, 4], cap: 'The class describes the object. No object exists yet.' },
          { line: 7, hot: [0, 1], stack: S, heap: O('null', '0', '0.0'), cap: '<b class="mono">new CourseEnrollment()</b> creates the object; <b class="mono">enrollment1</b> stores a reference to it.' },
          { line: 8, stack: S, heap: O(OOP, '0', '0.0'), cap: 'Through the reference, the program sets the object’s attribute.' },
          { line: 9, stack: S, heap: O(OOP, '12', '0.0') },
          { line: 10, stack: S, heap: O(OOP, '12', '4.5') },
          { line: 11, stack: S, heap: O(OOP, '12', '4.5'), out: ['Object Oriented Programming'], cap: 'Printed from the object’s state.' }
        ]
      });
    }
  });

  /* 10 — Understanding the creation statement (p12–13) */
  Deck.add({
    id: 'w03-creation', week: 'W03', station: 'Creating objects',
    title: 'One statement, <span class="acc">two things</span>',
    ref: 'W03 p11–13 · W04 p6',
    build(root) {
      const B = board(root, 740);
      const parts = [
        h('span.w03-sp.l', { html: ty('CourseEnrollment') + ' enrollment1' }),
        h('span.w03-sp.eq', ' = '),
        h('span.w03-sp.r', { html: k('new') + ' ' + fn('CourseEnrollment') + '()' }),
        h('span.w03-sp', ';')
      ];
      const stmt = place(h('div.w03-stmt', ...parts), 0, 10, W);
      B.appendChild(stmt);
      // 54 chars at 46px mono (0.6em advance) = 1490px, centred
      const cw = 27.6, x0 = (W - 54 * cw) / 2;
      const bx = (a, b) => [x0 + a * cw, x0 + b * cw];
      const [l1, l2] = bx(0, 28), [r1, r2] = bx(31, 53), [e1, e2] = bx(28, 31);
      const brL = path(B.svg, 'M' + l1 + ',100 L' + l1 + ',116 L' + l2 + ',116 L' + l2 + ',100', 'p-acc');
      const brR = path(B.svg, 'M' + r1 + ',100 L' + r1 + ',116 L' + r2 + ',116 L' + r2 + ',100', 'p-acc');
      const brE = path(B.svg, 'M' + (e1 + e2) / 2 + ',100 L' + (e1 + e2) / 2 + ',196', 'p-ref');
      const labL = place(h('div.w03-blab', 'declares a reference variable'), l1, 130, l2 - l1);
      const labR = place(h('div.w03-blab', 'creates a new object'), r1, 130, r2 - r1);
      const labE = place(h('div.w03-blab.ref', 'stores the reference'), (e1 + e2) / 2 - 200, 204, 400);
      [labL, labR, labE].forEach(e => B.appendChild(e));
      // memory
      const slot = h('span.w03-slot');
      const v = place(h('div.w03-var', h('div.w03-vk', 'Reference variable'), h('div.w03-vrow', h('span.w03-vn', 'enrollment1'), slot)), 110, 380, 440);
      B.appendChild(v);
      const o = objCard('CourseEnrollment object', [['courseName', 'null'], ['studentId', num('0')], ['creditHours', num('0.0')]], { cls: 'big' });
      place(o, 800, 330, 820);
      B.appendChild(o);
      const arrow = path(B.svg, curve(522, 462, 792, 420), 'p-ref', B.mk.ref);
      const cap = caption(B, 0, 672, W);
      const DEF = [k('null'), num('0'), num('0.0')];
      const VAL = [str('"Object Oriented Programming"'), num('12'), num('4.5')];
      const CAPS = [
        'Read it in two halves.',
        '<b class="mono">CourseEnrollment enrollment1;</b> declares a reference variable.',
        '<b class="mono">new CourseEnrollment()</b> creates a new object.',
        'The full statement combines both: the variable now refers to the object.',
        'The reference variable and the object are <b>not</b> the same thing: <b class="mono">enrollment1</b> points to the object in memory.'
      ];
      return {
        steps: 5,
        go(st) {
          tog(parts[0], 'hot', st === 1); tog(parts[2], 'hot', st === 2); tog(parts[1], 'hot', st === 3);
          tog(stmt, 'lit', st >= 1);
          tog(brL, 'on', st >= 1); tog(labL, 'on', st >= 1);
          tog(brR, 'on', st >= 2); tog(labR, 'on', st >= 2);
          tog(brE, 'on', st >= 3); tog(labE, 'on', st >= 3);
          tog(v, 'on', st >= 1); tog(o, 'on', st >= 2);
          tog(slot, 'ref', st >= 3); tog(arrow, 'on', st >= 3);
          o.rows.forEach((r, i) => { const ov = r.querySelector('.w03-ov'); const html = st >= 4 ? VAL[i] : DEF[i]; if (ov.innerHTML !== html) { ov.innerHTML = html; if (st >= 4) flash(ov); } });
          tog(v, 'tag', st >= 4); tog(o, 'tag', st >= 4);
          cap.set(CAPS[st]);
        }
      };
    }
  });

  /* 11 — Example 3: two objects from one class (p14; "sensor's" → section's) */
  Deck.add({
    id: 'w03-two-objects', week: 'W03', station: 'Creating objects',
    title: 'Example 3 · <span class="acc">two objects</span>, one class',
    ref: 'W03 p14 · W04 p6',
    build(root) {
      const S1 = { name: 'section1', type: 'CourseSection', ref: 'o1' }, S2 = { name: 'section2', type: 'CourseSection', ref: 'o2' };
      const o = (id, n, c) => ({ id, cls: 'CourseSection', label: (id === 'o1' ? 'section1' : 'section2') + '’s object', fields: [['sectionName', n], ['capacity', c]] });
      const A = '"OOP Section A"', Bn = '"OOP Section B"';
      const L1 = 'OOP Section A: 22.5', L2 = 'OOP Section B: 18.0';
      root.classList.add('w03-r110');
      return run(root, {
        size: 'sm',
        code: `class CourseSection {
  String sectionName;
  double capacity;
}
public class Demo {
  public static void main(String[] args) {
    CourseSection section1 = new CourseSection();
    CourseSection section2 = new CourseSection();
    section1.sectionName = "OOP Section A";
    section1.capacity = 22.5;
    section2.sectionName = "OOP Section B";
    section2.capacity = 18.0;
    System.out.println(section1.sectionName + ": "
        + section1.capacity);
    System.out.println(section2.sectionName + ": "
        + section2.capacity);
  }
}`,
        frames: [
          { line: 6, stack: [S1], heap: [o('o1', 'null', '0.0')], cap: '<b class="mono">new</b> creates the first object.' },
          { line: 7, stack: [S1, S2], heap: [o('o1', 'null', '0.0'), o('o2', 'null', '0.0')], cap: 'A second, separate object from the same class.' },
          { line: 8, stack: [S1, S2], heap: [o('o1', A, '0.0'), o('o2', 'null', '0.0')] },
          { line: 9, stack: [S1, S2], heap: [o('o1', A, '22.5'), o('o2', 'null', '0.0')], cap: 'Only section1’s object changed. section2’s object is untouched.' },
          { line: 10, stack: [S1, S2], heap: [o('o1', A, '22.5'), o('o2', Bn, '0.0')] },
          { line: 11, stack: [S1, S2], heap: [o('o1', A, '22.5'), o('o2', Bn, '18.0')] },
          { line: [12, 13], stack: [S1, S2], heap: [o('o1', A, '22.5'), o('o2', Bn, '18.0')], out: [L1] },
          { line: [14, 15], stack: [S1, S2], heap: [o('o1', A, '22.5'), o('o2', Bn, '18.0')], out: [L1, L2], cap: 'Separate objects: changing one section’s state does not change the other.' }
        ]
      });
    }
  });

  /* 12 — Example 4: updating object state (p16; "studyHours" → attendanceCount) */
  Deck.add({
    id: 'w03-update', week: 'W03', station: 'Creating objects',
    title: 'Example 4 · <span class="acc">updating</span> object state',
    ref: 'W03 p16',
    build(root) {
      const S = [{ name: 'std', type: 'StudentAttendance', ref: 'o1' }];
      const o = (n) => [{ id: 'o1', cls: 'StudentAttendance', fields: [['attendanceCount', n]] }];
      root.classList.add('w03-r125');
      return run(root, {
        size: 'sm',
        code: `class StudentAttendance {
  int attendanceCount;
}
public class Demo {
  public static void main(String[] args) {
    StudentAttendance std = new StudentAttendance();
    std.attendanceCount = 30;
    System.out.println(std.attendanceCount);
    std.attendanceCount = 60;
    System.out.println(std.attendanceCount);
  }
}`,
        frames: [
          { line: 5, stack: S, heap: o('0'), cap: 'One StudentAttendance object; the int field starts at 0.' },
          { line: 6, stack: S, heap: o('30') },
          { line: 7, stack: S, heap: o('30'), out: ['30'] },
          { line: 8, stack: S, heap: o('60'), out: ['30'], cap: 'Same object, new state.' },
          { line: 9, stack: S, heap: o('60'), out: ['30', '60'], cap: 'The same object remains in use; its <b class="mono">attendanceCount</b> changes from 30 to 60.' }
        ]
      });
    }
  });

  /* =========================================================
     STATION 6 · Dot operator
     ========================================================= */

  /* 13 — The dot operator (p15), on the two objects of Example 3 */
  Deck.add({
    id: 'w03-dot', week: 'W03', station: 'Dot operator',
    title: 'The <span class="acc">dot</span> operator',
    sub: '<span class="mono">reference.member</span> reaches an accessible attribute or method.',
    ref: 'W03 p14–15',
    build(root) {
      const B = board(root, 660);
      const eL = h('span.w03-dl'), eR = h('span.w03-dr');
      const labL = h('div.w03-dlab', 'selects the object'), labR = h('div.w03-dlab', 'selects the member');
      const expr = place(h('div.w03-dexpr', h('div.w03-dcol.l', eL, labL), h('span.w03-ddot', '.'), h('div.w03-dcol.r', eR, labR)), 0, 0, 1180);
      B.appendChild(expr);
      const REFS = ['section1', 'section2'];
      const DATA = [{ sectionName: '"OOP Section A"', capacity: '22.5' }, { sectionName: '"OOP Section B"', capacity: '18.0' }];
      let cur = null;
      const vars = REFS.map((n, i) => {
        const el = place(h('div.w03-var.mini.on', h('div.w03-vk', 'CourseSection'), h('div.w03-vrow', h('span.w03-vn', n), h('span.w03-slot.ref'))), 40, 230 + i * 200, 360);
        B.appendChild(el); return el;
      });
      const objs = DATA.map((d, i) => {
        const o = objCard(REFS[i] + '’s object', [['sectionName', str(d.sectionName)], ['capacity', num(d.capacity)]], { cls: 'on' });
        place(o, 560, 210 + i * 220, 600);
        o.rows.forEach((r, j) => {
          const f = j === 0 ? 'sectionName' : 'capacity';
          r.classList.add('w03-pick');
          r.addEventListener('click', click(() => render({ r: i, f: f, L: 1, R: 1 })));
        });
        B.appendChild(o); return o;
      });
      const arrows = [0, 1].map(i => path(B.svg, curve(374, 300 + i * 200, 552, 262 + i * 220), 'p-ref on', B.mk.ref));
      const resV = h('div.w03-res-v');
      const res = place(h('div.w03-res', h('div.w03-side-h', 'Value reached'), resV), 1240, 230, 424);
      B.appendChild(res);
      const ex = (a, b) => h('div.w03-ex', h('span.w03-exl', a), h('span.w03-exd', '.'), h('span.w03-exr', b));
      const exs = place(h('div.w03-side.w03-exs',
        h('div.w03-side-h', 'Attribute examples'), ex('ticket', 'creditHours'), ex('sensor', 'capacity'), ex('lamp', 'active'), ex('student', 'gpa'),
        h('div.w03-side-h.gap', 'Method examples'), ex('wallet', 'deposit(20)'), ex('player', 'play()'), ex('attendance', 'addMinutes(30)')), 1200, 0, 464);
      B.appendChild(exs);
      const hint = place(h('div.w03-hint', 'Click any field to build a new expression.'), 560, 620, 700);
      B.appendChild(hint);
      function render(x) {
        cur = x;
        eL.textContent = REFS[x.r]; eR.textContent = x.f;
        tog(eL, 'lit', x.L); tog(eR, 'lit', x.R); tog(labL, 'on', x.L); tog(labR, 'on', x.R);
        vars.forEach((v, i) => { tog(v, 'sel', x.L && i === x.r); tog(v, 'dim', x.L && i !== x.r); });
        arrows.forEach((a, i) => { tog(a, 'dim', x.L && i !== x.r); tog(a, 'sel', x.L && i === x.r); });
        objs.forEach((o, i) => {
          tog(o, 'sel', x.L && i === x.r); tog(o, 'dim', x.L && i !== x.r);
          o.rows.forEach((r, j) => tog(r, 'hit', x.R && i === x.r && (j === 0 ? 'sectionName' : 'capacity') === x.f));
        });
        const val = DATA[x.r][x.f];
        resV.innerHTML = x.R ? (x.f === 'capacity' ? num(val) : str(val)) : '';
        tog(res, 'on', x.R && !x.ex);
        tog(exs, 'on', !!x.ex);
        if (x.R) flash(resV);
      }
      const STEPS = [{ r: 0, f: 'capacity', L: 0, R: 0 }, { r: 0, f: 'capacity', L: 1, R: 0 }, { r: 0, f: 'capacity', L: 1, R: 1 },
        { r: 1, f: 'sectionName', L: 1, R: 1 }, { r: 1, f: 'sectionName', L: 1, R: 1, ex: 1 }];
      return { steps: 5, go(st) { render(STEPS[st]); } };
    }
  });

  /* =========================================================
     STATION 7 · Methods
     ========================================================= */

  /* 14 — Attributes vs methods (p17) */
  Deck.add({
    id: 'w03-attr-vs-methods', week: 'W03', station: 'Methods',
    title: 'Attributes vs <span class="acc">methods</span>',
    ref: 'W03 p17–18',
    build(root) {
      const B = board(root, 740);
      B.svg.appendChild(s('path', { d: 'M832,20 L832,700', class: 'w03-divider' }));
      const col = (x, head, chips, note) => {
        const el = place(h('div.w03-vcol', h('div.w03-vh', head), h('div.w03-chips', ...chips.map(c => h('span.w03-chip' + (c.endsWith(')') ? '.fnc' : ''), c))), note ? h('div.w03-vnote', note) : null), x, 10, 760);
        B.appendChild(el); return el;
      };
      col(0, 'Attributes', ['tuitionBalance', 'title', 'yearLevel', 'batteryLevel'], 'usually nouns or descriptive values');
      col(904, 'Methods', ['deposit()', 'play()', 'accelerate()', 'charge()'], 'names are normally verbs or actionable phrases');
      const ROWS = [['Store object data.', 'Perform actions or calculations.'], ['Have a data type.', 'Can receive parameters.'], ['Can change while the program runs.', 'Can return a result.']];
      const rows = ROWS.map(([a, b], i) => {
        const y = 330 + i * 120;
        const ra = place(h('div.w03-vrowx', a), 0, y, 760), rb = place(h('div.w03-vrowx', b), 904, y, 760);
        B.append(ra, rb); return [ra, rb];
      });
      return {
        steps: 4,
        go(st) { rows.forEach((r, i) => r.forEach(e => { tog(e, 'on', st >= i + 1); tog(e, 'cur', st === i + 1); })); }
      };
    }
  });

  /* 15 — Method anatomy (p18) */
  Deck.add({
    id: 'w03-anatomy', week: 'W03', station: 'Methods',
    title: 'Method <span class="acc">anatomy</span>',
    ref: 'W03 p18',
    build(root) {
      const B = board(root, 740);
      const P = [
        ['public', 't-kw', 'Access specifier', 'for example, public or private', 1],
        ['double', 't-type', 'Return type', 'the type of result returned, or void', 2],
        ['calculateFare', 't-fn', 'Method name', 'normally a verb or actionable phrase, e.g. setName()', 1],
        ['(int z)', '', 'Parameters', 'values received by the method', 2],
        ['{ … }', '', 'Method body', 'statements that implement the behavior', 1]
      ];
      const toks = P.map(([t, cls, lab, d, tier]) => {
        const html = t === '(int z)' ? '(' + ty('int') + ' z)' : (cls ? '<span class="' + cls + '">' + t + '</span>' : t);
        const el = h('div.w03-tok', h('span.w03-tt', { html: html }), h('div.w03-tl.t' + tier, h('div.w03-tlh', lab), h('div.w03-tld', d)));
        return el;
      });
      toks[3].classList.add('np');
      const sig = place(h('div.w03-sig', ...toks), 0, 90, W);
      B.appendChild(sig);
      const cap = caption(B, 0, 672, W);
      return {
        steps: 6,
        go(st) {
          tog(sig, 'open', st >= 1);
          toks.forEach((t, i) => { tog(t, 'on', st >= i + 1); tog(t, 'cur', st === i + 1); });
          cap.set(st === 0 ? 'Example: <b class="mono">public double calculateFare(int z)</b>' : '');
        }
      };
    }
  });

  /* =========================================================
     STATION 8 · Methods in action
     ========================================================= */

  /* 16 — Example 5: CoffeeOrder (p19) */
  Deck.add({
    id: 'w03-coffee', week: 'W03', station: 'Methods in action',
    title: 'Example 5 · a method <span class="acc">changes state</span>',
    ref: 'W03 p19',
    build(root) {
      const S = [{ name: 'order', type: 'CoffeeOrder', ref: 'o1' }];
      const o = (n) => [{ id: 'o1', cls: 'CoffeeOrder', fields: [['cups', n]] }];
      const C1 = ['Cup added'], C2 = ['Cup added', 'Cup added'];
      return run(root, {
        size: 'sm',
        code: `class CoffeeOrder {
  int cups;
  void addCup() {
    cups++;
    System.out.println("Cup added");
  }
}
public class Demo {
  public static void main(String[] args) {
    CoffeeOrder order = new CoffeeOrder();
    order.addCup();
    order.addCup();
    System.out.println("Cups = " + order.cups);
  }
}`,
        frames: [
          { line: 9, stack: S, heap: o('0'), cap: 'A new CoffeeOrder object: <b class="mono">cups</b> is 0.' },
          { line: 10, stack: S, heap: o('0'), cap: '<b class="mono">order.addCup()</b> runs the method on order’s object.' },
          { line: 3, stack: S, heap: o('1'), cap: '<b class="mono">cups++</b> changes the object’s state: 0 → 1.' },
          { line: 4, stack: S, heap: o('1'), out: C1 },
          { line: 11, stack: S, heap: o('1'), out: C1, cap: 'Same method, same object, second call.' },
          { line: 3, stack: S, heap: o('2'), out: C1, cap: '1 → 2' },
          { line: 4, stack: S, heap: o('2'), out: C2 },
          { line: 12, stack: S, heap: o('2'), out: C2.concat(['Cups = 2']), cap: 'A method changed the object’s state.' }
        ]
      });
    }
  });

  /* 17 — Example 6: a parameter (p20) */
  Deck.add({
    id: 'w03-param', week: 'W03', station: 'Methods in action',
    title: 'Example 6 · a method with a <span class="acc">parameter</span>',
    ref: 'W03 p20',
    build(root) {
      const R = { name: 'record', type: 'StudentRecord', ref: 'o1' };
      const P = { name: 'newMark', type: 'int · parameter', val: '65', key: 'newMark' };
      root.classList.add('w03-stk-wide');
      const o = (n) => [{ id: 'o1', cls: 'StudentRecord', fields: [['mark', n]] }];
      return run(root, {
        size: 'sm',
        code: `class StudentRecord {
  int mark;
  void setMark(int newMark) {
    mark = newMark;
  }
}
public class Demo {
  public static void main(String[] args) {
    StudentRecord record = new StudentRecord();
    record.setMark(65);
    System.out.println("Mark = " + record.mark);
  }
}`,
        marks: [[9, '65'], [2, 'int newMark'], [3, 'newMark']],
        frames: [
          { line: 8, stack: [R], heap: o('0'), cap: 'A new StudentRecord: <b class="mono">mark</b> is 0.' },
          { line: 9, hot: [0], stack: [R], heap: o('0'), cap: 'The call sends the value <b>65</b>.' },
          { line: 2, hot: [1], stack: [R, P], heap: o('0'), cap: '<b class="mono">newMark</b> receives the value 65 from the method call.' },
          { line: 3, hot: [2], stack: [R, P], heap: o('65'), cap: '<b class="mono">mark = newMark;</b> stores it in the object.' },
          { line: 10, stack: [R], heap: o('65'), out: ['Mark = 65'] }
        ]
      });
    }
  });

  /* 18 — Example 7: two parameters + a return value (p21) */
  Deck.add({
    id: 'w03-two-params', week: 'W03', station: 'Methods in action',
    title: 'Example 7 · two parameters, one <span class="acc">result</span>',
    ref: 'W03 p21',
    build(root) {
      const R = { name: 'board', type: 'CourseResults', ref: 'o1' };
      const PH = { name: 'home', type: 'int · parameter', val: '3', key: 'home' }, PA = { name: 'away', type: 'int · parameter', val: '2', key: 'away' };
      root.classList.add('w03-stk-wide');
      const o = (a, b) => [{ id: 'o1', cls: 'CourseResults', fields: [['courseworkMark', a], ['examMark', b]] }];
      return run(root, {
        size: 'sm',
        code: `class CourseResults {
  int courseworkMark;
  int examMark;
  void setMarks(int home, int away) {
    courseworkMark = home;
    examMark = away;
  }
  int totalMark() {
    return courseworkMark + examMark;
  }
}
public class Demo {
  public static void main(String[] args) {
    CourseResults board = new CourseResults();
    board.setMarks(3, 2);
    System.out.println(board.totalMark());
  }
}`,
        marks: [[14, '3, 2'], [3, 'int home, int away'], [7, 'int'], [15, 'board.totalMark()']],
        frames: [
          { line: 13, stack: [R], heap: o('0', '0') },
          { line: 14, hot: [0], stack: [R], heap: o('0', '0'), cap: 'Two arguments, passed in order.' },
          { line: 3, hot: [1], stack: [R, PH, PA], heap: o('0', '0'), cap: '<b class="mono">home</b> receives 3, <b class="mono">away</b> receives 2.' },
          { line: 4, stack: [R, PH, PA], heap: o('3', '0') },
          { line: 5, stack: [R, PH, PA], heap: o('3', '2'), cap: 'One method updates the state…' },
          { line: 15, hot: [3], stack: [R], heap: o('3', '2'), cap: '…another calculates and returns information from that state.' },
          { line: 8, hot: [2], stack: [R], heap: o('3', '2'), cap: 'Return type <b class="mono">int</b>: 3 + 2 → returns <b>5</b>.' },
          { line: 15, stack: [R], heap: o('3', '2'), out: ['5'] }
        ]
      });
    }
  });

  /* 19 — Example 8: a method that returns a value (p22) */
  Deck.add({
    id: 'w03-return', week: 'W03', station: 'Methods in action',
    title: 'Example 8 · a method that <span class="acc">returns</span>',
    ref: 'W03 p22 · W04 p6',
    build(root) {
      const R = { name: 'fee', type: 'CourseFee', ref: 'o1' };
      const o = (a, b) => [{ id: 'o1', cls: 'CourseFee', fields: [['creditHours', a], ['feePerCredit', b]] }];
      root.classList.add('w03-r125');
      return run(root, {
        size: 'sm',
        code: `class CourseFee {
  double creditHours;
  double feePerCredit;
  double calculateFee() {
    return creditHours * feePerCredit;
  }
}
public class Demo {
  public static void main(String[] args) {
    CourseFee fee = new CourseFee();
    fee.creditHours = 3.5;
    fee.feePerCredit = 1.2;
    System.out.println("Fee = " + fee.calculateFee());
  }
}`,
        marks: [[12, 'fee.calculateFee()'], [3, 'double']],
        frames: [
          { line: 9, stack: [R], heap: o('0.0', '0.0') },
          { line: 10, stack: [R], heap: o('3.5', '0.0') },
          { line: 11, stack: [R], heap: o('3.5', '1.2') },
          { line: 12, hot: [0], stack: [R], heap: o('3.5', '1.2'), cap: '<b class="mono">calculateFee()</b> is called on fee’s object.' },
          { line: [3, 4], hot: [1], stack: [R], heap: o('3.5', '1.2'), cap: 'It uses the object’s own attributes: 3.5 * 1.2 → returns a <b class="mono">double</b>.' },
          { line: 12, stack: [R], heap: o('3.5', '1.2'), out: ['Fee = 4.2'], cap: 'The method calculates a value from the object’s attributes and returns the result.' }
        ]
      });
    }
  });

  /* 20 — Example 9: a method with validation (p23) — gate scene + live dial */
  Deck.add({
    id: 'w03-validation', week: 'W03', station: 'Methods in action',
    title: 'Example 9 · a method that <span class="acc">validates</span>',
    ref: 'W03 p23',
    build(root) {
      const B = board(root, 740);
      const cd = UI.code(`class StudentProgress {
  int completedCredits;
  void addCredits(int amount) {
    if (amount > 0) {
      completedCredits = completedCredits + amount;
    }
  }
}
public class Demo {
  public static void main(String[] args) {
    StudentProgress progress = new StudentProgress();
    progress.addCredits(30);
    progress.addCredits(-3);
    System.out.println("Completed credits = "
        + progress.completedCredits);
  }
}`, { size: 'sm' });
      B.appendChild(place(cd, 0, 0, 944));
      const X0 = 984;
      const val = h('span.w03-big-v.sm', '0');
      const obj = place(h('div.w03-obj.on', h('div.w03-oh', 'progress’s object'), h('div.w03-osub', 'StudentProgress'),
        h('div.w03-or', h('span.w03-on', 'completedCredits'), h('span.w03-eq', '='), val)), 1176, 0, 488);
      B.appendChild(obj);
      // lane: chip → gate (x 1180) → up into the object
      B.svg.appendChild(s('path', { d: 'M' + X0 + ',362 L1380,362 C1450,362 1460,330 1460,250', class: 'w03-lane' }));
      const gate = place(h('div.w03-gate'), 1300, 302, 44, 120);
      const gateL = place(h('div.w03-gate-l', { html: 'if (amount &gt; 0)' }), 1122, 436, 400);
      B.append(gate, gateL);
      const chips = ['30', '-3'].map(v => { const c = place(h('div.w03-arg', h('span.w03-arg-k', 'amount'), h('span.w03-arg-v', v)), X0, 330); B.appendChild(c); return c; });
      // live dial
      const dialV = h('span.w03-dial-v', '-3');
      const dialR = h('div.w03-dial-r');
      const range = h('input', { type: 'range', min: '-10', max: '40', step: '1', value: '-3', 'aria-label': 'amount' });
      const dial = place(h('div.w03-dial', h('div.w03-dial-h', h('span', { html: 'Try it live: <b class="mono">progress.addCredits(</b>' }), dialV, h('b.mono', ')')), range, dialR, h('div.w03-dial-note', 'applied to the object holding completedCredits = 30')), X0, 492, 680);
      B.appendChild(dial);
      range.addEventListener('click', e => e.stopPropagation());
      range.addEventListener('pointerdown', e => e.stopPropagation());
      function live(x) {
        // Java semantics: if (amount > 0) completedCredits = completedCredits + amount; (starting from 30)
        const ok = x > 0, after = ok ? 30 + x : 30;
        dialV.textContent = String(x);
        dialR.innerHTML = '<span class="mono">' + x + ' &gt; 0</span> is <b class="' + (ok ? 'ok' : 'bad') + '">' + ok + '</b> → completedCredits <span class="mono">30 → ' + after + '</span>';
        tog(gate, 'ok', ok); tog(gate, 'bad', !ok);
        gateL.innerHTML = '<span class="mono">' + x + ' &gt; 0</span> → <b class="' + (ok ? 'ok' : 'bad') + '">' + ok + '</b>';
      }
      range.addEventListener('input', () => live(parseInt(range.value, 10)));
      const con = UI.console(['Completed credits = 30']);
      B.appendChild(place(con, X0, 540, 680));
      const FOCUS = [10, [11, 3, 4], [12, 3], [13, 14], [2, 3, 4, 5, 6]];
      return {
        steps: 5,
        go(st) {
          range.value = '-3'; live(-3); // the dial always starts from its canonical value
          cd.focus(FOCUS[st]);
          tween(val, st >= 1 ? 30 : 0);
          if (st === 1) flash(val);
          chips.forEach((c, i) => {
            const mine = st === i + 1;
            c.classList.remove('run-ok', 'run-bad');
            tog(c, 'gone', !mine);
            if (mine) { void c.offsetWidth; c.classList.add(i === 0 ? 'run-ok' : 'run-bad'); }
          });
          if (st !== 4) {
            tog(gate, 'ok', st === 1); tog(gate, 'bad', st === 2);
            gateL.innerHTML = st === 1 ? '<span class="mono">30 &gt; 0</span> → <b class="ok">true</b>' : st === 2 ? '<span class="mono">-3 &gt; 0</span> → <b class="bad">false</b> · ignored' : '<span class="mono">if (amount &gt; 0)</span>';
          }
          con.show(st === 3 ? 1 : 0);
          tog(con, 'w03-hide', st !== 3);
          tog(dial, 'on', st === 4);
        }
      };
    }
  });

  /* 21 — Example 10: methods working together (p25) */
  Deck.add({
    id: 'w03-together', week: 'W03', station: 'Methods in action',
    title: 'Example 10 · methods <span class="acc">working together</span>',
    ref: 'W03 p25',
    build(root) {
      const B = board(root, 740);
      const cd = UI.code(`class StudyPlan {
  int studyHours;
  void addStudyHours(int hours) {
    if (hours > 0) {
      studyHours += hours;
    }
  }
  boolean reachedWeeklyGoal() {
    return studyHours >= 12;
  }
}
public class Demo {
  public static void main(String[] args) {
    StudyPlan plan = new StudyPlan();
    plan.addStudyHours(5);
    plan.addStudyHours(8);
    System.out.println("Study hours = " + plan.studyHours);
    System.out.println("Goal reached = "
        + plan.reachedWeeklyGoal());
  }
}`, { size: 'xs' });
      B.appendChild(place(cd, 0, 0, 960));
      const X = 1010, GW = 600, MAX = 15, px = (v) => X + GW * v / MAX;
      const val = h('span.w03-big-v', '0');
      B.appendChild(place(h('div.w03-obj.big.on', h('div.w03-oh', 'plan’s object · StudyPlan'),
        h('div.w03-or', h('span.w03-on', 'studyHours'), h('span.w03-eq', '='), val)), X, 0, 654));
      // gauge
      const G = 292;
      const gd = 'M' + (X + 14) + ',' + (G + 14) + ' L' + (X + GW - 14) + ',' + (G + 14);
      B.svg.appendChild(s('path', { d: gd, class: 'w03-g-bg' }));
      const fillR = s('path', { d: gd, class: 'w03-g-fill', pathLength: 1 });
      B.svg.appendChild(fillR);
      const goal = s('g', { class: 'w03-goal' },
        s('path', { d: 'M' + px(12) + ',' + (G - 30) + ' L' + px(12) + ',' + (G + 58) }),
        s('text', { x: px(12), y: G - 44, 'text-anchor': 'middle', text: 'goal: 12' }));
      B.svg.appendChild(goal);
      [0, 5, 13].forEach(v => B.svg.appendChild(s('text', { x: px(v), y: G + 90, 'text-anchor': 'middle', class: 'w03-g-tick', 'data-v': v, text: String(v) })));
      const ticks = [...B.svg.querySelectorAll('.w03-g-tick')];
      const q = place(h('div.w03-q', h('span.mono', 'plan.reachedWeeklyGoal()'), h('span.w03-q-a', { html: '' })), X, 404, 654);
      B.appendChild(q);
      const con = UI.console(['Study hours = 13', 'Goal reached = true']);
      B.appendChild(place(con, X, 496, 654));
      const FOCUS = [13, [14, 3, 4], [15, 3, 4], 16, [17, 18, 7, 8]];
      const V = [0, 5, 13, 13, 13];
      const cap = caption(B, X, 690, 654);
      return {
        steps: 5,
        go(st) {
          cd.focus(FOCUS[st]);
          tween(val, V[st]);
          if (st === 1 || st === 2) flash(val);
          fillR.style.strokeDashoffset = String(1 - V[st] / MAX);
          tog(fillR, 'zero', V[st] === 0);
          tog(goal, 'hit', V[st] >= 12);
          ticks.forEach(t => tog(t, 'on', +t.dataset.v === 0 || +t.dataset.v === V[st]));
          tog(q, 'on', st >= 4);
          q.querySelector('.w03-q-a').innerHTML = st >= 4 ? '<span class="mono">13 &gt;= 12</span> → <b class="ok">true</b>' : '';
          con.show(st >= 4 ? 2 : st >= 3 ? 1 : 0);
          cap.set(st >= 4 ? 'One method updates the state; another answers a question about it.' : '');
        }
      };
    }
  });

  /* 22 — Designing useful methods (p24), each guideline tied to an example already traced */
  Deck.add({
    id: 'w03-design-methods', week: 'W03', station: 'Methods in action',
    title: 'Designing <span class="acc">useful</span> methods',
    ref: 'W03 p24',
    build(root) {
      const B = board(root, 740);
      const R = [
        ['Give each method a clear responsibility.', ['void addCup()'], 'Example 5'],
        ['Use actionable names.', ['addItem()', 'calculateTotal()', 'startTimer()', 'stopTimer()'], ''],
        ['Use parameters when the caller needs to provide information.', ['setMark(int newMark)'], 'Example 6'],
        ['Return a value when the caller needs a result.', ['int totalMark()'], 'Example 7'],
        ['Keep repeated calculations inside the class, not duplicated in main().', ['double calculateFee()'], 'Example 8'],
        ['Validate values when invalid input could create an impossible state.', ['if (amount > 0)'], 'Example 9']
      ];
      const rows = R.map(([t, ex, src], i) => {
        const el = place(h('div.w03-dm',
          h('div.w03-dm-t', t),
          h('div.w03-dm-x', ...ex.map(e => h('span.w03-chip.fnc', { html: hl(e) })), src ? h('span.w03-dm-s', src) : null)), 0, i * 120, W);
        B.appendChild(el); return el;
      });
      return {
        steps: 6,
        go(st) { rows.forEach((r, i) => { tog(r, 'on', st >= i); tog(r, 'cur', st === i); }); }
      };
    }
  });

  /* =========================================================
     STATION 9 · Access control
     ========================================================= */

  /* 23 — Why access control? (p26) — illustrated with Example 9's class */
  Deck.add({
    id: 'w03-why-access', week: 'W03', station: 'Access control',
    title: 'Why do we need <span class="acc">access control</span>?',
    sub: 'Direct access to every field makes it easy to place an object in an invalid state.',
    ref: 'W03 p23, p26',
    build(root) {
      const B = board(root, 650);
      B.appendChild(place(h('div.w03-lane-h', 'Outside code · main()'), 60, 0, 560));
      const c1 = place(h('div.w03-code-chip', { html: hl('progress.addCredits(-3);') }), 60, 100, 560);
      const c2 = place(h('div.w03-code-chip', { html: hl('progress.completedCredits = -3;') }), 60, 380, 560);
      B.append(c1, c2);
      const shell = place(h('div.w03-shell', h('div.w03-oh', 'progress’s object'), h('div.w03-osub', 'StudentProgress (Example 9)')), 920, 0, 520, 600);
      const shellSub = shell.querySelector('.w03-osub');
      B.appendChild(shell);
      const door = place(h('div.w03-door', h('span.w03-acc-k', 'public'), h('span.mono', 'addCredits(int amount)'), h('div.w03-door-g', { html: hl('if (amount > 0)') })), 960, 110, 440);
      const fval = h('span.w03-fv', '0');
      const field = place(h('div.w03-field', h('span.w03-acc-k.priv', 'private'), h('span.mono', { html: ty('int') + ' completedCredits' }), h('div.w03-fline', h('span.w03-eq', '='), fval)), 960, 390, 440);
      B.append(door, field);
      const wall = place(h('div.w03-wall'), 942, 374, 476, 172);
      B.appendChild(wall);
      const p1 = path(B.svg, curve(622, 136, 954, 160), 'p-ok', B.mk.ok);
      const p2 = path(B.svg, curve(622, 416, 954, 430), 'p-bad', B.mk.bad);
      const x1 = place(h('div.w03-mark.bad', h('span.w03-x'), h('span', 'rejected')), 1220, 236, 200);
      const x2 = place(h('div.w03-mark.bad', h('span.w03-x'), h('span', 'not accessible')), 360, 462, 260);
      B.append(x1, x2);
      const cap = caption(B, 0, 610, W);
      return {
        steps: 5,
        go(st) {
          tog(c1, 'on', st === 0); tog(c2, 'on', st >= 1);
          tog(p1, 'on', st === 0); tog(x1, 'on', st === 0);
          tog(p2, 'on', st >= 1); tog(p2, 'cut', st >= 2);
          const bad = st === 1;
          fval.textContent = bad ? '-3' : '0';
          tog(field, 'invalid', bad);
          if (bad) flash(fval);
          tog(wall, 'on', st >= 2); tog(x2, 'on', st >= 2);
          tog(door, 'pub', st >= 2); tog(field, 'priv', st >= 2);
          tog(door, 'hot', st === 3); tog(field, 'hit', st === 3);
          shellSub.textContent = st >= 2 ? 'StudentProgress, with access specifiers' : 'StudentProgress (Example 9)';
          cap.set([
            'The method checks the value: <b class="mono">-3</b> is ignored, the state stays valid.',
            'But a directly accessible field can be set to <b class="bad">-3</b>: an invalid state.',
            'Access specifiers define visibility boundaries.',
            '<b class="bad">private</b> hides implementation details; <b class="ok">public</b> exposes operations intended for other classes.',
            'Good access control supports <b>encapsulation</b> and secure coding.'][st]);
        }
      };
    }
  });

  /* 24 — Access-specifier zone map (p27, exactly as the table) */
  Deck.add({
    id: 'w03-access-map', week: 'W03', station: 'Access control',
    title: 'Who can access a <span class="acc">member</span>?',
    ref: 'W03 p27',
    build(root) {
      const B = board(root, 740);
      const SPEC = ['public', 'protected', '(default)', 'private'];
      const ZONES = ['Same Class', 'Same Package', 'Subclass', 'Other Package'];
      const TABLE = [['Yes', 'Yes', 'Yes', 'Yes'], ['Yes', 'Yes', 'Yes*', 'Limited*'], ['Yes', 'Yes', 'No', 'No'], ['Yes', 'No', 'No', 'No']];
      const kind = (v) => v === 'Yes' ? 'yes' : v === 'No' ? 'no' : 'part';
      const cx = 376, cy = 370, RR = [0, 100, 195, 285, 368];
      const ann = (r0, r1) => {
        const c = (r) => 'M' + (cx - r) + ',' + cy + ' a' + r + ',' + r + ' 0 1,0 ' + (2 * r) + ',0 a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0 Z';
        return r0 ? c(r1) + ' ' + c(r0) : c(r1);
      };
      const rings = [], rlab = [], rval = [];
      for (let z = 3; z >= 0; z--) {
        const p = s('path', { d: ann(RR[z], RR[z + 1]), 'fill-rule': 'evenodd', class: 'w03-ring' });
        p.style.transitionDelay = (z * 90) + 'ms';
        B.svg.appendChild(p); rings[z] = p;
      }
      const specT = s('text', { x: cx, y: cy - 22, 'text-anchor': 'middle', class: 'w03-ring-spec', text: 'public' });
      B.svg.appendChild(specT);
      ZONES.forEach((zn, z) => {
        const mid = z === 0 ? cy + 16 : cy - (RR[z] + RR[z + 1]) / 2 - 2;
        const t = s('text', { x: cx, y: mid, 'text-anchor': 'middle', class: 'w03-ring-l', text: zn });
        const v = s('text', { x: cx, y: mid + 32, 'text-anchor': 'middle', class: 'w03-ring-v', text: '' });
        B.svg.append(t, v); rlab[z] = t; rval[z] = v;
      });
      const sg = seg(SPEC.map(x => '<span class="mono">' + x + '</span>'), (k2) => jump(k2));
      B.appendChild(place(sg, 780, 0));
      const tbl = h('table.tbl.w03-tbl', h('thead', h('tr', h('th', 'Specifier'), ...ZONES.map(z => h('th', z)))));
      const tb = h('tbody');
      const trs = SPEC.map((sp, i) => {
        const tr = h('tr', h('td', sp), ...TABLE[i].map(v => h('td', { class: 'v-' + kind(v), text: v })));
        tr.addEventListener('click', click(() => jump(i)));
        tb.appendChild(tr); return tr;
      });
      tbl.appendChild(tb);
      B.appendChild(place(tbl, 780, 120, 884));
      const foot = place(h('div.w03-foot', '* protected also has special subclass access rules across packages.'), 780, 480, 884);
      B.appendChild(foot);
      return {
        steps: 4,
        go(st) {
          sg.set(st);
          specT.textContent = SPEC[st];
          TABLE[st].forEach((v, z) => {
            rings[z].setAttribute('class', 'w03-ring ' + kind(v));
            rval[z].textContent = v;
            rval[z].setAttribute('class', 'w03-ring-v ' + kind(v));
          });
          trs.forEach((tr, i) => { tog(tr, 'seen', i <= st); tog(tr, 'cur', i === st); });
          tog(foot, 'on', st >= 1); tog(foot, 'cur', st === 1);
        }
      };
    }
  });

  /* 25 — public interface, private state (p28–29) */
  Deck.add({
    id: 'w03-public-private', week: 'W03', station: 'Access control',
    title: '<span class="ok">public</span> interface, <span class="bad">private</span> state',
    ref: 'W03 p28–29',
    build(root) {
      const B = board(root, 740);
      const cx = 660, cy = 360, R1 = 165, R2 = 330;
      const shell = s('circle', { cx: cx, cy: cy, r: R2, class: 'w03-pp-shell' });
      const core = s('circle', { cx: cx, cy: cy, r: R1, class: 'w03-pp-core' });
      B.svg.append(shell, core);
      const pubL = s('text', { x: cx, y: cy - R2 + 44, 'text-anchor': 'middle', class: 'w03-pp-l ok', text: 'public' });
      const privL = s('text', { x: cx, y: cy - 100, 'text-anchor': 'middle', class: 'w03-pp-l bad', text: 'private' });
      B.svg.append(pubL, privL);
      const PUB = [['withdraw()', -140, -205], ['printReceipt()', 140, -205], ['start()', -150, 215], ['getStatus()', 150, 215]];
      const pubs = PUB.map(([t, dx, dy]) => { const el = place(h('div.w03-pchip', t), cx + dx - 135, cy + dy - 26, 270); B.appendChild(el); return el; });
      const privs = place(h('div.w03-plist', ...['tuitionBalance', 'pinAttempts', 'batteryLevel', 'stockQuantity'].map(t => h('div', t))), cx - 130, cy - 66, 260);
      B.appendChild(privs);
      const out = place(h('div.w03-outbox', 'Outside code'), 0, cy - 40, 240);
      B.appendChild(out);
      const pBad = path(B.svg, 'M242,' + cy + ' L' + (cx - R1 - 6) + ',' + cy, 'p-bad', B.mk.bad);
      const xBad = place(h('div.w03-mark.bad', h('span.w03-x')), cx - R1 - 70, cy - 64, 60);
      B.appendChild(xBad);
      const pOk = path(B.svg, curve(242, cy - 20, cx - 282, cy - 205, 0.6), 'p-ok', B.mk.ok);
      const pIn = path(B.svg, 'M' + (cx - 136) + ',' + (cy - 176) + ' L' + (cx - 112) + ',' + (cy - 124), 'p-ok', B.mk.ok);
      const panelH = h('div.w03-pp-h'), panelT = h('div.w03-pp-t');
      const panel = place(h('div.w03-pp', panelH, panelT), 1060, 120, 604);
      B.appendChild(panel);
      const T = [
        ['<span class="ok">public</span>', 'Can be used by other classes when the containing class is accessible. Public methods commonly form the object’s visible interface.'],
        ['<span class="bad">private</span>', 'Can be accessed only from inside the same class.'],
        ['Direct access', 'Private fields prevent external code from changing data directly. A public field is possible, but often gives callers too much control.'],
        ['Controlled access', 'The class provides public methods that validate and manage changes.'],
        ['Prefer', 'Public behavior with controlled access to internal data. Private fields are central to basic encapsulation.']
      ];
      return {
        steps: 5,
        go(st) {
          tog(shell, 'on', true); tog(pubL, 'on', true);
          pubs.forEach((p, i) => { tog(p, 'on', true); tog(p, 'hot', st === 0 || (st === 3 && i === 0)); });
          tog(core, 'on', st >= 1); tog(privL, 'on', st >= 1); tog(privs, 'on', st >= 1); tog(privs, 'hot', st === 1);
          tog(out, 'on', st >= 2);
          tog(pBad, 'on', st === 2); tog(xBad, 'on', st === 2);
          tog(pOk, 'on', st >= 3); tog(pIn, 'on', st >= 3);
          panelH.innerHTML = T[st][0]; panelT.textContent = T[st][1];
          panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
        }
      };
    }
  });

  /* 26 — protected and package/default (p31) */
  Deck.add({
    id: 'w03-protected-default', week: 'W03', station: 'Access control',
    title: '<span class="acc">protected</span> and package/default',
    ref: 'W03 p11, p27, p31',
    build(root) {
      const B = board(root, 740);
      function column(x0, head, chipHtml, otherName, otherOk) {
        const hd = place(h('div.w03-pd-h', { html: head }), x0, 0, 800);
        const fa = place(h('div.w03-frame', h('div.w03-frame-l', 'same package')), x0, 92, 380, 340);
        const fb = place(h('div.w03-frame', h('div.w03-frame-l', 'another package')), x0 + 420, 92, 380, 340);
        const own = place(h('div.w03-cbox', h('div.w03-cbox-l', 'the class'), h('div.w03-code-chip.sm', { html: chipHtml })), x0 + 24, 130, 332);
        const oth = place(h('div.w03-cbox', h('div.w03-cbox-l', 'another class')), x0 + 24, 340, 332);
        const ext = place(h('div.w03-cbox', h('div.w03-cbox-l', otherName)), x0 + 444, 236, 332);
        B.append(hd, fa, fb, own, oth, ext);
        const pa = path(B.svg, 'M' + (x0 + 190) + ',288 L' + (x0 + 190) + ',332', 'p-ok', B.mk.ok);
        const pb = path(B.svg, curve(x0 + 358, 200, x0 + 438, 266), otherOk ? 'p-warn' : 'p-bad', otherOk ? B.mk.warn : B.mk.bad);
        const ma = place(h('div.w03-mark.ok', h('span.w03-tick')), x0 + 206, 292, 40);
        const mb = otherOk ? place(h('div.w03-mark.warn', 'Yes*'), x0 + 368, 172, 80) : place(h('div.w03-mark.bad', h('span.w03-x')), x0 + 380, 190, 40);
        B.append(ma, mb);
        return { parts: [hd, fa, fb, own, oth, ext], arrows: [pa, pb, ma, mb] };
      }
      const D = column(0, 'package/default', hl('String courseName;') + '<span class="w03-nokw">no keyword</span>', 'unrelated class', false);
      const P = column(864, '<span class="mono">protected</span>', '<span class="t-kw">protected</span> member', 'subclass', true);
      const bullet = (x, y, html) => { const el = place(h('div.w03-bul', { html: html }), x, y, 800); B.appendChild(el); return el; };
      const bD1 = bullet(0, 480, 'Used when <b>no access keyword</b> is written, like the fields of Example 2.');
      const bD2 = bullet(0, 480, 'Useful for implementation details shared only within a package.');
      const bP1 = bullet(864, 480, 'Designed to support <b>subclass</b> access; especially useful when inheritance is introduced.');
      const bP2 = bullet(864, 480, 'Use it deliberately, not as a replacement for public/private design.');
      const pfoot = place(h('div.w03-foot', '* protected also has special subclass access rules across packages.'), 864, 600, 800);
      B.appendChild(pfoot);
      return {
        steps: 4,
        go(st) {
          D.parts.forEach(p => tog(p, 'on', true));
          D.arrows.forEach(p => tog(p, 'on', st >= 1));
          P.parts.forEach(p => tog(p, 'on', st >= 2));
          P.arrows.forEach(p => tog(p, 'on', st >= 2));
          // one line per column at a time: the second pair replaces the first on the last step
          tog(bD1, 'on', st === 1 || st === 2); tog(bP1, 'on', st === 2);
          tog(bD2, 'on', st >= 3); tog(bP2, 'on', st >= 3); tog(pfoot, 'on', st >= 2);
          tog(bD1, 'cur', st === 1); tog(bP1, 'cur', st === 2);
          tog(bD2, 'cur', st === 3); tog(bP2, 'cur', st === 3);
        }
      };
    }
  });

  /* =========================================================
     STATION 10 · Encapsulation
     ========================================================= */

  /* 27 — Encapsulation: the capsule (p30 Example 11 + p32) */
  Deck.add({
    id: 'w03-encapsulation', week: 'W03', station: 'Encapsulation',
    title: 'Encapsulation · <span class="acc">Example 11</span>',
    ref: 'W03 p30, p32 · W04 p6',
    build(root) {
      const B = board(root, 740);
      B.appendChild(place(h('div.w03-lane-h', 'Outside code · main()'), 0, 0, 540));
      const tryL = place(h('div.w03-try', 'If outside code tried:'), 0, 58, 540);
      const c1 = place(h('div.w03-code-chip', { html: hl('account.tuitionBalance = 25;') }), 0, 100, 540);
      const err = place(h('div.w03-err', 'Not allowed: a private member can be accessed only from inside the same class.'), 0, 176, 540);
      const c2 = place(h('div.w03-code-chip', { html: hl('account.addPayment(25);') }), 0, 346, 520);
      const c3 = place(h('div.w03-code-chip', { html: hl('account.showTuitionBalance();') }), 0, 524, 520);
      B.append(tryL, c1, err, c2, c3);
      const cap = place(h('div.w03-capsule', h('div.w03-oh', 'account’s object'), h('div.w03-osub', 'StudentAccount')), 600, 0, 620, 660);
      B.appendChild(cap);
      const fval = h('span.w03-fv', '0.0');
      const field = place(h('div.w03-field.priv', h('span.w03-acc-k.priv', 'private'), h('span.mono', { html: ty('double') + ' tuitionBalance' }), h('div.w03-fline', h('span.w03-eq', '='), fval)), 640, 110, 540);
      const door1 = place(h('div.w03-door.pub', h('span.w03-acc-k', 'public'), h('span.mono', { html: k('void') + ' ' + fn('addPayment') + '(' + ty('double') + ' amount)' }), h('div.w03-door-g', { html: hl('if (amount > 0)') + '<br>    ' + hl('tuitionBalance += amount;') })), 640, 300, 540);
      const door2 = place(h('div.w03-door.pub', h('span.w03-acc-k', 'public'), h('span.mono', { html: k('void') + ' ' + fn('showTuitionBalance') + '()' })), 640, 510, 540);
      B.append(field, door1, door2);
      const con = UI.console(['Tuition balance = 25.0']);
      B.appendChild(place(con, 1236, 500, 428));
      const p1 = path(B.svg, curve(522, 132, 592, 150), 'p-bad', B.mk.bad);
      const x1 = place(h('div.w03-mark.bad', h('span.w03-x')), 556, 92, 40);
      const p2 = path(B.svg, curve(522, 378, 632, 380), 'p-ok', B.mk.ok);
      const p2b = path(B.svg, 'M910,298 L910,238', 'p-ok', B.mk.ok);
      const p3 = path(B.svg, curve(522, 556, 632, 552), 'p-ok', B.mk.ok);
      const p3b = path(B.svg, curve(1182, 552, 1230, 560), 'p-ok', B.mk.ok);
      B.appendChild(x1);
      const capT = caption(B, 0, 690, W);
      return {
        steps: 4,
        go(st) {
          tog(c1, 'on', st === 1); tog(tryL, 'on', st === 1); tog(err, 'on', st === 1); tog(p1, 'on', st === 1); tog(x1, 'on', st === 1);
          tog(c2, 'on', st === 2); tog(p2, 'on', st === 2); tog(p2b, 'on', st === 2); tog(door1, 'hot', st === 2);
          tog(c3, 'on', st === 3); tog(p3, 'on', st === 3); tog(p3b, 'on', st === 3); tog(door2, 'hot', st === 3);
          tog(c1, 'seen', st > 1); tog(c2, 'seen', st > 2);
          tog(field, 'hit', st === 1);
          const v = st >= 2 ? '25.0' : '0.0';
          if (fval.textContent !== v) { fval.textContent = v; if (st === 2) flash(fval); }
          con.show(st >= 3 ? 1 : 0);
          tog(con, 'w03-hide', st < 3);
          capT.set([
            'Data hidden inside; operations offered at the surface.',
            'External code <b>cannot</b> directly change <b class="mono">tuitionBalance</b>.',
            'The public method controls how money is added.',
            'Use the public operation; do not change the hidden data directly.'][st]);
        }
      };
    }
  });

  /* =========================================================
     STATION 11 · this
     ========================================================= */

  /* 28 — What does this refer to? (p33, using Example 6) */
  Deck.add({
    id: 'w03-this-what', week: 'W03', station: 'this keyword',
    title: 'What does <span class="acc mono">this</span> refer to?',
    sub: '<span class="mono">this</span> is a reference to the object that received the current method call.',
    ref: 'W03 p20, p33',
    build(root) {
      const B = board(root, 650);
      const call = place(h('div.w03-bigcall', { html: '<span class="w03-rcv">record</span>.' + fn('setMark') + '(' + num('65') + ');' }), 0, 0, 900);
      B.appendChild(call);
      const rv = place(h('div.w03-var.on', h('div.w03-vk', 'StudentRecord'), h('div.w03-vrow', h('span.w03-vn', 'record'), h('span.w03-slot.ref'))), 0, 150, 360);
      B.appendChild(rv);
      const mval = h('span.w03-ov', { html: num('0') });
      const obj = place(h('div.w03-obj.big.on', h('div.w03-oh', 'record’s object'), h('div.w03-osub', 'StudentRecord'),
        h('div.w03-or', h('span.w03-on', 'mark'), h('span.w03-eq', '='), mval)), 1200, 120, 464);
      B.appendChild(obj);
      const pR = path(B.svg, curve(334, 226, 1190, 200, 0.35), 'p-ref', B.mk.ref);
      const thisSlot = h('span.w03-slot.ref.acc');
      const l1 = h('div.w03-mline', { html: hl('mark = newMark;') });
      const l2 = h('div.w03-mline.alt', { html: '<span class="t-kw">this</span>.mark = newMark;' });
      const frame = place(h('div.w03-mframe',
        h('div.w03-mframe-h', { html: 'inside ' + fn('setMark') + '(' + ty('int') + ' newMark)' }),
        h('div.w03-vrow.w03-this-row', h('span.w03-vn.acc', 'this'), thisSlot),
        h('div.w03-mlines', l1, h('div.w03-equiv', 'means the same as'), l2)), 420, 250, 620);
      B.appendChild(frame);
      const pT = path(B.svg, curve(1012, 352, 1190, 230, 0.5), 'p-acc', B.mk.acc);
      const conflict = place(h('div.w03-conflict', { html: '<span class="w03-side-h">Example</span><br><span class="mono"><span class="t-kw">this</span>.yearLevel = yearLevel;</span>' }), 1200, 340, 464);
      B.appendChild(conflict);
      const cap = caption(B, 0, 600, W);
      return {
        steps: 4,
        go(st) {
          tog(call, 'hot', st === 0);
          tog(pR, 'on', true);
          tog(frame, 'on', st >= 1); tog(pT, 'on', st >= 1);
          tog(frame, 'eq', st >= 2);
          const v = st >= 2 ? num('65') : num('0');
          if (mval.innerHTML !== v) { mval.innerHTML = v; if (st === 2) flash(mval); }
          tog(conflict, 'on', st >= 3);
          cap.set([
            'The object that <b class="mono">record</b> refers to receives the call.',
            'Inside the instance method, <b class="mono">this</b> refers to that same object.',
            'When the names are different, <b class="mono">this</b> may be optional.',
            'When a parameter has the same name as a field, <b class="mono">this</b> clearly identifies the field.'][st]);
        }
      };
    }
  });

  /* 29 — with / without this (p34–35, "paraattendance" → parameter) */
  Deck.add({
    id: 'w03-this-toggle', week: 'W03', station: 'this keyword',
    title: 'Name conflict: with and without <span class="acc mono">this</span>',
    ref: 'W03 p34–35',
    build(root) {
      const B = board(root, 740);
      const WITHOUT = 'yearLevel = yearLevel;', WITH = 'this.yearLevel = yearLevel;';
      const cd = UI.code(`class Student {
  int yearLevel;
  void setYearLevel(int yearLevel) {
    yearLevel = yearLevel;
  }
}
public class Demo {
  public static void main(String[] args) {
    Student f = new Student();
    f.setYearLevel(3);
    System.out.println(f.yearLevel);
  }
}`, { size: 'sm' });
      const sg = seg(['Example 12 · without <span class="mono">this</span>', 'Example 13 · with <span class="mono">this</span>'], (i) => jump(i === 0 ? 2 : 4));
      B.appendChild(place(sg, 0, 0));
      B.appendChild(place(cd, 0, 96, 760));
      const setLine3 = (txt) => { cd.lines[3].innerHTML = '<span class="gut">4</span>    ' + hl(txt).replace('<span class="t-kw">this</span>', '<span class="t-kw w03-this-k">this</span>'); };
      // statement with token positions (46px mono → 27.6px per char)
      const SX = 860, CW = 27.6;
      const stmt = place(h('div.w03-tstmt'), SX, 20, 800);
      B.appendChild(stmt);
      const fbox = place(h('div.w03-tbox', h('div.w03-tbox-h', 'setYearLevel frame'), h('div.w03-tbox-r', h('span.w03-tbox-t', 'int · parameter'), h('span.mono', 'yearLevel'), h('span.w03-eq', '='), h('span.w03-fv.p', '3')),
        h('div.w03-tbox-r', h('span.mono.acc', 'this'), h('span.w03-slot.ref.acc'))), 860, 280, 360);
      const fv = h('span.w03-fv', '0');
      const obox = place(h('div.w03-tbox.obj', h('div.w03-tbox-h', 'f’s object · Student'), h('div.w03-tbox-r', h('span.w03-tbox-t', 'int · field'), h('span.mono', 'yearLevel'), h('span.w03-eq', '='), fv)), 1300, 280, 364);
      const fvar = place(h('div.w03-var.mini.on', h('div.w03-vk', 'Student'), h('div.w03-vrow', h('span.w03-vn', 'f'), h('span.w03-slot.ref'))), 860, 540, 300);
      B.append(fbox, obox, fvar);
      const con = UI.console(['0']);
      B.appendChild(place(con, 1440, 520, 224));
      const pF = path(B.svg, 'M1136,606 C1300,606 1360,560 1360,452', 'p-ref on', B.mk.ref);
      const pThis = path(B.svg, curve(1196, 410, 1292, 380), 'p-acc', B.mk.acc);
      const tokA = path(B.svg, '', 'p-acc', B.mk.acc), tokB = path(B.svg, '', 'p-warn', B.mk.warn);
      const cap = caption(B, 0, 690, W);
      function tokPath(c0, c1, toX) { const x = SX + (c0 + c1) / 2 * CW; return vcurve(x, 104, toX, 272); }
      function setStmt(withThis) {
        const left = withThis ? 'this.yearLevel' : 'yearLevel';
        stmt.innerHTML = '<span class="w03-tk a">' + (withThis ? '<span class="t-kw">this</span>.yearLevel' : 'yearLevel') + '</span> = <span class="w03-tk b">yearLevel</span>;';
        return left.length;
      }
      const FOCUS = [[9, 2], 3, 10, 3, 10];
      return {
        steps: 5,
        go(st) {
          const withThis = st >= 3;
          sg.set(withThis ? 1 : 0);
          setLine3(withThis ? WITH : WITHOUT);
          cd.focus(FOCUS[st]);
          const L = setStmt(withThis);
          const running = st === 1 || st === 3;
          tog(stmt, 'on', running);
          tog(fbox, 'on', st === 0 || running); tog(pThis, 'on', st === 0 || running);
          // token → memory arrows
          const paramX = 1040, fieldX = 1482;
          tokA.setAttribute('d', tokPath(0, L, withThis ? fieldX : paramX));
          tokB.setAttribute('d', tokPath(L + 3, L + 12, paramX + (withThis ? 0 : 40)));
          tog(tokA, 'on', running); tog(tokB, 'on', running);
          tog(fbox, 'self', st === 1);
          const v = st >= 3 ? '3' : '0';
          if (fv.textContent !== v) { fv.textContent = v; if (st === 3) flash(fv); }
          tog(obox, 'hit', st === 3);
          con.set(st === 2 ? ['0'] : st === 4 ? ['3'] : []);
          tog(con, 'w03-hide', !(st === 2 || st === 4));
          cap.set([
            '<b class="mono">f.setYearLevel(3)</b>: the parameter <b class="mono">yearLevel</b> receives 3.',
            'Both names mean the <b>parameter</b>: <b class="mono">yearLevel = yearLevel</b> assigns it to itself.',
            'The object’s field remains at its default value <b>0</b>.',
            '<b class="mono">this.yearLevel</b> is the field of the current Student object; <b class="mono">yearLevel</b> is the parameter.',
            'The field now holds <b>3</b>.'][st]);
        }
      };
    }
  });

  /* =========================================================
     STATION 12 · Summary
     ========================================================= */

  /* 30 — Summary (p36): each line jumps back to its station */
  Deck.add({
    id: 'w03-summary', week: 'W03', station: 'Summary',
    title: 'Week 03 in <span class="acc">six lines</span>',
    ref: 'W03 p36',
    build(root) {
      const B = board(root, 740);
      const R = [
        ['class · object', 'A class defines a reusable type; objects are individual instances.', 'w03-one-design'],
        ['attributes · methods', 'Attributes store object state; methods implement object behavior.', 'w03-attr-vs-methods'],
        ['new · .', '<b class="mono">new</b> creates an object, and the dot operator selects accessible members.', 'w03-creation'],
        ['parameters · return', 'Methods can receive parameters, return values, validate data, and update state.', 'w03-param'],
        ['public · private', 'Access specifiers control visibility and support encapsulation.', 'w03-access-map'],
        ['this', '<b class="mono">this</b> refers to the current object and resolves field/parameter naming conflicts.', 'w03-this-toggle']
      ];
      const rows = R.map(([kw, t, id], i) => {
        const el = place(h('button.w03-sum', { onclick: click(() => Deck.goto(id)) }, h('span.w03-sum-k', kw), h('span.w03-sum-t', { html: t })), 0, i * 116, W);
        B.appendChild(el); return el;
      });
      B.appendChild(place(h('div.w03-hint', 'Click a line to jump back to its demo.'), 0, 706, W));
      return {
        steps: 6,
        go(st) { rows.forEach((r, i) => { tog(r, 'on', st >= i); tog(r, 'cur', st === i); }); }
      };
    }
  });
})();
