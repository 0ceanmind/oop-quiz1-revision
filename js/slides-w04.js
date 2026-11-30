/* =========================================================
   Week 04 — Classes, Objects and Methods II  (teal line)
   Every program and output on these slides was compiled and
   run with JDK 21 (see .verify/w04/verify-log.txt).
   ========================================================= */
(function () {
  'use strict';
  const { h, s } = UI;
  const W = 'W04';
  const hl = t => UI.highlight(t);
  let uid = 0;
  const nid = p => 'w04-' + p + '-' + (++uid);
  const tog = (el, c, v) => el && el.classList.toggle(c, !!v);
  /* keep pointer/touch on live controls from reaching the deck (swipe/advance) */
  const guard = el => { ['click', 'pointerdown', 'mousedown', 'touchstart', 'touchend'].forEach(ev => el.addEventListener(ev, e => e.stopPropagation())); return el; };
  function arrowDefs(svg, id, color) {
    svg.appendChild(s('defs', null, s('marker', { id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' },
      s('path', { d: 'M0,0 L10,5 L0,10 z', style: `fill:${color || 'var(--ref)'};stroke:none` }))));
  }
  /* set text; flash it when it actually changes */
  function setText(el, txt) {
    if (el.textContent === txt) return;
    const was = el.dataset.init === '1';
    el.textContent = txt; el.dataset.init = '1';
    if (was) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  }
  /* UI.trace with W04 layout tweaks (tighter code, custom column widths) */
  function trace(root, cfg, o = {}) {
    const t = UI.trace(root, Object.assign({ size: o.size || 'xs' }, cfg));
    const wrap = t.mem.parentNode;
    wrap.classList.add('w04-tr');
    if (o.cols) wrap.style.gridTemplateColumns = o.cols;
    if (o.memCols) t.mem.style.gridTemplateColumns = o.memCols;
    if (o.noStack) t.mem.classList.add('w04-nostack');
    if (o.cls) wrap.classList.add(o.cls);
    return t;
  }

  /* =========================================================
     STATION 1 — Constructors: why?
     ========================================================= */
  Deck.add({
    id: 'w04-why', week: W, station: 'Constructors', ref: 'W04 p4',
    title: 'Why <span class="acc">constructors</span>?',
    sub: 'Objects often need meaningful values immediately after creation.',
    build(root) {
      const call = UI.code('Student s = new Student(101, "Maha");', { gutter: false });
      const cls = UI.code(`class Student {
  int id;
  String name;
  Student(int id, String name) {
    this.id = id;
    this.name = name;
  }
}`);
      const mCall = call.markText(0, 'new Student(101, "Maha")');
      const mCls = cls.markText(0, 'Student');
      const mName = cls.markText(3, 'Student');
      const ghost = h('span.w04-void', { html: '<span class="t-kw">void</span> ' });
      mName.parentNode.insertBefore(ghost, mName);

      const F = [
        ['Runs automatically', 'when <code>new</code> creates an object'],
        ['Name = class name', '<code>class Student</code> → constructor <code>Student(...)</code>'],
        ['No return type', 'not even <code>void</code>'],
        ['A valid starting state', 'assigns initial values and can validate inputs'],
      ];
      const facts = h('div.w04-facts', F.map((f, k) => h('div.w04-fact', { 'data-step': k },
        h('span.w04-num', String(k + 1)),
        h('div', h('div.w04-fh', { html: f[0] }), h('div.w04-fs', { html: f[1] })))));
      root.append(h('div.split.w04-why',
        h('div.col', { style: { gap: '18px' } }, h('div.panel-h', h('span.dot'), 'Calling it'), call, h('div.panel-h', { style: { marginTop: '14px' } }, h('span.dot'), 'Declaring it'), cls),
        facts));
      return {
        steps: 4,
        go(st) {
          [...facts.children].forEach((f, k) => tog(f, 'cur', k === st));
          tog(mCall, 'hot', st === 0);
          tog(mCls, 'hot', st === 1); tog(mName, 'hot', st === 1);
          tog(ghost, 'on', st === 2);
          if (st === 0) call.focus(0); else call.unfocus();
          cls.focus([[3], [0, 3], [3], [4, 5]][st]);
        }
      };
    }
  });

  /* =========================================================
     STATION 2 — Object creation (3 beats)
     ========================================================= */
  Deck.add({
    id: 'w04-new', week: W, station: 'Object creation', ref: 'W04 p5',
    title: 'What happens on <span class="acc">new</span>',
    build(root) {
      const line = UI.code('Student s = new Student(101, "Maha");', { gutter: false });
      line.classList.add('w04-hero');
      const mVar = line.markText(0, 'Student s');
      const mNew = line.markText(0, 'new');
      const mCtor = line.markText(0, 'Student(101, "Maha")');
      const R = ['<code>new</code> requests a Student object', '<code>Student(...)</code> runs immediately', '<code>s</code> points to the initialized object'];
      const rail = h('div.w04-rail', R.map((t, k) => h('div.w04-rn', h('span.w04-rd', String(k + 1)), h('span.w04-rt', { html: t }))));
      const fId = h('span.fv'), fNm = h('span.fv');
      const ob = h('div.obj.w04-nobj', h('div.oc', 'Student object'), h('div.f', h('span', 'id'), fId), h('div.f', h('span', 'name'), fNm));
      const badge = h('div.w04-nbadge', { html: hl('Student(101, "Maha")') + '<span>constructor running</span>' });
      const v = h('div.w04-nvar', h('span.t', 'Student'), h('span.n', 's'), h('span.dot'));
      const svg = s('svg', { class: 'w04-nsvg', viewBox: '0 0 1664 300', width: 1664, height: 300 });
      const aid = nid('ah'); arrowDefs(svg, aid);
      const arrow = s('path', { d: 'M 452 170 C 640 170, 680 120, 884 120', class: 'w04-path', pathLength: 1, 'marker-end': `url(#${aid})` });
      svg.appendChild(arrow);
      const stage = h('div.w04-ns', svg, v, ob, badge);
      const cap = h('p.w04-cap', { 'data-step': 3 }, 'The constructor executes automatically during object creation.');
      root.append(h('div.w04-newwrap', line, rail, stage, cap));
      return {
        steps: 4,
        go(st) {
          tog(mNew, 'hot', st === 1); tog(mCtor, 'hot', st === 2); tog(mVar, 'hot', st === 3);
          [...rail.children].forEach((n, k) => { tog(n, 'on', st >= k + 1); tog(n, 'cur', st === k + 1); });
          rail.style.setProperty('--p', Math.max(0, st - 1) / 2);
          tog(ob, 'on', st >= 1);
          tog(badge, 'on', st === 2);
          const filled = st >= 2;
          setText(fId, filled ? '101' : '0'); setText(fNm, filled ? '"Maha"' : 'null');
          tog(fId, 'w04-defv', !filled); tog(fNm, 'w04-defv', !filled);
          tog(v, 'on', st >= 3); tog(arrow, 'on', st >= 3);
        }
      };
    }
  });

  /* =========================================================
     STATION 3 — Default values, then constructor values
     ========================================================= */
  Deck.add({
    id: 'w04-defaults', week: W, station: 'Defaults & syntax', ref: 'W04 p6',
    title: 'Defaults first, then <span class="acc">meaningful</span> values',
    build(root) {
      const A = UI.code(`class Student {
  int id;
  double gpa;
  boolean active;
  String name;
}

Student s = new Student();`, { size: 'sm' });
      const B = UI.code(`class Student {
  int id;
  double gpa;
  boolean active;
  String name;
  Student(int id, double gpa,
          boolean active, String name) {
    this.id = id;
    this.gpa = gpa;
    this.active = active;
    this.name = name;
  }
}

Student s = new Student(101, 3.5, true, "Maha");`, { size: 'sm' });
      const codes = h('div.w04-swapcode', A, B);
      const F = [['int', 'id', '0', '101'], ['double', 'gpa', '0.0', '3.5'], ['boolean', 'active', 'false', 'true'], ['String', 'name', 'null', '"Maha"']];
      const rows = F.map(([t, n, d, v], k) => h('div.w04-drow', { style: `--d:${k * 90}ms` },
        h('span.w04-dt', t), h('span.w04-dn', n),
        h('span.w04-dv', h('span.w04-old', d), h('span.w04-new', v))));
      const obj = h('div.w04-dobj', h('div.w04-doc', 'Student object'), rows);
      const caps = h('div.w04-dcaps',
        h('p.w04-cap', { 'data-step': 0, 'data-until': 0 }, 'Without initialization, fields receive Java default values.'),
        h('p.w04-cap', { 'data-step': 1, 'data-until': 1 }, 'A constructor replaces the defaults with meaningful values.'),
        h('p.w04-cap', { 'data-step': 2 }, 'Good initialization reduces the chance of using an incomplete object.'));
      root.append(h('div.split.w04-defs', codes, h('div.col.w04-dright', obj, caps)));
      return {
        steps: 3,
        go(st) {
          tog(A, 'on', st === 0); tog(B, 'on', st >= 1);
          A.focus(7);
          if (st === 1) B.focus([5, 6, 7, 8, 9, 10, 14]); else B.unfocus();
          tog(obj, 'ctor', st >= 1);
          tog(obj, 'good', st >= 2);
        }
      };
    }
  });

  /* Constructor syntax — anatomy */
  Deck.add({
    id: 'w04-syntax', week: W, station: 'Defaults & syntax', ref: 'W04 p6',
    title: 'Constructor <span class="acc">syntax</span>',
    build(root) {
      const P = [
        { html: hl('public') + ' ' },
        { html: '<span class="t-kw">void</span> ', ghost: true, call: { pos: 'up2', step: 1, html: 'No return type is written' } },
        { html: hl('Student'), call: { pos: 'down', step: 0, html: 'Name = class name' } },
        { html: hl('(int id, String name)'), call: { pos: 'up', step: 2, html: 'Parameters are optional: <code>Student()</code> works too' } },
        { html: hl(' { ... }'), call: { pos: 'down.rt', step: 3, html: 'Body assigns fields and can validate' } },
      ];
      const segs = P.map(p => {
        const el = h('span.w04-seg' + (p.ghost ? '.w04-gslot' : ''), h('span.w04-tok', { html: p.html }));
        if (p.call) { el.appendChild(h('span.w04-co.' + p.call.pos, { html: p.call.html })); el.dataset.cs = p.call.step; }
        return el;
      });
      const hero = h('div.w04-anat', segs);
      const calls = h('div.w04-calls', { 'data-step': 4 },
        h('div.w04-callrow.ok', h('span.w04-mk', '✓'), h('span.w04-cc', { html: hl('Student s = new Student(101, "Maha");') }), h('span.w04-cn', 'called with new')),
        h('div.w04-callrow.bad', h('span.w04-mk', '✗'), h('span.w04-cc', { html: hl('s.Student(101, "Maha");') }), h('span.w04-cn', 'not called like an ordinary method')));
      root.append(h('div.w04-anatwrap', hero, calls));
      return {
        steps: 5,
        go(st) {
          segs.forEach(sg => {
            const cs = sg.dataset.cs != null ? +sg.dataset.cs : -1;
            tog(sg, 'shown', cs >= 0 && st >= cs);
            tog(sg, 'cur', cs === st);
          });
          tog(segs[1], 'open', st >= 1);
        }
      };
    }
  });

  /* =========================================================
     STATION 4 — Constructor demos (traces)
     ========================================================= */
  Deck.add({
    id: 'w04-ex1', week: W, station: 'Constructor demos', ref: 'W04 p7',
    title: 'Example 1 · <span class="acc">no-argument</span> constructor',
    build(root) {
      const o = (id, nm) => [{ id: 'o1', cls: 'Student', fields: [['id', id], ['name', nm]] }];
      const sv = [{ name: 's', type: 'Student', ref: 'o1' }];
      return trace(root, {
        code: `class Student {
  int id;
  String name;
  Student() {
    id = 100;
    name = "New Student";
  }
}
public class Demo {
  public static void main(String[] args) {
    Student s = new Student();
    System.out.println(s.id);
    System.out.println(s.name);
  }
}`,
        frames: [
          { line: 10, heap: o('0', 'null'), cap: '<b>new</b> creates the object and calls <code>Student()</code>.' },
          { line: 4, heap: o('100', 'null'), cap: 'The constructor body runs: <code>id = 100</code>' },
          { line: 5, heap: o('100', '"New Student"'), cap: '… and <code>name = "New Student"</code>.' },
          { line: 10, stack: sv, heap: o('100', '"New Student"'), cap: '<code>s</code> now refers to the initialized object.' },
          { line: 11, stack: sv, heap: o('100', '"New Student"'), out: ['100'] },
          { line: 12, stack: sv, heap: o('100', '"New Student"'), out: ['100', 'New Student'], cap: 'Initial values were assigned <b>before</b> the object was used.' },
        ]
      }, { cols: '1.05fr 1fr', size: 'sm' });
    }
  });

  Deck.add({
    id: 'w04-ex2', week: W, station: 'Constructor demos', ref: 'W04 p8',
    title: 'Example 2 · <span class="acc">parameterized</span> constructor',
    build(root) {
      const o = (id, nm) => [{ id: 'o1', cls: 'Student', fields: [['id', id], ['name', nm]] }];
      const prm = [{ name: 'studentId', type: 'int', val: '2026' }, { name: 'studentName', type: 'String', val: '"Aisha"' }];
      const sv = [{ name: 's', type: 'Student', ref: 'o1' }];
      return trace(root, {
        code: `class Student {
  int id;
  String name;
  Student(int studentId, String studentName) {
    id = studentId;
    name = studentName;
  }
}
public class Demo {
  public static void main(String[] args) {
    Student s = new Student(2026, "Aisha");
    System.out.println(s.id + " - " + s.name);
  }
}`,
        frames: [
          { line: 10, heap: o('0', 'null'), cap: 'The arguments <code>2026</code> and <code>"Aisha"</code> travel to the constructor.' },
          { line: 3, stack: prm, heap: o('0', 'null'), cap: 'They arrive as the parameters <code>studentId</code> and <code>studentName</code>.' },
          { line: 4, stack: prm, heap: o('2026', 'null') },
          { line: 5, stack: prm, heap: o('2026', '"Aisha"') },
          { line: 10, stack: sv, heap: o('2026', '"Aisha"'), cap: '<code>s</code> refers to the object, which keeps the data.' },
          { line: 11, stack: sv, heap: o('2026', '"Aisha"'), out: ['2026 - Aisha'], cap: 'Parameters let each object start with <b>different data</b>.' },
        ]
      }, { cols: '1.15fr 1fr', memCols: '350px 1fr', size: 'sm' });
    }
  });

  Deck.add({
    id: 'w04-ex3', week: W, station: 'Constructor demos', ref: 'W04 p9',
    title: 'Example 3 · constructor using <span class="acc">this</span>',
    build(root) {
      const o = (c, t) => [{ id: 'o1', cls: 'Course', fields: [['code', c], ['title', t]] }];
      const prm = [{ name: 'code', type: 'String', val: '"COMP220"', key: 'pc' }, { name: 'title', type: 'String', val: '"OOP"', key: 'pt' }, { name: 'this', type: 'Course', ref: 'o1', key: 'this' }];
      const sv = [{ name: 'c', type: 'Course', ref: 'o1' }];
      return trace(root, {
        code: `class Course {
  String code;
  String title;
  Course(String code, String title) {
    this.code = code;
    this.title = title;
  }
  void printCourse() {
    System.out.println(code + " - " + title);
  }
}
public class Demo {
  public static void main(String[] args) {
    Course c = new Course("COMP220", "OOP");
    c.printCourse();
  }
}`,
        frames: [
          { line: 13, heap: o('null', 'null'), cap: '<b>new</b> creates a Course object and calls the constructor.' },
          { line: 3, stack: prm, heap: o('null', 'null'), cap: 'Parameters share the field names; <code>this</code> points to the current object.' },
          { line: 4, stack: prm, heap: o('"COMP220"', 'null'), cap: '<code>this.code</code> is the field; <code>code</code> is the parameter.' },
          { line: 5, stack: prm, heap: o('"COMP220"', '"OOP"'), cap: 'Same for <code>this.title = title</code>.' },
          { line: 13, stack: sv, heap: o('"COMP220"', '"OOP"'), cap: '<code>c</code> refers to the initialized Course object.' },
          { line: [14, 8], stack: sv, heap: o('"COMP220"', '"OOP"'), out: ['COMP220 - OOP'] },
        ],
        consoleHeight: 110
      }, { cols: '1.05fr 1fr', size: 'sm' });
    }
  });

  Deck.add({
    id: 'w04-ex5', week: W, station: 'Constructor demos', ref: 'W04 p11',
    title: 'Example 5 · two objects, <span class="acc">one constructor</span>',
    build(root) {
      const o1 = { id: 'o1', cls: 'Lecturer', fields: [['name', '"Dr. Ahmad"'], ['department', '"Computing"']] };
      const o2 = { id: 'o2', cls: 'Lecturer', fields: [['name', '"Dr. Sara"'], ['department', '"Engineering"']] };
      const v1 = { name: 'l1', type: 'Lecturer', ref: 'o1' }, v2 = { name: 'l2', type: 'Lecturer', ref: 'o2' };
      return trace(root, {
        stackLabel: 'Stack',
        code: `class Lecturer {
  String name;
  String department;
  Lecturer(String name, String department) {
    this.name = name;
    this.department = department;
  }
}
public class Demo {
  public static void main(String[] args) {
    Lecturer l1 = new Lecturer("Dr. Ahmad", "Computing");
    Lecturer l2 = new Lecturer("Dr. Sara", "Engineering");
    System.out.println(l1.name + " - " + l1.department);
    System.out.println(l2.name + " - " + l2.department);
  }
}`,
        frames: [
          { line: null, cap: 'One constructor. Watch how many objects it makes.' },
          { line: [10, 3, 4, 5], stack: [v1], heap: [o1], cap: 'First call → a new object with its own state.' },
          { line: [11, 3, 4, 5], stack: [v1, v2], heap: [o1, o2], cap: 'Second call → a <b>separate</b> object.' },
          { line: 12, stack: [v1, v2], heap: [o1, o2], out: ['Dr. Ahmad - Computing'] },
          { line: 13, stack: [v1, v2], heap: [o1, o2], out: ['Dr. Ahmad - Computing', 'Dr. Sara - Engineering'], cap: 'Each call created a separate object with its own initial state.' },
        ]
      }, { cols: '1.22fr 1fr', memCols: '190px 1fr' });
    }
  });

  /* =========================================================
     STATION 5 — Validation (live slider)
     ========================================================= */
  Deck.add({
    id: 'w04-validate', week: W, station: 'Validation', ref: 'W04 p10',
    title: 'A constructor can <span class="acc">validate</span> its input',
    sub: 'Drag the requested capacity. The constructor never stores less than 10.',
    build(root) {
      const cd = UI.code(`class CourseSection {
  int capacity;
  CourseSection(int capacity) {
    if (capacity >= 10) {
      this.capacity = capacity;
    } else {
      this.capacity = 10;
    }
  }
}

CourseSection section = new CourseSection(5);
System.out.println("Capacity = " + section.capacity);`, { size: 'sm' });
      const argM = cd.markText(11, '5');
      argM.classList.add('hot');
      const condM = cd.markText(3, 'capacity >= 10');
      const range = guard(h('input', { type: 'range', min: 1, max: 40, step: 1, value: 5, 'aria-label': 'Requested capacity' }));
      const reqN = h('span.w04-vnum'), stN = h('span.w04-vnum.acc');
      const verdict = h('span.w04-verdict');
      // gauge: requested track (top) and stored track (bottom), 0..40
      const X = n => 24 + n * 13.5;
      const gsvg = s('svg', { viewBox: '0 0 600 190', width: 600, height: 190, class: 'w04-gauge' });
      gsvg.append(
        s('rect', { x: X(0), y: 20, width: X(10) - X(0), height: 120, rx: 10, class: 'w04-gzone' }),
        s('line', { x1: X(0), y1: 50, x2: X(40), y2: 50, class: 'w04-gtrack' }),
        s('line', { x1: X(0), y1: 120, x2: X(40), y2: 120, class: 'w04-gtrack' }),
        s('line', { x1: X(10), y1: 14, x2: X(10), y2: 146, class: 'w04-gmin' }),
        ...[0, 10, 20, 30, 40].map(n => s('text', { x: X(n), y: 180, 'text-anchor': 'middle', class: 'w04-gtick', text: String(n) })));
      const link = s('line', { class: 'w04-glink' });
      const rDot = s('circle', { r: 15, cy: 50, class: 'w04-greq' });
      const sDot = s('circle', { r: 15, cy: 120, class: 'w04-gst' });
      gsvg.append(link, rDot, sDot);
      const con = UI.console(['Capacity = 10'], { shown: 1 });
      const panel = h('div.panel.w04-vpanel',
        h('div.w04-vrow', h('span.w04-vlbl', 'requested'), reqN, range),
        h('div.w04-gwrap', gsvg),
        h('div.w04-vrow', h('span.w04-vlbl', 'stored'), stN),
        verdict,
        con);
      root.append(h('div.w04-vgrid', cd, panel));
      function render(n) {
        n = Math.max(1, Math.min(40, Math.round(n)));
        const stored = n >= 10 ? n : 10;           // exactly the Java constructor (verified for 1..40)
        range.value = n;
        argM.textContent = String(n);
        reqN.textContent = String(n);
        setText(stN, String(stored));
        verdict.innerHTML = n >= 10 ? '<b class="ok">if</b> branch · kept as requested' : '<b class="bad">else</b> branch · raised to the minimum';
        cd.focus(n >= 10 ? [3, 4, 11] : [3, 5, 6, 11]);
        tog(condM, 'hot', true);
        rDot.setAttribute('cx', X(n)); sDot.setAttribute('cx', X(stored));
        link.setAttribute('x1', X(n)); link.setAttribute('y1', 50); link.setAttribute('x2', X(stored)); link.setAttribute('y2', 120);
        con.set(['Capacity = ' + stored]);
        range.style.setProperty('--fill', ((n - 1) / 39 * 100) + '%');
      }
      range.addEventListener('input', () => render(+range.value));
      return { steps: 3, go(st) { render([5, 10, 25][st]); } };
    }
  });

  /* =========================================================
     STATION 6 — Method overloading
     ========================================================= */
  Deck.add({
    id: 'w04-ovl-rules', week: W, station: 'Method overloading', ref: 'W04 p12',
    title: 'Method overloading: <span class="acc">one name</span>, many forms',
    build(root) {
      const RULES = ['Number', 'Type', 'Order', 'Return type alone'];
      const chips = h('div.w04-rchips', RULES.map((r, k) => h('span.w04-rchip', { 'data-k': k }, h('i'), r)));
      const stage = h('div.w04-rstage');
      const cap = h('p.w04-cap.w04-rcap');
      root.append(chips, stage, cap);
      const P = (t, cls) => `<span class="w04-p${cls ? ' ' + cls : ''}">${hl(t)}</span>`;
      const row = (ret, params, o = {}) => {
        const r = h('div.w04-sig' + (o.cls ? '.' + o.cls : ''));
        r.append(h('span.w04-sret' + (o.retDiff ? '.w04-diff' : ''), { html: ret ? hl(ret) : '' }),
          h('span.w04-sname', 'calculateGrade'),
          h('span.w04-spl', { html: '(' + params.map((p, i) => P(p, (o.diff || [])[i])).join(', ') + ')' }),
          h('span.w04-stag', { html: o.tag || '' }));
        return r;
      };
      const views = [
        () => [row('double', ['double exam']), row('void', ['String examName']), row('double', ['double coursework', 'double exam'])],
        () => [row('', ['double exam'], { tag: '1 parameter' }), row('', ['double coursework', 'double exam'], { tag: '2 parameters', diff: ['w04-diff', 'w04-diff'] })],
        () => [row('', ['double exam'], { diff: ['w04-diff'], tag: 'double' }), row('', ['String examName'], { diff: ['w04-diff'], tag: 'String' })],
        () => {
          const a = row('void', ['String examName', 'double exam'], { tag: '<span class="ok">✓ compiles</span>' });
          const b = row('void', ['double exam', 'String examName'], { tag: '<span class="ok">✓ compiles</span>', cls: 'w04-swaprow' });
          const ps = b.querySelectorAll('.w04-p');
          ps[0].style.setProperty('--dx', '17ch'); ps[0].style.setProperty('--dy', '-46px');
          ps[1].style.setProperty('--dx', '-13ch'); ps[1].style.setProperty('--dy', '46px');
          return [a, b];
        },
        () => [row('double', ['double exam'], { retDiff: true }), row('int', ['double exam'], { retDiff: true, cls: 'w04-err', tag: '<span class="bad">✗</span>' }),
          h('div.w04-errmsg', { html: '<span class="bad">error:</span> method calculateGrade(double) is already defined in class GradeTool' })],
        () => {
          const rs = [row('double', ['double exam']), row('void', ['String examName']), row('double', ['double coursework', 'double exam'], { cls: 'w04-pick', tag: '<span class="acc">◀ chosen</span>' })];
          const callEl = h('div.w04-rcall', { html: '<span class="w04-rcc">' + hl('g.calculateGrade(80, 70)') + '</span><span class="w04-rcn">2 arguments → 2 parameters</span>' });
          return [callEl, ...rs];
        },
      ];
      const CAPS = [
        'Several methods, same name, one class: the parameter lists must differ.',
        'They may differ by the <b>number</b> of parameters …',
        '… by the <b>type</b> of parameters …',
        '… or by the <b>order</b> of parameters.',
        'The return type alone <b>cannot</b> distinguish overloaded methods.',
        'Java chooses the version at <b>compile time</b>, from the arguments in the call.',
      ];
      return {
        steps: 6,
        go(st) {
          [...chips.children].forEach((c, k) => { tog(c, 'cur', st === k + 1); tog(c, 'done', st > k + 1 || (st >= 5)); tog(c, 'no', k === 3 && st >= 4); });
          stage.innerHTML = '';
          stage.dataset.v = st;
          views[st]().forEach((el, i) => { el.style.setProperty('--i', i); stage.appendChild(el); });
          cap.innerHTML = CAPS[st];
        }
      };
    }
  });

  Deck.add({
    id: 'w04-resolver', week: W, station: 'Method overloading', ref: 'W04 p14',
    title: 'Example 6 · which <span class="acc">calculateGrade</span>?',
    build(root) {
      const cd = UI.code(`class GradeTool {
  double calculateGrade(double exam) {
    return exam;
  }
  void calculateGrade(String examName) {
    System.out.println(examName);
  }
  double calculateGrade(double coursework, double exam) {
    return coursework * 0.4 + exam * 0.6;
  }
}`, { size: 'sm' });
      const hdr = [cd.markText(1, 'calculateGrade(double exam)'), cd.markText(4, 'calculateGrade(String examName)'), cd.markText(7, 'calculateGrade(double coursework, double exam)')];
      const C = [
        { call: 'g.calculateGrade("OOP");', m: 1, lines: [4, 5, 6], args: ['"OOP"'], params: ['String examName'], how: 'by parameter <b>type</b>: String', res: 'prints <code>OOP</code>' },
        { call: 'System.out.println(g.calculateGrade(78));', short: 'g.calculateGrade(78)', m: 0, lines: [1, 2, 3], args: ['78'], params: ['double exam'], how: 'by parameter <b>type</b>: double', res: 'returns, printed as <code>78.0</code>' },
        { call: 'System.out.println(g.calculateGrade(80, 70));', short: 'g.calculateGrade(80, 70)', m: 2, lines: [7, 8, 9], args: ['80', '70'], params: ['double coursework', 'double exam'], how: 'by <b>number</b> of parameters', res: 'returns <code>74.0</code>' },
      ];
      let sel = -1;
      const btns = C.map((c, k) => guard(h('button.btn.w04-callbtn', { html: hl(c.short || c.call.replace(/;$/, '')), onclick: e => { pick(k); e.currentTarget.blur(); } })));
      /* one fixed panel per call, stacked; a pick only switches which one is shown (no stale content) */
      const calc = () => h('div.w04-calc.on', { html:
        `<span>${hl('coursework * 0.4 + exam * 0.6')}</span><span><span class="w04-eq">= </span>${hl('32.0 + 42.0')}<span class="w04-eq"> = </span><b class="acc">74.0</b></span>` });
      const matches = C.map((c, k) => h('div.panel.w04-match',
        h('div.w04-mrow', h('span.w04-ml', 'arguments'), h('div.w04-args', { html: c.args.map(a => `<span class="w04-ac">${hl(a)}</span>`).join('') })),
        h('div.w04-mrow', h('span.w04-ml', 'parameters'), h('div.w04-pars', { html: c.params.map(p => `<span class="w04-pc">${hl(p)}</span>`).join('') })),
        h('div.w04-how', { html: `<span>${c.how}</span><span class="w04-res">${c.res}</span>` }),
        k === 2 ? calc() : null));
      const con = UI.console(['OOP', '78.0', '74.0']);
      const hint = h('p.w04-hint', 'Pick a call: the matching signature lights up.');
      root.append(h('div.w04-resgrid', h('div.col', { style: { gap: '22px' } }, cd, con),
        h('div.col.w04-resr', h('div.w04-btns', btns), hint, h('div.w04-mstack', matches))));
      function pick(k) {
        sel = k;
        btns.forEach((b, i) => tog(b, 'on', i === k));
        hdr.forEach((m, i) => tog(m, 'hot', k >= 0 && k < 3 && i === C[k].m));
        tog(hint, 'gone', k >= 0);
        matches.forEach((m, i) => { if (i === k) { tog(m, 'on', false); void m.offsetWidth; } tog(m, 'on', i === k); });
        tog(cap, 'w04-off', k >= 0 && k < 3);   // a clicked call on the last step hides the caption it would collide with
        if (k < 0) { cd.unfocus(); con.show(0); return; }
        if (k === 3) { cd.unfocus(); con.show(3, false); return; }
        cd.focus(C[k].lines);
        con.show(k + 1);
      }
      const cap = h('p.w04-cap', { 'data-step': 4 }, 'Same name, different parameter lists: Java picks the version from the arguments.');
      root.appendChild(cap);
      return { steps: 5, go(st) { pick(st - 1); } };
    }
  });

  /* =========================================================
     STATION 7 — Constructor vs method overloading
     ========================================================= */
  Deck.add({
    id: 'w04-vs', week: W, station: 'Ctor vs method', ref: 'W04 p13',
    title: 'Constructor vs <span class="acc">method</span> overloading',
    build(root) {
      const ctorChips = [
        `<span class="w04-kn">${hl('Course')}</span>${hl('(String code)')}`,
        `<span class="w04-kn">${hl('Course')}</span>${hl('(String code, int credits)')}`];
      const mChips = [
        `<span class="w04-kr">${hl('void')}</span> <span class="w04-kn t-fn">order</span>${hl('(String type)')}`,
        `<span class="w04-kr">${hl('void')}</span> <span class="w04-kn t-fn">order</span>${hl('(String type, int cups)')}`];
      const R = [
        ['Name', 'Same class name', 'Same method name'],
        ['When', 'Used during object creation', 'Used after an object/class is available'],
        ['Returns', 'No return type', 'Has a return type or <code>void</code>'],
        ['Called', 'Called through <code>new</code>', 'Called by method invocation'],
        ['Gives', 'Different initialization options', 'Different forms of one operation'],
      ];
      const grid = h('div.w04-vsgrid',
        h('div'),
        h('div.w04-vsh', h('div.w04-vst', 'Constructor overloading'), ctorChips.map(c => h('div.w04-vchip', { html: c }))),
        h('div.w04-vsh', h('div.w04-vst', 'Method overloading'), mChips.map(c => h('div.w04-vchip', { html: c }))),
        R.map((r, k) => [
          h('div.w04-vl', { 'data-step': k + 1, 'data-row': k }, r[0]),
          h('div.w04-vc.l', { 'data-step': k + 1, 'data-row': k, html: r[1] }),
          h('div.w04-vc.r', { 'data-step': k + 1, 'data-row': k, html: r[2] })]));
      root.append(grid);
      return {
        steps: 6,
        go(st) {
          grid.querySelectorAll('[data-row]').forEach(el => tog(el, 'cur', +el.dataset.row === st - 1));
          tog(grid, 'k-name', st === 1);
          tog(grid, 'k-ret', st === 3);
        }
      };
    }
  });

  /* =========================================================
     STATION 8 — Overload examples (constructor + method)
     ========================================================= */
  Deck.add({
    id: 'w04-ctor-ovl', week: W, station: 'Overload examples', ref: 'W04 p15',
    title: 'Example 7 · <span class="acc">constructor</span> overloading',
    build(root) {
      const cls = UI.code(`class Course {
  String code;
  int credits;
  Course(String code) {
    this.code = code;
    credits = 3;
  }
  Course(String code, int credits) {
    this.code = code;
    this.credits = credits;
  }
}`, { size: 'sm' });
      const main = UI.code(`Course c1 = new Course("COMP220");
Course c2 = new Course("COMP310", 4);
System.out.println(c1.code + ": " + c1.credits);
System.out.println(c2.code + ": " + c2.credits);`, { size: 'sm' });
      const h1 = cls.markText(3, 'Course(String code)'), h2 = cls.markText(7, 'Course(String code, int credits)');
      const c1m = main.markText(0, 'new Course("COMP220")'), c2m = main.markText(1, 'new Course("COMP310", 4)');
      const obj = (v, code, cr, tag) => h('div.obj.w04-cobj', h('div.oc', v + ' · Course object'),
        h('div.f', h('span', 'code'), h('span.fv', code)),
        h('div.f', h('span', 'credits'), h('span.fv', cr, tag ? h('span.w04-dtag', tag) : null)));
      const o1 = obj('c1', '"COMP220"', '3', 'default'), o2 = obj('c2', '"COMP310"', '4');
      const con = UI.console(['COMP220: 3', 'COMP310: 4']);
      const caps = h('div.w04-ccaps',
        h('p.w04-cap', { 'data-step': 0, 'data-until': 0 }, 'Two constructors: same class name, different parameter lists.'),
        h('p.w04-cap', { 'data-step': 1, 'data-until': 1 }, 'One argument → this constructor applies a default of 3 credits.'),
        h('p.w04-cap', { 'data-step': 2, 'data-until': 2 }, 'Two arguments → this one accepts an explicit value.'),
        h('p.w04-cap', { 'data-step': 3 }, 'Multiple valid ways to initialize the same kind of object.'));
      root.append(h('div.w04-cgrid',
        h('div.col', { style: { gap: '16px' } }, h('div.panel-h', h('span.dot'), 'class Course'), cls),
        h('div.col', { style: { gap: '16px' } }, h('div.panel-h', h('span.dot'), 'main'), main, h('div.w04-cobjs', o1, o2), con)), caps);
      return {
        steps: 4,
        go(st) {
          tog(h1, 'hot', st === 0 || st === 1); tog(h2, 'hot', st === 0 || st === 2);
          tog(c1m, 'hot', st === 1); tog(c2m, 'hot', st === 2);
          cls.focus([[3, 7], [3, 4, 5, 6], [7, 8, 9, 10], []][st]);
          main.focus([[], [0], [1], [2, 3]][st]);
          tog(o1, 'on', st >= 1); tog(o2, 'on', st >= 2);
          con.show(st >= 3 ? 2 : 0, false);
        }
      };
    }
  });

  Deck.add({
    id: 'w04-coffee', week: W, station: 'Overload examples', ref: 'W04 p16',
    title: 'Example 8 · an overloaded <span class="acc">order()</span>',
    sub: 'A non-university example: the same operation with one or two parameters.',
    build(root) {
      const cls = UI.code(`class CoffeeShop {
  void order(String type) {
    System.out.println(type);
  }
  void order(String type, int cups) {
    System.out.println(cups + " x " + type);
  }
}`, { size: 'sm' });
      const main = UI.code(`CoffeeShop shop = new CoffeeShop();
shop.order("Latte");
shop.order("Espresso", 2);`, { size: 'sm' });
      const m1 = cls.markText(1, 'order(String type)'), m2 = cls.markText(4, 'order(String type, int cups)');
      const k1 = main.markText(1, 'order("Latte")'), k2 = main.markText(2, 'order("Espresso", 2)');
      const CUP = 'M20 34 L140 34 L128 122 Q126 134 114 134 L46 134 Q34 134 32 122 Z';
      function cup() {
        const cid = nid('cup');
        return s('svg', { viewBox: '0 0 176 150', width: 150, height: 128, class: 'w04-cupsvg' },
          s('defs', null, s('clipPath', { id: cid }, s('path', { d: CUP }))),
          s('g', { 'clip-path': `url(#${cid})` }, s('rect', { class: 'w04-liq', x: 0, y: 50, width: 176, height: 100 })),
          s('path', { class: 'w04-cupline', d: CUP }),
          s('path', { class: 'w04-cupline', d: 'M136 56 Q172 56 166 86 Q160 108 128 106' }));
      }
      const g1 = h('div.w04-cgroup', h('div.w04-cups', cup()), h('div.w04-cupl', { html: '<span class="w04-cuc">' + hl('order("Latte")') + '</span><span>1 parameter</span>' }));
      const g2 = h('div.w04-cgroup', h('div.w04-cups', cup(), cup()), h('div.w04-cupl', { html: '<span class="w04-cuc">' + hl('order("Espresso", 2)') + '</span><span>2 parameters</span>' }));
      const con = UI.console(['Latte', '2 x Espresso']);
      root.append(h('div.w04-cgrid', { style: 'grid-template-columns: 790px 1fr' },
        h('div.col', { style: { gap: '16px' } }, h('div.panel-h', h('span.dot'), 'class CoffeeShop'), cls, h('div.panel-h', h('span.dot'), 'main'), main),
        h('div.col', { style: { gap: '28px' } }, h('div.w04-cstage', g1, g2), con)));
      return {
        steps: 3,
        go(st) {
          tog(m1, 'hot', st === 1); tog(k1, 'hot', st === 1);
          tog(m2, 'hot', st === 2); tog(k2, 'hot', st === 2);
          cls.focus([[], [1, 2, 3], [4, 5, 6]][st]);
          main.focus([[], [1], [2]][st]);
          tog(g1, 'on', st >= 1); tog(g2, 'on', st >= 2);
          tog(g1, 'cur', st === 1); tog(g2, 'cur', st === 2);
          con.show(st);
        }
      };
    }
  });

  /* =========================================================
     STATION 9 — static
     ========================================================= */
  Deck.add({
    id: 'w04-static', week: W, station: 'static', ref: 'W04 p17–18',
    title: 'Instance members vs <span class="acc">static</span> members',
    build(root) {
      const O = [['Student A', '111', '"Ahmad"'], ['Student B', '222', '"Sara"'], ['Student C', '333', '"Ali"']];
      const objs = O.map(([l, id, nm], k) => h('div.obj.w04-sobj', { style: `left:${100 + k * 522}px;--d:${k * 110}ms` },
        h('div.oc', l), h('div.f', h('span', 'id'), h('span.fv', id)), h('div.f', h('span', 'name'), h('span.fv', nm))));
      const sbox = h('div.w04-sclass',
        h('div.w04-sch', { html: hl('class Student') }),
        h('div.static-box', h('span', h('span.sl', 'static · one shared class variable'), h('span.sn', { html: '<span class="w04-scn">Student</span>.totalStudents' })), h('span.sv', '3')));
      const svg = s('svg', { viewBox: '0 0 1664 560', width: 1664, height: 560, class: 'w04-ssvg' });
      const links = [310, 832, 1354].map(x => s('path', { d: `M 832 196 C 832 260, ${x} 250, ${x} 316`, class: 'w04-slink', pathLength: 1 }));
      svg.append(...links);
      const lblI = h('div.w04-slbl.inst', h('b', 'Instance fields'), ': each object has its own');
      const lblS = h('div.w04-slbl.stat', h('b', 'static field'), ': shared by all objects');
      const access = h('div.w04-saccess', { html: `accessed as <span class="w04-acode">${hl('ClassName.member')}</span> → <span class="w04-acode">${hl('Student.totalStudents')}</span><span class="w04-smeth">A <b>static method</b> is associated with the class.</span>` });
      const stage = h('div.w04-sstage', svg, sbox, objs, lblI, lblS, access);
      const caps = h('div.w04-scaps',
        h('p.w04-cap', { 'data-step': 3 }, 'Use static when the information or behavior belongs to the class as a whole.'));
      root.append(stage, caps);
      return {
        steps: 4,
        go(st) {
          objs.forEach(o => tog(o, 'on', true));
          tog(lblI, 'on', st >= 0); tog(lblI, 'cur', st === 0);
          tog(sbox, 'on', st >= 1); tog(lblS, 'on', st >= 1); tog(lblS, 'cur', st === 1);
          links.forEach(l => tog(l, 'on', st >= 1));
          tog(access, 'on', st >= 2); tog(sbox, 'hot', st === 2);
          tog(stage, 'final', st >= 3);
        }
      };
    }
  });

  Deck.add({
    id: 'w04-counter', week: W, station: 'static', ref: 'W04 p19',
    title: 'Example 9 · a <span class="acc">static</span> counter',
    build(root) {
      const A = { id: 'oA', cls: 'Student', label: 'Student A', fields: [['id', '111'], ['name', '"Ahmad"']] };
      const B = { id: 'oB', cls: 'Student', label: 'Student B', fields: [['id', '222'], ['name', '"Sara"']] };
      const C = { id: 'oC', cls: 'Student', label: 'Student C', fields: [['id', '333'], ['name', '"Ali"']] };
      const st = v => [{ cls: 'Student', name: 'totalStudents', val: v }];
      return trace(root, {
        code: `class Student {
  static int totalStudents = 0;
  String name;
  int id;
  Student(int id, String name) {
    this.id = id;
    this.name = name;
    totalStudents++;
  }
}
public class Demo {
  public static void main(String[] args) {
    new Student(111, "Ahmad");
    new Student(222, "Sara");
    new Student(333, "Ali");
    System.out.println(Student.totalStudents);
  }
}`,
        heapLabel: 'Class variable · objects',
        frames: [
          { line: 1, statics: st('0'), cap: 'One <code>totalStudents</code> belongs to the class. It starts at 0.' },
          { line: [12, 5, 6], statics: st('0'), heap: [A], cap: 'Student A gets its own id and name.' },
          { line: 7, statics: st('1'), heap: [A], cap: '<code>totalStudents++</code> changes the one shared value.' },
          { line: [13, 5, 6], statics: st('1'), heap: [A, B], cap: 'Student B: separate instance data …' },
          { line: 7, statics: st('2'), heap: [A, B], cap: '… but the same shared counter.' },
          { line: [14, 5, 6], statics: st('2'), heap: [A, B, C], cap: 'Student C is created.' },
          { line: 7, statics: st('3'), heap: [A, B, C], cap: 'Each constructor call incremented the <b>same</b> field.' },
          { line: 15, statics: st('3'), heap: [A, B, C], out: ['3'], cap: 'Accessed as <code>ClassName.member</code>.' },
        ]
      }, { cols: '0.92fr 1.08fr', noStack: true });
    }
  });

  Deck.add({
    id: 'w04-univ', week: W, station: 'static', ref: 'W04 p20',
    title: 'Example 10 · a shared <span class="acc">university</span> name',
    build(root) {
      const o1 = { id: 'o1', cls: 'Student', fields: [['name', '"Aisha"']] };
      const o2 = { id: 'o2', cls: 'Student', fields: [['name', '"Omar"']] };
      const v1 = { name: 's1', type: 'Student', ref: 'o1' }, v2 = { name: 's2', type: 'Student', ref: 'o2' };
      const st = [{ cls: 'Student', name: 'university', val: '"National University"' }];
      return trace(root, {
        stackLabel: 'Stack',
        code: `class Student {
  static String university = "National University";
  String name;
  Student(String name) {
    this.name = name;
  }
  void printInfo() {
    System.out.println(name + " - " + university);
  }
}
public class Demo {
  public static void main(String[] args) {
    Student s1 = new Student("Aisha");
    Student s2 = new Student("Omar");
    s1.printInfo();
    s2.printInfo();
  }
}`,
        frames: [
          { line: 1, statics: st, cap: 'One class-level value for every Student.' },
          { line: 12, statics: st, stack: [v1], heap: [o1], cap: 'Each object stores only its own <code>name</code>.' },
          { line: 13, statics: st, stack: [v1, v2], heap: [o1, o2] },
          { line: [14, 7], statics: st, stack: [v1, v2], heap: [o1, o2], out: ['Aisha - National University'], cap: '<code>s1</code> reads the shared value …' },
          { line: [15, 7], statics: st, stack: [v1, v2], heap: [o1, o2], out: ['Aisha - National University', 'Omar - National University'], cap: '… and <code>s2</code> reads the very same one.' },
        ]
      }, { cols: '1fr 1fr', memCols: '150px 1fr', cls: 'w04-heapcol' });
    }
  });

  /* =========================================================
     STATION 10 — Garbage collection
     ========================================================= */
  Deck.add({
    id: 'w04-gc', week: W, station: 'Garbage collection', ref: 'W04 p21–22',
    title: 'Why <span class="acc">garbage collection</span>?',
    build(root) {
      const cd = UI.code(`Student s1 = new Student("Maha");
Student s2 = new Student("Sara");
Student s3 = new Student("Ali");
s2 = null;
System.gc();`, { size: 'sm' });
      const N = ['"Maha"', '"Sara"', '"Ali"'];
      const tops = [36, 196, 356];
      const vars = N.map((_, k) => h('div.w04-gvar', { style: { top: tops[k] + 'px' } }, h('span.t', 'Student'), h('span.n', 's' + (k + 1)), h('span.dot'), h('span.nul', 'null')));
      const objs = N.map((n, k) => h('div.obj.w04-gobj', { style: { top: (tops[k] - 6) + 'px' } }, h('div.oc', 'Student object'), h('div.f', h('span', 'name'), h('span.fv', n))));
      const still = h('div.w04-still', { style: { top: (tops[1] + 100) + 'px' } }, 'still in memory');
      const ghost = h('div.w04-gcslot', { style: { top: (tops[1] - 6) + 'px' } }, 'memory reclaimed');
      const svg = s('svg', { viewBox: '0 0 960 560', width: 960, height: 560, class: 'w04-gsvg' });
      const aid = nid('ah'); arrowDefs(svg, aid);
      const arrows = tops.map(t => s('path', { d: `M 263 ${t + 45} L 537 ${t + 45}`, class: 'w04-path on', pathLength: 1, 'marker-end': `url(#${aid})` }));
      const cut = s('g', { class: 'w04-cutx', transform: `translate(400 ${tops[1] + 45})` }, s('circle', { r: 22 }), s('path', { d: 'M -9 -9 L 9 9 M 9 -9 L -9 9' }));
      svg.append(...arrows, cut);
      const jvm = h('div.w04-jvm', h('span.w04-jt', 'JVM'), h('span.w04-js'));
      const mem = h('div.w04-gmem', svg, vars, objs, ghost, still, jvm);
      const caps = [
        'Objects are created in memory while the program runs.',
        'Some objects are no longer needed: no live reference → <b>eligible</b> for garbage collection.',
        '<code>System.gc()</code> only <b>asks</b>. The JVM is not required to collect immediately.',
        'The JVM controls the timing and reclaims the memory. The programmer does not free ordinary objects manually.',
      ].map((c, k) => h('p.w04-cap', { 'data-step': k, 'data-until': k, html: c }));
      root.append(h('div.w04-ggrid', h('div.col', { style: { gap: '22px' } }, cd, h('div.w04-gnote', { 'data-step': 3 }, h('span.w04-clock'), 'later · whenever the JVM decides')), mem), h('div.w04-gcaps', caps));
      return {
        steps: 4,
        go(st) {
          cd.focus([[0, 1, 2], [3], [4], []][st]);
          const dead = st >= 1;
          tog(vars[1], 'isnull', dead);
          tog(arrows[1], 'on', !dead); tog(arrows[1], 'w04-cutting', dead);
          tog(cut, 'on', dead);
          tog(objs[1], 'eligible', dead && st < 3);
          tog(still, 'on', st === 1 || st === 2);
          tog(objs[1], 'w04-gone', st >= 3);
          tog(ghost, 'on', st >= 3);
          tog(jvm, 'asked', st === 2); tog(jvm, 'run', st >= 3);
          jvm.querySelector('.w04-js').textContent = st === 2 ? 'asked to consider running GC' : st >= 3 ? 'collected, when it decided to' : 'decides when to collect';
        }
      };
    }
  });

  Deck.add({
    id: 'w04-ex11', week: W, station: 'Garbage collection', ref: 'W04 p23',
    title: 'Example 11 · an object becomes <span class="acc">unreachable</span>',
    build(root) {
      const o = el => [{ id: 'o1', cls: 'Student', fields: [['name', '"Maha"']], eligible: el }];
      return trace(root, {
        size: 'sm',
        code: `class Student {
  String name;
  Student(String name) {
    this.name = name;
  }
}
public class Demo {
  public static void main(String[] args) {
    Student s = new Student("Maha");
    System.out.println(s.name);
    s = null;
  }
}`,
        frames: [
          { line: 8, stack: [{ name: 's', type: 'Student', ref: 'o1' }], heap: o(false), cap: 'A live reference: <code>s</code> points to the object.' },
          { line: 9, stack: [{ name: 's', type: 'Student', ref: 'o1' }], heap: o(false), out: ['Maha'] },
          { line: 10, stack: [{ name: 's', type: 'Student', nul: true }], heap: o(true), out: ['Maha'], cap: 'After <code>s = null</code>, the object may become eligible if no other reference points to it.' },
          { line: 10, stack: [{ name: 's', type: 'Student', nul: true }], heap: o(true), out: ['Maha'], cap: 'Eligible does <b>not</b> mean collected immediately.' },
        ]
      }, { cols: '1.05fr 1fr' });
    }
  });

  /* =========================================================
     STATION 11 — finalize()
     ========================================================= */
  Deck.add({
    id: 'w04-finalize', week: W, station: 'finalize()', ref: 'W04 p24',
    title: 'What was <span class="acc">finalize()</span>?',
    build(root) {
      const G = {
        code: '<text x="20" y="29" text-anchor="middle" class="w04-gtx">f()</text>',
        last: '<path d="M12 8 H28 M12 32 H28 M14 8 C14 18 26 22 26 32 M26 8 C26 18 14 22 14 32"/>',
        clock: '<circle cx="20" cy="20" r="13"/><path d="M20 20 L20 11 M20 20 L27 24"/>',
        never: '<circle cx="20" cy="20" r="13"/><path d="M11 29 L29 11"/>',
        warn: '<path d="M20 7 L34 32 H6 Z"/><path d="M20 16 V24 M20 28 V28.5"/>',
        remove: '<rect x="9" y="9" width="22" height="22" rx="4"/><path d="M15 15 L25 25 M25 15 L15 25"/>',
      };
      const N = [
        { g: 'code', t: 'Could be overridden', d: 'might be called before an object was reclaimed' },
        { g: 'last', t: 'Last-chance cleanup', d: 'its intended purpose' },
        { g: 'clock', t: 'Unpredictable timing', d: '', cls: 'unsure' },
        { g: 'never', t: 'Might never run', d: 'before program termination', cls: 'unsure' },
        { g: 'warn', t: 'Deprecated', d: 'reliability, performance and security concerns', cls: 'bad' },
        { g: 'remove', t: 'Later: deprecated for removal', d: '', cls: 'bad' },
      ];
      const X = k => 170 + k * 264;
      const svg = s('svg', { viewBox: '0 0 1664 520', width: 1664, height: 520, class: 'w04-fsvg' });
      svg.append(s('line', { x1: X(0), y1: 260, x2: X(5), y2: 260, class: 'w04-fbase' }));
      const prog = s('line', { x1: X(0), y1: 260, x2: X(5), y2: 260, class: 'w04-fprog', pathLength: 1 });
      svg.append(prog);
      const nodes = N.map((n, k) => {
        const g = s('g', { class: 'w04-fnode ' + (n.cls || ''), transform: `translate(${X(k)} 260)` });
        g.append(s('circle', { r: 46, class: 'w04-fc' }));
        const gl = s('g', { transform: 'translate(-20 -20)', class: 'w04-fg' }); gl.innerHTML = G[n.g];
        g.append(gl);
        svg.append(g);
        return g;
      });
      const labels = N.map((n, k) => h('div.w04-flbl' + (k % 2 ? '.dn' : '.up') + (n.cls ? '.' + n.cls : ''), { style: { left: X(k) + 'px' }, 'data-step': k },
        h('div.w04-ft', n.t), n.d ? h('div.w04-fd', { html: n.d }) : null));
      const ribbon = h('div.w04-ribbon', { 'data-step': 6 }, 'A ', h('b', 'legacy concept'), ', not a recommended modern technique.');
      root.append(h('div.w04-fstage', svg, labels), ribbon);
      return {
        steps: 7,
        go(st) {
          nodes.forEach((g, k) => { tog(g, 'on', st >= k); tog(g, 'cur', st === k); });
          labels.forEach((l, k) => tog(l, 'cur', st === k));
          prog.style.strokeDashoffset = String(1 - Math.min(st, 5) / 5);
        }
      };
    }
  });

  Deck.add({
    id: 'w04-ex12', week: W, station: 'finalize()', ref: 'W04 p25',
    title: 'Example 12 · what is <span class="acc">guaranteed</span>?',
    build(root) {
      const o = el => [{ id: 'o1', cls: 'LegacyStudent', fields: [['name', '"Ali"']], eligible: el }];
      const t = trace(root, {
        code: `class LegacyStudent {
  String name;
  LegacyStudent(String name) {
    this.name = name;
  }
  @Override
  protected void finalize() throws Throwable {
    System.out.println("finalize called for " + name);
  }
}
public class Demo {
  public static void main(String[] args) {
    LegacyStudent s = new LegacyStudent("Ali");
    s = null;
    System.out.println("Object is now unreachable");
  }
}`,
        consoleHeight: 110,
        frames: [
          { line: 12, stack: [{ name: 's', type: 'LegacyStudent', ref: 'o1' }], heap: o(false), cap: 'A legacy class that overrides <code>finalize()</code>.' },
          { line: 13, stack: [{ name: 's', type: 'LegacyStudent', nul: true }], heap: o(true), cap: 'The object is now unreachable.' },
          { line: 14, stack: [{ name: 's', type: 'LegacyStudent', nul: true }], heap: o(true), out: ['Object is now unreachable'], cap: 'The ordinary print statement is <b>guaranteed</b>.' },
          { line: [5, 6, 7], stack: [{ name: 's', type: 'LegacyStudent', nul: true }], heap: o(true), out: ['Object is now unreachable'], cap: 'A <code>finalize()</code> message must not be presented as guaranteed output.' },
        ]
      }, { cols: '1.18fr 1fr', memCols: '230px 1fr' });
      const ghost = h('div.w04-ghost', { 'data-step': 3 }, h('span.w04-gline', 'finalize called for Ali'), h('span.w04-gtag', 'NOT guaranteed: might never appear'));
      t.console.after(ghost);
      return t;
    }
  });

  /* =========================================================
     STATION 12 — Summary
     ========================================================= */
  Deck.add({
    id: 'w04-summary', week: W, station: 'Summary', ref: 'W04 p26',
    title: 'Week 04 in <span class="acc">six ideas</span>',
    build(root) {
      const S = [
        ['Constructors', "Establish an object's initial state and run during object creation."],
        ['Constructor overloading', 'Provides multiple valid ways to initialize objects.'],
        ['Method overloading', 'One method name with different parameter lists.'],
        ['static', 'Members belong to the class and can be shared across objects.'],
        ['Garbage collection', 'Automatically reclaims memory from unreachable objects.'],
        ['finalize()', 'A legacy, deprecated concept that should not be relied upon.'],
      ];
      const GL = [
        '<rect x="22" y="26" width="76" height="68" rx="12"/><path d="M36 50 H84 M36 70 H70"/>',
        '<path d="M20 60 H50 M50 60 L96 34 M50 60 L96 86"/><circle cx="20" cy="60" r="6"/><rect x="96" y="24" width="8" height="20" rx="3"/><rect x="96" y="76" width="8" height="20" rx="3"/>',
        '<path d="M14 60 H46"/><text x="60" y="40" class="w04-sgt">( a )</text><text x="60" y="94" class="w04-sgt">( a, b )</text><path d="M46 60 L56 34 M46 60 L56 86"/>',
        '<rect x="38" y="12" width="44" height="28" rx="8"/><rect x="10" y="80" width="28" height="26" rx="6"/><rect x="46" y="80" width="28" height="26" rx="6"/><rect x="82" y="80" width="28" height="26" rx="6"/><path d="M60 40 V60 M24 80 V60 H96 V80 M60 60 V80"/>',
        '<circle cx="22" cy="60" r="10"/><path d="M32 60 H52 M68 60 H82"/><path d="M54 52 L66 68 M66 52 L54 68" class="w04-sx"/><rect x="84" y="40" width="28" height="40" rx="8" stroke-dasharray="6 6"/>',
        '<circle cx="60" cy="60" r="34"/><path d="M60 60 V36 M60 60 L78 70"/><path d="M28 92 L92 28" class="w04-sx"/>',
      ];
      const X = k => 115 + k * 286;
      const line = s('svg', { viewBox: '0 0 1664 120', width: 1664, height: 120, class: 'w04-sumline' });
      line.append(s('line', { x1: X(0), y1: 40, x2: X(5), y2: 40, class: 'w04-fbase' }));
      const prog = s('line', { x1: X(0), y1: 40, x2: X(5), y2: 40, class: 'w04-fprog', pathLength: 1 });
      line.append(prog);
      const dots = S.map((_, k) => { const c = s('circle', { cx: X(k), cy: 40, r: 16, class: 'w04-sdot' }); line.append(c); return c; });
      const names = S.map((x, k) => h('div.w04-sumname', { style: { left: X(k) + 'px' } }, x[0]));
      const big = h('div.w04-sbig');
      const cards = S.map((x, k) => {
        const g = s('svg', { viewBox: '0 0 120 120', width: 200, height: 200, class: 'w04-sglyph' }); g.innerHTML = GL[k];
        return h('div.w04-scard', g, h('div', h('div.w04-sk', x[0]), h('div.w04-st', x[1])));
      });
      big.append(...cards);
      root.append(h('div.w04-sumwrap', h('div.w04-sumtop', line, names), big));
      return {
        steps: 6,
        go(st) {
          dots.forEach((d, k) => { tog(d, 'on', k <= st); tog(d, 'cur', k === st); });
          names.forEach((n, k) => { tog(n, 'on', k <= st); tog(n, 'cur', k === st); });
          cards.forEach((c, k) => tog(c, 'on', k === st));
          prog.style.strokeDashoffset = String(1 - st / 5);
        }
      };
    }
  });
})();
