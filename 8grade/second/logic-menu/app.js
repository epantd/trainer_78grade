'use strict';

/* ==========================================================
   ТРЕНАЖЁР: Круги Эйлера — адаптированная программа
   Модульная структура с меню выбора модулей.
   ========================================================== */

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickN(arr, n) { return shuffle(arr).slice(0, n); }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function normFormula(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/\s+/g, '').replace(/[&|]/g, '').split('+').filter(x => x !== '').sort().join('+');
}

// Расширено до a..g — для 3-круговых формул
function evalUserExpression(expr, values, target) {
  if (!expr || !expr.trim()) return false;
  const cleaned = expr.replace(/\s+/g, '').toLowerCase();
  const substituted = cleaned.replace(/[abcdefg]/g, ch => values[ch]);
  if (!/^[0-9+\-()]+$/.test(substituted)) return false;
  let result;
  try { result = eval(substituted); } catch (e) { return false; }
  return Math.abs(result - target) < 0.001;
}

// ===================== SVG =====================

function getSVG2(labels, mode) {
  let texts = '';
  if (mode === 'letters') texts = '<text x="82" y="105" class="venn-text">a</text><text x="160" y="105" class="venn-text">b</text><text x="238" y="105" class="venn-text">c</text>';
  else if (mode === 'numbers') texts = '<text x="82" y="105" class="venn-text">1</text><text x="160" y="105" class="venn-text">2</text><text x="238" y="105" class="venn-text">3</text>';
  return `<svg viewBox="0 0 320 200" class="venn-svg">
    <defs>
      <clipPath id="clipA2"><circle cx="120" cy="100" r="70"/></clipPath>
      <clipPath id="clipB2"><circle cx="200" cy="100" r="70"/></clipPath>
      <mask id="maskA2"><rect width="100%" height="100%" fill="white"/><circle cx="120" cy="100" r="70" fill="black"/></mask>
      <mask id="maskB2"><rect width="100%" height="100%" fill="white"/><circle cx="200" cy="100" r="70" fill="black"/></mask>
    </defs>
    <g mask="url(#maskB2)"><circle cx="120" cy="100" r="70" class="venn-region" data-region="a"/></g>
    <g mask="url(#maskA2)"><circle cx="200" cy="100" r="70" class="venn-region" data-region="c"/></g>
    <g clip-path="url(#clipA2)"><circle cx="200" cy="100" r="70" class="venn-region" data-region="b"/></g>
    ${texts}
    <text x="70" y="20" class="venn-label">${labels[0]}</text>
    <text x="250" y="190" class="venn-label">${labels[1]}</text>
  </svg>`;
}

function getSVG3(labels, mode) {
  let texts = '';
  if (mode === 'letters') texts = '<text x="85" y="75" class="venn-text">a</text><text x="160" y="65" class="venn-text">b</text><text x="125" y="115" class="venn-text">c</text><text x="160" y="105" class="venn-text">d</text><text x="195" y="115" class="venn-text">e</text><text x="235" y="75" class="venn-text">f</text><text x="160" y="175" class="venn-text">g</text>';
  else if (mode === 'numbers') texts = '<text x="85" y="75" class="venn-text">1</text><text x="160" y="65" class="venn-text">2</text><text x="125" y="115" class="venn-text">3</text><text x="160" y="105" class="venn-text">4</text><text x="195" y="115" class="venn-text">5</text><text x="235" y="75" class="venn-text">6</text><text x="160" y="175" class="venn-text">7</text>';
  return `<svg viewBox="0 0 320 240" class="venn-svg">
    <defs>
      <clipPath id="clipA3"><circle cx="120" cy="80" r="65"/></clipPath>
      <clipPath id="clipB3"><circle cx="200" cy="80" r="65"/></clipPath>
      <clipPath id="clipC3"><circle cx="160" cy="140" r="65"/></clipPath>
      <mask id="maskA3"><rect width="100%" height="100%" fill="white"/><circle cx="120" cy="80" r="65" fill="black"/></mask>
      <mask id="maskB3"><rect width="100%" height="100%" fill="white"/><circle cx="200" cy="80" r="65" fill="black"/></mask>
      <mask id="maskC3"><rect width="100%" height="100%" fill="white"/><circle cx="160" cy="140" r="65" fill="black"/></mask>
    </defs>
    <g mask="url(#maskB3)"><g mask="url(#maskC3)"><circle cx="120" cy="80" r="65" class="venn-region" data-region="a"/></g></g>
    <g mask="url(#maskA3)"><g mask="url(#maskC3)"><circle cx="200" cy="80" r="65" class="venn-region" data-region="f"/></g></g>
    <g mask="url(#maskA3)"><g mask="url(#maskB3)"><circle cx="160" cy="140" r="65" class="venn-region" data-region="g"/></g></g>
    <g clip-path="url(#clipA3)"><g clip-path="url(#clipB3)"><g mask="url(#maskC3)"><circle cx="120" cy="80" r="65" class="venn-region" data-region="b"/></g></g></g>
    <g clip-path="url(#clipA3)"><g clip-path="url(#clipC3)"><g mask="url(#maskB3)"><circle cx="120" cy="80" r="65" class="venn-region" data-region="c"/></g></g></g>
    <g clip-path="url(#clipB3)"><g clip-path="url(#clipC3)"><g mask="url(#maskA3)"><circle cx="200" cy="80" r="65" class="venn-region" data-region="e"/></g></g></g>
    <g clip-path="url(#clipA3)"><g clip-path="url(#clipB3)"><circle cx="160" cy="140" r="65" class="venn-region" data-region="d"/></g></g>
    ${texts}
    <text x="70" y="20" class="venn-label">${labels[0]}</text>
    <text x="250" y="20" class="venn-label">${labels[1]}</text>
    <text x="160" y="232" class="venn-label" text-anchor="middle">${labels[2]}</text>
  </svg>`;
}

// ===================== ВСПОМОГАТЕЛЬНЫЕ =====================

const WORDS = ['Пушкин', 'Лермонтов', 'Гоголь', 'Толстой', 'Есенин', 'Блок', 'Ахматова', 'Цветаева', 'Бунин', 'Тургенев'];

function parts2(a, b, c) { return { a, b, c, A: a + b, B: b + c, U: a + b + c }; }
function parts3(v) { return { ...v, A: v.a + v.b + v.c + v.d, B: v.b + v.d + v.e + v.f, C: v.c + v.d + v.e + v.g, AB: v.b + v.d, BC: v.e + v.d, AC: v.c + v.d, ABC: v.d, U: v.a + v.b + v.c + v.d + v.e + v.f + v.g }; }

// ===================== ПОСТРОЕНИЕ МОДУЛЕЙ =====================

function buildOperatorsModule() {
  return {
    id: 'operators',
    title: 'Логические операторы',
    description: 'Что означают | и & в поисковых запросах',
    icon: '🔍',
    tasks: [
      {
        type: 'choice',
        instruction: 'Что означает логический оператор <b>|</b> в поисковом запросе?',
        options: [
          'Объединение: страницы, где есть хотя бы одно из слов',
          'Пересечение: страницы, где есть оба слова',
          'Исключение: страницы только с первым словом'
        ],
        correct: 'Объединение: страницы, где есть хотя бы одно из слов',
        explain: 'Оператор | (ИЛИ) расширяет поиск.'
      },
      {
        type: 'choice',
        instruction: 'Что означает логический оператор <b>&</b> в поисковом запросе?',
        options: [
          'Объединение: страницы, где есть хотя бы одно из слов',
          'Пересечение: страницы, где есть оба слова',
          'Исключение: страницы только с первым словом'
        ],
        correct: 'Пересечение: страницы, где есть оба слова',
        explain: 'Оператор & (И) сужает поиск.'
      }
    ]
  };
}

function buildVennClickModule() {
  const tasks = [];

  for (let i = 0; i < 5; i++) {
    const l = pickN(WORDS, 2);
    const variants = [
      { q: `${l[0]} | ${l[1]}`, regions: ['a', 'b', 'c'], explain: 'A | B — объединение: все части обоих кругов.' },
      { q: `${l[0]} & ${l[1]}`, regions: ['b'], explain: 'A & B — пересечение: общая часть.' },
      { q: `${l[0]} & -${l[1]}`, regions: ['a'], explain: 'A & -B — только «чистая» часть A (без B).' },
      { q: `${l[1]} & -${l[0]}`, regions: ['c'], explain: 'B & -A — только «чистая» часть B (без A).' },
      { q: `${l[0]}`, regions: ['a', 'b'], explain: 'A — весь первый круг (a + b).' }
    ];
    const v = variants[i];
    tasks.push({
      type: 'venn_click',
      instruction: `Нажмите на все области, соответствующие запросу <b>${escapeHtml(v.q)}</b>.`,
      svg: getSVG2(l, 'click'),
      correctRegions: v.regions,
      explain: v.explain
    });
  }

  for (let i = 0; i < 5; i++) {
    const l = pickN(WORDS, 3);
    const variants = [
      { q: `${l[0]} & ${l[1]} & ${l[2]}`, regions: ['d'], explain: 'A & B & C — центр диаграммы (d).' },
      { q: `${l[0]} & ${l[1]}`, regions: ['b', 'd'], explain: 'A & B = b + d.' },
      { q: `(${l[0]} | ${l[1]}) & ${l[2]}`, regions: ['c', 'd', 'e'], explain: '(A | B) & C = c + d + e.' },
      { q: `${l[0]} & -${l[1]} & -${l[2]}`, regions: ['a'], explain: 'Только A, без B и без C — это a.' },
      { q: `(${l[0]} & ${l[1]}) | ${l[2]}`, regions: ['b', 'c', 'd', 'e', 'g'], explain: '(A & B) | C = b + c + d + e + g.' }
    ];
    const v = variants[i];
    tasks.push({
      type: 'venn_click',
      instruction: `Нажмите на все области, соответствующие запросу <b>${escapeHtml(v.q)}</b>.`,
      svg: getSVG3(l, 'click'),
      correctRegions: v.regions,
      explain: v.explain
    });
  }

  return {
    id: 'venn-click',
    title: 'Клики по диаграмме',
    description: 'Нажмите на области, соответствующие запросу',
    icon: '🎯',
    tasks
  };
}

function buildTableFormulaModule() {
  const tasks = [];

  {
    const l = pickN(WORDS, 2);
    const p = parts2(randInt(150, 400), randInt(60, 180), randInt(150, 400));
    tasks.push({
      type: 'table_map',
      instruction: 'Подпишите каждую строку таблицы буквенным выражением.',
      svg: getSVG2(l, 'letters'),
      rows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} & ${l[1]}`, count: p.b, correct: 'b' },
        { q: `${l[0]} | ${l[1]}`, count: p.U, correct: 'a+b+c' }
      ],
      explain: 'A = a+b, B = b+c, A&B = b, A|B = a+b+c.'
    });
  }

  for (let i = 0; i < 2; i++) {
    const l = pickN(WORDS, 3);
    const p = parts3({ a: randInt(100, 200), b: randInt(50, 100), c: randInt(50, 100), d: randInt(20, 50), e: randInt(50, 100), f: randInt(100, 200), g: randInt(100, 200) });
    tasks.push({
      type: 'table_map',
      instruction: 'Подпишите каждую строку таблицы буквенным выражением (три круга).',
      svg: getSVG3(l, 'letters'),
      rows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' }
      ],
      explain: 'См. диаграмму.'
    });
  }

  return {
    id: 'table-formula',
    title: 'Таблицы и формулы',
    description: 'Подпишите строки таблицы буквенными выражениями',
    icon: '📊',
    tasks
  };
}

/* ==========================================================
   МОДУЛЬ «НАЙДИ ИСКОМОЕ» — 14 заданий:
     1–4:  stage 1 — только подписать известные строки
     5–9:  stage 2 — подписать строки + написать ФОРМУЛУ искомого
     10–14: table_solve — подписать + формула + численный ответ
   ========================================================== */
function buildFindTargetModule() {
  const tasks = [];

  // ============================================================
  // СТАДИЯ 1 (4 задания) — только подписать известные строки
  // ============================================================

  // 1. 2 круга, искомое A&B
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'table_target',
      stage: 1,
      instruction: 'Подпишите каждую строку таблицы буквенным выражением. Искомое пока не трогаем — этому научимся в следующих заданиях.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} | ${l[1]}`, count: p.U, correct: 'a+b+c' }
      ],
      targetQuery: `${l[0]} & ${l[1]}`,
      explain: 'A = a+b, B = b+c, A|B = a+b+c.'
    });
  }

  // 2. 2 круга, искомое A|B
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'table_target',
      stage: 1,
      instruction: 'Подпишите каждую строку таблицы буквенным выражением.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} & ${l[1]}`, count: p.b, correct: 'b' }
      ],
      targetQuery: `${l[0]} | ${l[1]}`,
      explain: 'A = a+b, B = b+c, A&B = b.'
    });
  }

  // 3. 3 круга, искомое A&B&C
  {
    const l = pickN(WORDS, 3);
    const p = parts3({ a: randInt(100, 200), b: randInt(50, 100), c: randInt(50, 100), d: randInt(20, 50), e: randInt(50, 100), f: randInt(100, 200), g: randInt(100, 200) });
    tasks.push({
      type: 'table_target',
      stage: 1,
      instruction: 'Подпишите каждую строку таблицы буквенным выражением.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} | ${l[1]} | ${l[2]}`, count: p.U, correct: 'a+b+c+d+e+f+g' }
      ],
      targetQuery: `${l[0]} & ${l[1]} & ${l[2]}`,
      explain: 'A = a+b+c+d, B = b+d+e+f, C = c+d+e+g, A|B|C = a+b+c+d+e+f+g.'
    });
  }

  // 4. 3 круга, искомое A|B|C
  {
    const l = pickN(WORDS, 3);
    const p = parts3({ a: randInt(100, 200), b: randInt(50, 100), c: randInt(50, 100), d: randInt(20, 50), e: randInt(50, 100), f: randInt(100, 200), g: randInt(100, 200) });
    tasks.push({
      type: 'table_target',
      stage: 1,
      instruction: 'Подпишите каждую строку таблицы буквенным выражением.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' }
      ],
      targetQuery: `${l[0]} | ${l[1]} | ${l[2]}`,
      explain: 'Все строки подписаны. В следующем задании будем учиться составлять формулу.'
    });
  }

  // ============================================================
  // СТАДИЯ 2 (5 заданий) — подписать + написать ФОРМУЛУ искомого
  // ============================================================

  // 5. 2 круга, A&B → (a+b)+(b+c)-(a+b+c)
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'table_target',
      stage: 2,
      instruction: 'Подпишите известные строки таблицы и составьте ФОРМУЛУ для искомого (без числа). Используйте буквы a, b, c и знаки + и −. Например: (a+b)+(b+c)-(a+b+c).',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} | ${l[1]}`, count: p.U, correct: 'a+b+c' }
      ],
      targetQuery: `${l[0]} & ${l[1]}`,
      targetCorrect: '(a+b)+(b+c)-(a+b+c)',
      targetAnswer: b,
      values: { a, b, c, d: 0 },
      explain: `A&B = (a+b) + (b+c) − (a+b+c) = b.`
    });
  }

  // 6. 2 круга, A&-B → (a+b)-b
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150);
    tasks.push({
      type: 'table_target',
      stage: 2,
      instruction: 'Подпишите известные строки таблицы и составьте ФОРМУЛУ для искомого (без числа).',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: a + b, correct: 'a+b' },
        { q: `${l[0]} & ${l[1]}`, count: b, correct: 'b' }
      ],
      targetQuery: `${l[0]} & -${l[1]}`,
      targetCorrect: '(a+b)-b',
      targetAnswer: a,
      values: { a, b, c: 0, d: 0 },
      explain: `A&-B = (a+b) − b = a.`
    });
  }

  // 7. 2 круга, A|B → (a+b)+(b+c)-b
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'table_target',
      stage: 2,
      instruction: 'Подпишите известные строки таблицы и составьте ФОРМУЛУ для искомого (без числа).',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} & ${l[1]}`, count: p.b, correct: 'b' }
      ],
      targetQuery: `${l[0]} | ${l[1]}`,
      targetCorrect: '(a+b)+(b+c)-b',
      targetAnswer: p.U,
      values: { a, b, c, d: 0 },
      explain: `A|B = (a+b) + (b+c) − b = a+b+c.`
    });
  }

  // 8. 3 круга, A&B&C → U − A − B − C + AB + AC + BC
  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'table_target',
      stage: 2,
      instruction: 'Подпишите известные строки таблицы и составьте ФОРМУЛУ для искомого (без числа).',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]} | ${l[1]} | ${l[2]}`, count: p.U, correct: 'a+b+c+d+e+f+g' },
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' }
      ],
      targetQuery: `${l[0]} & ${l[1]} & ${l[2]}`,
      targetCorrect: '(a+b+c+d+e+f+g)-(a+b+c+d)-(b+d+e+f)-(c+d+e+g)+(b+d)+(e+d)+(c+d)',
      targetAnswer: p.ABC,
      values: { a, b, c, d, e, f, g },
      explain: `A&B&C = (A|B|C) − A − B − C + (A&B) + (B&C) + (A&C) = d.`
    });
  }

  // 9. 3 круга, A|B|C → A + B + C − AB − AC − BC + ABC
  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'table_target',
      stage: 2,
      instruction: 'Подпишите известные строки таблицы и составьте ФОРМУЛУ для искомого (без числа).',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' },
        { q: `${l[0]} & ${l[1]} & ${l[2]}`, count: p.ABC, correct: 'd' }
      ],
      targetQuery: `${l[0]} | ${l[1]} | ${l[2]}`,
      targetCorrect: '(a+b+c+d)+(b+d+e+f)+(c+d+e+g)-(b+d)-(e+d)-(c+d)+d',
      targetAnswer: p.U,
      values: { a, b, c, d, e, f, g },
      explain: `A|B|C = A + B + C − (A&B) − (B&C) − (A&C) + (A&B&C) = a+b+c+d+e+f+g.`
    });
  }

  // ============================================================
  // СТАДИЯ 3 (5 заданий) — table_solve: подписать + формула + число
  // ============================================================

  // 10. 2 круга, A&B
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'table_solve',
      instruction: 'Подпишите известные строки, составьте ФОРМУЛУ для искомого и вычислите число.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} | ${l[1]}`, count: p.U, correct: 'a+b+c' }
      ],
      targetQuery: `${l[0]} & ${l[1]}`,
      targetCorrect: '(a+b)+(b+c)-(a+b+c)',
      targetAnswer: b,
      values: { a, b, c, d: 0 },
      explain: `A&B = ${p.A} + ${p.B} − ${p.U} = ${b}.`
    });
  }

  // 11. 2 круга, A&-B
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150);
    tasks.push({
      type: 'table_solve',
      instruction: 'Подпишите известные строки, составьте ФОРМУЛУ для искомого и вычислите число.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: a + b, correct: 'a+b' },
        { q: `${l[0]} & ${l[1]}`, count: b, correct: 'b' }
      ],
      targetQuery: `${l[0]} & -${l[1]}`,
      targetCorrect: '(a+b)-b',
      targetAnswer: a,
      values: { a, b, c: 0, d: 0 },
      explain: `A&-B = ${a + b} − ${b} = ${a}.`
    });
  }

  // 12. 2 круга, A|B
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'table_solve',
      instruction: 'Подпишите известные строки, составьте ФОРМУЛУ для искомого и вычислите число.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} & ${l[1]}`, count: p.b, correct: 'b' }
      ],
      targetQuery: `${l[0]} | ${l[1]}`,
      targetCorrect: '(a+b)+(b+c)-b',
      targetAnswer: p.U,
      values: { a, b, c, d: 0 },
      explain: `A|B = ${p.A} + ${p.B} − ${p.b} = ${p.U}.`
    });
  }

  // 13. 3 круга, A&B&C
  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'table_solve',
      instruction: 'Подпишите известные строки, составьте ФОРМУЛУ для искомого и вычислите число.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]} | ${l[1]} | ${l[2]}`, count: p.U, correct: 'a+b+c+d+e+f+g' },
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' }
      ],
      targetQuery: `${l[0]} & ${l[1]} & ${l[2]}`,
      targetCorrect: '(a+b+c+d+e+f+g)-(a+b+c+d)-(b+d+e+f)-(c+d+e+g)+(b+d)+(e+d)+(c+d)',
      targetAnswer: p.ABC,
      values: { a, b, c, d, e, f, g },
      explain: `A&B&C = ${p.U} − ${p.A} − ${p.B} − ${p.C} + ${p.AB} + ${p.BC} + ${p.AC} = ${p.ABC}.`
    });
  }

  // 14. 3 круга, A|B|C
  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'table_solve',
      instruction: 'Подпишите известные строки, составьте ФОРМУЛУ для искомого и вычислите число.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' },
        { q: `${l[0]} & ${l[1]} & ${l[2]}`, count: p.ABC, correct: 'd' }
      ],
      targetQuery: `${l[0]} | ${l[1]} | ${l[2]}`,
      targetCorrect: '(a+b+c+d)+(b+d+e+f)+(c+d+e+g)-(b+d)-(e+d)-(c+d)+d',
      targetAnswer: p.U,
      values: { a, b, c, d, e, f, g },
      explain: `A|B|C = ${p.A} + ${p.B} + ${p.C} − ${p.AB} − ${p.BC} − ${p.AC} + ${p.ABC} = ${p.U}.`
    });
  }

  return {
    id: 'find-target',
    title: 'Найди искомое',
    description: 'Подпишите известное, найдите искомое',
    icon: '🔎',
    tasks
  };
}

function buildExpressionModule() {
  const tasks = [];

  {
    const a = randInt(200, 500), b = randInt(80, 180);
    tasks.push({
      type: 'expression',
      instruction: 'Даны известные величины. Составьте формулу для нахождения <b>a</b> через известные блоки и введите её.\nИспользуйте буквы a, b, c, d и знаки + и −. Например: (a+b)-b',
      svg: getSVG2(['A', 'B'], 'letters'),
      known: [
        { expr: '(a+b)', value: a + b },
        { expr: '(b)', value: b }
      ],
      target: a,
      targetLabel: 'a',
      values: { a, b, c: 0, d: 0 },
      correctFormula: '(a+b)-b',
      explain: `a = (a+b) − b = ${a + b} − ${b} = ${a}.`
    });
  }

  {
    const a = randInt(200, 500), b = randInt(80, 180), c = randInt(150, 400);
    tasks.push({
      type: 'expression',
      instruction: 'Даны известные величины. Составьте формулу для нахождения <b>b</b> через известные блоки.',
      svg: getSVG2(['A', 'B'], 'letters'),
      known: [
        { expr: '(a+b)', value: a + b },
        { expr: '(b+c)', value: b + c },
        { expr: '(a+b+c)', value: a + b + c }
      ],
      target: b,
      targetLabel: 'b',
      values: { a, b, c, d: 0 },
      correctFormula: '(a+b)+(b+c)-(a+b+c)',
      explain: `b = (a+b) + (b+c) − (a+b+c) = ${a + b} + ${b + c} − ${a + b + c} = ${b}.`
    });
  }

  {
    const a = randInt(150, 350), b = randInt(80, 180), c = randInt(150, 350);
    tasks.push({
      type: 'expression',
      instruction: 'Даны известные величины. Составьте формулу для нахождения <b>a+c</b> через известные блоки.',
      svg: getSVG2(['A', 'B'], 'letters'),
      known: [
        { expr: '(a+b+c)', value: a + b + c },
        { expr: '(b)', value: b }
      ],
      target: a + c,
      targetLabel: 'a+c',
      values: { a, b, c, d: 0 },
      correctFormula: '(a+b+c)-b',
      explain: `a+c = (a+b+c) − b = ${a + b + c} − ${b} = ${a + c}.`
    });
  }

  {
    const a = randInt(150, 350), b = randInt(60, 120), c = randInt(60, 120), d = randInt(20, 50);
    tasks.push({
      type: 'expression',
      instruction: 'Даны известные величины (диаграмма из трёх кругов). Составьте формулу для нахождения <b>a</b> — «чистой» части первого круга.',
      svg: getSVG3(['A', 'B', 'C'], 'letters'),
      known: [
        { expr: '(a+b+c+d)', value: a + b + c + d },
        { expr: '(b+d)', value: b + d },
        { expr: '(c+d)', value: c + d },
        { expr: '(d)', value: d }
      ],
      target: a,
      targetLabel: 'a',
      values: { a, b, c, d },
      correctFormula: '(a+b+c+d)-(b+d)-(c+d)+d',
      explain: `a = (a+b+c+d) − (b+d) − (c+d) + d = ${a + b + c + d} − ${b + d} − ${c + d} + ${d} = ${a}.`
    });
  }

  {
    const a = randInt(150, 350), b = randInt(80, 180);
    tasks.push({
      type: 'expression',
      instruction: 'Даны известные величины. Составьте формулу для нахождения <b>b</b> через известные блоки.',
      svg: getSVG2(['A', 'B'], 'letters'),
      known: [
        { expr: '(a+b)', value: a + b },
        { expr: '(a)', value: a }
      ],
      target: b,
      targetLabel: 'b',
      values: { a, b, c: 0, d: 0 },
      correctFormula: '(a+b)-a',
      explain: `b = (a+b) − a = ${a + b} − ${a} = ${b}.`
    });
  }

  return {
    id: 'expression',
    title: 'Составление выражения',
    description: 'Постройте формулу из известных блоков',
    icon: '✏️',
    tasks
  };
}

function buildSignFormulaCountModule() {
  const tasks = [];

  // 8.1
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'sign_formula_count',
      instruction: 'Подпишите известные строки таблицы, составьте формулу для искомого и вычислите ответ.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b' },
        { q: `${l[1]}`, count: p.B, correct: 'b+c' },
        { q: `${l[0]} | ${l[1]}`, count: p.U, correct: 'a+b+c' }
      ],
      targetQuery: `${l[0]} & ${l[1]}`,
      values: { a, b, c, d: 0 },
      target: b,
      correctFormula: '(a+b)+(b+c)-(a+b+c)',
      answer: b,
      explain: `A&B = b = (a+b) + (b+c) − (a+b+c) = ${p.A} + ${p.B} − ${p.U} = ${b}.`
    });
  }

  // 8.2
  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150);
    tasks.push({
      type: 'sign_formula_count',
      instruction: 'Подпишите известные строки, составьте формулу и вычислите.',
      svg: getSVG2(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: a + b, correct: 'a+b' },
        { q: `${l[0]} & ${l[1]}`, count: b, correct: 'b' }
      ],
      targetQuery: `${l[0]} & -${l[1]}`,
      values: { a, b, c: 0, d: 0 },
      target: a,
      correctFormula: '(a+b)-b',
      answer: a,
      explain: `A&-B = a = (a+b) − b = ${a + b} − ${b} = ${a}.`
    });
  }

  // 8.3 — values с e, f, g
  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'sign_formula_count',
      instruction: 'Подпишите известные строки, составьте формулу и вычислите.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]} | ${l[1]} | ${l[2]}`, count: p.U, correct: 'a+b+c+d+e+f+g' },
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' }
      ],
      targetQuery: `${l[0]} & ${l[1]} & ${l[2]}`,
      values: { a, b, c, d, e, f, g },
      target: d,
      correctFormula: '(a+b+c+d+e+f+g)-(a+b+c+d)-(b+d+e+f)-(c+d+e+g)+(b+d)+(e+d)+(c+d)',
      answer: d,
      explain: `A&B&C = d = ${p.U} − ${p.A} − ${p.B} − ${p.C} + ${p.AB} + ${p.BC} + ${p.AC} = ${d}.`
    });
  }

  // 8.4 — values с e, f, g
  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'sign_formula_count',
      instruction: 'Подпишите известные строки, составьте формулу и вычислите.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' },
        { q: `${l[0]} & ${l[1]} & ${l[2]}`, count: p.ABC, correct: 'd' }
      ],
      targetQuery: `${l[0]} | ${l[1]} | ${l[2]}`,
      values: { a, b, c, d, e, f, g },
      target: p.U,
      correctFormula: '(a+b+c+d)+(b+d+e+f)+(c+d+e+g)-(b+d)-(e+d)-(c+d)+d',
      answer: p.U,
      explain: `A|B|C = a+b+c+d+e+f+g = ${p.A} + ${p.B} + ${p.C} − ${p.AB} − ${p.BC} − ${p.AC} + ${p.ABC} = ${p.U}.`
    });
  }

  return {
    id: 'sign-formula-count',
    title: 'Подпиши и посчитай',
    description: 'Подпишите строки, составьте формулу, вычислите',
    icon: '📝',
    tasks
  };
}

function buildFullModule() {
  const tasks = [];

  for (let i = 0; i < 3; i++) {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    const targets = [
      { query: `${l[0]} & ${l[1]}`, expr: 'b', answer: b,
        known: [
          { q: `${l[0]}`, count: p.A, correct: 'a+b' },
          { q: `${l[1]}`, count: p.B, correct: 'b+c' },
          { q: `${l[0]} | ${l[1]}`, count: p.U, correct: 'a+b+c' }
        ] },
      { query: `${l[0]} & -${l[1]}`, expr: 'a', answer: a,
        known: [
          { q: `${l[0]}`, count: p.A, correct: 'a+b' },
          { q: `${l[0]} & ${l[1]}`, count: p.b, correct: 'b' }
        ] },
      { query: `${l[0]} | ${l[1]}`, expr: 'a+b+c', answer: p.U,
        known: [
          { q: `${l[0]}`, count: p.A, correct: 'a+b' },
          { q: `${l[1]}`, count: p.B, correct: 'b+c' },
          { q: `${l[0]} & ${l[1]}`, count: p.b, correct: 'b' }
        ] }
    ];
    const t = targets[i];
    tasks.push({
      type: 'full',
      instruction: 'Решите по алгоритму: ① диаграмма ② известные ③ искомое ④ число.',
      svg: getSVG2(l, 'letters'),
      knownRows: t.known,
      target: { query: t.query, expr: t.expr, answer: t.answer },
      explain: `${t.query} = ${t.expr} = ${t.answer}.`
    });
  }

  for (let i = 0; i < 3; i++) {
    const l = pickN(WORDS, 3);
    const p = parts3({ a: randInt(100, 200), b: randInt(50, 100), c: randInt(50, 100), d: randInt(20, 50), e: randInt(50, 100), f: randInt(100, 200), g: randInt(100, 200) });
    tasks.push({
      type: 'full',
      instruction: 'Решите по алгоритму. Найдите пересечение трёх множеств.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]} | ${l[1]} | ${l[2]}`, count: p.U, correct: 'a+b+c+d+e+f+g' },
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' }
      ],
      target: { query: `${l[0]} & ${l[1]} & ${l[2]}`, expr: 'd', answer: p.ABC },
      explain: `A&B&C = ${p.U} − ${p.A} − ${p.B} − ${p.C} + ${p.AB} + ${p.BC} + ${p.AC} = ${p.ABC}.`
    });
  }

  for (let i = 0; i < 4; i++) {
    const l = pickN(WORDS, 3);
    const p = parts3({ a: randInt(100, 200), b: randInt(50, 100), c: randInt(50, 100), d: randInt(20, 50), e: randInt(50, 100), f: randInt(100, 200), g: randInt(100, 200) });
    tasks.push({
      type: 'full',
      instruction: 'Решите по алгоритму. Найдите объединение трёх множеств.',
      svg: getSVG3(l, 'letters'),
      knownRows: [
        { q: `${l[0]}`, count: p.A, correct: 'a+b+c+d' },
        { q: `${l[1]}`, count: p.B, correct: 'b+d+e+f' },
        { q: `${l[2]}`, count: p.C, correct: 'c+d+e+g' },
        { q: `${l[0]} & ${l[1]}`, count: p.AB, correct: 'b+d' },
        { q: `${l[1]} & ${l[2]}`, count: p.BC, correct: 'e+d' },
        { q: `${l[0]} & ${l[2]}`, count: p.AC, correct: 'c+d' },
        { q: `${l[0]} & ${l[1]} & ${l[2]}`, count: p.ABC, correct: 'd' }
      ],
      target: { query: `${l[0]} | ${l[1]} | ${l[2]}`, expr: 'a+b+c+d+e+f+g', answer: p.U },
      explain: `A|B|C = ${p.A} + ${p.B} + ${p.C} − ${p.AB} − ${p.BC} − ${p.AC} + ${p.ABC} = ${p.U}.`
    });
  }

  return {
    id: 'full',
    title: 'Полный алгоритм',
    description: 'Диаграмма → известные → искомое → ответ',
    icon: '🧩',
    tasks
  };
}

function buildAnswerOnlyModule() {
  const tasks = [];

  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150), c = randInt(200, 400);
    const p = parts2(a, b, c);
    tasks.push({
      type: 'answer_only',
      instruction: `Найдите число страниц по запросу <b>${escapeHtml(l[0])} &amp; ${escapeHtml(l[1])}</b>.\nВведите только число.`,
      rows: [
        { q: `${l[0]}`, count: p.A },
        { q: `${l[1]}`, count: p.B },
        { q: `${l[0]} | ${l[1]}`, count: p.U }
      ],
      answer: b,
      explain: `A&B = ${p.A} + ${p.B} − ${p.U} = ${b}.`
    });
  }

  {
    const l = pickN(WORDS, 2);
    const a = randInt(200, 400), b = randInt(80, 150);
    tasks.push({
      type: 'answer_only',
      instruction: `Найдите число страниц для <b>${escapeHtml(l[0])} &amp; -${escapeHtml(l[1])}</b>.\nВведите только число.`,
      rows: [
        { q: `${l[0]}`, count: a + b },
        { q: `${l[0]} & ${l[1]}`, count: b }
      ],
      answer: a,
      explain: `A&-B = ${a + b} − ${b} = ${a}.`
    });
  }

  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'answer_only',
      instruction: `Найдите <b>${escapeHtml(l[0])} &amp; ${escapeHtml(l[1])} &amp; ${escapeHtml(l[2])}</b>.\nВведите только число.`,
      rows: [
        { q: `${l[0]} | ${l[1]} | ${l[2]}`, count: p.U },
        { q: `${l[0]}`, count: p.A },
        { q: `${l[1]}`, count: p.B },
        { q: `${l[2]}`, count: p.C },
        { q: `${l[0]} & ${l[1]}`, count: p.AB },
        { q: `${l[1]} & ${l[2]}`, count: p.BC },
        { q: `${l[0]} & ${l[2]}`, count: p.AC }
      ],
      answer: d,
      explain: `A&B&C = ${p.U} − ${p.A} − ${p.B} − ${p.C} + ${p.AB} + ${p.BC} + ${p.AC} = ${d}.`
    });
  }

  {
    const l = pickN(WORDS, 3);
    const a = randInt(100, 200), b = randInt(50, 100), c = randInt(50, 100), d = randInt(20, 50), e = randInt(50, 100), f = randInt(100, 200), g = randInt(100, 200);
    const p = parts3({ a, b, c, d, e, f, g });
    tasks.push({
      type: 'answer_only',
      instruction: `Найдите <b>${escapeHtml(l[0])} | ${escapeHtml(l[1])} | ${escapeHtml(l[2])}</b>.\nВведите только число.`,
      rows: [
        { q: `${l[0]}`, count: p.A },
        { q: `${l[1]}`, count: p.B },
        { q: `${l[2]}`, count: p.C },
        { q: `${l[0]} & ${l[1]}`, count: p.AB },
        { q: `${l[1]} & ${l[2]}`, count: p.BC },
        { q: `${l[0]} & ${l[2]}`, count: p.AC },
        { q: `${l[0]} & ${l[1]} & ${l[2]}`, count: p.ABC }
      ],
      answer: p.U,
      explain: `A|B|C = ${p.A} + ${p.B} + ${p.C} − ${p.AB} − ${p.BC} − ${p.AC} + ${p.ABC} = ${p.U}.`
    });
  }

  return {
    id: 'answer-only',
    title: 'Просто посчитай',
    description: 'Таблица дана — введите только число',
    icon: '🔢',
    tasks
  };
}

function generateModules() {
  return [
    buildOperatorsModule(),
    buildVennClickModule(),
    buildTableFormulaModule(),
    buildFindTargetModule(),
    buildExpressionModule(),
    buildSignFormulaCountModule(),
    buildFullModule(),
    buildAnswerOnlyModule()
  ];
}

// ===================== СОСТОЯНИЕ =====================

const state = {
  modules: [],
  moduleIndex: -1,
  results: {},
  qIndex: 0,
  correct: 0,
  answered: false,
  selection: null
};

const el = {
  progressWrap: document.getElementById('progressWrap'),
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),

  screenMenu: document.getElementById('screen-menu'),
  screenQuiz: document.getElementById('screen-quiz'),
  screenResult: document.getElementById('screen-result'),

  menuStats: document.getElementById('menuStats'),
  moduleList: document.getElementById('moduleList'),

  instruction: document.getElementById('instruction'),
  taskBody: document.getElementById('taskBody'),
  feedback: document.getElementById('feedback'),
  checkBtn: document.getElementById('checkBtn'),
  nextBtn: document.getElementById('nextBtn'),
  menuBtn: document.getElementById('menuBtn'),

  finishEmoji: document.getElementById('finishEmoji'),
  finishTitle: document.getElementById('finishTitle'),
  finishText: document.getElementById('finishText'),
  retryBtn: document.getElementById('retryBtn'),
  resultNextBtn: document.getElementById('resultNextBtn'),
  resultMenuBtn: document.getElementById('resultMenuBtn')
};

function currentModule() { return state.modules[state.moduleIndex]; }
function currentTasks() { return currentModule().tasks; }
function currentTask() { return currentTasks()[state.qIndex]; }

function setFeedback(kind, text) {
  el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
  el.feedback.innerHTML = text || '';
}

function updateProgress(done) {
  const total = currentTasks().length;
  const d = state.qIndex + (done ? 1 : 0);
  el.progressText.textContent = `Задание ${state.qIndex + 1} из ${total}`;
  el.progressFill.style.width = Math.round((d / total) * 100) + '%';
}

function showScreen(name) {
  el.screenMenu.hidden = name !== 'menu';
  el.screenQuiz.hidden = name !== 'quiz';
  el.screenResult.hidden = name !== 'result';
  el.progressWrap.hidden = name !== 'quiz';
}

// ===================== МЕНЮ =====================

function renderMenu() {
  showScreen('menu');

  const doneCount = Object.values(state.results).filter(r => r.done).length;
  el.menuStats.textContent = `Пройдено модулей: ${doneCount} из ${state.modules.length}`;

  el.moduleList.innerHTML = '';
  state.modules.forEach((m, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'module-card';

    const res = state.results[m.id];
    let badge = '';
    if (res && res.done) {
      const pct = Math.round((res.correct / res.total) * 100);
      const cls = pct === 100 ? 'ok' : 'partial';
      badge = `<span class="module-card-result ${cls}">✔ ${res.correct}/${res.total}</span>`;
    } else {
      badge = `<span class="module-card-result">${m.tasks.length} заданий</span>`;
    }

    card.innerHTML = `
      <div class="module-card-icon">${m.icon || '📘'}</div>
      <div class="module-card-body">
        <div class="module-card-title">${escapeHtml(m.title)}</div>
        <div class="module-card-meta">${escapeHtml(m.description || '')}</div>
      </div>
      ${badge}
    `;
    card.addEventListener('click', () => startModule(i));
    el.moduleList.appendChild(card);
  });
}

function startModule(index) {
  state.moduleIndex = index;
  state.qIndex = 0;
  state.correct = 0;
  state.answered = false;
  showScreen('quiz');
  renderTask();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToMenu() {
  state.moduleIndex = -1;
  renderMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================== РЕНДЕР ЗАДАНИЯ =====================

function renderTask() {
  const q = currentTask();
  state.answered = false;
  state.selection = null;

  el.instruction.innerHTML = q.instruction;
  el.taskBody.innerHTML = '';
  setFeedback('', '');

  el.checkBtn.hidden = false;
  el.checkBtn.disabled = false;
  el.nextBtn.hidden = true;
  el.nextBtn.textContent = (state.qIndex === currentTasks().length - 1) ? 'Завершить ✓' : 'Далее →';
  updateProgress(false);

  if (q.svg) {
    const c = document.createElement('div');
    c.className = 'venn-container';
    c.innerHTML = q.svg;
    el.taskBody.appendChild(c);
  }

  if (q.type === 'choice') renderChoice(q);
  else if (q.type === 'venn_click') renderVennClick(q);
  else if (q.type === 'expression') renderExpression(q);
  else if (q.type === 'sign_formula_count') renderSignFormulaCount(q);
  else if (q.type === 'answer_only') renderAnswerOnly(q);
  else if (q.type === 'table_map') renderTableMap(q);
  else if (q.type === 'table_target') renderTableTarget(q);
  else if (q.type === 'table_solve') renderTableSolve(q);
  else if (q.type === 'full') renderFull(q);
}

function renderChoice(q) {
  const wrap = document.createElement('div');
  wrap.className = 'options';
  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'option'; btn.textContent = opt;
    btn.addEventListener('click', () => {
      if (state.answered) return;
      state.selection = opt;
      Array.from(wrap.children).forEach(c => c.classList.toggle('selected', c === btn));
    });
    wrap.appendChild(btn);
  });
  el.taskBody.appendChild(wrap);
}

function renderVennClick(q) {
  state.selection = new Set();
  el.taskBody.querySelectorAll('.venn-region').forEach(region => {
    region.addEventListener('click', () => {
      if (state.answered) return;
      const r = region.dataset.region;
      if (state.selection.has(r)) {
        state.selection.delete(r);
        region.classList.remove('selected');
      } else {
        state.selection.add(r);
        region.classList.add('selected');
      }
    });
  });
}

function renderExpression(q) {
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Известно</th><th>Значение</th></tr>';
  q.known.forEach(row => {
    html += `<tr><td>${escapeHtml(row.expr)}</td><td class="center">${row.value}</td></tr>`;
  });
  table.innerHTML = html;
  el.taskBody.appendChild(table);

  const box = document.createElement('div');
  box.className = 'step-box';
  box.innerHTML = `<h4>Составьте формулу для <b>${escapeHtml(q.targetLabel)}</b>:</h4>`;
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.placeholder = 'Например: (a+b)-b';
  inp.style.width = '280px';
  box.appendChild(inp);
  el.taskBody.appendChild(box);
  state.selection = inp;
  setTimeout(() => inp.focus(), 100);
}

function renderSignFormulaCount(q) {
  state.selection = { exprs: [], formula: null, answer: null };
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Запрос</th><th>Страниц</th><th>Буквенное выражение</th></tr>';
  q.knownRows.forEach((row, i) => {
    html += `<tr><td>${escapeHtml(row.q)}</td><td class="center">${row.count}</td><td class="center"><input type="text" data-idx="${i}" placeholder="a+b"></td></tr>`;
  });
  table.innerHTML = html;
  el.taskBody.appendChild(table);
  table.querySelectorAll('input[data-idx]').forEach(inp => state.selection.exprs.push(inp));

  const box1 = document.createElement('div');
  box1.className = 'step-box';
  box1.innerHTML = `<h4>③ Составьте формулу для <b>${escapeHtml(q.targetQuery)}</b>:</h4>`;
  const formulaInp = document.createElement('input');
  formulaInp.type = 'text'; formulaInp.placeholder = 'Например: (a+b)-b';
  formulaInp.style.width = '280px';
  box1.appendChild(formulaInp);
  el.taskBody.appendChild(box1);
  state.selection.formula = formulaInp;

  const box2 = document.createElement('div');
  box2.className = 'step-box';
  box2.innerHTML = '<h4>④ Вычислите число:</h4>';
  const ansInp = document.createElement('input');
  ansInp.type = 'text'; ansInp.inputMode = 'numeric'; ansInp.placeholder = 'Число';
  box2.appendChild(ansInp);
  el.taskBody.appendChild(box2);
  state.selection.answer = ansInp;

  setTimeout(() => state.selection.exprs[0]?.focus(), 100);
}

function renderAnswerOnly(q) {
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Запрос</th><th>Страниц</th></tr>';
  q.rows.forEach(row => {
    html += `<tr><td>${escapeHtml(row.q)}</td><td class="center">${row.count}</td></tr>`;
  });
  table.innerHTML = html;
  el.taskBody.appendChild(table);

  const wrap = document.createElement('div');
  wrap.className = 'input-wrap';
  const inp = document.createElement('input');
  inp.type = 'text'; inp.inputMode = 'numeric'; inp.className = 'input-answer'; inp.placeholder = 'Введите число';
  wrap.appendChild(inp);
  el.taskBody.appendChild(wrap);
  state.selection = inp;
  setTimeout(() => inp.focus(), 100);
}

function renderTableMap(q) {
  state.selection = [];
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Запрос</th><th>Страниц</th><th>Буквенное выражение</th></tr>';
  q.rows.forEach((row, i) => {
    html += `<tr><td>${escapeHtml(row.q)}</td><td class="center">${row.count}</td><td class="center"><input type="text" data-idx="${i}" placeholder="a+b"></td></tr>`;
  });
  table.innerHTML = html;
  el.taskBody.appendChild(table);
  table.querySelectorAll('input').forEach(inp => state.selection.push(inp));
  setTimeout(() => state.selection[0]?.focus(), 100);
}

// Обновлено: поддержка stage 1 (без поля для искомого) и stage 2 (с полем для формулы)
function renderTableTarget(q) {
  state.selection = { knownExprs: [], targetExpr: null };
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Запрос</th><th>Страниц</th><th>Буквенное выражение</th></tr>';
  q.knownRows.forEach((row, i) => {
    html += `<tr><td>${escapeHtml(row.q)}</td><td class="center">${row.count}</td><td class="center"><input type="text" data-idx="${i}" placeholder="a+b"></td></tr>`;
  });

  if (q.stage === 1) {
    html += `<tr style="background:#f8fafc"><td><b>Искомое:</b> ${escapeHtml(q.targetQuery)}</td><td class="center"><i>?</i></td><td class="center"><i>найдём в следующих заданиях</i></td></tr>`;
  } else {
    html += `<tr style="background:#fef3c7"><td><b>Искомое:</b> ${escapeHtml(q.targetQuery)}</td><td class="center"><i>?</i></td><td class="center"><input type="text" data-target placeholder="(a+b)-b"></td></tr>`;
  }

  table.innerHTML = html;
  el.taskBody.appendChild(table);
  table.querySelectorAll('input[data-idx]').forEach(inp => state.selection.knownExprs.push(inp));
  if (q.stage !== 1) {
    state.selection.targetExpr = table.querySelector('[data-target]');
  }
  setTimeout(() => state.selection.knownExprs[0]?.focus(), 100);
}

function renderTableSolve(q) {
  state.selection = { knownExprs: [], targetExpr: null, answer: null };
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Запрос</th><th>Страниц</th><th>Буквенное выражение</th></tr>';
  q.knownRows.forEach((row, i) => {
    html += `<tr><td>${escapeHtml(row.q)}</td><td class="center">${row.count}</td><td class="center"><input type="text" data-idx="${i}" placeholder="a+b"></td></tr>`;
  });
  html += `<tr style="background:#fef3c7"><td><b>Искомое:</b> ${escapeHtml(q.targetQuery)}</td><td class="center"><i>?</i></td><td class="center"><input type="text" data-target placeholder="(a+b)-b"></td></tr>`;
  table.innerHTML = html;
  el.taskBody.appendChild(table);
  table.querySelectorAll('input[data-idx]').forEach(inp => state.selection.knownExprs.push(inp));
  state.selection.targetExpr = table.querySelector('[data-target]');

  const box = document.createElement('div');
  box.className = 'step-box';
  box.innerHTML = '<h4>④ Численный ответ:</h4>';
  const ans = document.createElement('input');
  ans.type = 'text'; ans.inputMode = 'numeric'; ans.placeholder = 'Число';
  box.appendChild(ans);
  el.taskBody.appendChild(box);
  state.selection.answer = ans;

  setTimeout(() => state.selection.knownExprs[0]?.focus(), 100);
}

function renderFull(q) {
  state.selection = { knownExprs: [], targetExpr: null, answer: null };
  const table = document.createElement('table');
  table.className = 'table-with-inputs';
  let html = '<tr><th>Запрос</th><th>Страниц</th><th>Буквенное выражение</th></tr>';
  q.knownRows.forEach((row, i) => {
    html += `<tr><td>${escapeHtml(row.q)}</td><td class="center">${row.count}</td><td class="center"><input type="text" data-idx="${i}" placeholder="a+b"></td></tr>`;
  });
  html += `<tr style="background:#fef3c7"><td><b>Искомое:</b> ${escapeHtml(q.target.query)}</td><td class="center"><i>?</i></td><td class="center"><input type="text" data-target placeholder="a+b"></td></tr>`;
  table.innerHTML = html;
  el.taskBody.appendChild(table);
  table.querySelectorAll('input[data-idx]').forEach(inp => state.selection.knownExprs.push(inp));
  state.selection.targetExpr = table.querySelector('[data-target]');

  const box = document.createElement('div');
  box.className = 'step-box';
  box.innerHTML = '<h4>④ Численный ответ:</h4>';
  const ans = document.createElement('input');
  ans.type = 'text'; ans.inputMode = 'numeric'; ans.placeholder = 'Число';
  box.appendChild(ans);
  el.taskBody.appendChild(box);
  state.selection.answer = ans;

  setTimeout(() => state.selection.knownExprs[0]?.focus(), 100);
}

// ===================== ПРОВЕРКА =====================

function checkAnswer() {
  if (state.answered) return;
  const q = currentTask();
  let isCorrect = false;
  const explainText = q.explain || '';

  if (q.type === 'choice') {
    if (!state.selection) return setFeedback('warn', 'Выберите вариант.');
    isCorrect = state.selection === q.correct;
    el.taskBody.querySelectorAll('.option').forEach(btn => {
      btn.disabled = true; btn.classList.remove('selected');
      if (btn.textContent === q.correct) btn.classList.add('ok');
      else if (state.selection === btn.textContent) btn.classList.add('wrong');
    });
  }
  else if (q.type === 'venn_click') {
    if (state.selection.size === 0) return setFeedback('warn', 'Выберите хотя бы одну область.');
    const userArr = Array.from(state.selection).sort();
    const corrArr = q.correctRegions.slice().sort();
    isCorrect = userArr.join() === corrArr.join();
    el.taskBody.querySelectorAll('.venn-region').forEach(region => {
      region.classList.remove('selected');
      const r = region.dataset.region;
      const wasSelected = state.selection.has(r);
      const shouldBe = q.correctRegions.includes(r);
      if (wasSelected && shouldBe) region.classList.add('ok');
      else if (wasSelected && !shouldBe) region.classList.add('wrong');
      else if (!wasSelected && shouldBe) region.classList.add('missed');
    });
  }
  else if (q.type === 'expression') {
    const inp = state.selection;
    const val = inp.value.trim();
    if (!val) return setFeedback('warn', 'Введите формулу.');
    isCorrect = evalUserExpression(val, q.values, q.target);
    inp.classList.add(isCorrect ? 'ok' : 'wrong');
    inp.disabled = true;
    if (!isCorrect) inp.value = q.correctFormula;
  }
  else if (q.type === 'answer_only') {
    const inp = state.selection;
    const val = inp.value.trim();
    if (!val) return setFeedback('warn', 'Введите число.');
    isCorrect = val.replace(/\s/g, '') === String(q.answer);
    inp.classList.add(isCorrect ? 'ok' : 'wrong');
    inp.disabled = true;
    if (!isCorrect) inp.value = String(q.answer);
  }
  else if (q.type === 'table_map') {
    let allFilled = true, allOk = true;
    for (let i = 0; i < q.rows.length; i++) {
      const inp = state.selection[i];
      const val = inp.value.trim();
      if (!val) { allFilled = false; continue; }
      const ok = normFormula(val) === normFormula(q.rows[i].correct);
      inp.classList.add(ok ? 'ok' : 'wrong');
      if (!ok) { allOk = false; inp.value = q.rows[i].correct; }
    }
    if (!allFilled) return setFeedback('warn', 'Заполните все поля.');
    isCorrect = allOk;
  }
  else if (q.type === 'table_target') {
    let allFilled = true, allOk = true;
    for (let i = 0; i < q.knownRows.length; i++) {
      const inp = state.selection.knownExprs[i];
      const val = inp.value.trim();
      if (!val) { allFilled = false; continue; }
      const ok = normFormula(val) === normFormula(q.knownRows[i].correct);
      inp.classList.add(ok ? 'ok' : 'wrong');
      if (!ok) { allOk = false; inp.value = q.knownRows[i].correct; }
    }
    if (q.stage !== 1) {
      const tVal = state.selection.targetExpr.value.trim();
      if (!tVal) allFilled = false;
      else {
        const ok = evalUserExpression(tVal, q.values, q.targetAnswer);
        state.selection.targetExpr.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; state.selection.targetExpr.value = q.targetCorrect; }
      }
    }
    if (!allFilled) return setFeedback('warn', 'Заполните все поля.');
    isCorrect = allOk;
  }
  else if (q.type === 'table_solve') {
    let allFilled = true, allOk = true;
    for (let i = 0; i < q.knownRows.length; i++) {
      const inp = state.selection.knownExprs[i];
      const val = inp.value.trim();
      if (!val) { allFilled = false; continue; }
      const ok = normFormula(val) === normFormula(q.knownRows[i].correct);
      inp.classList.add(ok ? 'ok' : 'wrong');
      if (!ok) { allOk = false; inp.value = q.knownRows[i].correct; }
    }
    const tVal = state.selection.targetExpr.value.trim();
    if (!tVal) allFilled = false;
    else {
      const ok = evalUserExpression(tVal, q.values, q.targetAnswer);
      state.selection.targetExpr.classList.add(ok ? 'ok' : 'wrong');
      if (!ok) { allOk = false; state.selection.targetExpr.value = q.targetCorrect; }
    }
    const aVal = state.selection.answer.value.trim();
    if (!aVal) allFilled = false;
    else {
      const ok = aVal.replace(/\s/g, '') === String(q.targetAnswer);
      state.selection.answer.classList.add(ok ? 'ok' : 'wrong');
      if (!ok) { allOk = false; state.selection.answer.value = String(q.targetAnswer); }
    }
    if (!allFilled) return setFeedback('warn', 'Заполните все поля.');
    isCorrect = allOk;
  }
  else if (q.type === 'sign_formula_count' || q.type === 'full') {
    let allFilled = true, allOk = true;

    if (q.type === 'sign_formula_count') {
      for (let i = 0; i < q.knownRows.length; i++) {
        const inp = state.selection.exprs[i];
        const val = inp.value.trim();
        if (!val) { allFilled = false; continue; }
        const ok = normFormula(val) === normFormula(q.knownRows[i].correct);
        inp.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; inp.value = q.knownRows[i].correct; }
      }
      const formulaVal = state.selection.formula.value.trim();
      if (!formulaVal) allFilled = false;
      else {
        const ok = evalUserExpression(formulaVal, q.values, q.target);
        state.selection.formula.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; state.selection.formula.value = q.correctFormula; }
      }
      const ansVal = state.selection.answer.value.trim();
      if (!ansVal) allFilled = false;
      else {
        const ok = ansVal.replace(/\s/g, '') === String(q.answer);
        state.selection.answer.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; state.selection.answer.value = String(q.answer); }
      }
    }
    else if (q.type === 'full') {
      for (let i = 0; i < q.knownRows.length; i++) {
        const inp = state.selection.knownExprs[i];
        const val = inp.value.trim();
        if (!val) { allFilled = false; continue; }
        const ok = normFormula(val) === normFormula(q.knownRows[i].correct);
        inp.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; inp.value = q.knownRows[i].correct; }
      }
      const tVal = state.selection.targetExpr.value.trim();
      if (!tVal) allFilled = false;
      else {
        const ok = normFormula(tVal) === normFormula(q.target.expr);
        state.selection.targetExpr.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; state.selection.targetExpr.value = q.target.expr; }
      }
      const aVal = state.selection.answer.value.trim();
      if (!aVal) allFilled = false;
      else {
        const ok = aVal.replace(/\s/g, '') === String(q.target.answer);
        state.selection.answer.classList.add(ok ? 'ok' : 'wrong');
        if (!ok) { allOk = false; state.selection.answer.value = String(q.target.answer); }
      }
    }

    if (!allFilled) return setFeedback('warn', 'Заполните все поля.');
    isCorrect = allOk;
  }

  state.answered = true;
  if (isCorrect) state.correct++;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;
  updateProgress(true);

  if (isCorrect) setFeedback('success', '✅ Правильно! ' + explainText);
  else setFeedback('error', '❌ Есть ошибки. Правильные значения подсвечены.\n' + explainText);
}

function nextTask() {
  if (!state.answered) return;
  if (state.qIndex + 1 >= currentTasks().length) { showResult(); return; }
  state.qIndex++;
  renderTask();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showResult() {
  const total = currentTasks().length;
  const pct = Math.round((state.correct / total) * 100);
  const m = currentModule();

  state.results[m.id] = { correct: state.correct, total, done: true };

  showScreen('result');

  if (pct === 100) { el.finishEmoji.textContent = '🏆'; el.finishTitle.textContent = 'Отлично! Всё верно!'; }
  else if (pct >= 70) { el.finishEmoji.textContent = '🎉'; el.finishTitle.textContent = 'Хороший результат!'; }
  else if (pct >= 40) { el.finishEmoji.textContent = '👍'; el.finishTitle.textContent = 'Неплохо, но есть над чем поработать'; }
  else { el.finishEmoji.textContent = '💪'; el.finishTitle.textContent = 'Стоит повторить тему'; }

  el.finishText.innerHTML = `Модуль «${escapeHtml(m.title)}»:<br>правильно выполнено <strong>${state.correct} из ${total}</strong> заданий (${pct}%).`;

  const hasNext = state.moduleIndex + 1 < state.modules.length;
  el.resultNextBtn.hidden = !hasNext;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startOver() {
  state.qIndex = 0;
  state.correct = 0;
  state.answered = false;
  showScreen('quiz');
  renderTask();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================== СОБЫТИЯ =====================

el.checkBtn.addEventListener('click', checkAnswer);
el.nextBtn.addEventListener('click', nextTask);
el.menuBtn.addEventListener('click', backToMenu);
el.resultMenuBtn.addEventListener('click', backToMenu);
el.retryBtn.addEventListener('click', startOver);
el.resultNextBtn.addEventListener('click', () => {
  if (state.moduleIndex + 1 < state.modules.length) {
    startModule(state.moduleIndex + 1);
  }
});

// ===================== СТАРТ =====================

state.modules = generateModules();
renderMenu();
