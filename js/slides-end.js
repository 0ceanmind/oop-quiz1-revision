/* Closing: the whole journey, then the mock exam */
(function () {
  const { h } = UI;

  Deck.add({
    id: 'journey', week: 'end', title: 'From a single variable to objects that manage themselves',
    build(root) {
      const beats = [
        { w: 'W02', t: 'Variables, operators, decisions, loops and arrays', d: 'store values and control the flow of a program' },
        { w: 'W03', t: 'Classes, objects, methods, access and this', d: 'group data and behaviour into reusable types' },
        { w: 'W04', t: 'Constructors, overloading, static and garbage collection', d: 'create objects in a valid state and manage them in memory' }
      ];
      const list = h('div.end-beats', beats.map((b, k) => h('div.end-beat', { 'data-step': k },
        h('span.end-wk', { style: { color: `var(--${b.w.toLowerCase()})` } }, b.w),
        h('div', h('div.end-t', b.t), h('div.end-d', b.d)))));
      root.append(list);
      return { steps: 3, go() {} };
    }
  });

  Deck.add({
    id: 'exam', week: 'end', noTitle: true,
    build(root) {
      root.classList.add('end-exam');
      root.append(
        h('h2.end-h', 'Now prove it.'),
        h('p.end-sub', 'A mock exam of 10 multiple-choice questions and 5 definitions, drawn at random from a bank of 127 questions. Every answer cites its lecture page.'),
        h('a.end-cta', { href: 'exam.html', onclick: e => e.stopPropagation() }, 'Start the mock exam',
          h('span', { html: '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>' })),
        h('p.end-q', 'Questions & discussion')
      );
      return { steps: 1, go() {} };
    }
  });
})();
