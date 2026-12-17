'use strict';

/* ==========================================================
   УНИВЕРСАЛЬНЫЙ СИМУЛЯТОР МТ
   ========================================================== */
function simulateMT(tape, head, startState, program, maxSteps = 2000) {
  const t = [...tape];
  let h = head;
  let s = startState;
  for (let step = 0; step < maxSteps; step++) {
    let sym = t[h];
    if (sym === undefined) sym = 'λ';
    const cmd = program[s] && program[s][sym];
    if (!cmd) break;
    t[h] = cmd.write;
    if (cmd.move === 'S') { s = cmd.next; break; }
    else if (cmd.move === 'L') h--;
    else if (cmd.move === 'R') h++;
    s = cmd.next;
  }
  return { tape: t, head: h, state: s };
}

/* ==========================================================
   ПРОГРАММЫ МТ
   ========================================================== */
const PROG_A = {
  q0: { 'λ': { write: 'λ', move: 'L', next: 'q1' } },
  q1: { 'λ': { write: 'λ', move: 'S', next: 'q1' },
        '1': { write: '0', move: 'S', next: 'q1' },
        '0': { write: '1', move: 'L', next: 'q1' } }
};

const PROG_D = {
  q0: { 'λ': { write: 'λ', move: 'L', next: 'q1' } },
  q1: { 'λ': { write: 'λ', move: 'S', next: 'q1' },
        '0': { write: '1', move: 'L', next: 'q1' },
        '1': { write: '0', move: 'L', next: 'q1' } }
};

const PROG_468 = {
  q0: { 'λ': { write: 'λ', move: 'L', next: 'q1' } },
  q1: { 'λ': { write: 'λ', move: 'S', next: 'q1' },
        '4': { write: '0', move: 'L', next: 'q1' },
        '6': { write: '0', move: 'L', next: 'q1' },
        '8': { write: '1', move: 'L', next: 'q1' } }
};

const PROG_123 = {
  q0: { 'λ': { write: 'λ', move: 'R', next: 'q1' } },
  q1: { 'λ': { write: 'λ', move: 'S', next: 'q1' },
        '0': { write: '0', move: 'R', next: 'q1' },
        '1': { write: '1', move: 'R', next: 'q1' },
        '2': { write: '2', move: 'R', next: 'q1' } }
};

const PROG_BINADD = {
  q0: { 'λ': { write: '1', move: 'R', next: 'q1' } },
  q1: { 'λ': { write: '0', move: 'R', next: 'q2' },
        '0': { write: '0', move: 'R', next: 'q1' },
        '1': { write: '1', move: 'R', next: 'q1' } },
  q2: { 'λ': { write: '1', move: 'R', next: 'q3' } },
  q3: { 'λ': { write: '0', move: 'S', next: 'q3' } }
};

/* ==========================================================
   РЕНДЕР ТАБЛИЦЫ ПРОГРАММЫ
   ========================================================== */
function renderProgramTable(program) {
  const states = Object.keys(program);
  const symbolsSet = new Set(['λ']);
  states.forEach(s => Object.keys(program[s]).forEach(sym => symbolsSet.add(sym)));
  const symbols = Array.from(symbolsSet).sort((a, b) => {
    if (a === 'λ') return -1;
    if (b === 'λ') return 1;
    return a.localeCompare(b);
  });
  let html = '<table style="border-collapse: collapse; text-align: center; font-family: monospace; margin: 0 auto 20px;">';
  html += '<tr><th style="border: 1px solid #ccc; padding: 6px 12px;"></th>';
  symbols.forEach(sym => html += `<th style="border: 1px solid #ccc; padding: 6px 12px;">${sym}</th>`);
  html += '</tr>';
  states.forEach(st => {
    html += `<tr><td style="border: 1px solid #ccc; padding: 6px 12px; font-weight: bold;">${st}</td>`;
    symbols.forEach(sym => {
      const cmd = program[st] && program[st][sym];
      html += cmd
        ? `<td style="border: 1px solid #ccc; padding: 6px 12px;">${cmd.write}, ${cmd.move}, ${cmd.next}</td>`
        : `<td style="border: 1px solid #ccc; padding: 6px 12px;"></td>`;
    });
    html += '</tr>';
  });
  html += '</table>';
  return html;
}

/* ==========================================================
   УТИЛИТЫ
   ========================================================== */
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ==========================================================
   РАНДОМНЫЕ ЛЕНТЫ
   ========================================================== */
function genRandomTape(symbols, minLen, maxLen, usedSet) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const len = randInt(minLen, maxLen);
    const cells = [];
    for (let i = 0; i < len; i++) cells.push(pick(symbols));
    const tape = ['λ', ...cells, 'λ'];
    const key = tape.join('');
    if (usedSet.has(key)) continue;
    usedSet.add(key);
    return tape;
  }
  // fallback
  const fb = ['λ', pick(symbols), pick(symbols), 'λ'];
  usedSet.add(fb.join(''));
  return fb;
}

/* ==========================================================
   РАНДОМНЫЕ ПАРАМЕТРЫ ДЛЯ B/C/D/E
   ========================================================== */
function genBParams(used) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const len = randInt(400, 1500);
    const maxSum = Math.min(len * 2, 1500);
    const sum = randInt(150, maxSum);
    const key = sum + '_' + len;
    if (used.has(key)) continue;
    used.add(key);
    return { sum, len };
  }
  used.add('371_1000');
  return { sum: 371, len: 1000 };
}

function genCParams(used) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const total = randInt(300, 1200);
    const zeros = randInt(50, total - 50);
    const key = total + '_' + zeros;
    if (used.has(key)) continue;
    used.add(key);
    return { total, zeros };
  }
  used.add('400_150');
  return { total: 400, zeros: 150 };
}

function genDParams(used) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const length = randInt(300, 1200);
    if (used.has(length)) continue;
    used.add(length);
    return length;
  }
  used.add(555);
  return 555;
}

function genEParams(used) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const N = randInt(100, 2000);
    if (used.has(N)) continue;
    used.add(N);
    return N;
  }
  used.add(255);
  return 255;
}

/* ==========================================================
   ПОСТРОЕНИЕ ШАГОВ ДЛЯ ТИПА A
   ========================================================== */
function buildATier1Steps(tape) {
  const t = [...tape];
  const steps = [];
  let stepNum = 1;

  steps.push({
    label: `Шаг ${stepNum}. Головка в состоянии q0 на правой ячейке λ. По таблице q0 + λ → λ, L, q1: записывает λ и сдвигается влево. Что записывается в эту ячейку?`,
    correct: 'λ',
    placeholder: 'символ'
  });
  stepNum++;

  let pos = t.length - 2; // после сдвига влево головка встала на правый реальный символ

  while (pos >= 0 && stepNum <= 4) {
    const sym = t[pos];
    if (sym === '1') {
      t[pos] = '0';
      steps.push({
        label: `Шаг ${stepNum}. Головка в состоянии q1 на символе 1. По таблице q1 + 1 → 0, S, q1 — программа останавливается. Этот 1 заменяется на…`,
        correct: '0',
        placeholder: 'символ'
      });
      stepNum++;
      break;
    } else if (sym === '0') {
      t[pos] = '1';
      steps.push({
        label: `Шаг ${stepNum}. Головка в состоянии q1 на символе 0. По таблице q1 + 0 → 1, L, q1: символ 0 заменяется на 1, головка идёт влево. Что записывается?`,
        correct: '1',
        placeholder: 'символ'
      });
      stepNum++;
      pos--;
    } else if (sym === 'λ') {
      steps.push({
        label: `Шаг ${stepNum}. Головка в состоянии q1 на символе λ. По таблице q1 + λ → λ, S, q1 — программа останавливается. Что записывается в эту ячейку?`,
        correct: 'λ',
        placeholder: 'символ'
      });
      stepNum++;
      break;
    }
  }

  const zeros = t.filter(x => x === '0').length;
  steps.push({
    label: `Шаг ${stepNum}. Итоговая лента: ${t.join(' ')}. Головка остановилась. Сколько нулей на итоговой ленте?`,
    correct: String(zeros),
    placeholder: 'число'
  });

  return { steps, finalTape: t, zeros };
}

/* ==========================================================
   ГЕНЕРАТОРЫ ЗАДАНИЙ
   ========================================================== */
const TIER_LABELS = {
  1: 'Уровень 1 · Подробные шаги',
  2: 'Уровень 2 · Краткая помощь',
  3: 'Уровень 3 · Самостоятельно'
};

/* ---- TYPE A ---- */
function genA(tape, tier) {
  const head = tape.length - 1;
  const res = simulateMT(tape, head, 'q0', PROG_A);
  const zeros = res.tape.filter(x => x === '0').length;

  if (tier === 1) {
    const info = buildATier1Steps(tape);
    return {
      type: 'steps',
      tier,
      block: TIER_LABELS[tier],
      instruction: 'Выполните программу для данной ленты. Заполните все шаги решения.',
      tape, head, state: 'q0', program: PROG_A,
      steps: info.steps,
      correct: String(zeros),
      hint: 'Головка идёт влево, заменяя каждый 0 на 1. Как только встретит 1 — заменит её на 0 и остановится. Всё, что левее, не трогает.',
      explain: `Итоговая лента: ${res.tape.join(' ')}. Нулей: ${zeros}.`
    };
  }

  if (tier === 2) {
    return {
      type: 'steps',
      tier,
      block: TIER_LABELS[tier],
      instruction: 'Выполните программу для данной ленты.',
      tape, head, state: 'q0', program: PROG_A,
      steps: [
        { label: 'Сколько нулей останется на ленте после выполнения программы?', correct: String(zeros), placeholder: 'число' }
      ],
      correct: String(zeros),
      hint: 'Головка идёт влево, заменяя 0 на 1. Как только встретит 1 — заменит её на 0 и остановится.',
      explain: `Итоговая лента: ${res.tape.join(' ')}. Нулей: ${zeros}.`
    };
  }

  return {
    type: 'input',
    tier,
    block: TIER_LABELS[tier],
    instruction: 'Выполните программу для данной ленты. Сколько нулей останется на ленте в итоге? В ответе укажите число.',
    tape, head, state: 'q0', program: PROG_A,
    correct: String(zeros),
    hint: 'Головка идёт влево, заменяя 0 на 1. Как только встретит 1 — заменит её на 0 и остановится.',
    explain: `Итоговая лента: ${res.tape.join(' ')}. Нулей: ${zeros}.`
  };
}

/* ---- TYPE B ---- */
function genB(params, tape, tier) {
  const { sum, len } = params;
  const answer = Math.floor(sum / 2);

  const baseInstruction =
    `На ленте в соседних ячейках записана последовательность из ${len} символов, включающая только нули, единицы и двойки. Ячейки справа и слева от последовательности заполнены пустыми символами «λ». В начальный момент времени головка расположена в ближайшей ячейке слева от последовательности.<br>Программа работы исполнителя.<br>После выполнения программы на ленте оказались цифры, сумма которых равна ${sum}. Определите максимально возможное число двоек в исходной последовательности.`;

  const hint = 'Программа только перемещает головку, ничего не меняя. Сумма цифр сохраняется. Чтобы двоек было максимум, остальные символы должны давать минимальную сумму.';
  const explain = `Максимум двоек: ${answer} (2·${answer} = ${answer * 2}; остаток ${sum - answer * 2} набирается единицей или нулём).`;

  if (tier === 1) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: 0, state: 'q0', program: PROG_123,
      steps: [
        { label: 'Шаг 1. Программа не меняет символы(если посмотреть на возможные команды то там происходит замена на идентичные указанным цифрам цифры), значит сумма цифр в исходной последовательности равна…', correct: String(sum), placeholder: 'число' },
        { label: `Шаг 2. Каждая двойка даёт вклад 2 в сумму. Значит, 2·k ≤ ${sum}. Найдите максимальное целое k.`, correct: String(answer), placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  if (tier === 2) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: 0, state: 'q0', program: PROG_123,
      steps: [
        { label: 'Шаг 1. Сумма цифр после выполнения программы:', correct: String(sum), placeholder: 'число' },
        { label: 'Шаг 2. Максимальное число двоек:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  return {
    type: 'input', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
    tape, head: 0, state: 'q0', program: PROG_123,
    correct: String(answer), hint, explain
  };
}

/* ---- TYPE C ---- */
function genC(params, tape, tier) {
  const { total, zeros } = params;
  const answer = total - zeros;

  const baseInstruction =
    `На ленте в соседних ячейках записана последовательность из ${total} символов, среди которых могут быть только нули и единицы. Ячейки справа и слева от последовательности заполнены пустыми символами «λ». В начальный момент времени головка расположена в ближайшей ячейке справа от последовательности.<br>Программа работы исполнителя.<br>После выполнения программы на ленте осталось ровно ${zeros} нулей. Сколько нулей было в исходной последовательности?`;

  const hint = 'Программа инвертирует все биты: 0 → 1 и 1 → 0. После инверсии нули — это бывшие единицы.';
  const explain = `Исходных нулей: ${total} − ${zeros} = ${answer}.`;

  if (tier === 1) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: tape.length - 1, state: 'q0', program: PROG_D,
      steps: [
        { label: 'Шаг 1. После инверсии нули — это бывшие единицы. Сколько единиц было в исходной последовательности?', correct: String(zeros), placeholder: 'число' },
        { label: `Шаг 2. Всего символов ${total}. Если единиц было ${zeros}, то нулей было ${total} − ${zeros} =`, correct: String(answer), placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  if (tier === 2) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: tape.length - 1, state: 'q0', program: PROG_D,
      steps: [
        { label: 'Шаг 1. Исходных единиц (они же нули после инверсии):', correct: String(zeros), placeholder: 'число' },
        { label: 'Шаг 2. Исходных нулей:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  return {
    type: 'input', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
    tape, head: tape.length - 1, state: 'q0', program: PROG_D,
    correct: String(answer), hint, explain
  };
}

/* ---- TYPE D ---- */
function genD(length, tape, tier) {
  const isOdd = length % 2 === 1;
  const minOnes = isOdd ? (length - 1) / 2 : length / 2;
  const zeros = length - minOnes;
  const answer = minOnes * 8 + zeros * 4;

  const baseInstruction =
    `На ленте исполнителя МТ в соседних ячейках записана последовательность из ${length} символов, которая может включать только четвёрки, шестёрки и восьмёрки, расположенные в произвольном порядке. Ячейки справа и слева от последовательности заполнены пустыми символами «λ». В начальный момент времени головка расположена в ближайшей ячейке справа от последовательности.<br>Программа для исполнителя:<br><b>Известно, что после выполнения программы получилась строка, в которой все соседние символы различны.</b> Определите минимально возможное значение суммы цифр в исходной строке.`;

  const hint = 'Итоговая строка — чередование 0 и 1. Минимум единиц — floor(L/2). Единицы = бывшие восьмёрки. Остальные символы — 4 (чтобы сумма была минимальной).';
  const explain = `Минимальная сумма: ${minOnes}·8 + ${zeros}·4 = ${answer}.`;

  if (tier === 1) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: tape.length - 1, state: 'q0', program: PROG_468,
      steps: [
        { label: `Шаг 1. В итоговой строке длины ${length} символы чередуются (0 и 1)(т.к. написано что все соседние символы различны). Минимальное число единиц в такой строке:`, correct: String(minOnes), placeholder: 'число' },
        { label: 'Шаг 2. Единицы в итоговой строке получаются из восьмёрок. Значит, восьмёрок в исходной строке было:', correct: String(minOnes), placeholder: 'число' },
        { label: `Шаг 3. Остальные ${length} − ${minOnes} = ${zeros} символов — берём 4 (чтобы сумма была минимальной). Сумма: ${minOnes}·8 + ${zeros}·4 = ${answer}. Введите ответ:`, correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  if (tier === 2) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: tape.length - 1, state: 'q0', program: PROG_468,
      steps: [
        { label: `Шаг 1. Минимальное число единиц в чередующейся строке длины ${length}:`, correct: String(minOnes), placeholder: 'число' },
        { label: 'Шаг 2. Минимальная сумма цифр в исходной строке:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  return {
    type: 'input', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
    tape, head: tape.length - 1, state: 'q0', program: PROG_468,
    correct: String(answer), hint, explain
  };
}

/* ---- TYPE E ---- */
function genE(N, tier) {
  const bin = N.toString(2);
  const L = bin.length;
  const answer = Math.pow(2, L + 3) + N * 8 + 2;
  const tape = ['λ', ...bin.split(''), 'λ'];

  const baseInstruction =
    `На ленте в соседних ячейках записано двоичное представление числа ${N} без ведущих нулей. Ячейки справа и слева от последовательности заполнены пустыми символами «λ». В начальный момент времени головка расположена в ближайшей слева от последовательности ячейке.<br>Программа работы исполнителя:<br>Определите результат работы программы. В ответе запишите получившееся на ленте число в десятичной системе счисления.`;

  const hint = 'Программа q0 пишет 1 слева (старший разряд). Затем q1 проходит все биты вправо. q1 на λ пишет 0, q2 на λ пишет 1, q3 на λ пишет 0 и останавливается. Итог: 1 + binary(N) + 010. Значение = 2^(L+3) + N·8 + 2.';
  const explain = `Результат: 2^${L + 3} + ${N}·8 + 2 = ${Math.pow(2, L + 3)} + ${N * 8} + 2 = ${answer}.`;

  if (tier === 1) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: 0, state: 'q0', program: PROG_BINADD,
      steps: [
        { label: `Шаг 1. Длина двоичной записи числа ${N} (без ведущих нулей):`, correct: String(L), placeholder: 'число' },
        { label: `Шаг 2. Слева приписывается 1 — старший разряд 2^(${L}+3) = 2^${L + 3} = ${Math.pow(2, L + 3)}. Справа приписывается 010 — это умножение на 8 и +2. Найдите ${N}·8 = ${N * 8}. Сумма: ${Math.pow(2, L + 3)} + ${N * 8} + 2 =`, correct: String(answer), placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  if (tier === 2) {
    return {
      type: 'steps', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
      tape, head: 0, state: 'q0', program: PROG_BINADD,
      steps: [
        { label: `Шаг 1. Длина двоичной записи числа ${N}:`, correct: String(L), placeholder: 'число' },
        { label: 'Шаг 2. Результат в десятичной системе:', correct: String(answer), placeholder: 'число' }
      ],
      correct: String(answer), hint, explain
    };
  }

  return {
    type: 'input', tier, block: TIER_LABELS[tier], instruction: baseInstruction,
    tape, head: 0, state: 'q0', program: PROG_BINADD,
    correct: String(answer), hint, explain
  };
}

/* ==========================================================
   СБОРКА 30 ЗАДАНИЙ (10 × 3 уровня)
   ========================================================== */
function generateTasks() {
  const tasks = [];

  // Сеты для уникальности параметров и лент
  const usedTapeA = new Set();
  const usedB = new Set();
  const usedC = new Set();
  const usedD = new Set();
  const usedE = new Set();
  // Ленты для показа (иллюстративные) — не критично, чтобы были уникальны,
  // но тоже генерируем случайные
  const usedIllB = new Set();
  const usedIllC = new Set();
  const usedIllD = new Set();

  const baseTypes = ['A', 'B', 'C', 'D', 'E', 'A', 'B', 'C', 'D', 'E'];
  const tier1Types = shuffle([...baseTypes]);
  const tier2Types = shuffle([...baseTypes]);
  const tier3Types = shuffle([...baseTypes]);

  function makeTask(type, tier) {
    if (type === 'A') {
      const tape = genRandomTape(['0', '1'], 3, 6, usedTapeA);
      return genA(tape, tier);
    }
    if (type === 'B') {
      const params = genBParams(usedB);
      const tape = genRandomTape(['0', '1', '2'], 4, 6, usedIllB);
      return genB(params, tape, tier);
    }
    if (type === 'C') {
      const params = genCParams(usedC);
      const tape = genRandomTape(['0', '1'], 4, 6, usedIllC);
      return genC(params, tape, tier);
    }
    if (type === 'D') {
      const length = genDParams(usedD);
      const tape = genRandomTape(['4', '6', '8'], 4, 6, usedIllD);
      return genD(length, tape, tier);
    }
    if (type === 'E') {
      const N = genEParams(usedE);
      return genE(N, tier);
    }
  }

  tier1Types.forEach(t => tasks.push(makeTask(t, 1)));
  tier2Types.forEach(t => tasks.push(makeTask(t, 2)));
  tier3Types.forEach(t => tasks.push(makeTask(t, 3)));

  return tasks;
}

/* ==========================================================
   СОСТОЯНИЕ И DOM
   ========================================================== */
const state = { qIndex: 0, correct: 0, answered: false, selection: null, tasks: [] };
const el = {
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),
  screenQuiz: document.getElementById('screen-quiz'),
  screenResult: document.getElementById('screen-result'),
  blockTag: document.getElementById('blockTag'),
  instruction: document.getElementById('instruction'),
  tapeArea: document.getElementById('tapeArea'),
  taskBody: document.getElementById('taskBody'),
  feedback: document.getElementById('feedback'),
  hintBox: document.getElementById('hintBox'),
  hintText: document.getElementById('hintText'),
  hintBtn: document.getElementById('hintBtn'),
  checkBtn: document.getElementById('checkBtn'),
  nextBtn: document.getElementById('nextBtn'),
  finishEmoji: document.getElementById('finishEmoji'),
  finishTitle: document.getElementById('finishTitle'),
  finishText: document.getElementById('finishText'),
  retryBtn: document.getElementById('retryBtn')
};

/* ==========================================================
   ВСПОМОГАТЕЛЬНОЕ
   ========================================================== */
function currentTask() { return state.tasks[state.qIndex]; }
function setFeedback(kind, text) {
  el.feedback.className = 'feedback' + (kind ? ' ' + kind : '');
  el.feedback.innerHTML = text || '';
}
function updateProgress(done) {
  const total = state.tasks.length;
  const d = state.qIndex + (done ? 1 : 0);
  el.progressText.textContent = `Задание ${state.qIndex + 1} из ${total}`;
  el.progressFill.style.width = Math.round((d / total) * 100) + '%';
}

/* ==========================================================
   РЕНДЕР ЛЕНТЫ
   ========================================================== */
function renderTape(tape, head, stateStr) {
  if (!tape) return '';
  let html = '<div class="tape-wrapper"><div class="tape-container">';
  tape.forEach((sym, i) => {
    const isHead = i === head;
    let cellHtml = `<div class="tape-cell" data-idx="${i}">`;
    if (isHead) {
      cellHtml += `<div class="tape-head"><div class="tape-head-state">${stateStr}</div><div class="tape-head-arrow"></div></div>`;
    }
    cellHtml += `${sym}</div>`;
    html += cellHtml;
  });
  html += '</div></div>';
  return html;
}

/* ==========================================================
   РЕНДЕР ЗАДАНИЯ
   ========================================================== */
function renderTask() {
  const q = currentTask();
  state.answered = false;
  state.selection = null;

  el.blockTag.textContent = q.block || 'Задание';
  el.instruction.innerHTML = q.instruction;
  el.taskBody.innerHTML = '';
  el.hintBox.style.display = 'none';
  setFeedback('', '');

  el.checkBtn.hidden = false;
  el.checkBtn.disabled = false;
  el.nextBtn.hidden = true;
  el.hintBtn.hidden = !q.hint;
  updateProgress(false);

  el.tapeArea.innerHTML = q.tape ? renderTape(q.tape, q.head, q.state) : '';

  if (q.program) {
    const pDiv = document.createElement('div');
    pDiv.style.cssText = 'display: flex; justify-content: center;';
    pDiv.innerHTML = renderProgramTable(q.program);
    el.taskBody.appendChild(pDiv);
  }

  if (q.type === 'input') renderInput(q);
  else if (q.type === 'steps') renderSteps(q);
}

function renderInput(q) {
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.className = 'input-answer';
  inp.placeholder = 'Ваш ответ';
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!state.answered) checkAnswer();
      else if (!el.nextBtn.hidden) el.nextBtn.click();
    }
  });
  el.taskBody.appendChild(inp);
  state.selection = inp;
  setTimeout(() => inp.focus(), 100);
}

function renderSteps(q) {
  const wrap = document.createElement('div');
  q.steps.forEach((step, i) => {
    const row = document.createElement('div');
    row.style.cssText = 'margin: 12px 0; padding: 12px 14px; background: #f8fafc; border-left: 4px solid #4f6ef7; border-radius: 8px;';
    const label = document.createElement('div');
    label.style.cssText = 'margin-bottom: 8px; font-weight: 600; color: #334155; font-size: 15px; line-height: 1.4;';
    label.innerHTML = step.label;
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'input-answer';
    inp.placeholder = step.placeholder || 'Ваш ответ';
    inp.style.cssText = 'max-width: 220px; font-size: 18px;';
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!state.answered) checkAnswer();
        else if (!el.nextBtn.hidden) el.nextBtn.click();
      }
    });
    row.appendChild(label);
    row.appendChild(inp);
    wrap.appendChild(row);
  });
  el.taskBody.appendChild(wrap);
  state.selection = Array.from(wrap.querySelectorAll('input'));
  setTimeout(() => state.selection[0]?.focus(), 100);
}

/* ==========================================================
   ПРОВЕРКА
   ========================================================== */
function checkAnswer() {
  if (state.answered) return;
  const q = currentTask();

  if (q.type === 'input') {
    const val = state.selection.value.trim();
    if (!val) return setFeedback('warn', 'Введите ответ.');
    const isCorrect = val === q.correct || parseInt(val, 10) === parseInt(q.correct, 10);
    state.selection.classList.add(isCorrect ? 'ok' : 'wrong');
    state.selection.disabled = true;
    if (!isCorrect) state.selection.value = q.correct;
    finishCheck(isCorrect, q);
  } else if (q.type === 'steps') {
    const inputs = state.selection;
    const values = inputs.map(inp => inp.value.trim());
    if (values.some(v => !v)) return setFeedback('warn', 'Заполните все шаги решения.');
    let allCorrect = true;
    inputs.forEach((inp, i) => {
      const expected = String(q.steps[i].correct).trim();
      const val = inp.value.trim();
      const isOk = val === expected ||
                   val.toLowerCase() === expected.toLowerCase() ||
                   (!isNaN(parseFloat(val)) && !isNaN(parseFloat(expected)) && parseFloat(val) === parseFloat(expected));
      inp.classList.add(isOk ? 'ok' : 'wrong');
      if (!isOk) { allCorrect = false; inp.value = expected; }
      inp.disabled = true;
    });
    finishCheck(allCorrect, q);
  }
}

function finishCheck(isCorrect, q) {
  state.answered = true;
  if (isCorrect) state.correct++;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;
  updateProgress(true);
  if (isCorrect) setFeedback('success', '✅ Правильно! ' + (q.explain || ''));
  else setFeedback('error', '❌ Есть ошибки. ' + (q.explain || ''));
}

/* ==========================================================
   ПЕРЕХОД
   ========================================================== */
function nextTask() {
  if (!state.answered) return;
  if (state.qIndex + 1 >= state.tasks.length) { showResult(); return; }
  state.qIndex++;
  renderTask();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showResult() {
  const total = state.tasks.length;
  const pct = Math.round((state.correct / total) * 100);
  el.screenQuiz.hidden = true;
  el.screenResult.hidden = false;
  if (pct === 100) { el.finishEmoji.textContent = '🏆'; el.finishTitle.textContent = 'Идеально!'; }
  else if (pct >= 70) { el.finishEmoji.textContent = '🎉'; el.finishTitle.textContent = 'Хороший результат!'; }
  else { el.finishEmoji.textContent = '💪'; el.finishTitle.textContent = 'Стоит повторить тему'; }
  el.finishText.innerHTML = `Правильно: <strong>${state.correct} из ${total}</strong> (${pct}%).`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startOver() {
  state.tasks = generateTasks();
  state.qIndex = 0;
  state.correct = 0;
  state.answered = false;
  el.screenResult.hidden = true;
  el.screenQuiz.hidden = false;
  renderTask();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==========================================================
   СОБЫТИЯ
   ========================================================== */
el.hintBtn.addEventListener('click', () => {
  const q = currentTask();
  if (q.hint) {
    el.hintText.innerHTML = q.hint;
    el.hintBox.style.display = 'block';
    el.hintBtn.hidden = true;
  }
});

el.checkBtn.addEventListener('click', checkAnswer);
el.nextBtn.addEventListener('click', nextTask);
el.retryBtn.addEventListener('click', startOver);

/* ==========================================================
   СТАРТ
   ========================================================== */
state.tasks = generateTasks();
renderTask();
