/* Intro: title, course map, how to read the memory stage */
(function () {
  const { h, s } = UI;

  /* 1 — Title: a line of Java comes alive */
  Deck.add({
    id: 'title', week: 'intro', noTitle: true,
    build(root) {
      root.classList.add('title-scene');
      const line = 'Student s = new Student(101, "Maha");';
      const typed = h('div.ts-code');
      const left = h('div.ts-copy',
        h('h1.ts-h', h('span', { style: { whiteSpace: 'nowrap' } }, 'Object-Oriented'), h('br'), 'Programming'),
        h('p.ts-sub', 'Quiz 1 revision · Weeks 02, 03 and 04'),
        h('div.ts-weeks',
          h('span.chip', h('i.wdot', { style: { background: 'var(--w02)' } }), 'Programming Concepts'),
          h('span.chip', h('i.wdot', { style: { background: 'var(--w03)' } }), 'Classes, Objects & Methods I'),
          h('span.chip', h('i.wdot', { style: { background: 'var(--w04)' } }), 'Classes, Objects & Methods II')),
        h('p.ts-meta', 'Based on the lectures of Dr. Hani Qusa · CAT | NUST · Fall 2026/2027')
      );
      const right = h('div.ts-live',
        typed,
        h('div.ts-mem',
          h('div.ts-var', h('span.vt', 'Student'), h('span.vn', 's'), h('span.vv.ref')),
          h('div.ts-arrow'),
          h('div.obj.ts-obj', h('div.oc', 'Student object'), h('div.f', h('span', 'id'), h('span.fv', '101')), h('div.f', h('span', 'name'), h('span.fv', '"Maha"')))
        ),
        h('p.ts-cap', 'One line of Java: a reference, a constructor, and a brand-new object in memory.')
      );
      root.append(h('div.ts-grid', left, right));
      // arrow path
      const svg = right.querySelector('.ts-arrow');
      svg.innerHTML = '<svg viewBox="0 0 220 60" width="220" height="60"><defs><marker id="tah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ref)"/></marker></defs><path d="M6,30 C80,30 140,30 210,30" style="fill:none;stroke:var(--ref);stroke-width:5;stroke-linecap:round" marker-end="url(#tah)"/></svg>';
      let timer = [];
      function play() {
        timer.forEach(clearTimeout); timer = [];
        right.classList.remove('p1', 'p2', 'p3');
        typed.innerHTML = '';
        let k = 0;
        const tick = () => {
          k++;
          typed.innerHTML = UI.highlight(line.slice(0, k)) + '<span class="caret"></span>';
          if (k < line.length) timer.push(setTimeout(tick, 38));
          else {
            timer.push(setTimeout(() => right.classList.add('p1'), 350));
            timer.push(setTimeout(() => right.classList.add('p2'), 1000));
            timer.push(setTimeout(() => right.classList.add('p3'), 1700));
          }
        };
        timer.push(setTimeout(tick, 700));
      }
      return { steps: 1, enter: play, go() {}, leave() { timer.forEach(clearTimeout); } };
    }
  });

  /* 2 — Course map */
  Deck.add({
    id: 'map', week: 'intro', title: 'Three lectures, <span class="acc-ink">one line of thought</span>',
    sub: 'Each line is a lecture; each station is one idea. Press <b>M</b> at any time to open this map and jump.',
    build(root) {
      let mounted = null;
      return {
        steps: 1,
        enter() { if (mounted) mounted.remove(); mounted = UI.metro({ animate: true, rowH: 205 }); root.appendChild(mounted); },
        go() {}
      };
    }
  });

  /* 3 — How to read the memory stage */
  Deck.add({
    id: 'legend', week: 'intro', title: 'How to read every demo',
    sub: 'Press → and the program runs one line at a time. Watch three places.',
    build(root) {
      const t = UI.trace(root, {
        size: 'sm',
        code: `int age = 19;
age = 20;
Student s = new Student(101, "Maha");
System.out.println(s.name);`,
        frames: [
          { line: null, cap: 'The <b>highlighted line</b> is the one Java is executing right now.' },
          { line: 0, stack: [{ name: 'age', type: 'int', val: '19' }], cap: 'A <b>variable</b> appears as a labelled box holding its value.' },
          { line: 1, stack: [{ name: 'age', type: 'int', val: '20' }], cap: 'When a value changes, the box <b>flashes</b>.' },
          { line: 2, stack: [{ name: 'age', type: 'int', val: '20' }, { name: 's', type: 'Student', ref: 'o1' }], heap: [{ id: 'o1', cls: 'Student', fields: [['id', '101'], ['name', '"Maha"']] }], cap: 'An <b>object</b> lives on the right; the gold arrow is a <b>reference</b> pointing to it.' },
          { line: 3, stack: [{ name: 'age', type: 'int', val: '20' }, { name: 's', type: 'Student', ref: 'o1' }], heap: [{ id: 'o1', cls: 'Student', fields: [['id', '101'], ['name', '"Maha"']] }], out: ['Maha'], cap: 'Printed output appears in the <b>console</b>, exactly as Java prints it.' }
        ]
      });
      return t;
    }
  });
})();
