/* =========================================================
   Week 02 · Programming Concepts (gold line)
   Every program shown here lives in PROGRAMS / SRC below and was
   compiled and run with the JDK (see .verify/W02/verify.log).
   ========================================================= */
(function () {
  'use strict';

  /* ---------- verified sources (single source of truth) ---------- */
  const SRC = {
    variables: () => `public class VariablesExample {
    public static void main(String[] args) {
        String studentName = "Ali";
        int age = 19;
        double gpa = 3.45;
        age = 20;
        System.out.println("Name: " + studentName);
        System.out.println("Age: " + age);
        System.out.println("GPA: " + gpa);
    }
}`,
    dataTypes: () => `public class DataTypesExample {
    public static void main(String[] args) {
        int age = 35;
        long population = 5000000L;
        float price = 9.99F;
        double salary = 5500.75;
        char grade = 'A';
        boolean passed = true;
        System.out.println(age);
        System.out.println(population);
        System.out.println(price);
        System.out.println(salary);
        System.out.println(grade);
        System.out.println(passed);
    }
}`,
    output: () => `public class OutputExample {
    public static void main(String[] args) {
        System.out.println("Hello Java");
        System.out.print("OOP ");
        System.out.print("Course");
    }
}`,
    expr: (x, y) => `public class ExpressionCheck {
    public static void main(String[] args) {
        int x = ${x};
        int y = ${y};
        System.out.println(x + 10);
        System.out.println(x <= 12);
        System.out.println((y > 3) && (y < 10));
        x = x + 10;
        System.out.println(x);
    }
}`,
    arithmetic: (a = 17, b = 5) => `public class ArithmeticExample {
    public static void main(String[] args) {
        int a = ${a};
        int b = ${b};
        System.out.println("a + b = " + (a + b));
        System.out.println("a - b = " + (a - b));
        System.out.println("a * b = " + (a * b));
        System.out.println("a / b = " + (a / b));
        System.out.println("a % b = " + (a % b));
    }
}`,
    unary: () => `public class UnaryExample {
    public static void main(String[] args) {
        int x = 5;
        System.out.println("x = " + x);
        System.out.println("++x = " + (++x));
        System.out.println("x++ = " + (x++));
        System.out.println("x = " + x);
        System.out.println("--x = " + (--x));
    }
}`,
    relational: (x = 10, y = 20) => `public class RelationalExample {
    public static void main(String[] args) {
        int x = ${x};
        int y = ${y};
        System.out.println(x == y);
        System.out.println(x != y);
        System.out.println(x < y);
        System.out.println(x >= y);
    }
}`,
    logical: (age = 22, hasID = true) => `public class LogicalExample {
    public static void main(String[] args) {
        int age = ${age};
        boolean hasID = ${hasID};
        boolean allowed = age >= 18 && hasID;
        boolean specialCase = age < 18 || !hasID;
        System.out.println("Allowed: " + allowed);
        System.out.println("Special case: " + specialCase);
    }
}`,
    assignment: () => `public class AssignmentExample {
    public static void main(String[] args) {
        int x = 10;
        x += 5;
        System.out.println("After += 5: " + x);
        x -= 3;
        System.out.println("After -= 3: " + x);
        x *= 2;
        System.out.println("After *= 2: " + x);
        x /= 4;
        System.out.println("After /= 4: " + x);
    }
}`,
    ternary: (mark = 72) => `public class TernaryExample {
    public static void main(String[] args) {
        int mark = ${mark};
        String result =
            mark >= 50 ? "Pass" : "Fail";
        System.out.println("Result: " + result);
    }
}`,
    bitwise: () => `public class BitwiseExample {
    public static void main(String[] args) {
        int a = 6;
        int b = 3;
        System.out.println("a & b = " + (a & b));
        System.out.println("a | b = " + (a | b));
        System.out.println("a ^ b = " + (a ^ b));
        System.out.println("a << 1 = " + (a << 1));
        System.out.println("a >> 1 = " + (a >> 1));
    }
}`,
    bits: () => `public class BitsCheck {
    public static void main(String[] args) {
        int a = 6;
        int b = 3;
        System.out.println(Integer.toBinaryString(a));
        System.out.println(Integer.toBinaryString(b));
        System.out.println(Integer.toBinaryString(a & b));
        System.out.println(Integer.toBinaryString(a | b));
        System.out.println(Integer.toBinaryString(a ^ b));
        System.out.println(Integer.toBinaryString(a << 1));
        System.out.println(Integer.toBinaryString(a >> 1));
    }
}`,
    ifTemp: (t = 35) => `public class IfExample {
    public static void main(String[] args) {
        int temperature = ${t};
        if (temperature > 30) {
            System.out.println("It is a hot day.");
        }
        System.out.println("Program finished.");
    }
}`,
    ifElse: (mark = 47) => `public class IfElseExample {
    public static void main(String[] args) {
        int mark = ${mark};
        if (mark >= 50) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}`,
    grade: (mark = 84) => `public class GradeExample {
    public static void main(String[] args) {
        int mark = ${mark};
        if (mark >= 90) {
            System.out.println("Grade A");
        } else if (mark >= 80) {
            System.out.println("Grade B");
        } else if (mark >= 70) {
            System.out.println("Grade C");
        } else {
            System.out.println("Grade D/F");
        }
    }
}`,
    /* withBreak=false removes the three break; lines (fall-through demo) */
    switchDay: (day = 3, withBreak = true) => `public class SwitchExample {
    public static void main(String[] args) {
        int day = ${day};
        switch (day) {
            case 1:
                System.out.println("Sunday");
${withBreak ? '                break;\n' : ''}            case 2:
                System.out.println("Monday");
${withBreak ? '                break;\n' : ''}            case 3:
                System.out.println("Tuesday");
${withBreak ? '                break;\n' : ''}            default:
                System.out.println("Invalid day");
        }
    }
}`,
    whileLoop: () => `public class WhileExample {
    public static void main(String[] args) {
        int count = 1;
        while (count <= 5) {
            System.out.println("Count = " + count);
            count++;
        }
    }
}`,
    doWhile: () => `public class DoWhileExample {
    public static void main(String[] args) {
        int number = 5;
        do {
            System.out.println("Number = " + number);
            number++;
        } while (number < 3);
    }
}`,
    forLoop: () => `public class ForExample {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("i = " + i);
        }
    }
}`,
    nested: () => `public class NestedLoopExample {
    public static void main(String[] args) {
        for (int row = 1; row <= 3; row++) {
            for (int col = 1; col <= 3; col++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,
    breakEx: () => `public class BreakExample {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i == 6) {
                break;
            }
            System.out.print(i + " ");
        }
    }
}`,
    continueEx: () => `public class ContinueExample {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i == 3) {
                continue;
            }
            System.out.print(i + " ");
        }
    }
}`,
    returnEx: () => `public class ReturnExample {
    static void checkAge(int age) {
        if (age < 0) {
            System.out.println("Invalid age");
            return;
        }
        System.out.println("Age = " + age);
    }
    public static void main(String[] args) {
        checkAge(-2);
        checkAge(20);
    }
}`,
    arrayEx: () => `public class ArrayExample {
    public static void main(String[] args) {
        int[] marks = {90, 85, 78, 92};
        System.out.println("First = " + marks[0]);
        System.out.println("Third = " + marks[2]);
        System.out.println("Length = " + marks.length);
    }
}`,
    arrayCreate: () => `public class ArrayCreateCheck {
    public static void main(String[] args) {
        int[] marks;
        marks = new int[5];
        System.out.println(marks.length);
    }
}`,
    modify: () => `public class ModifyArrayExample {
    public static void main(String[] args) {
        int[] values = {10, 20, 30};
        values[1] = 25;
        System.out.println(values[0]);
        System.out.println(values[1]);
        System.out.println(values[2]);
    }
}`,
    arrayLoop: () => `public class ArrayLoopExample {
    public static void main(String[] args) {
        int[] marks = {90, 85, 78, 92};
        for (int i = 0; i < marks.length; i++) {
            System.out.println(
                "marks[" + i + "] = " + marks[i]);
        }
    }
}`,
    forEach: () => `public class ForEachExample {
    public static void main(String[] args) {
        String[] languages =
            {"Java", "Python", "C++"};
        for (String language : languages) {
            System.out.println(language);
        }
    }
}`,
    matrix: () => `public class MatrixExample {
    public static void main(String[] args) {
        int[][] matrix = {
            {1, 2, 3},
            {4, 5, 6}
        };
        for (int row = 0; row < matrix.length; row++) {
            for (int col = 0; col < matrix[row].length; col++) {
                System.out.print(matrix[row][col] + " ");
            }
            System.out.println();
        }
    }
}`,
    highest: () => `public class HighestMark {
    public static void main(String[] args) {
        int[] marks = {72, 88, 91, 65, 84};
        int highest = marks[0];
        for (int mark : marks) {
            if (mark > highest) {
                highest = mark;
            }
        }
        System.out.println(
            "Highest mark = " + highest);
    }
}`,
    passFail: () => `public class PassFailCounter {
    public static void main(String[] args) {
        int[] marks = {45, 67, 81, 39, 50};
        int pass = 0;
        int fail = 0;
        for (int mark : marks) {
            if (mark >= 50) {
                pass++;
            } else {
                fail++;
            }
        }
        System.out.println("Pass = " + pass);
        System.out.println("Fail = " + fail);
    }
}`,
    average: () => `public class AverageExample {
    public static void main(String[] args) {
        int[] marks = {80, 90, 70, 100};
        int sum = 0;
        for (int mark : marks) {
            sum += mark;
        }
        double average =
            (double) sum / marks.length;
        System.out.println("Sum = " + sum);
        System.out.println("Average = " + average);
    }
}`,
    castCheck: () => `public class CastCheck {
    public static void main(String[] args) {
        int sum = 340;
        System.out.println((double) sum);
        System.out.println((double) sum / 4);
    }
}`
  };

  /* ---------- live-control maths with Java semantics (int only) ---------- */
  const J = {
    expr: (x, y) => [String(x + 10), String(x <= 12), String((y > 3) && (y < 10)), String(x + 10)],
    arithmetic: (a, b) => [`a + b = ${a + b}`, `a - b = ${a - b}`, `a * b = ${a * b}`, `a / b = ${Math.trunc(a / b)}`, `a % b = ${a % b}`],
    relational: (x, y) => [String(x === y), String(x !== y), String(x < y), String(x >= y)],
    logical: (age, hasID) => [`Allowed: ${age >= 18 && hasID}`, `Special case: ${age < 18 || !hasID}`],
    ternary: (mark) => [`Result: ${mark >= 50 ? 'Pass' : 'Fail'}`],
    ifTemp: (t) => (t > 30 ? ['It is a hot day.'] : []).concat(['Program finished.']),
    ifElse: (mark) => [mark >= 50 ? 'Pass' : 'Fail'],
    grade: (mark) => [mark >= 90 ? 'Grade A' : mark >= 80 ? 'Grade B' : mark >= 70 ? 'Grade C' : 'Grade D/F'],
    gradeBranch: (mark) => (mark >= 90 ? 0 : mark >= 80 ? 1 : mark >= 70 ? 2 : 3),
    switchDay: (day, withBreak) => {
      const labels = ['Sunday', 'Monday', 'Tuesday', 'Invalid day'];
      const start = day >= 1 && day <= 3 ? day - 1 : 3;
      return withBreak ? [labels[start]] : labels.slice(start);
    }
  };

  /* expected stdout of every fixed program (from the lecture, confirmed by java) */
  const OUT = {
    variables: ['Name: Ali', 'Age: 20', 'GPA: 3.45'],
    dataTypes: ['35', '5000000', '9.99', '5500.75', 'A', 'true'],
    output: ['Hello Java', 'OOP Course'],
    arithmetic: ['a + b = 22', 'a - b = 12', 'a * b = 85', 'a / b = 3', 'a % b = 2'],
    unary: ['x = 5', '++x = 6', 'x++ = 6', 'x = 7', '--x = 6'],
    relational: ['false', 'true', 'true', 'false'],
    logical: ['Allowed: true', 'Special case: false'],
    assignment: ['After += 5: 15', 'After -= 3: 12', 'After *= 2: 24', 'After /= 4: 6'],
    ternary: ['Result: Pass'],
    bitwise: ['a & b = 2', 'a | b = 7', 'a ^ b = 5', 'a << 1 = 12', 'a >> 1 = 3'],
    bits: ['110', '11', '10', '111', '101', '1100', '11'],
    ifTemp: ['It is a hot day.', 'Program finished.'],
    ifElse: ['Fail'],
    grade: ['Grade B'],
    switchDay: ['Tuesday'],
    whileLoop: ['Count = 1', 'Count = 2', 'Count = 3', 'Count = 4', 'Count = 5'],
    doWhile: ['Number = 5'],
    forLoop: ['i = 1', 'i = 2', 'i = 3', 'i = 4', 'i = 5'],
    nested: ['* * * ', '* * * ', '* * * '],
    breakEx: ['1 2 3 4 5 '],
    continueEx: ['1 2 4 5 '],
    returnEx: ['Invalid age', 'Age = 20'],
    arrayEx: ['First = 90', 'Third = 78', 'Length = 4'],
    arrayCreate: ['5'],
    modify: ['10', '25', '30'],
    arrayLoop: ['marks[0] = 90', 'marks[1] = 85', 'marks[2] = 78', 'marks[3] = 92'],
    forEach: ['Java', 'Python', 'C++'],
    matrix: ['1 2 3 ', '4 5 6 '],
    highest: ['Highest mark = 91'],
    passFail: ['Pass = 3', 'Fail = 2'],
    average: ['Sum = 340', 'Average = 85.0'],
    castCheck: ['340.0', '85.0'],
    expr: ['15', 'true', 'true', '15']
  };

  if (typeof module === 'object' && module.exports) { module.exports = { SRC, J, OUT }; return; }

  /* =========================================================
     helpers
     ========================================================= */
  const { h, s } = UI;
  const W = 'W02';
  const RM = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const stop = e => e.stopPropagation();
  /* dragging a control on a touch screen must not reach the stage's swipe-to-advance handler */
  const noSwipe = el => { el.addEventListener('touchstart', stop, { passive: true }); el.addEventListener('touchend', stop); };
  const ease = p => 1 - Math.pow(1 - p, 3);
  const cls = (el, c, on) => { if (el) el.classList.toggle(c, !!on); return el; };

  /* timers + rAF owned by one slide; cleared at the top of every go() */
  function Sched() {
    let ids = [], rafs = new Set();
    const api = {
      clear() { ids.forEach(clearTimeout); ids = []; rafs.forEach(cancelAnimationFrame); rafs.clear(); },
      instant: false,
      at(ms, fn) { if (api.instant || RM() || ms <= 0) fn(); else ids.push(setTimeout(fn, ms)); },
      seq(list) { let t = 0; list.forEach(([d, fn]) => { t += d; api.at(t, fn); }); return t; },
      /* run fn with every timer collapsed to "now" (final state, no motion) */
      now(fn) { const was = api.instant; api.instant = true; try { fn(); } finally { api.instant = was; } },
      tween(ms, fn, done) {
        if (api.instant || RM() || ms <= 0) { fn(1); if (done) done(); return; }
        const t0 = performance.now();
        const tick = now => { const p = Math.min(1, (now - t0) / ms); fn(ease(p)); if (p < 1) { const r = requestAnimationFrame(tick); rafs.add(r); } else if (done) done(); };
        rafs.add(requestAnimationFrame(tick));
      }
    };
    return api;
  }
  /* move an SVG circle along a path */
  function along(S, dot, path, ms, done) {
    const L = path.getTotalLength();
    S.tween(ms, p => { const pt = path.getPointAtLength(L * p); dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); }, done);
  }
  /* walk a token through a list of {p: path, then(), pause} segments */
  function route(S, dot, segs, ms, done) {
    let i = 0;
    const next = () => {
      if (i >= segs.length) { if (done) done(); return; }
      const sg = segs[i++];
      if (sg.p) cls(sg.p, 'lit', true);
      const after = () => { if (sg.then) sg.then(); S.at(sg.pause || 0, next); };
      if (sg.p) along(S, dot, sg.p, sg.ms || ms, after); else after();
    };
    next();
  }
  /* small flowchart kit (fixed viewBox, 1 unit = 1 stage px at full size) */
  function Flow(svg) {
    const k = {
      path(d, c) { const p = s('path', { d, class: 'fp ' + (c || '') }); svg.insertBefore(p, svg.firstChild); return p; },
      pill(x, y, w, hh, text, c) { const g = s('g', { class: 'nd pill ' + (c || '') }, s('rect', { x: x - w / 2, y: y - hh / 2, width: w, height: hh, rx: hh / 2 }), s('text', { x, y: y + 11, 'text-anchor': 'middle', text })); svg.appendChild(g); g.t = g.lastChild; return g; },
      box(x, y, w, hh, text, c) { const g = s('g', { class: 'nd box ' + (c || '') }, s('rect', { x: x - w / 2, y: y - hh / 2, width: w, height: hh, rx: 16 }), s('text', { x, y: y + 11, 'text-anchor': 'middle', text })); svg.appendChild(g); g.t = g.lastChild; return g; },
      diamond(x, y, w, hh, text, c) { const g = s('g', { class: 'nd dia ' + (c || '') }, s('polygon', { points: `${x},${y - hh / 2} ${x + w / 2},${y} ${x},${y + hh / 2} ${x - w / 2},${y}` }), s('text', { x, y: y + 11, 'text-anchor': 'middle', text })); svg.appendChild(g); g.t = g.lastChild; return g; },
      label(x, y, text, c, anchor) { const t = s('text', { x, y, class: 'fl ' + (c || ''), 'text-anchor': anchor || 'start', text }); svg.appendChild(t); return t; },
      dot() { const d = s('circle', { r: 15, class: 'tok' }); svg.appendChild(d); return d; },
      reset() { svg.querySelectorAll('.lit,.pass,.fail').forEach(e => e.classList.remove('lit', 'pass', 'fail')); }
    };
    return k;
  }
  function placeAt(dot, path, frac) { const L = path.getTotalLength(); const pt = path.getPointAtLength(L * (frac == null ? 1 : frac)); dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); }

  /* tick / cross drawn as SVG (the bundled fonts do not carry these glyphs) */
  const ICON = { ok: 'M5 12.5l4.5 4.5L19 7.5', no: 'M6.5 6.5l11 11M17.5 6.5l-11 11', ret: 'M19 5v7a3 3 0 0 1-3 3H6M10 11l-4 4 4 4' };
  const icon = (k, size, c) => s('svg', { viewBox: '0 0 24 24', width: size, height: size, class: 'w02-ico ' + (c || k) }, s('path', { d: ICON[k] }));

  /* output console we fully control: lines that changed are shown as new */
  function Term(rows, extra) {
    const el = h('div.console.w02-term' + (extra ? '.' + extra : ''));
    if (rows) el.style.minHeight = (84 + rows * 37.5) + 'px';
    el.render = (arr) => {
      const have = [...el.querySelectorAll('.o')];
      arr.forEach((t, i) => {
        let r = have[i];
        if (!r) { r = h('span.o.new', { text: t }); el.appendChild(r); requestAnimationFrame(() => requestAnimationFrame(() => r.classList.add('on'))); return; }
        r.classList.add('on');
        if (r.textContent !== t) { r.textContent = t; r.classList.add('new'); } else r.classList.remove('new');
      });
      have.slice(arr.length).forEach(r => r.remove());
    };
    return el;
  }

  function slider({ label, min, max, value, width, onInput, suffix }) {
    const val = h('span.w02-sl-val', String(value));
    const inp = h('input', { type: 'range', min, max, step: 1, value, 'aria-label': label.replace(/<[^>]+>/g, '') });
    inp.style.width = (width || 420) + 'px';
    inp.addEventListener('input', () => { val.textContent = inp.value + (suffix || ''); onInput(+inp.value); });
    const el = h('label.w02-slider', h('span.w02-sl-lab', { html: label }), inp, val);
    el.addEventListener('click', stop); el.addEventListener('pointerdown', stop); noSwipe(el);
    el.set = v => { inp.value = v; val.textContent = v + (suffix || ''); };
    return el;
  }
  function seg(opts, onPick, extra) {
    const el = h('div.seg.w02-seg' + (extra ? '.' + extra : ''));
    const btns = opts.map(o => { const b = h('button.btn', { html: o.html, onclick: e => { stop(e); if (e.detail) e.currentTarget.blur(); onPick(o.v); } }); el.appendChild(b); return b; });
    el.set = v => btns.forEach((b, i) => b.classList.toggle('on', opts[i].v === v));
    el.addEventListener('pointerdown', stop); noSwipe(el);
    return el;
  }
  function stepper(label, min, max, value, onChange) {
    let v = value;
    const num = h('span.w02-step-num', String(v));
    const mk = (d, t) => h('button.btn.icon', { 'aria-label': (d > 0 ? 'increase ' : 'decrease ') + label, html: t, onclick: e => { stop(e); if (e.detail) e.currentTarget.blur(); const n = Math.max(min, Math.min(max, v + d)); if (n !== v) { v = n; num.textContent = v; onChange(v); } } });
    const el = h('div.w02-stepper', h('span.w02-step-lab.mono', label + ' ='), mk(-1, '&minus;'), num, mk(1, '+'));
    el.addEventListener('pointerdown', stop); noSwipe(el);
    el.set = n => { v = n; num.textContent = n; };
    el.get = () => v;
    return el;
  }
  /* code helpers */
  const codeOf = (src, size) => UI.code(src, size ? { size } : {});
  function bodyOf(src) { // lines inside main(), de-indented
    const L = src.split('\n'); const a = L.findIndex(l => /static void main/.test(l));
    return L.slice(a + 1, L.length - 2).map(l => l.replace(/^ {8}/, '')).join('\n');
  }
  const cap = (html) => h('div.w02-cap', { html });

  /* =========================================================
     1 · Programming
     ========================================================= */
  Deck.add({
    id: 'w02-programming', week: W, station: 'Programming',
    title: 'What is <span class="acc">programming</span>?',
    sub: 'Writing instructions that a computer can understand and execute to perform a task.',
    ref: 'W02 p3, p9',
    build(root) {
      const S = Sched();
      const cd = codeOf(SRC.output(), 'sm');
      const mClass = cd.markText(0, 'class');
      const mMain = cd.markText(1, 'main');
      const term = Term(2);
      const arrow = (id) => s('svg', { class: 'w02-pipe-arrow', viewBox: '0 0 80 40', width: 80, height: 40 },
        s('path', { class: 'shaft', d: 'M4,20 H66', pathLength: 1 }), s('path', { class: 'head', d: 'M58,10 L70,20 L58,30' }));
      const a1 = arrow(), a2 = arrow();
      const idea = h('div.w02-pipe-card.idea',
        h('div.w02-pipe-k', 'Human idea'),
        h('div.w02-idea-q', 'Show a greeting, then the course name.'));
      const prog = h('div.w02-pipe-card.prog',
        h('div.w02-pipe-k', 'Instructions · a Java program'), cd);
      const run = h('div.w02-pipe-card.run', h('div.w02-pipe-k', 'Computer executes'), term);
      const caption = cap('');
      root.append(h('div.w02-pipe', idea, a1, prog, a2, run), caption);
      const caps = [
        'It starts with a <b>human idea</b>: a problem to solve.',
        'A <b>program</b> is a set of instructions: what to do and how to do it.',
        'In Java, source code is organized into <b>classes</b>; applications normally begin in <b>main</b>.',
        'Programming connects human problem-solving with <b>computer execution</b>.'
      ];
      return {
        steps: 4,
        leave: S.clear,
        go(st) {
          S.clear();
          cls(prog, 'on', st >= 1); cls(a1, 'on', st >= 1);
          cls(run, 'on', st >= 3); cls(a2, 'on', st >= 3);
          cls(mClass, 'hot', st === 2); cls(mMain, 'hot', st === 2);
          caption.innerHTML = caps[st];
          cd.unfocus(); term.render([]);
          if (st === 2) cd.focus([0, 1]);
          if (st >= 3) {
            S.seq([
              [500, () => { cd.focus(2); term.render(['Hello Java']); }],
              [800, () => { cd.focus(3); term.render(['Hello Java', 'OOP ']); }],
              [800, () => { cd.focus(4); term.render(['Hello Java', 'OOP Course']); }],
              [900, () => cd.unfocus()]
            ]);
          }
        }
      };
    }
  });

  /* =========================================================
     2 · Variables
     ========================================================= */
  const MEM = 'Memory · named locations';
  Deck.add({
    id: 'w02-variables', week: W, station: 'Variables',
    title: 'A variable is a <span class="acc">named memory location</span>',
    sub: 'Its value can change while the program runs.',
    ref: 'W02 p4–5',
    build(root) {
      const v = (age) => [{ name: 'studentName', type: 'String', val: '"Ali"' }, { name: 'age', type: 'int', val: age }, { name: 'gpa', type: 'double', val: '3.45' }];
      const o = OUT.variables;
      return UI.trace(root, {
        code: SRC.variables(), size: 'xs', noHeap: true, stackLabel: MEM, consoleHeight: 160,
        frames: [
          { line: null, cap: 'Step forward to run <b>main</b> one line at a time.' },
          { line: 2, stack: [v('19')[0]], cap: '<b>Type</b> String, <b>name</b> studentName, <b>value</b> "Ali".' },
          { line: 3, stack: v('19').slice(0, 2), cap: 'Declared and initialized in one line: <b>int age = 19</b>.' },
          { line: 4, stack: v('19'), cap: 'Three types, three named locations.' },
          { line: 5, stack: v('20'), cap: 'Same location, <b>new value</b>: 19 becomes 20.' },
          { line: 6, stack: v('20'), out: o.slice(0, 1), cap: 'println reads the value stored in <b>studentName</b>.' },
          { line: 7, stack: v('20'), out: o.slice(0, 2), cap: 'It prints <b>20</b>: the current value, not the first one.' },
          { line: 8, stack: v('20'), out: o, cap: 'Output matches the memory, line for line.' }
        ]
      });
    }
  });

  Deck.add({
    id: 'w02-declare', week: W, station: 'Variables',
    title: 'Declaration and <span class="acc">initialization</span>',
    ref: 'W02 p4',
    build(root) {
      const tok = (c, code, lab) => h('span.w02-tok.' + c, h('span.t', { html: code }), h('span.lab', lab));
      const tInit = tok('init', '&nbsp;= <span class="t-num">20</span>', 'value');
      const stmt = h('div.w02-stmt',
        tok('type', '<span class="t-type">int</span>&nbsp;', 'data type'),
        tok('name', 'age', 'legal identifier'),
        tInit, h('span.w02-semi', ';'));
      const box = h('div.w02-membox', h('span.vt', 'int'), h('span.vn', 'age'), h('span.vv'));
      const vv = box.querySelector('.vv');
      const memCol = h('div.w02-decl-mem', h('div.w02-k', 'Memory'), box, h('div.w02-decl-state'));
      const state = memCol.querySelector('.w02-decl-state');
      // generic scope diagram: a block of code with one highlighted region
      const sc = s('svg', { viewBox: '0 0 760 360', class: 'w02-scope' });
      sc.appendChild(s('rect', { x: 2, y: 2, width: 756, height: 356, rx: 26, class: 'outer' }));
      const region = s('rect', { x: 40, y: 92, width: 520, height: 176, rx: 18, class: 'region' });
      sc.appendChild(region);
      [[60, 312, 360], [80, 120, 340], [80, 168, 420], [80, 216, 260]].forEach(([x, y, w], i) =>
        sc.appendChild(s('rect', { x, y, width: w, height: 22, rx: 11, class: 'bar' + (i >= 1 ? ' in' : '') })));
      sc.appendChild(s('text', { x: 590, y: 168, class: 'lab', text: 'scope' }));
      sc.appendChild(s('text', { x: 590, y: 206, class: 'lab2', text: 'of age' }));
      sc.appendChild(s('text', { x: 40, y: 60, class: 'lab3', text: 'program code' }));
      const scopeWrap = h('div.w02-scope-wrap', sc);
      const caption = cap('');
      root.append(h('div.w02-decl', stmt, h('div.w02-decl-row', memCol, scopeWrap)), caption);
      const caps = [
        '<b>Declaration</b>: a data type and a legal identifier.',
        '<b>Initialization</b>: give it a value when it is declared.',
        '<b>Scope</b>: the region of code in which a variable can be accessed.'
      ];
      return {
        steps: 3,
        go(st) {
          cls(stmt, 'init', st >= 1);
          vv.textContent = st >= 1 ? '20' : '';
          cls(box, 'empty', st < 1);
          if (st === 1) { vv.classList.remove('flash'); void vv.offsetWidth; vv.classList.add('flash'); }
          state.textContent = st >= 1 ? 'int age = 20;' : 'int age;';
          cls(scopeWrap, 'on', st >= 2);
          caption.innerHTML = caps[st];
        }
      };
    }
  });

  Deck.add({
    id: 'w02-names', week: W, station: 'Variables',
    title: 'Is it a <span class="acc">legal name</span>?',
    sub: 'Names cannot contain spaces or use Java keywords. Meaningful camelCase names are recommended.',
    ref: 'W02 p4–5',
    build(root) {
      const rows = [
        { html: 'student<span class="w02-gap">&nbsp;</span>name', ok: false, why: 'contains a <b>space</b>' },
        { html: '<span class="w02-kw">class</span>', ok: false, why: 'is a Java <b>keyword</b>' },
        { html: '<span class="w02-word">student</span><span class="w02-word hump">Name</span>', ok: true, why: 'legal, meaningful <b>camelCase</b>' }
      ].map(r => {
        const el = h('div.w02-name-row' + (r.ok ? '.w02-good' : '.w02-bad'),
          h('div.w02-name-pill.mono', { html: r.html }),
          h('div.w02-name-v', icon(r.ok ? 'ok' : 'no', 56)),
          h('div.w02-name-why', { html: r.why }));
        return el;
      });
      const ex = h('div.w02-name-ex.mono', { html: UI.highlight('String studentName = "Ali";') });
      root.append(h('div.w02-names', ...rows, ex));
      const camel = rows[2];
      return {
        steps: 4,
        go(st) {
          rows.forEach((r, i) => { cls(r, 'on', st >= i); cls(r, 'cur', st === i); });
          cls(camel, 'w02-split', st >= 2);
          cls(ex, 'on', st >= 3);
        }
      };
    }
  });

  /* =========================================================
     3 · Data types
     ========================================================= */
  Deck.add({
    id: 'w02-types', week: W, station: 'Data types',
    title: 'Every variable has a <span class="acc">data type</span>',
    sub: 'The type decides what values a variable can hold and which operations are valid.',
    ref: 'W02 p6',
    build(root) {
      const svg = s('svg', { viewBox: '0 0 1664 590', class: 'w02-tree' });
      const groups = [[], [], [], [], []];
      const node = (g, x, y, w, hh, text, c) => {
        const el = s('g', { class: 'tn ' + (c || '') });
        el.appendChild(s('rect', { x: x - w / 2, y: y - hh / 2, width: w, height: hh, rx: 18 }));
        el.appendChild(s('text', { x, y: y + 10, 'text-anchor': 'middle', text }));
        svg.appendChild(el); groups[g].push(el); return el;
      };
      const note = (g, x, y, lines) => { const t = s('text', { x, y, 'text-anchor': 'middle', class: 'tnote' }); lines.forEach((l, i) => t.appendChild(s('tspan', { x, dy: i ? 34 : 0, text: l }))); const el = s('g', { class: 'tn' }, t); svg.appendChild(el); groups[g].push(el); };
      const edge = (g, x0, y0, x1, y1, ym) => { const p = s('path', { d: `M${x0},${y0} V${ym} H${x1} V${y1}`, class: 'te', pathLength: 1 }); svg.insertBefore(p, svg.firstChild); groups[g].push(p); };
      // level 0/1
      node(0, 832, 50, 400, 84, 'Java data types', 'root');
      node(0, 470, 190, 300, 76, 'Primitive', 'branch');
      node(0, 1352, 190, 470, 76, 'Non-primitive / reference', 'branch ref');
      edge(0, 832, 92, 470, 152, 122); edge(0, 832, 92, 1352, 152, 122);
      // integer
      node(1, 150, 340, 230, 70, 'integer', 'grp');
      edge(1, 470, 228, 150, 305, 268);
      [['byte', 85, 455], ['short', 215, 455], ['int', 85, 535], ['long', 215, 535]].forEach(([t, x, y]) => node(1, x, y, 116, 62, t, 'leaf'));
      // floating
      node(2, 425, 340, 260, 70, 'floating-point', 'grp');
      edge(2, 470, 228, 425, 305, 268);
      [['float', 425, 455], ['double', 425, 535]].forEach(([t, x, y]) => node(2, x, y, 170, 62, t, 'leaf'));
      // char & boolean
      node(3, 680, 340, 170, 70, 'char', 'leaf');
      node(3, 900, 340, 200, 70, 'boolean', 'leaf');
      edge(3, 470, 228, 680, 305, 268); edge(3, 470, 228, 900, 305, 268);
      note(3, 680, 445, ['one Unicode', 'character']);
      note(3, 900, 445, ['true or false']);
      // reference
      [['String', 1230, 330], ['arrays', 1475, 330], ['objects', 1230, 440], ['classes', 1475, 440]].forEach(([t, x, y]) => node(4, x, y, 200, 68, t, 'leaf ref'));
      edge(4, 1352, 228, 1230, 296, 262); edge(4, 1352, 228, 1475, 296, 262);
      edge(4, 1352, 228, 1230, 406, 385); edge(4, 1352, 228, 1475, 406, 385);
      const caption = cap('');
      root.append(h('div.w02-tree-wrap', svg), caption);
      const caps = ['Two families of types.', 'Integer types: <b>byte, short, int, long</b>.', 'Floating-point types: <b>float</b> and <b>double</b>.', '<b>char</b> holds a single Unicode character; <b>boolean</b> holds true or false.', 'Reference types: <b>String</b>, arrays, objects and classes.'];
      return {
        steps: 5,
        go(st) {
          groups.forEach((g, i) => g.forEach(el => { const on = i === 4 ? st >= 4 : st >= i; cls(el, 'on', on); cls(el, 'cur', i === st && st > 0); }));
          caption.innerHTML = caps[st];
        }
      };
    }
  });

  Deck.add({
    id: 'w02-types-run', week: W, station: 'Data types',
    title: 'Six primitive types, <span class="acc">one program</span>',
    ref: 'W02 p7',
    build(root) {
      const cd = codeOf(SRC.dataTypes(), 'xs');
      const marks = { 3: cd.markText(3, '5000000L'), 4: cd.markText(4, '9.99F'), 6: cd.markText(6, "'A'") };
      const vars = [['int', 'age', '35'], ['long', 'population', '5000000'], ['float', 'price', '9.99'], ['double', 'salary', '5500.75'], ['char', 'grade', "'A'"], ['boolean', 'passed', 'true']];
      const boxes = vars.map(([t, n, v]) => h('div.w02-tbox', h('span.vt', t), h('span.vn', n), h('span.vv', v)));
      const term = Term(6);
      const caption = cap('');
      root.append(h('div.w02-types-run',
        h('div.col', cd, caption),
        h('div.col', h('div.w02-k', MEM), h('div.w02-tgrid', ...boxes), term)));
      const caps = [
        'One variable for each of six primitive types.',
        '<b>int</b> age = 35',
        '<b>long</b>: the literal is written <b>5000000L</b>.',
        '<b>float</b>: the suffix <b>F</b> marks a float literal.',
        '<b>double</b> salary = 5500.75',
        '<b>char</b>: one character in <b>single quotes</b>.',
        '<b>boolean</b>: true or false.',
        'Printed values: <b>5000000</b>, <b>9.99</b>, <b>A</b>.'
      ];
      return {
        steps: 8,
        go(st) {
          cd.focus(st === 0 ? [] : st <= 6 ? st + 1 : [8, 9, 10, 11, 12, 13]);
          Object.keys(marks).forEach(k => cls(marks[k], 'hot', +k === st + 1 || (st === 7)));
          boxes.forEach((b, i) => { cls(b, 'on', st >= i + 1); cls(b, 'cur', st === i + 1); });
          term.render(st >= 7 ? OUT.dataTypes : []);
          caption.innerHTML = caps[st];
        }
      };
    }
  });

  /* =========================================================
     4 · Expressions & output
     ========================================================= */
  Deck.add({
    id: 'w02-expr', week: W, station: 'Expressions',
    title: 'Expression or <span class="acc">statement</span>?',
    sub: 'An expression evaluates to a value. A statement is a complete unit of execution.',
    ref: 'W02 p8',
    build(root) {
      const S = Sched();
      let x = 5, y = 5;
      const chip = () => h('span.w02-val');
      const arrow = () => s('svg', { class: 'w02-ex-arrow', viewBox: '0 0 70 30', width: 70, height: 30 }, s('path', { d: 'M4,15 H56 M48,6 L60,15 L48,24' }));
      const r1v = chip(), r2v = chip(), r3v = chip(), b1 = h('span.w02-bub'), b2 = h('span.w02-bub');
      const row = (codeEl, val, tag) => h('div.w02-ex-row', h('div.w02-ex-code.mono', codeEl), arrow(), val, h('div.w02-ex-tag', { html: tag }));
      const r1 = row(h('span', { html: UI.highlight('x + 10') }), r1v, 'expression');
      const r2 = row(h('span', { html: UI.highlight('x <= 12') }), r2v, 'expression');
      const g1 = h('span.w02-grp', b1, h('span', { html: UI.highlight('(y > 3)') }));
      const g2 = h('span.w02-grp', b2, h('span', { html: UI.highlight('(y < 10)') }));
      const r3 = row(h('span', g1, ' && ', g2), r3v, 'expression · <b>( )</b> control order');
      const xOld = h('span.w02-x-old'), xNew = h('span.w02-x-new');
      const xBox = h('div.w02-xbox', h('span.vn', 'x'), xOld, s('svg', { viewBox: '0 0 40 20', width: 40, height: 20, class: 'w02-x-ar' }, s('path', { d: 'M2,10 H32 M26,4 L34,10 L26,16' })), xNew);
      const r4 = h('div.w02-ex-row.stmt', h('div.w02-ex-code.mono', h('span', { html: UI.highlight('x = x + 10') }), h('span.w02-semi-s', ';')), arrow(), xBox, h('div.w02-ex-tag', { html: '<b>statement</b>: changes x' }));
      const sx = slider({ label: '<span class="mono">x</span>', min: 0, max: 20, value: x, width: 380, onInput: v => { x = v; paint(true); } });
      const sy = slider({ label: '<span class="mono">y</span>', min: 0, max: 15, value: y, width: 380, onInput: v => { y = v; paint(true); } });
      root.append(h('div.w02-ex', h('div.w02-ctrls', sx, sy), r1, r2, r3, r4));
      let cur = 0;
      const setB = (el, v) => { el.textContent = String(v); cls(el, 'f', v === 'false'); };
      function paint(live) {
        const [v1, v2, v3, v4] = J.expr(x, y);
        r1v.textContent = v1; setB(r2v, v2); setB(r3v, v3);
        setB(b1, String(y > 3)); setB(b2, String(y < 10));
        xOld.textContent = String(x); xNew.textContent = v4;
        if (live) [r1v, r2v, r3v, xNew].forEach(e => { e.classList.remove('w02-pop'); void e.offsetWidth; e.classList.add('w02-pop'); });
      }
      return {
        steps: 4, leave: S.clear,
        go(st) {
          S.clear(); cur = st; x = 5; y = 5; sx.set(x); sy.set(y); paint(false);
          [r1, r2, r3, r4].forEach((r, i) => { cls(r, 'on', st >= i); cls(r, 'cur', st === i); });
          cls(r3, 'eval', false); cls(r4, 'done', st >= 3);
          if (st >= 2) S.at(st === 2 ? 650 : 0, () => cls(r3, 'eval', true));
        }
      };
    }
  });

  Deck.add({
    id: 'w02-print', week: W, station: 'Expressions',
    title: '<span class="acc">println</span> vs <span class="acc">print</span>',
    sub: 'println prints, then moves to a new line. print stays on the same line.',
    ref: 'W02 p9',
    build(root) {
      const S = Sched();
      const cd = codeOf(SRC.output());
      const screen = h('div.w02-screen');
      const termBox = h('div.console.w02-bigterm', screen);
      const notes = h('div.w02-print-notes',
        h('div.w02-pn.ln', h('span.mono.acc', 'println'), h('span', 'text, then a new line')),
        h('div.w02-pn.p', h('span.mono.acc', 'print'), h('span', 'text only, the cursor stays')));
      root.append(h('div.split.w02-print', h('div.col', cd, notes), termBox));
      const states = ['', 'Hello Java\n', 'Hello Java\nOOP ', 'Hello Java\nOOP Course'];
      function draw(txt) {
        screen.innerHTML = '';
        const L = txt.split('\n');
        L.forEach((ln, i) => {
          const row = h('div.w02-sline');
          [...ln].forEach(ch => row.appendChild(ch === ' ' ? h('span.w02-sp', ' ') : document.createTextNode(ch)));
          if (i < L.length - 1) row.appendChild(h('span.w02-nl', icon('ret', 34), h('span', 'new line')));
          else row.appendChild(h('span.w02-cursor'));
          screen.appendChild(row);
        });
      }
      return {
        steps: 4, leave: S.clear,
        go(st) {
          S.clear();
          cd.focus(st ? st + 1 : []);
          notes.children[0].classList.toggle('on', st === 1);
          notes.children[1].classList.toggle('on', st >= 2);
          const from = states[Math.max(0, st - 1)], to = states[st];
          draw(from);
          if (st === 0) return;
          const list = [];
          for (let k = from.length + 1; k <= to.length; k++) list.push([to[k - 1] === '\n' ? 380 : 70, () => draw(to.slice(0, k))]);
          S.seq([[250, () => {}], ...list]);
        }
      };
    }
  });

  /* =========================================================
     5 · Operators
     ========================================================= */
  Deck.add({
    id: 'w02-operators', week: W, station: 'Operators',
    title: 'Operator <span class="acc">categories</span>',
    sub: 'Operators perform calculations, comparisons, assignments and logical operations.',
    ref: 'W02 p10, p15',
    build(root) {
      const cats = [
        { k: 'unary', name: 'Unary', ops: ['+', '-', '++', '--', '!'], d: 'work on <b>one operand</b>.' },
        { k: 'arith', name: 'Arithmetic', ops: ['+', '-', '*', '/', '%'], d: 'are binary: they calculate with <b>two operands</b>.' },
        { k: 'rel', name: 'Relational', ops: ['==', '!=', '>', '<', '>=', '<='], d: '<b>compare</b> two values.' },
        { k: 'log', name: 'Logical', ops: ['&&', '||', '!'], d: '<b>combine or negate</b> boolean conditions.' },
        { k: 'bit', name: 'Bitwise', ops: ['&', '|', '^', '<<', '>>'], d: 'work on integer <b>bit patterns</b>.' },
        { k: 'tern', name: 'Ternary', ops: ['? :'], full: 'The <b>ternary</b> conditional operator uses <b>three operands</b>: condition ? valueIfTrue : valueIfFalse.' },
        { k: 'asg', name: 'Assignment', ops: ['=', '+=', '-=', '*=', '/='], full: '<b>Assignment</b>: = assigns a value; compound forms such as <b>+=</b> and <b>*=</b> combine an operation with assignment.' }
      ];
      let n = 0;
      const groups = cats.map(c => {
        const tiles = c.ops.map(o => h('div.w02-tile' + (o.length > 2 ? '.wide' : ''), { style: { transitionDelay: (n++ * 28) + 'ms' }, 'data-op': o }, h('span', o)));
        return h('div.w02-grp-ops.' + c.k, h('div.w02-tiles', ...tiles), h('div.w02-grp-name', c.name));
      });
      const table = h('div.w02-ptable', h('div.w02-prow', groups[0], groups[1], groups[3]), h('div.w02-prow', groups[2], groups[5]), h('div.w02-prow', groups[4], groups[6]));
      const caption = cap('');
      root.append(table, caption);
      return {
        steps: 8,
        go(st) {
          cls(table, 'on', true);
          cls(table, 'focus', st > 0);
          groups.forEach((g, i) => cls(g, 'cur', st === i + 1));
          // a symbol that also belongs to the highlighted family is outlined elsewhere
          const curOps = st > 0 ? new Set(cats[st - 1].ops) : new Set();
          table.querySelectorAll('.w02-tile').forEach(t => cls(t, 'echo', st > 0 && curOps.has(t.dataset.op) && !t.closest('.cur')));
          caption.innerHTML = st === 0 ? 'Seven families. Some symbols belong to more than one: watch <b>+</b>, <b>-</b> and <b>!</b>.' : (cats[st - 1].full || `<b>${cats[st - 1].name}</b> operators ${cats[st - 1].d}`);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-arith', week: W, station: 'Operators',
    title: 'Arithmetic <span class="acc">lab</span>',
    sub: 'Integer division removes the fractional part. % returns the remainder.',
    ref: 'W02 p11',
    build(root) {
      let a = 17, b = 5, cur = 0;
      const sa = stepper('a', 0, 30, a, v => { a = v; paint(true); });
      const sb = stepper('b', 1, 9, b, v => { b = v; paint(true); });
      const term = Term(5, 'w02-arith-term');
      const dots = h('div.w02-dots');
      const qv = h('b'), rv = h('b');
      const legend = h('div.w02-dot-leg', h('span.q', h('span.mono', 'a / b = '), qv, h('span.t', ' full groups of ', h('span.bb'))), h('span.r', h('span.mono', 'a % b = '), rv, h('span.t', ' left over')));
      root.append(h('div.w02-arith',
        h('div.col.w02-arith-l', h('div.w02-ctrls', sa, sb), term),
        h('div.col.w02-arith-r', h('div.w02-k', 'a dots, grouped by b'), dots, legend)));
      function paint(live) {
        const out = J.arithmetic(a, b);
        term.render(cur === 0 ? out.slice(0, 3) : cur === 1 ? out.slice(0, 4) : out);
        const q = Math.trunc(a / b), r = a % b;
        qv.textContent = q; rv.textContent = r; legend.querySelector('.bb').textContent = b;
        dots.innerHTML = '';
        let k = 0;
        for (let g = 0; g < q; g++) { const grp = h('div.w02-dg.full'); for (let j = 0; j < b; j++) grp.appendChild(h('i', { style: { transitionDelay: (k++ * 14) + 'ms' } })); dots.appendChild(grp); }
        if (r) { const grp = h('div.w02-dg.rest'); for (let j = 0; j < r; j++) grp.appendChild(h('i', { style: { transitionDelay: (k++ * 14) + 'ms' } })); dots.appendChild(grp); }
        if (live) { cls(dots, 'grouped', false); void dots.offsetWidth; }
        requestAnimationFrame(() => requestAnimationFrame(() => { cls(dots, 'grouped', cur >= 1); cls(dots, 'rem', cur >= 2); }));
        cls(legend.querySelector('.q'), 'on', cur >= 1); cls(legend.querySelector('.r'), 'on', cur >= 2);
      }
      return {
        steps: 3,
        go(st) { cur = st; a = 17; b = 5; sa.set(a); sb.set(b); cls(dots, 'grouped', false); cls(dots, 'rem', false); paint(false); }
      };
    }
  });

  Deck.add({
    id: 'w02-unary', week: W, station: 'Operators',
    title: 'Prefix <span class="acc">++x</span> or postfix <span class="acc">x++</span>?',
    sub: 'Prefix changes the value, then uses it. Postfix uses the value, then changes it.',
    ref: 'W02 p12',
    build(root) {
      const x = v => [{ name: 'x', type: 'int', val: v }];
      const o = OUT.unary;
      const ord = (a, b, which) => `<span class="w02-ord"><span class="${which === 1 ? 'on' : ''}">1 ${a}</span><span class="${which === 2 ? 'on' : ''}">2 ${b}</span></span>`;
      return UI.trace(root, {
        code: SRC.unary(), size: 'xs', noHeap: true, stackLabel: MEM, consoleHeight: 260,
        frames: [
          { line: null, cap: 'One variable, three updates: <b>++x</b>, <b>x++</b>, <b>--x</b>. Watch <b>when</b> x changes.' },
          { line: 2, stack: x('5'), cap: 'x starts at 5.' },
          { line: 3, stack: x('5'), out: o.slice(0, 1), cap: 'Printed as it is: <b>5</b>.' },
          { line: 4, stack: x('6'), out: o.slice(0, 1), cap: '<b>++x</b> ' + ord('change', 'use', 1) },
          { line: 4, stack: x('6'), out: o.slice(0, 2), cap: '<b>++x</b> ' + ord('change', 'use', 2) + ' prints 6' },
          { line: 5, stack: x('6'), out: o.slice(0, 3), cap: '<b>x++</b> ' + ord('use', 'change', 1) + ' prints 6' },
          { line: 5, stack: x('7'), out: o.slice(0, 3), cap: '<b>x++</b> ' + ord('use', 'change', 2) + ' x becomes 7' },
          { line: 6, stack: x('7'), out: o.slice(0, 4), cap: 'The postfix change has happened: <b>7</b>.' },
          { line: 7, stack: x('6'), out: o.slice(0, 4), cap: '<b>--x</b> ' + ord('change', 'use', 1) },
          { line: 7, stack: x('6'), out: o, cap: '<b>--x</b> ' + ord('change', 'use', 2) + ' prints 6' }
        ]
      });
    }
  });

  Deck.add({
    id: 'w02-relational', week: W, station: 'Operators',
    title: 'Comparisons produce a <span class="acc">boolean</span>',
    sub: 'Relational operators compare two values and always produce true or false.',
    ref: 'W02 p13',
    build(root) {
      let x = 10, y = 20, cur = 0;
      const cd = codeOf(SRC.relational(), 'xs');
      const term = Term(4);
      // number line 0..30
      const NL = s('svg', { viewBox: '0 0 820 150', class: 'w02-nline' });
      NL.appendChild(s('line', { x1: 20, y1: 100, x2: 800, y2: 100, class: 'axis' }));
      for (let k = 0; k <= 30; k += 5) { NL.appendChild(s('line', { x1: 20 + k * 26, y1: 92, x2: 20 + k * 26, y2: 108, class: 'tick' })); NL.appendChild(s('text', { x: 20 + k * 26, y: 140, 'text-anchor': 'middle', class: 'tl', text: String(k) })); }
      const mk = (name) => { const g = s('g', { class: 'mk ' + name }); g.appendChild(s('line', { x1: 0, y1: 44, x2: 0, y2: 100 })); g.appendChild(s('circle', { cx: 0, cy: 100, r: 11 })); g.appendChild(s('text', { x: 0, y: 32, 'text-anchor': 'middle', text: name })); NL.appendChild(g); return g; };
      const mx = mk('x'), my = mk('y');
      const exprs = ['x == y', 'x != y', 'x < y', 'x >= y'];
      const meaning = ['equal?', 'not equal?', 'less than?', 'greater than or equal?'];
      const rows = exprs.map((e, i) => h('div.w02-rel-row', h('span.mono.e', { html: UI.highlight(e) }), h('span.m', meaning[i]), h('span.w02-val')));
      const sx = slider({ label: '<span class="mono">x</span>', min: 0, max: 30, value: x, width: 300, onInput: v => { x = v; paint(true); } });
      const sy = slider({ label: '<span class="mono">y</span>', min: 0, max: 30, value: y, width: 300, onInput: v => { y = v; paint(true); } });
      root.append(h('div.w02-rel',
        h('div.col.w02-rel-l', h('div.w02-ctrls', sx, sy), NL, h('div.w02-rel-rows', ...rows)),
        h('div.col.w02-rel-r', cd, term)));
      function paint(live) {
        mx.setAttribute('transform', `translate(${20 + x * 26},0)`); my.setAttribute('transform', `translate(${20 + y * 26},0)`);
        cls(mx, 'same', x === y);
        const out = J.relational(x, y);
        rows.forEach((r, i) => { const v = r.querySelector('.w02-val'); v.textContent = out[i]; cls(v, 'f', out[i] === 'false'); cls(r, 'on', i <= cur); cls(r, 'cur', i === cur); if (live && i <= cur) { v.classList.remove('w02-pop'); void v.offsetWidth; v.classList.add('w02-pop'); } });
        term.render(out.slice(0, cur + 1));
        cd.lines[2].querySelector('.t-num').textContent = x; cd.lines[3].querySelector('.t-num').textContent = y;
      }
      return { steps: 4, go(st) { cur = st; x = 10; y = 20; sx.set(x); sy.set(y); cd.focus(st + 4); paint(false); } };
    }
  });

  Deck.add({
    id: 'w02-logic', week: W, station: 'Operators',
    title: 'Logic lab: <span class="acc">&amp;&amp;</span>, <span class="acc">||</span> and <span class="acc">!</span>',
    sub: '&& is true only when both are true. || is true when at least one is true. ! reverses.',
    ref: 'W02 p14',
    build(root) {
      let age = 22, id = true, cur = 0;
      const sAge = slider({ label: '<span class="mono">age</span>', min: 0, max: 40, value: age, width: 440, onInput: v => { age = v; paint(); } });
      const sId = seg([{ v: true, html: 'true' }, { v: false, html: 'false' }], v => { id = v; paint(); });
      const svg = s('svg', { viewBox: '0 30 1664 430', class: 'w02-circuit' });
      const term = Term(2);
      // a row: two inputs -> gate -> output
      function rowG(y, inA, inB, gate, outName, notB) {
        const g = s('g', { class: 'crow' });
        const inp = (yy, label) => { const gg = s('g', { class: 'in' }); gg.appendChild(s('rect', { x: 20, y: yy - 38, width: 380, height: 76, rx: 38 })); gg.appendChild(s('text', { x: 52, y: yy + 11, class: 'il', text: label })); const v = s('text', { x: 382, y: yy + 11, 'text-anchor': 'end', class: 'iv' }); gg.appendChild(v); g.appendChild(gg); return { gg, v }; };
        const A = inp(y - 60, inA), B = inp(y + 60, inB);
        const wA = s('path', { d: `M400,${y - 60} H560 V${y - 30} H690`, class: 'wire' });
        const wB = s('path', { d: notB ? `M506,${y + 60} H560 V${y + 30} H690` : `M400,${y + 60} H560 V${y + 30} H690`, class: 'wire' });
        const wBin = notB ? s('path', { d: `M400,${y + 60} H454`, class: 'wire' }) : null;
        if (wBin) g.appendChild(wBin);
        g.append(wA, wB);
        let nb = null;
        if (notB) { nb = s('g', { class: 'not' }, s('circle', { cx: 480, cy: y + 60, r: 26 }), s('text', { x: 480, y: y + 71, 'text-anchor': 'middle', text: '!' })); g.appendChild(nb); }
        const body = gate === '&&'
          ? s('path', { d: `M690,${y - 70} H780 A70,70 0 0 1 780,${y + 70} H690 Z`, class: 'gate' })
          : s('path', { d: `M680,${y - 70} Q760,${y - 70} 860,${y} Q760,${y + 70} 680,${y + 70} Q720,${y} 680,${y - 70} Z`, class: 'gate' });
        g.appendChild(body);
        g.appendChild(s('text', { x: 762, y: y + 14, 'text-anchor': 'middle', class: 'gl', text: gate }));
        const wO = s('path', { d: `M850,${y} H1100`, class: 'wire' }); g.appendChild(wO);
        g.appendChild(s('rect', { x: 1100, y: y - 46, width: 540, height: 92, rx: 46, class: 'out' }));
        g.appendChild(s('text', { x: 1136, y: y + 12, class: 'ol', text: outName }));
        const ov = s('text', { x: 1608, y: y + 13, 'text-anchor': 'end', class: 'ov' }); g.appendChild(ov);
        svg.appendChild(g);
        return { g, A, B, wA, wB, wBin, wO, ov, nb };
      }
      const R1 = rowG(110, 'age >= 18', 'hasID', '&&', 'allowed');
      const R2 = rowG(360, 'age < 18', 'hasID', '||', 'specialCase', true);
      root.append(h('div.w02-logic', h('div.w02-logic-top', h('div.col.w02-logic-c', sAge, h('div.w02-slider', h('span.w02-sl-lab.mono', 'hasID'), sId)), term), svg));
      const setV = (t, v) => { t.textContent = String(v); };
      function paint() {
        const a1 = age >= 18, b = id, al = a1 && b, a2 = age < 18, nb = !id, sp = a2 || nb;
        setV(R1.A.v, a1); setV(R1.B.v, b); setV(R1.ov, al);
        setV(R2.A.v, a2); setV(R2.B.v, b); setV(R2.ov, sp);
        cls(R1.A.gg, 't', a1); cls(R1.B.gg, 't', b); cls(R1.wA, 't', a1); cls(R1.wB, 't', b); cls(R1.wO, 't', al); cls(R1.g, 'res', al);
        cls(R2.A.gg, 't', a2); cls(R2.B.gg, 't', b); cls(R2.wBin, 't', b); cls(R2.wA, 't', a2); cls(R2.wB, 't', nb); cls(R2.nb, 't', nb); cls(R2.wO, 't', sp); cls(R2.g, 'res', sp);
        cls(R2.g, 'on', cur >= 1); cls(R1.g, 'on', true);
        const out = J.logical(age, id);
        term.render(out.slice(0, cur + 1));
      }
      return { steps: 2, go(st) { cur = st; age = 22; id = true; sAge.set(age); sId.set(id); paint(); } };
    }
  });

  Deck.add({
    id: 'w02-assign', week: W, station: 'Operators',
    title: 'Compound <span class="acc">assignment</span>',
    ref: 'W02 p15',
    build(root) {
      const x = v => [{ name: 'x', type: 'int', val: v }];
      const o = OUT.assignment;
      const t = UI.trace(root, {
        code: SRC.assignment(), size: 'xs', noHeap: true, stackLabel: MEM, consoleHeight: 220,
        frames: [
          { line: null, cap: '<b>=</b> assigns the right-hand value to the variable on the left.' },
          { line: 2, stack: x('10'), cap: 'x = 10' },
          { line: 3, stack: x('15'), cap: '<b>x += 5</b>: an addition combined with assignment. x is now <b>15</b>.' },
          { line: 4, stack: x('15'), out: o.slice(0, 1), cap: 'Printed: 15' },
          { line: 5, stack: x('12'), out: o.slice(0, 1), cap: '<b>x -= 3</b>: a subtraction combined with assignment. x is now <b>12</b>.' },
          { line: 6, stack: x('12'), out: o.slice(0, 2), cap: 'Printed: 12' },
          { line: 7, stack: x('24'), out: o.slice(0, 2), cap: '<b>x *= 2</b>: a multiplication combined with assignment. x is now <b>24</b>.' },
          { line: 8, stack: x('24'), out: o.slice(0, 3), cap: 'Printed: 24' },
          { line: 9, stack: x('6'), out: o.slice(0, 3), cap: '<b>x /= 4</b>: a division combined with assignment. x is now <b>6</b>.' },
          { line: 10, stack: x('6'), out: o, cap: 'One operation combined with one assignment, every time.' }
        ]
      });
      // value ribbon: 10 → 15 → 12 → 24 → 6
      const vals = ['10', '15', '12', '24', '6'], at = [1, 2, 4, 6, 8];
      const chips = vals.map(v => h('span.w02-rib-v', v));
      const rib = h('div.w02-ribbon');
      chips.forEach((c, i) => { if (i) rib.appendChild(s('svg', { viewBox: '0 0 40 20', width: 40, height: 20, class: 'w02-rib-ar' }, s('path', { d: 'M2,10 H32 M26,4 L34,10 L26,16' }))); rib.appendChild(c); });
      t.mem.insertBefore(rib, t.mem.querySelector('.caption'));
      return {
        steps: t.steps,
        go(i) { t.go(i); chips.forEach((c, k) => { cls(c, 'on', i >= at[k]); cls(c, 'cur', (k === 4 ? i >= 8 : i >= at[k] && i < at[k + 1])); }); [...rib.querySelectorAll('svg')].forEach((a, k) => cls(a, 'on', i >= at[k + 1])); }
      };
    }
  });

  Deck.add({
    id: 'w02-ternary', week: W, station: 'Operators',
    title: 'The ternary operator <span class="acc">? :</span>',
    sub: 'Selects one of two values according to a boolean condition.',
    ref: 'W02 p10, p16',
    build(root) {
      const S = Sched();
      let mark = 72, cur = 0;
      const form = h('div.w02-tform.mono',
        h('span.p.c', h('span.t', 'condition'), h('span.l', 'operand 1')), h('span.op', ' ? '),
        h('span.p.a', h('span.t', 'valueIfTrue'), h('span.l', 'operand 2')), h('span.op', ' : '),
        h('span.p.b', h('span.t', 'valueIfFalse'), h('span.l', 'operand 3')));
      const cd = codeOf(SRC.ternary(), 'sm');
      cd.markText(4, 'mark >= 50', 'c'); cd.markText(4, '"Pass"', 'a'); cd.markText(4, '"Fail"', 'b');
      const term = Term(1);
      const fork = s('svg', { viewBox: '0 0 760 420', class: 'w02-fork' });
      const pT = s('path', { d: 'M380,96 C380,200 170,180 170,300', class: 'br t' });
      const pF = s('path', { d: 'M380,96 C380,200 590,180 590,300', class: 'br f' });
      fork.append(pT, pF);
      const cond = s('g', { class: 'cond' }, s('rect', { x: 170, y: 20, width: 420, height: 76, rx: 38 }), s('text', { x: 380, y: 70, 'text-anchor': 'middle', text: '' }));
      const condT = cond.querySelector('text');
      const vT = s('g', { class: 'v t' }, s('rect', { x: 60, y: 300, width: 220, height: 80, rx: 40 }), s('text', { x: 170, y: 352, 'text-anchor': 'middle', text: '"Pass"' }));
      const vF = s('g', { class: 'v f' }, s('rect', { x: 480, y: 300, width: 220, height: 80, rx: 40 }), s('text', { x: 590, y: 352, 'text-anchor': 'middle', text: '"Fail"' }));
      fork.append(s('text', { x: 248, y: 206, 'text-anchor': 'end', class: 'bl', text: 'true' }), s('text', { x: 512, y: 206, class: 'bl', text: 'false' }));
      const dot = s('circle', { r: 16, class: 'tok', cx: 380, cy: 96 });
      fork.append(cond, vT, vF, dot);
      const sm = slider({ label: '<span class="mono">mark</span>', min: 0, max: 100, value: mark, width: 420, onInput: v => { mark = v; run(true); } });
      const note = h('div.w02-tern-note', 'Concise for simple value selection; not a replacement for complex if/else logic.');
      root.append(form, h('div.w02-tern', h('div.col', cd, term), h('div.col.w02-tern-r', sm, fork)), note);
      function run(anim) {
        S.clear();
        const ok = mark >= 50;
        condT.textContent = `${mark} >= 50 is ${ok}`;
        cd.lines[2].querySelector('.t-num').textContent = mark;
        cls(vT, 'pick', false); cls(vF, 'pick', false); cls(pT, 'lit', false); cls(pF, 'lit', false);
        term.render([]);
        const path = ok ? pT : pF;
        const fin = () => { cls(ok ? vT : vF, 'pick', true); cls(path, 'lit', true); term.render(J.ternary(mark)); cd.focus(5); };
        if (!anim) { placeAt(dot, path, 1); fin(); return; }
        cd.focus([3, 4]); placeAt(dot, path, 0);
        S.at(300, () => along(S, dot, path, 800, fin));
      }
      return {
        steps: 3, leave: S.clear,
        go(st) {
          cur = st; mark = 72; sm.set(mark);
          cls(form, 'map', st >= 1);
          cd.querySelectorAll('.mark').forEach(m => cls(m, 'hot', st >= 1));
          cls(note, 'on', st >= 2);
          if (st === 0) { S.clear(); cd.unfocus(); placeAt(dot, pT, 0); cls(vT, 'pick', false); cls(vF, 'pick', false); cls(pT, 'lit', false); cls(pF, 'lit', false); condT.textContent = 'mark >= 50'; term.render([]); cd.lines[2].querySelector('.t-num').textContent = mark; }
          else run(st === 1);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-bitwise', week: W, station: 'Operators',
    title: 'Bitwise operators work <span class="acc">bit by bit</span>',
    sub: 'a = 6 is 110 in binary; b = 3 is 011.',
    ref: 'W02 p17',
    build(root) {
      const S = Sched();
      const ops = [
        { v: '&', name: 'a & b', r: 2, cap: 'Column by column, <b>110 & 011</b> gives 010, which is <b>2</b>.' },
        { v: '|', name: 'a | b', r: 7, cap: 'Column by column, <b>110 | 011</b> gives 111, which is <b>7</b>.' },
        { v: '^', name: 'a ^ b', r: 5, cap: 'Column by column, <b>110 ^ 011</b> gives 101, which is <b>5</b>.' },
        { v: '<<', name: 'a << 1', r: 12, cap: 'The bits of 110 move one place <b>left</b>: 1100, which is <b>12</b>.' },
        { v: '>>', name: 'a >> 1', r: 3, cap: 'The bits of 110 move one place <b>right</b>: 11, which is <b>3</b>.' }
      ];
      const bits = n => [8, 4, 2, 1].map(p => (n & p) ? 1 : 0);
      const mkRow = (label) => { const cells = [0, 1, 2, 3].map(() => h('div.w02-bit')); const dec = h('div.w02-bdec'); const el = h('div.w02-brow', h('div.w02-blab.mono', label), h('div.w02-bcells', ...cells), dec); return { el, cells, dec, lab: el.firstChild }; };
      const ra = mkRow('a'), rb = mkRow('b'), rr = mkRow('');
      const rule = h('div.w02-brule');
      const grid = h('div.w02-bgrid', ra.el, rb.el, rule, rr.el);
      const sOp = seg(ops.map(o => ({ v: o.v, html: `<span class="mono">${UI.esc(o.v)}</span>` })), v => show(ops.findIndex(o => o.v === v) + 1, true));
      const term = Term(5);
      const caption = cap('');
      root.append(h('div.w02-bit-wrap', h('div.col', sOp, grid, caption), h('div.col.w02-bit-r', term)));
      const fill = (row, arr) => arr.forEach((b, i) => { row.cells[i].textContent = b; cls(row.cells[i], 'one', b === 1); });
      function show(k, anim) {
        S.clear();
        fill(ra, bits(6)); ra.dec.textContent = '6';
        fill(rb, bits(3)); rb.dec.textContent = '3';
        sOp.set(k ? ops[k - 1].v : null);
        const shift = k >= 4;
        cls(rb.el, 'gone', shift); cls(grid, 'shift', shift);
        cls(grid, 'res', k > 0);
        rr.lab.textContent = k ? ops[k - 1].name : '';
        caption.innerHTML = k ? ops[k - 1].cap : 'a and b, written in binary. Pick an operator.';
        term.render(OUT.bitwise.slice(0, Math.max(0, k)));
        [ra, rb].forEach(r => r.cells.forEach(c => cls(c, 'w02-colhi', false)));
        rr.cells.forEach(c => { c.textContent = ''; cls(c, 'one', false); cls(c, 'on', false); cls(c, 'w02-colhi', false); });
        rr.dec.textContent = '';
        if (!k) return;
        const op = ops[k - 1];
        const res = bits(op.r);
        res.forEach((b, i) => {
          S.at(anim ? 250 + i * 260 : 0, () => {
            [ra, rb, rr].forEach(r => r.cells.forEach((c, j) => cls(c, 'w02-colhi', j === i)));
            rr.cells[i].textContent = b; cls(rr.cells[i], 'one', b === 1); cls(rr.cells[i], 'on', true);
            if (shift) { const src = op.v === '<<' ? i + 1 : i - 1; ra.cells.forEach((c, j) => cls(c, 'w02-colhi', j === src)); }
          });
        });
        S.at(anim ? 250 + 4 * 260 : 0, () => { [ra, rb, rr].forEach(r => r.cells.forEach(c => cls(c, 'w02-colhi', false))); rr.dec.textContent = String(op.r); });
      }
      return { steps: 6, leave: S.clear, go(st) { show(st, true); } };
    }
  });

  /* =========================================================
     6 · Conditions
     ========================================================= */
  Deck.add({
    id: 'w02-if', week: W, station: 'Conditions',
    title: '<span class="acc">if</span> runs a block only when true',
    ref: 'W02 p18–19',
    build(root) {
      const S = Sched();
      let t = 35;
      const cd = codeOf(SRC.ifTemp(), 'sm');
      const braces = [cd.markText(3, '{'), cd.markText(5, '}')];
      const term = Term(2);
      const svg = s('svg', { viewBox: '0 0 760 600', class: 'w02-flow' });
      const F = Flow(svg);
      const nStart = F.pill(380, 40, 420, 68, '');
      const nDia = F.diamond(380, 190, 460, 150, '');
      const nBox = F.box(380, 350, 480, 76, 'print "It is a hot day."');
      const nEnd = F.box(380, 540, 480, 76, 'print "Program finished."');
      const p0 = F.path('M380,74 V115'), pT = F.path('M380,265 V312'), pT2 = F.path('M380,388 V450'), pE = F.path('M380,450 V502');
      const pF = F.path('M610,190 H700 V430 Q700,450 680,450 H380');
      F.label(396, 300, 'true', 'yes'); F.label(626, 172, 'false', 'no');
      const dot = F.dot();
      const sl = slider({ label: '<span class="mono">temperature</span>', min: 15, max: 45, value: t, width: 360, onInput: v => { t = v; run(true); } });
      const note = h('div.w02-brace-note', h('span.mono.acc', '{ }'), h('span', 'Braces define the block. Use them even for one statement.'));
      const caption = cap('The condition is a boolean, here a <b>relational</b> comparison.');
      root.append(h('div.w02-cond', h('div.col', cd, term, note, caption), h('div.col.w02-cond-r', sl, svg)));
      function run(anim) {
        S.clear(); F.reset(); term.render([]);
        nStart.t.textContent = 'temperature = ' + t; nDia.t.textContent = 'temperature > 30';
        cd.lines[2].querySelector('.t-num').textContent = t;
        const hot = t > 30, out = J.ifTemp(t);
        cls(nStart, 'lit', true); cd.focus(2); placeAt(dot, p0, 0);
        const check = () => { cls(nDia, 'lit', true); cls(nDia, hot ? 'pass' : 'fail', true); nDia.t.textContent = `${t} > 30 is ${hot}`; cd.focus(3); };
        const segs = [{ p: p0, then: check, pause: 450 }];
        if (hot) segs.push({ p: pT, then: () => { cls(nBox, 'lit', true); cd.focus(4); term.render(out.slice(0, 1)); }, pause: 350 }, { p: pT2 });
        else segs.push({ p: pF });
        segs.push({ p: pE, then: () => { cls(nEnd, 'lit', true); cd.focus(6); term.render(out); } });
        const go = () => S.at(350, () => route(S, dot, segs, 420));
        anim ? go() : S.now(go);
      }
      return {
        steps: 3, leave: S.clear,
        go(st) {
          t = 35; sl.set(t);
          braces.forEach(b => cls(b, 'hot', st === 2)); cls(note, 'on', st === 2);
          if (st === 0) { S.clear(); F.reset(); term.render([]); cd.unfocus(); nStart.t.textContent = 'temperature = 35'; nDia.t.textContent = 'temperature > 30'; cd.lines[2].querySelector('.t-num').textContent = t; placeAt(dot, p0, 0); }
          else run(st === 1);
          if (st === 2) cd.focus([3, 5]);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-ifelse', week: W, station: 'Conditions',
    title: '<span class="acc">if-else</span> chooses exactly one of two',
    ref: 'W02 p18, p20',
    build(root) {
      const S = Sched();
      let mark = 47;
      const cd = codeOf(SRC.ifElse(), 'sm');
      const term = Term(1);
      const svg = s('svg', { viewBox: '0 0 760 540', class: 'w02-flow' });
      const F = Flow(svg);
      const nStart = F.pill(380, 40, 300, 68, '');
      const nDia = F.diamond(380, 190, 440, 150, '');
      const nP = F.box(150, 350, 260, 76, 'print "Pass"');
      const nF = F.box(610, 350, 260, 76, 'print "Fail"');
      const nEnd = F.pill(380, 490, 160, 60, 'end', 'end');
      const p0 = F.path('M380,74 V115');
      const pT = F.path('M160,190 H150 V312'), pF = F.path('M600,190 H610 V312');
      const pT2 = F.path('M150,388 V450 Q150,490 190,490 H300'), pF2 = F.path('M610,388 V450 Q610,490 570,490 H460');
      F.label(150, 172, 'true', 'yes', 'middle'); F.label(610, 172, 'false', 'no', 'middle');
      const dot = F.dot();
      const sl = slider({ label: '<span class="mono">mark</span>', min: 0, max: 100, value: mark, width: 420, onInput: v => { mark = v; run(true); } });
      const caption = cap('');
      root.append(h('div.w02-cond', h('div.col', cd, term, caption), h('div.col.w02-cond-r', sl, svg)));
      function run(anim) {
        S.clear(); F.reset(); term.render([]);
        const ok = mark >= 50;
        nStart.t.textContent = 'mark = ' + mark; nDia.t.textContent = 'mark >= 50';
        cd.lines[2].querySelector('.t-num').textContent = mark;
        cls(nStart, 'lit', true); cd.focus(2); placeAt(dot, p0, 0);
        caption.innerHTML = `mark is ${mark}, so mark >= 50 is <b>${ok}</b>: the <b>${ok ? 'if' : 'else'}</b> block runs.`;
        const segs = [
          { p: p0, then: () => { cls(nDia, 'lit', true); cls(nDia, ok ? 'pass' : 'fail', true); nDia.t.textContent = `${mark} >= 50 is ${ok}`; cd.focus(3); }, pause: 450 },
          { p: ok ? pT : pF, then: () => { cls(ok ? nP : nF, 'lit', true); cd.focus(ok ? 4 : 6); term.render(J.ifElse(mark)); }, pause: 350 },
          { p: ok ? pT2 : pF2, then: () => cls(nEnd, 'lit', true) }
        ];
        const go = () => S.at(350, () => route(S, dot, segs, 420));
        anim ? go() : S.now(go);
      }
      return {
        steps: 2, leave: S.clear,
        go(st) {
          mark = 47; sl.set(mark);
          if (st === 0) { S.clear(); F.reset(); term.render([]); cd.unfocus(); nStart.t.textContent = 'mark = 47'; nDia.t.textContent = 'mark >= 50'; cd.lines[2].querySelector('.t-num').textContent = mark; placeAt(dot, p0, 0); caption.innerHTML = 'Two blocks. The condition decides which one runs.'; }
          else run(true);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-elseif', week: W, station: 'Conditions',
    title: 'The <span class="acc">else-if</span> ladder',
    sub: 'Conditions are tested from top to bottom. The first true branch runs.',
    ref: 'W02 p18, p21',
    build(root) {
      const S = Sched();
      let mark = 84;
      const cd = codeOf(SRC.grade(), 'xs');
      const term = Term(1);
      const R = [['mark >= 90', 'Grade A', 3, 4], ['mark >= 80', 'Grade B', 5, 6], ['mark >= 70', 'Grade C', 7, 8], ['else', 'Grade D/F', 9, 10]];
      const rungs = R.map(([c, g]) => h('div.w02-rung',
        h('span.w02-rung-i'), h('span.cond.mono', c),
        s('svg', { viewBox: '0 0 60 24', width: 60, height: 24, class: 'w02-rung-ar' }, s('path', { d: 'M2,12 H50 M42,4 L52,12 L42,20' })),
        h('span.res.mono', g), h('span.w02-rung-st')));
      // 0..100 ruler with the four bands
      const bands = [[0, 70, 'D/F'], [70, 80, 'C'], [80, 90, 'B'], [90, 100, 'A']].map(([a, b, l]) => h('div.w02-band', { style: { flex: String(b - a) } }, h('span', l)));
      const pin = h('div.w02-pin', h('span'));
      const ruler = h('div.w02-ruler', h('div.w02-bands', ...bands), pin, h('div.w02-ticks', ...[0, 70, 80, 90, 100].map(v => h('span', { style: { left: v + '%' } }, String(v)))));
      const sl = slider({ label: '<span class="mono">mark</span>', min: 0, max: 100, value: mark, width: 420, onInput: v => { mark = v; run(true, true); } });
      root.append(h('div.w02-ladder', h('div.col', cd, term), h('div.col.w02-ladder-r', sl, ruler, h('div.w02-rungs', ...rungs))));
      const st = (r, c) => { r.classList.remove('chk', 'no', 'yes', 'skip'); if (c) r.classList.add(c); r.querySelector('.w02-rung-st').innerHTML = ''; if (c === 'no' || c === 'yes') r.querySelector('.w02-rung-st').appendChild(icon(c === 'yes' ? 'ok' : 'no', 34)); };
      function run(anim, fast) {
        S.clear(); term.render([]);
        cd.lines[2].querySelector('.t-num').textContent = mark;
        pin.style.left = Math.min(100, mark) + '%'; pin.firstChild.textContent = mark;
        const b = J.gradeBranch(mark);
        bands.forEach((el, i) => cls(el, 'on', 3 - i === b));
        rungs.forEach(r => st(r, null));
        const gap = fast ? 170 : 520, half = fast ? 90 : 280;
        const go = () => {
          for (let i = 0; i <= b; i++) {
            S.at(200 + i * gap, () => { st(rungs[i], 'chk'); cd.focus(R[i][2]); });
            S.at(200 + i * gap + half, () => {
              if (i < b) st(rungs[i], 'no');
              else { st(rungs[i], 'yes'); cd.focus(R[i][3]); term.render(J.grade(mark)); rungs.forEach((r, k) => { if (k > b) st(r, 'skip'); }); }
            });
          }
        };
        anim ? go() : S.now(go);
      }
      return {
        steps: 2, leave: S.clear,
        go(stp) {
          mark = 84; sl.set(mark);
          if (stp === 0) { S.clear(); term.render([]); cd.unfocus(); rungs.forEach(r => st(r, null)); bands.forEach(b => cls(b, 'on', false)); pin.style.left = '84%'; pin.firstChild.textContent = '84'; cd.lines[2].querySelector('.t-num').textContent = mark; }
          else run(true);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-switch', week: W, station: 'Conditions',
    title: '<span class="acc">switch</span> matches a case label',
    ref: 'W02 p22',
    build(root) {
      const S = Sched();
      let day = 3, brk = true;
      const host = h('div.w02-sw-code');
      let cd = null;
      const term = Term(4);
      const sDay = seg([1, 2, 3, 4].map(d => ({ v: d, html: String(d) })), v => { day = v; play(true); });
      const sBrk = seg([{ v: true, html: 'with break' }, { v: false, html: 'without break' }], v => { brk = v; play(true); });
      const C = [['case 1:', '"Sunday"'], ['case 2:', '"Monday"'], ['case 3:', '"Tuesday"'], ['default:', '"Invalid day"']];
      const tiles = C.map((c, i) => h('div.w02-case', h('span.lab.mono', c[0]), h('span.out.mono', c[1]), i < 3 ? h('span.brk.mono', 'break') : h('span.brk.none')));
      const flowLine = h('div.w02-case-rail');
      const caption = cap('');
      root.append(h('div.w02-sw',
        h('div.col', host),
        h('div.col.w02-sw-r',
          h('div.w02-sw-ctl', h('div.w02-slider', h('span.w02-sl-lab.mono', 'day'), sDay), sBrk),
          h('div.w02-cases', flowLine, ...tiles), term, caption)));
      /* line indexes in the main() body shown on screen */
      const caseL = [2, 5, 8, 11], printL = [3, 6, 9, 12], brkL = [4, 7, 10];
      const caps = {
        hit: 'The matching case runs; <b>break</b> stops execution from continuing into the next case.',
        def: 'No case label matches, so <b>default</b> handles the value.',
        fall: 'Without break, execution <b>continues into the next case</b>.'
      };
      function play(anim) {
        S.clear();
        host.innerHTML = ''; cd = codeOf(bodyOf(SRC.switchDay(day, true)), 'sm'); host.appendChild(cd);
        brkL.forEach(i => cls(cd.lines[i], 'w02-struck', !brk));
        sDay.set(day); sBrk.set(brk);
        tiles.forEach(t => t.classList.remove('match', 'run', 'stop', 'pass'));
        cls(root.querySelector('.w02-cases'), 'nobreak', !brk);
        term.render([]);
        const start = day >= 1 && day <= 3 ? day - 1 : 3;
        const out = J.switchDay(day, brk);
        caption.innerHTML = start === 3 ? caps.def : brk ? caps.hit : caps.fall;
        const go = () => {
          let t = 250;
          S.at(t, () => cd.focus(1)); t += 450;
          S.at(t, () => { cls(tiles[start], 'match', true); cd.focus(caseL[start]); }); t += 450;
          for (let k = start; k < 4; k++) {
            const kk = k;
            S.at(t, () => { cls(tiles[kk], 'run', true); if (kk > start) cls(tiles[kk - 1], 'pass', true); cd.focus(printL[kk]); term.render(out.slice(0, kk - start + 1)); }); t += 550;
            if (brk && kk < 3) { S.at(t, () => { cls(tiles[kk], 'stop', true); cd.focus(brkL[kk]); }); t += 500; break; }
          }
          S.at(t, () => cd.focus(13));
        };
        anim ? go() : S.now(go);
      }
      return {
        steps: 3, leave: S.clear,
        go(st) { day = [3, 4, 2][st]; brk = st < 2; play(true); }
      };
    }
  });

  /* =========================================================
     7 · Loops
     ========================================================= */
  Deck.add({
    id: 'w02-loops', week: W, station: 'Loops',
    title: '<span class="acc">while</span> vs <span class="acc">do-while</span>',
    ref: 'W02 p23–25',
    build(root) {
      const S = Sched();
      function column(isW) {
        const cd = codeOf(bodyOf(isW ? SRC.whileLoop() : SRC.doWhile()), 'xs');
        const term = Term(5);
        const v = h('span.w02-lp-var.mono');
        const svg = s('svg', { viewBox: '0 0 780 170', class: 'w02-flow w02-strip' });
        const F = Flow(svg);
        let dia, body, pIn, pMid, pBack, pOut;
        if (isW) {
          dia = F.diamond(250, 92, 330, 110, 'count <= 5'); body = F.box(600, 92, 260, 70, 'body');
          pIn = F.path('M14,92 H85'); pMid = F.path('M415,92 H470'); pBack = F.path('M600,57 V16 H250 V37'); pOut = F.path('M250,147 V168');
        } else {
          body = F.box(190, 92, 260, 70, 'body'); dia = F.diamond(560, 92, 330, 110, 'number < 3');
          pIn = F.path('M8,92 H60'); pMid = F.path('M320,92 H395'); pBack = F.path('M560,37 V16 H190 V57'); pOut = F.path('M725,92 H758');
        }
        F.label(isW ? 268 : 750, isW ? 166 : 80, 'exit', 'no', isW ? 'start' : 'end');
        const dot = F.dot();
        const head = h('div.w02-lp-h', h('span.mono.acc', isW ? 'while' : 'do-while'), h('span', isW ? 'checks before the body · may run zero times' : 'checks after the body · runs at least once'));
        const el = h('div.col.w02-lp-col', head, h('div.w02-lp-strip', svg, v), cd, term);
        return { el, cd, term, v, F, dia, body, pIn, pMid, pBack, pOut, dot, isW };
      }
      const A = column(true), B = column(false);
      root.append(h('div.w02-loops', A.el, B.el));
      function reset(c) { c.F.reset(); c.term.render([]); c.cd.unfocus(); placeAt(c.dot, c.pIn, 0); c.dia.t.textContent = c.isW ? 'count <= 5' : 'number < 3'; c.v.textContent = ''; }
      function runWhile(c) {
        const out = OUT.whileLoop;
        const check = n => () => { const ok = n <= 5; c.F.reset(); cls(c.dia, 'lit', true); cls(c.dia, ok ? 'pass' : 'fail', true); c.dia.t.textContent = `${n} <= 5 is ${ok}`; c.cd.focus(1); c.v.textContent = 'count = ' + n; };
        const body = n => () => { cls(c.body, 'lit', true); c.cd.focus([2, 3]); c.term.render(out.slice(0, n)); c.v.textContent = 'count = ' + (n + 1); };
        c.v.textContent = 'count = 1'; c.cd.focus(0);
        const segs = [{ p: c.pIn, then: check(1), pause: 200 }];
        for (let n = 1; n <= 5; n++) segs.push({ p: c.pMid, then: body(n), pause: 160 }, { p: c.pBack, then: check(n + 1), pause: 200 });
        segs.push({ p: c.pOut, then: () => { c.cd.unfocus(); } });
        S.at(300, () => route(S, c.dot, segs, 260));
      }
      function runDo(c) {
        c.v.textContent = 'number = 5'; c.cd.focus(0);
        const segs = [
          { p: c.pIn, then: () => { cls(c.body, 'lit', true); c.cd.focus([2, 3]); c.term.render(OUT.doWhile); c.v.textContent = 'number = 6'; }, pause: 450 },
          { p: c.pMid, then: () => { cls(c.dia, 'lit', true); cls(c.dia, 'fail', true); c.dia.t.textContent = '6 < 3 is false'; c.cd.focus(4); }, pause: 450 },
          { p: c.pOut, then: () => c.cd.unfocus() }
        ];
        S.at(300, () => route(S, c.dot, segs, 420));
      }
      return {
        steps: 3, leave: S.clear,
        go(st) {
          S.clear(); reset(A); reset(B);
          cls(A.el, 'w02-dim', st === 2); cls(B.el, 'w02-dim', st === 1);
          if (st === 1) runWhile(A);
          if (st === 2) { S.now(() => runWhile(A)); runDo(B); }
        }
      };
    }
  });

  Deck.add({
    id: 'w02-for', week: W, station: 'Loops',
    title: 'Anatomy of a <span class="acc">for</span> loop',
    sub: 'Initialization, condition and update are placed together in one header.',
    ref: 'W02 p23, p26',
    build(root) {
      const S = Sched();
      const part = (k, code, n, lab) => h('span.w02-fp.' + k, h('span.c', { html: UI.highlight(code) }), h('span.l', h('i', String(n)), lab));
      const pI = part('init', 'int i = 1', 1, 'initialization'), pC = part('cond', 'i <= 5', 2, 'condition'), pU = part('upd', 'i++', 4, 'update');
      const head = h('div.w02-for-h.mono', h('span.kw', { html: UI.highlight('for (') }), pI, h('span', '; '), pC, h('span', '; '), pU, h('span', ') {'));
      const bodyL = h('div.w02-for-b.mono', h('span.w02-fbi', h('i', '3')), h('span', { html: UI.highlight('System.out.println("i = " + i);') }));
      const close = h('div.w02-for-c.mono', '}');
      const iv = h('span.w02-for-iv');
      const res = h('span.w02-for-res');
      const term = Term(5);
      root.append(h('div.w02-for', h('div.w02-for-code', head, bodyL, close),
        h('div.w02-for-run', h('div.w02-for-i', h('span.mono', 'i ='), iv, res), term)));
      const lit = (el, on) => cls(el, 'lit', on);
      function clear() { [pI, pC, pU, bodyL].forEach(e => { lit(e, false); cls(e, 'shown', false); }); iv.textContent = '–'; res.textContent = ''; cls(res, 'f', false); term.render([]); cls(close, 'lit', false); }
      return {
        steps: 5, leave: S.clear,
        go(st) {
          S.clear(); clear();
          [pI, pC, pU].forEach((p, k) => cls(p, 'shown', st >= k + 1 && st < 4));
          if (st >= 1 && st <= 3) lit([pI, pC, pU][st - 1], true);
          if (st >= 1) iv.textContent = st >= 1 ? '1' : '–';
          if (st < 4) return;
          [pI, pC, pU, bodyL].forEach(e => cls(e, 'shown', true));
          const seq = [];
          const one = (el, fn) => seq.push([360, () => { [pI, pC, pU, bodyL].forEach(e => lit(e, e === el)); if (fn) fn(); }]);
          one(pI, () => { iv.textContent = '1'; });
          for (let i = 1; i <= 6; i++) {
            const ii = i;
            one(pC, () => { res.textContent = `${ii} <= 5 is ${ii <= 5}`; cls(res, 'f', ii > 5); });
            if (i > 5) break;
            one(bodyL, () => { res.textContent = ''; term.render(OUT.forLoop.slice(0, ii)); });
            one(pU, () => { iv.textContent = String(ii + 1); });
          }
          seq.push([500, () => { [pI, pC, pU, bodyL].forEach(e => lit(e, false)); lit(close, true); res.textContent = 'loop ends'; }]);
          S.seq(seq);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-nested', week: W, station: 'Loops',
    title: 'Nested loops draw a <span class="acc">3 × 3</span> grid',
    sub: 'The outer loop controls rows. The inner loop prints three stars for each row.',
    ref: 'W02 p27',
    build(root) {
      const S = Sched();
      const cd = codeOf(SRC.nested(), 'sm');
      const term = Term(3);
      const cells = [];
      const grid = h('div.w02-stars');
      grid.appendChild(h('span'));
      for (let c = 1; c <= 3; c++) grid.appendChild(h('span.w02-st-h.mono', 'col ' + c));
      for (let r = 1; r <= 3; r++) {
        grid.appendChild(h('span.w02-st-r.mono', 'row ' + r));
        for (let c = 1; c <= 3; c++) { const el = h('div.w02-star', '*'); cells.push(el); grid.appendChild(el); }
      }
      const rowV = h('b'), colV = h('b');
      const ctr = h('div.w02-ctr', h('span.mono', 'row = ', rowV), h('span.mono', 'col = ', colV));
      root.append(h('div.w02-nest', h('div.col', cd, ctr), h('div.col.w02-nest-r', grid, term)));
      return {
        steps: 4, leave: S.clear,
        go(st) {
          S.clear(); cd.unfocus();
          const rowsDone = Math.max(0, st - 1);
          cells.forEach((c, i) => { cls(c, 'on', Math.floor(i / 3) < rowsDone); cls(c, 'cur', false); });
          grid.querySelectorAll('.w02-st-r').forEach((r, i) => cls(r, 'cur', i === st - 1));
          term.render(OUT.nested.slice(0, rowsDone));
          rowV.textContent = st ? String(st) : '–'; colV.textContent = '–';
          if (!st) return;
          const r = st - 1, seq = [[200, () => cd.focus(2)]];
          for (let c = 0; c < 3; c++) {
            seq.push([380, () => { cd.focus(3); colV.textContent = String(c + 1); }]);
            seq.push([300, () => { cd.focus(4); cls(cells[r * 3 + c], 'on', true); cells.forEach((x, i) => cls(x, 'cur', i === r * 3 + c)); term.render(OUT.nested.slice(0, r).concat(['* '.repeat(c + 1)])); }]);
          }
          seq.push([450, () => { cd.focus(6); cells.forEach(x => cls(x, 'cur', false)); term.render(OUT.nested.slice(0, r + 1)); colV.textContent = '–'; }]);
          S.seq(seq);
        }
      };
    }
  });

  /* =========================================================
     8 · Branching
     ========================================================= */
  Deck.add({
    id: 'w02-branching', week: W, station: 'Branching',
    title: '<span class="acc">break</span>, <span class="acc">continue</span> and <span class="acc">return</span>',
    sub: 'Branching statements change the normal flow of a loop or method.',
    ref: 'W02 p28–31',
    build(root) {
      const S = Sched();
      const modes = ['break', 'continue', 'return'];
      const codes = { break: codeOf(SRC.breakEx(), 'xs'), continue: codeOf(SRC.continueEx(), 'xs'), return: codeOf(SRC.returnEx(), 'xs') };
      const host = h('div.w02-br-code');
      const stage = h('div.w02-br-stage');
      const term = Term(2);
      const caption = cap('');
      const sMode = seg(modes.map(m => ({ v: m, html: `<span class="mono">${m}</span>` })), v => play(v, true));
      root.append(h('div.w02-br', h('div.col', sMode, host), h('div.col.w02-br-r', stage, term, caption)));
      const caps = {
        break: '<b>break</b> immediately terminates the nearest loop: 6 is never printed.',
        continue: '<b>continue</b> skips the rest of this iteration, then the loop goes on with 4.',
        return: '<b>return</b> ends the current method early for the invalid age.'
      };
      function track(n) {
        const cells = [], row = h('div.w02-track');
        for (let i = 1; i <= n; i++) { const c = h('div.w02-tc', h('span', String(i)), h('em')); cells.push(c); row.appendChild(c); }
        const ptr = h('div.w02-ptr', s('svg', { viewBox: '0 0 30 18', width: 30, height: 18 }, s('path', { d: 'M15,0 L30,18 H0 Z' })), h('span.mono'));
        row.appendChild(ptr);
        return { row, cells, ptr };
      }
      const movePtr = (T, i) => { T.ptr.style.transform = `translateX(${(i - 1) * 80}px)`; T.ptr.lastChild.textContent = 'i = ' + i; T.ptr.style.opacity = 1; };
      function play(mode, anim) {
        S.clear(); sMode.set(mode);
        host.innerHTML = ''; const cd = codes[mode]; cd.unfocus(); host.appendChild(cd);
        stage.innerHTML = ''; term.render([]); caption.innerHTML = caps[mode];
        const seq = [];
        if (mode !== 'return') {
          const n = mode === 'break' ? 10 : 5, T = track(n);
          stage.appendChild(T.row); T.ptr.style.opacity = 0;
          let printed = '';
          for (let i = 1; i <= n; i++) {
            const ii = i;
            seq.push([380, () => { movePtr(T, ii); cd.focus(3); }]);
            if (mode === 'break' && i === 6) {
              seq.push([380, () => { cd.focus([3, 4]); cls(T.cells[5], 'stop', true); T.cells[5].lastChild.textContent = 'break'; }]);
              seq.push([500, () => { T.cells.slice(6).forEach(c => cls(c, 'dead', true)); T.ptr.style.opacity = 0; cd.focus(8); }]);
              break;
            }
            if (mode === 'continue' && i === 3) { seq.push([360, () => { cd.focus([3, 4]); cls(T.cells[2], 'skip', true); T.cells[2].lastChild.textContent = 'skipped'; }]); continue; }
            printed += i + ' ';
            const txt = printed;
            seq.push([300, () => { cd.focus(6); cls(T.cells[ii - 1], 'done', true); term.render([txt]); }]);
          }
          if (mode === 'continue') seq.push([450, () => { T.ptr.style.opacity = 0; cd.unfocus(); }]);
        } else {
          const lane = (arg) => {
            const call = h('div.w02-call.mono', `checkAge(${arg})`);
            const c1 = h('div.w02-lc', h('span.mono', 'age < 0'), h('b'));
            const c2 = h('div.w02-lc', h('span.mono', '"Invalid age"'), h('em.mono', 'return'));
            const c3 = h('div.w02-lc', h('span.mono', '"Age = " + age'));
            const el = h('div.w02-lane', call, c1, c2, c3);
            stage.appendChild(el); return { el, c1, c2, c3 };
          };
          const L1 = lane(-2), L2 = lane(20);
          seq.push([300, () => { cd.focus(9); cls(L1.el, 'on', true); }]);
          seq.push([450, () => { cd.focus(2); cls(L1.c1, 'yes', true); L1.c1.lastChild.textContent = 'true'; }]);
          seq.push([450, () => { cd.focus(3); cls(L1.c2, 'run', true); term.render(['Invalid age']); }]);
          seq.push([450, () => { cd.focus(4); cls(L1.c2, 'exit', true); cls(L1.c3, 'dead', true); }]);
          seq.push([650, () => { cd.focus(10); cls(L2.el, 'on', true); }]);
          seq.push([450, () => { cd.focus(2); cls(L2.c1, 'no', true); L2.c1.lastChild.textContent = 'false'; cls(L2.c2, 'dead', true); }]);
          seq.push([450, () => { cd.focus(6); cls(L2.c3, 'run', true); term.render(OUT.returnEx); }]);
          seq.push([500, () => cd.unfocus()]);
        }
        const go = () => S.seq(seq);
        anim ? go() : S.now(go);
      }
      return { steps: 3, leave: S.clear, go(st) { play(modes[st], true); } };
    }
  });

  /* =========================================================
     9 · Arrays
     ========================================================= */
  const cellsRow = (vals, opt = {}) => {
    const cells = vals.map((v, i) => h('div.cell' + (opt.cls ? '.' + opt.cls : ''), h('span.cv', v == null ? '' : String(v)), opt.noIdx ? null : h('span.idx', String(i))));
    return { row: h('div.cell-row.w02-cells', ...cells), cells };
  };

  Deck.add({
    id: 'w02-arrays', week: W, station: 'Arrays',
    title: 'An array: <span class="acc">many values, one name</span>',
    sub: 'A fixed number of values of the same type. Indexes start at 0.',
    ref: 'W02 p32–33',
    build(root) {
      const stmt = h('div.w02-arr-stmt.mono');
      const C = cellsRow([null, null, null, null, null]);
      const name = h('div.w02-arr-name.mono', h('span.t-type', 'int[] '), 'marks');
      const brk = s('svg', { viewBox: '0 0 640 70', class: 'w02-arr-brk', width: 640, height: 70 });
      const bLine = s('path', { d: '' }), bText = s('text', { x: 0, y: 62, 'text-anchor': 'middle' });
      brk.append(bLine, bText);
      const lenTag = h('div.w02-len');
      const term = Term(3);
      const caption = cap('');
      root.append(h('div.w02-arr',
        h('div.col.w02-arr-l', stmt, h('div.w02-arr-stage', name, h('div.w02-arr-cells', lenTag, C.row, brk)), caption),
        h('div.col.w02-arr-r', term)));
      const P = [
        { s: 'int[] marks;', n: 0, cap: '<b>Declaration</b>: the array variable gets a type and a name.' },
        { s: 'marks = new int[5];', n: 5, cap: '<b>Creation</b>: a fixed number of elements, here 5.' },
        { s: 'int[] marks = {90, 85, 78, 92};', n: 4, v: [90, 85, 78, 92], cap: 'Declaration and initialization combined.' },
        { s: 'marks[0]', n: 4, v: [90, 85, 78, 92], hot: 0, out: 1, cap: '<b>marks[0]</b> is the first element.' },
        { s: 'marks[2]', n: 4, v: [90, 85, 78, 92], hot: 2, out: 2, cap: '<b>marks[2]</b> is the third element.' },
        { s: 'marks.length', n: 4, v: [90, 85, 78, 92], len: true, out: 3, cap: 'The <b>length</b> field reports the number of elements.' }
      ];
      return {
        steps: P.length,
        go(st) {
          const p = P[st];
          stmt.innerHTML = UI.highlight(p.s);
          C.cells.forEach((c, i) => {
            cls(c, 'w02-gone', i >= p.n);
            c.firstChild.textContent = p.v && i < p.v.length ? String(p.v[i]) : '';
            cls(c, 'hot', p.hot === i);
            cls(c, 'w02-empty', !p.v);
          });
          cls(name, 'decl', st === 0);
          const n = p.n, x0 = 64, x1 = 64 + (n - 1) * 126;
          bLine.setAttribute('d', n ? `M${x0},8 V20 H${x1} V8` : '');
          bText.setAttribute('x', (x0 + x1) / 2); bText.textContent = n ? `valid indexes: 0 to ${n - 1}  (n − 1)` : '';
          cls(brk, 'on', n > 0 && !p.len && p.hot == null);
          lenTag.textContent = n ? `length = ${n}` : '';
          cls(lenTag, 'on', !!p.len || st === 1);
          lenTag.style.width = n ? (n * 126 + 2) + 'px' : '0';
          term.render(OUT.arrayEx.slice(0, p.out || 0));
          caption.innerHTML = p.cap;
        }
      };
    }
  });

  Deck.add({
    id: 'w02-array-modify', week: W, station: 'Arrays',
    title: 'Change an element <span class="acc">by its index</span>',
    ref: 'W02 p34',
    build(root) {
      const cd = codeOf(SRC.modify(), 'sm');
      const C = cellsRow([10, 20, 30]);
      const c1 = C.cells[1];
      c1.firstChild.remove();
      const flip = h('span.w02-flip', h('span.o', '20'), h('span.n', '25'));
      c1.prepend(flip);
      const term = Term(3);
      const caption = cap('');
      root.append(h('div.w02-mod', h('div.col', cd), h('div.col.w02-mod-r', h('div.w02-k', 'values'), C.row, caption, term)));
      const caps = ['Three elements, indexes 0 to 2.', '<b>values[1] = 25</b>: the second element changes from 20 to 25.', 'The whole array is printed: 10, 25, 30.'];
      return {
        steps: 3,
        go(st) {
          cd.focus(st === 0 ? 2 : st === 1 ? 3 : [4, 5, 6]);
          cls(flip, 'on', st >= 1); cls(c1, 'hot', st === 1);
          term.render(st >= 2 ? OUT.modify : []);
          caption.innerHTML = caps[st];
        }
      };
    }
  });

  Deck.add({
    id: 'w02-array-loop', week: W, station: 'Arrays',
    title: 'Two ways to <span class="acc">loop</span> through an array',
    sub: 'Index for when the index is needed; enhanced for reads each element without one.',
    ref: 'W02 p23, p35–36',
    build(root) {
      const S = Sched();
      const cdI = codeOf(SRC.arrayLoop(), 'sm'), cdE = codeOf(SRC.forEach(), 'sm');
      const host = h('div.w02-al-code');
      const vis = h('div.w02-al-vis');
      const term = Term(4);
      const sMode = seg([{ v: 0, html: 'index <span class="mono">for</span>' }, { v: 1, html: 'enhanced <span class="mono">for</span>' }], v => play(v, true));
      root.append(h('div.w02-al', h('div.col', sMode, host), h('div.col.w02-al-r', vis, term)));
      function play(mode, anim) {
        S.clear(); sMode.set(mode);
        host.innerHTML = ''; const cd = mode ? cdE : cdI; cd.unfocus(); host.appendChild(cd);
        vis.innerHTML = ''; term.render([]);
        const seq = [];
        if (!mode) {
          const C = cellsRow([90, 85, 78, 92]);
          const ptr = h('div.w02-al-ptr', s('svg', { viewBox: '0 0 30 18', width: 30, height: 18 }, s('path', { d: 'M15,0 L30,18 H0 Z' })), h('span.mono'));
          const chk = h('div.w02-al-chk.mono');
          vis.append(h('div.w02-al-cells', C.row, h('div.w02-al-ghost.cell.dead', h('span.cv', ''), h('span.idx', '4')), ptr), chk);
          const at = i => { ptr.style.transform = `translateX(${i * 126}px)`; ptr.lastChild.textContent = 'i = ' + i; };
          at(0);
          for (let i = 0; i <= 4; i++) {
            const ii = i;
            seq.push([420, () => { at(ii); cd.focus(3); chk.textContent = `${ii} < marks.length is ${ii < 4}`; cls(chk, 'f', ii >= 4); C.cells.forEach((c, k) => cls(c, 'hot', false)); }]);
            if (i === 4) break;
            seq.push([380, () => { cd.focus([4, 5]); cls(C.cells[ii], 'hot', true); term.render(OUT.arrayLoop.slice(0, ii + 1)); }]);
          }
          seq.push([500, () => { cd.unfocus(); }]);
        } else {
          const C = cellsRow(['"Java"', '"Python"', '"C++"'], { noIdx: true, cls: 'w02-wide' });
          const box = h('div.w02-al-box', h('span.vt', 'String'), h('span.vn', 'language'), h('span.vv'));
          const ar = s('svg', { viewBox: '0 0 660 90', class: 'w02-al-ar', width: 660, height: 90 });
          const arP = s('path', { d: '' }); ar.appendChild(arP);
          vis.append(h('div.w02-al-cells', C.row), ar, box, h('div.w02-al-note', 'no index anywhere'));
          for (let i = 0; i < 3; i++) {
            const ii = i;
            seq.push([450, () => { cd.focus(4); C.cells.forEach((c, k) => cls(c, 'hot', k === ii)); const x = 110 + ii * 218; arP.setAttribute('d', `M${x},4 C${x},50 330,40 330,86`); cls(ar, 'on', true); const vv = box.querySelector('.vv'); vv.textContent = ['"Java"', '"Python"', '"C++"'][ii]; vv.classList.remove('flash'); void vv.offsetWidth; vv.classList.add('flash'); }]);
            seq.push([420, () => { cd.focus(5); term.render(OUT.forEach.slice(0, ii + 1)); }]);
          }
          seq.push([500, () => { cd.unfocus(); C.cells.forEach(c => cls(c, 'hot', false)); cls(ar, 'on', false); }]);
        }
        anim ? S.seq(seq) : S.now(() => S.seq(seq));
      }
      return { steps: 2, leave: S.clear, go(st) { play(st, true); } };
    }
  });

  Deck.add({
    id: 'w02-matrix', week: W, station: 'Arrays',
    title: 'A two-dimensional array: <span class="acc">rows and columns</span>',
    sub: 'Two nested loops access every element using matrix[row][col].',
    ref: 'W02 p38',
    build(root) {
      const S = Sched();
      const cd = codeOf(bodyOf(SRC.matrix()), 'xs');
      const term = Term(2);
      const M = [[1, 2, 3], [4, 5, 6]];
      const grid = h('div.w02-mx');
      grid.appendChild(h('span'));
      const colH = [0, 1, 2].map(c => { const e = h('span.w02-mx-h.mono', 'col ' + c); grid.appendChild(e); return e; });
      const rowH = [], cells = [];
      M.forEach((r, ri) => { const e = h('span.w02-mx-r.mono', 'row ' + ri); rowH.push(e); grid.appendChild(e); r.forEach(v => { const c = h('div.w02-mx-c.mono', String(v)); cells.push(c); grid.appendChild(c); }); });
      const expr = h('div.w02-mx-e.mono');
      root.append(h('div.w02-mxw', h('div.col', cd), h('div.col.w02-mx-rcol', grid, expr, term)));
      return {
        steps: 3, leave: S.clear,
        go(st) {
          S.clear(); cd.unfocus(); expr.textContent = '';
          const done = Math.max(0, st - 1);
          cells.forEach((c, i) => { cls(c, 'done', Math.floor(i / 3) < done); cls(c, 'hot', false); });
          rowH.forEach((r, i) => cls(r, 'cur', false)); colH.forEach(c => cls(c, 'cur', false));
          term.render(OUT.matrix.slice(0, done));
          if (st === 0) { cd.focus([0, 1, 2, 3]); return; }
          const r = st - 1, seq = [[250, () => { cd.focus(4); rowH.forEach((e, i) => cls(e, 'cur', i === r)); }]];
          for (let c = 0; c < 3; c++) {
            seq.push([380, () => { cd.focus(5); colH.forEach((e, i) => cls(e, 'cur', i === c)); }]);
            seq.push([340, () => { cd.focus(6); cells.forEach((x, i) => cls(x, 'hot', i === r * 3 + c)); cls(cells[r * 3 + c], 'done', true); expr.innerHTML = `matrix[${r}][${c}] = <b>${M[r][c]}</b>`; term.render(OUT.matrix.slice(0, r).concat([M[r].slice(0, c + 1).join(' ') + ' '])); }]);
          }
          seq.push([450, () => { cd.focus(8); cells.forEach(x => cls(x, 'hot', false)); colH.forEach(e => cls(e, 'cur', false)); term.render(OUT.matrix.slice(0, r + 1)); }]);
          S.seq(seq);
        }
      };
    }
  });

  /* =========================================================
     10 · Mini programs
     ========================================================= */
  Deck.add({
    id: 'w02-highest', week: W, station: 'Mini programs',
    title: 'Mini program: the <span class="acc">highest mark</span>',
    sub: 'Scan the array and keep the largest value found so far.',
    ref: 'W02 p40',
    build(root) {
      const marks = [72, 88, 91, 65, 84];
      const cd = codeOf(SRC.highest(), 'sm');
      const C = cellsRow(marks);
      const hv = h('span.w02-hi-v'), cmp = h('div.w02-hi-cmp.mono');
      const hist = h('div.w02-hi-hist');
      const term = Term(1);
      root.append(h('div.w02-hi', h('div.col', cd), h('div.col.w02-hi-r', h('div.w02-k', 'marks'), C.row,
        h('div.w02-hi-box', h('span.mono.l', 'highest'), hv, cmp), hist, term)));
      // highest after each visit
      const after = []; let best = marks[0]; marks.forEach(m => { if (m > best) best = m; after.push(best); });
      return {
        steps: 8,
        go(st) {
          const k = st - 2; // visited index
          const cur = st < 1 ? null : st === 1 ? marks[0] : st <= 6 ? after[k] : after[4];
          hv.textContent = cur == null ? '–' : String(cur);
          const prev = st <= 2 ? marks[0] : after[k - 1];
          const changed = st >= 2 && st <= 6 && marks[k] > prev;
          if (changed || st === 1) { hv.classList.remove('flash'); void hv.offsetWidth; hv.classList.add('flash'); }
          cmp.textContent = st >= 2 && st <= 6 ? `${marks[k]} > ${prev} is ${marks[k] > prev}` : '';
          cls(cmp, 'f', st >= 2 && st <= 6 && !changed);
          C.cells.forEach((c, i) => { cls(c, 'hot', i === k && st <= 6); cls(c, 'best', cur != null && marks[i] === cur && (st === 1 ? i === 0 : i <= Math.min(k, 4))); cls(c, 'skip', st >= 2 && st <= 6 && i < k && marks[i] !== cur); });
          hist.innerHTML = '';
          if (st >= 1) { const seen = [marks[0]]; for (let i = 0; i <= Math.min(k, 4); i++) if (after[i] !== seen[seen.length - 1]) seen.push(after[i]); seen.forEach((v, i) => { if (i) hist.appendChild(s('svg', { viewBox: '0 0 40 20', width: 34, height: 18, class: 'w02-rib-ar on' }, s('path', { d: 'M2,10 H32 M26,4 L34,10 L26,16' }))); hist.appendChild(h('span.w02-rib-v.on' + (i === seen.length - 1 ? '.cur' : ''), String(v))); }); }
          cd.focus(st === 0 ? 2 : st === 1 ? 3 : st <= 6 ? (changed ? [4, 5, 6] : [4, 5]) : [9, 10]);
          term.render(st === 7 ? OUT.highest : []);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-passfail', week: W, station: 'Mini programs',
    title: 'Mini program: count <span class="acc">pass</span> and <span class="acc">fail</span>',
    sub: 'if-else classifies every mark, and one of two counters is incremented.',
    ref: 'W02 p41',
    build(root) {
      const marks = [45, 67, 81, 39, 50];
      const cd = codeOf(SRC.passFail(), 'sm');
      const C = cellsRow(marks);
      const cmp = h('div.w02-hi-cmp.mono');
      const bucket = (name) => { const n = h('span.w02-bk-n'); const chips = h('div.w02-bk-chips'); const el = h('div.w02-bk.' + name, h('div.w02-bk-h', h('span.mono', name), n), chips); return { el, n, chips }; };
      const BP = bucket('pass'), BF = bucket('fail');
      const term = Term(2);
      root.append(h('div.w02-hi', h('div.col', cd), h('div.col.w02-hi-r', h('div.w02-k', 'marks'), C.row, cmp, h('div.w02-bks', BP.el, BF.el), term)));
      return {
        steps: 8,
        go(st) {
          const k = st - 2;
          const seen = st >= 2 ? marks.slice(0, Math.min(k, 4) + 1) : [];
          const p = seen.filter(m => m >= 50), f = seen.filter(m => m < 50);
          BP.n.textContent = st >= 1 ? String(p.length) : '–'; BF.n.textContent = st >= 1 ? String(f.length) : '–';
          [[BP, p], [BF, f]].forEach(([B, arr]) => { B.chips.innerHTML = ''; arr.forEach((m, i) => B.chips.appendChild(h('span.w02-bk-c' + (st <= 6 && m === marks[k] && i === arr.length - 1 ? '.new' : ''), String(m)))); });
          const isP = st >= 2 && st <= 6 && marks[k] >= 50;
          cmp.textContent = st >= 2 && st <= 6 ? `${marks[k]} >= 50 is ${marks[k] >= 50}` : '';
          cls(cmp, 'f', st >= 2 && st <= 6 && !isP);
          cls(BP.el, 'cur', isP); cls(BF.el, 'cur', st >= 2 && st <= 6 && !isP);
          C.cells.forEach((c, i) => { cls(c, 'hot', i === k && st <= 6); cls(c, 'skip', st >= 2 && i < k && st <= 6); });
          cd.focus(st === 0 ? 2 : st === 1 ? [3, 4] : st <= 6 ? (isP ? [5, 6, 7] : [5, 6, 9]) : [12, 13]);
          term.render(st === 7 ? OUT.passFail : []);
        }
      };
    }
  });

  Deck.add({
    id: 'w02-average', week: W, station: 'Mini programs',
    title: 'Mini program: <span class="acc">sum and average</span>',
    sub: 'A loop accumulates the total, then the average is calculated as a double.',
    ref: 'W02 p37',
    build(root) {
      const marks = [80, 90, 70, 100];
      const cd = codeOf(SRC.average(), 'xs');
      const C = cellsRow(marks);
      const sumV = h('span.w02-sum-v');
      const bar = h('div.w02-bar', ...marks.map(m => h('i', { style: { flex: String(m) } }, h('span', String(m)))));
      const ck = (l, v) => h('div.k', h('span.l.mono', l), h('span.v.mono', v));
      const arr = () => s('svg', { viewBox: '0 0 40 20', width: 40, height: 20, class: 'k w02-ck-ar' }, s('path', { d: 'M2,10 H32 M26,4 L34,10 L26,16' }));
      const chain = h('div.w02-chain', ck('sum', '340'), arr(), ck('(double) sum', '340.0'), arr(), ck('/ marks.length', '/ 4'), arr(), ck('average', '85.0'));
      const term = Term(2);
      root.append(h('div.w02-hi.w02-avg', h('div.col', cd), h('div.col.w02-hi-r', C.row,
        h('div.w02-hi-box', h('span.mono.l', 'sum'), sumV), bar, chain, term)));
      const sums = [80, 170, 240, 340];
      return {
        steps: 8,
        go(st) {
          const k = st - 2;
          const sum = st < 1 ? null : st === 1 ? 0 : st <= 5 ? sums[k] : 340;
          sumV.textContent = sum == null ? '–' : String(sum);
          if (st >= 1 && st <= 5) { sumV.classList.remove('flash'); void sumV.offsetWidth; sumV.classList.add('flash'); }
          [...bar.children].forEach((b, i) => cls(b, 'on', st >= 2 && i <= Math.min(k, 3) || st >= 6));
          C.cells.forEach((c, i) => { cls(c, 'hot', i === k && st <= 5); cls(c, 'skip', st >= 2 && st <= 5 && i < k); });
          cls(chain, 'on', st >= 6);
          chain.querySelectorAll('.k').forEach((e, i) => { e.style.transitionDelay = st === 6 ? (i * 220) + 'ms' : '0ms'; });
          cd.focus(st === 0 ? 2 : st === 1 ? 3 : st <= 5 ? [4, 5] : st === 6 ? [7, 8] : [9, 10]);
          term.render(st === 7 ? OUT.average : []);
        }
      };
    }
  });

  /* =========================================================
     11 · Summary
     ========================================================= */
  Deck.add({
    id: 'w02-summary', week: W, station: 'Summary',
    title: 'Week 02 on <span class="acc">one line</span>',
    ref: 'W02 p42',
    build(root) {
      const G = {
        v: () => [s('rect', { x: 8, y: 14, width: 84, height: 50, rx: 10, class: 'g' }), s('text', { x: 50, y: 50, 'text-anchor': 'middle', class: 'gt', text: '20' })],
        o: () => [s('text', { x: 50, y: 52, 'text-anchor': 'middle', class: 'gt', text: '+ ==' })],
        c: () => [s('polygon', { points: '50,8 88,39 50,70 12,39', class: 'g' })],
        l: () => [s('path', { d: 'M24,39 a26,24 0 1 0 26,-24', class: 'gl' }), s('path', { d: 'M42,6 L52,15 L42,24', class: 'gl' })],
        a: () => [0, 1, 2, 3].map(i => s('rect', { x: 6 + i * 22, y: 24, width: 22, height: 30, class: 'g' })),
        n: () => [s('rect', { x: 14, y: 12, width: 72, height: 54, rx: 10, class: 'g next' }), s('path', { d: 'M14,30 H86', class: 'gl next' })]
      };
      const items = [
        ['v', '<b>Variables</b> store values; <b>data types</b> decide what they can hold.'],
        ['o', '<b>Operators</b> build expressions.'],
        ['c', '<b>Conditional statements</b> make decisions.'],
        ['l', '<b>Loops</b> repeat code; <b>branching</b> alters the normal flow.'],
        ['a', '<b>Arrays</b> hold many values of one type, processed with loops.'],
        ['n', 'The foundation for <b>classes, objects, methods</b> and other OOP topics.']
      ];
      const rows = items.map(([g, t], i) => h('div.w02-sum-row' + (i === 5 ? '.next' : ''),
        h('div.w02-sum-stop'),
        s('svg', { viewBox: '0 0 100 78', width: 100, height: 78, class: 'w02-sum-g' }, ...G[g]()),
        h('div.w02-sum-t', { html: t })));
      const rail = h('div.w02-sum-rail', h('i'));
      root.append(h('div.w02-sum', rail, ...rows));
      return {
        steps: 6,
        go(st) {
          rows.forEach((r, i) => { cls(r, 'on', i <= st); cls(r, 'cur', i === st); });
          rail.firstChild.style.height = (Math.min(st, 5) / 5 * 100) + '%';
          cls(rail, 'next', st >= 5);
        }
      };
    }
  });
})();
