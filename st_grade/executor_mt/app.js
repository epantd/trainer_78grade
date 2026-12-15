'use strict';

/* ==========================================================
   УНИВЕРСАЛЬНЫЙ СИМУЛЯТОР МТ
   ========================================================== */
function simulateMT(tape, head, startState, program, maxSteps = 1000) {
  let currentTape = [...tape];
  let currentHead = head;
  let state = startState;

  for (let step = 0; step < maxSteps; step++) {
    let sym = currentTape[currentHead];
    if (sym === undefined) sym = 'λ';
    const cmd = program[state] && program[state][sym];
    if (!cmd) break;

    currentTape[currentHead] = cmd.write;

    if (cmd.move === 'S') {
      state = cmd.next;
      break;
    } else if (cmd.move === 'L') {
      currentHead--;
    } else if (cmd.move === 'R') {
      currentHead++;
    }
    state = cmd.next;
  }
  return { tape: currentTape, head: currentHead, state };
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

const PROG_B1 = {
  q0: { 'λ': { write: 'λ', move: 'L', next: 'q1' } },
  q1: { '0': { write: '1', move: 'R', next: 'q2' },
        '1': { write: '0', move: 'S', next: 'q2' } },
  q2: { '1': { write: '0', move: 'S', next: 'q2' },
        '0': { write: '1', move: 'L', next: 'q1' } }
};

const PROG_C = {
  q0: { 'λ': { write: 'λ', move: 'R', next: 'q1' } },
  q1: { 'λ': { write: 'λ', move: 'S', next: 'q1' },
        '0': { write: '0', move: 'R', next: 'q1' },
        '1': { write: '1', move: 'R', next: 'q1' } }
};

const PROG_D = {
  q0: { 'λ': { write: 'λ', move: 'L', next: 'q1' } },
  q1: { 'λ': { write: 'λ', move: 'S', next: 'q1' },
        '0': { write: '1', move: 'L', next: 'q1' },
        '1': { write: '0', move: 'L', next: 'q1' } }
};

const PROG_E = {
  q0: { 'λ': { write: 'λ', move: 'R', next: 'q1' } },
  q1: { '0': { write: '1', move: 'R', next: 'q2' },
        '1': { write: '0', move: 'R', next: 'q2' } },
  q2: { 'λ': { write: 'λ', move: 'S', next: 'q2' },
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
  states.forEach(s => {
    Object.keys(program[s]).forEach(sym => symbolsSet.add(sym));
  });
  const symbols = Array.from(symbolsSet).sort((a, b) => {
    if (a === 'λ') return -1;
    if (b === 'λ') return 1;
    return a.localeCompare(b);
  });

  let html = '<table style="border-collapse: collapse; text-align: center; font-family: monospace; margin: 0 auto 20px;">';
  html += '<tr><th style="border: 1px solid #ccc; padding: 6px 12px;"></th>';
  symbols.forEach(sym => {
    html += `<th style="border: 1px solid #ccc; padding: 6px 12px;">${sym}</th>`;
  });
  html += '</tr>';
  states.forEach(st => {
    html += `<tr><td style="border: 1px solid #ccc; padding: 6px 12px; font-weight: bold;">${st}</td>`;
    symbols.forEach(sym => {
      const cmd = program[st] && program[st][sym];
      if (cmd) {
        html += `<td style="border: 1px solid #ccc; padding: 6px 12px;">${cmd.write}, ${cmd.move}, ${cmd.next}</td>`;
      } else {
        html += `<td style="border: 1px solid #ccc; padding: 6px 12px;"></td>`;
      }
    });
    html += '</tr>';
  });
  html += '</table>';
  return html;
}

/* ==========================================================
   ГЕНЕРАЦИЯ 50 ЗАДАНИЙ
   ========================================================== */
function generateTasks() {
  const tasks = [];

  // ---------- БЛОК 1: Анатомия (1–5) ----------
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Перед вами лента, головка (красный треугольник) и её состояние. <br><b>Вопрос:</b> Какой символ сейчас обозревает головка?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 2, state: 'q0', program: PROG_A,
    options: ['λ', '0', '1'], correct: '1',
    hint: 'Головка всегда находится ровно над одной ячейкой. Посмотрите, на какую клетку указывает треугольник.',
    explain: 'Головка указывает на ячейку с символом «1».'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'В каком состоянии находится исполнитель?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 2, state: 'q0', program: PROG_A,
    options: ['q0', 'q1'], correct: 'q0',
    hint: 'Состояние написано на красной плашке прямо над головкой.',
    explain: 'Над головкой указано состояние q0.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Что означает символ «λ» (лямбда) на ленте?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q1', program: PROG_A,
    options: ['Это буква', 'Это пустая ячейка', 'Это конец ленты', 'Это ошибка'],
    correct: 'Это пустая ячейка',
    hint: 'Лента бесконечна. В задачах ЕГЭ пустые ячейки заполнены специальным символом λ.',
    explain: 'λ — это пустой символ, означающий, что в ячейке ничего не записано.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Посмотрите на программу. Что выполнит МТ, если головка в состоянии <b>q1</b> видит символ <b>0</b>?',
    program: PROG_A, tape: ['λ', '0', 'λ'], head: 1, state: 'q1',
    options: ['λ, S, q1', '0, S, q1', '1, L, q1'], correct: '1, L, q1',
    hint: 'Найдите в таблице строку q1 и столбец 0.',
    explain: 'В строке q1 и столбце 0 записана команда «1, L, q1».'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'В программе есть состояние <b>q2</b>. Что выполнит МТ, если головка в состоянии <b>q2</b> видит символ <b>1</b>?',
    program: PROG_B1, tape: ['λ', '0', '1', 'λ'], head: 2, state: 'q2',
    options: ['0, S, q2', '1, L, q1', 'λ, R, q1'], correct: '0, S, q2',
    hint: 'Смотрим строку q2, столбец 1.',
    explain: 'Команда «0, S, q2»: записать 0 и остановиться.'
  });

  // ---------- БЛОК 2: Чтение команд (6–15) ----------
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>0</b>. Какой символ будет записан в ячейку? (Введите один символ)',
    tape: ['λ', '0', '0', '0', 'λ'], head: 2, state: 'q1', program: PROG_A,
    correct: '1',
    hint: 'Смотрим таблицу: q1 + 0 → команда «1, L, q1».',
    explain: 'Первый элемент команды — 1 — записывается в ячейку.'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>1</b>. Какой символ будет записан в ячейку? (Введите один символ)',
    tape: ['λ', '0', '1', '0', 'λ'], head: 2, state: 'q1', program: PROG_A,
    correct: '0',
    hint: 'Смотрим таблицу: q1 + 1 → команда «0, S, q1».',
    explain: 'Первый элемент команды — 0 — записывается в ячейку.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>1</b>. Что сделает исполнитель?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 2, state: 'q1', program: PROG_A,
    options: ['Сдвинется влево', 'Запишет 0 и остановится', 'Запишет 0 и сдвинется влево'],
    correct: 'Запишет 0 и остановится',
    hint: 'Смотрим таблицу: q1 + 1 → команда «0, S, q1». S — это остановка.',
    explain: 'Команда S означает завершение работы.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q0</b>, головка смотрит на <b>λ</b>. Что она сделает?',
    tape: ['λ', '0', '0', 'λ'], head: 0, state: 'q0', program: PROG_A,
    options: ['Остановится', 'Запишет λ и сдвинется влево', 'Запишет λ и сдвинется вправо'],
    correct: 'Запишет λ и сдвинется влево',
    hint: 'Смотрим таблицу: q0 + λ → команда «λ, L, q1».',
    explain: 'Команда L означает сдвиг влево.'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>0</b>. В какое состояние перейдёт МТ после команды? (Введите q0 или q1 или q2)',
    tape: ['λ', '0', '1', '0', 'λ'], head: 1, state: 'q1', program: PROG_A,
    correct: 'q1',
    hint: 'Смотрим таблицу: q1 + 0 → команда «1, L, q1».',
    explain: 'Последний элемент команды — целевое состояние. Это q1.'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>0</b>. Какой символ будет записан в ячейку? (Введите один символ)',
    tape: ['λ', '0', '0', '0', 'λ'], head: 2, state: 'q1', program: PROG_B1,
    correct: '1',
    hint: 'Смотрим таблицу: q1 + 0 → команда «1, R, q2».',
    explain: 'Первый элемент команды — 1 — записывается в ячейку.'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>1</b>. Какой символ будет записан в ячейку? (Введите один символ)',
    tape: ['λ', '1', '1', 'λ'], head: 1, state: 'q1', program: PROG_B1,
    correct: '0',
    hint: 'Смотрим таблицу: q1 + 1 → команда «0, S, q2».',
    explain: 'Первый элемент команды — 0 — записывается в ячейку.'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q2</b>, головка смотрит на <b>1</b>. Какой символ будет записан в ячейку? (Введите один символ)',
    tape: ['λ', '0', '1', 'λ'], head: 2, state: 'q2', program: PROG_B1,
    correct: '0',
    hint: 'Смотрим таблицу: q2 + 1 → команда «0, S, q2».',
    explain: 'Первый элемент команды — 0 — записывается в ячейку.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q2</b>, головка смотрит на <b>0</b>. Куда сдвинется головка после выполнения команды?',
    tape: ['λ', '1', '0', 'λ'], head: 2, state: 'q2', program: PROG_B1,
    options: ['Влево', 'Вправо', 'Никуда (остановка)'], correct: 'Влево',
    hint: 'Смотрим таблицу: q2 + 0 → команда «1, L, q1».',
    explain: 'Буква L (Left) означает сдвиг на одну ячейку влево.'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q2</b>, головка смотрит на <b>1</b>. В какое состояние перейдёт МТ после команды? (Введите q0, q1 или q2)',
    tape: ['λ', '0', '1', 'λ'], head: 2, state: 'q2', program: PROG_B1,
    correct: 'q2',
    hint: 'Смотрим таблицу: q2 + 1 → команда «0, S, q2».',
    explain: 'После выполнения МТ переходит в состояние q2.'
  });

  // ---------- БЛОК 3: Трассировка (16–25) ----------
  const usedTapes = new Set();
  let block3Count = 0;
  while (block3Count < 5) {
    const tape = ['λ'];
    for (let j = 0; j < 5; j++) tape.push(Math.random() > 0.5 ? '0' : '1');
    tape.push('λ');
    const key = 'A' + tape.join('');
    if (usedTapes.has(key)) continue;
    usedTapes.add(key);

    const head = tape.length - 1;
    const res = simulateMT(tape, head, 'q0', PROG_A);
    const zeros = res.tape.filter(x => x === '0').length;

    tasks.push({
      type: 'input', block: 'Блок 3: Трассировка',
      instruction: 'Выполните программу в уме.<br><b>Сколько нулей</b> останется на ленте в итоге?',
      tape: tape, head: head, state: 'q0', program: PROG_A,
      correct: String(zeros),
      hint: 'Идите справа налево. Каждый 0 меняется на 1. Как только встретили 1 — меняете её на 0 и останавливаетесь.',
      explain: `Итоговая лента: ${res.tape.join(' ')}. Нулей: ${zeros}.`
    });
    block3Count++;
  }

  let block3CountB = 0;
  while (block3CountB < 5) {
    const tape = ['λ'];
    for (let j = 0; j < 5; j++) tape.push(Math.random() > 0.5 ? '0' : '1');
    tape.push('λ');
    const key = 'B' + tape.join('');
    if (usedTapes.has(key)) continue;
    usedTapes.add(key);

    const head = tape.length - 1;
    const res = simulateMT(tape, head, 'q0', PROG_B1, 1000);
    if (res.head >= tape.length || res.head < 0) continue;
    const sum = res.tape.reduce((acc, s) => acc + (s === '1' ? 1 : 0), 0);

    tasks.push({
      type: 'input', block: 'Блок 3: Трассировка',
      instruction: 'Выполните программу в уме.<br><b>Какая сумма цифр</b> будет на ленте в итоге?',
      tape: tape, head: head, state: 'q0', program: PROG_B1,
      correct: String(sum),
      hint: 'В состоянии q1: 0 → 1, идёт вправо в q2; 1 → 0, стоп. В q2: 1 → 0, стоп; 0 → 1, идёт влево в q1.',
      explain: `Итоговая лента: ${res.tape.join(' ')}. Сумма цифр: ${sum}.`
    });
    block3CountB++;
  }

  // ---------- БЛОК 4: Логика программы (26–35) — перемешанные ----------
  const block4 = [
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'На ленте записано: ... 0, 1, 0 ... и головка справа.<br>Что сделает программа с нулями <b>правее первой единицы</b>?',
      tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0', program: PROG_A,
      options: ['Оставит как есть', 'Заменит все на 1', 'Заменит все на 0', 'Удалит их'],
      correct: 'Заменит все на 1',
      hint: 'Программа в состоянии q1 видит 0 и выполняет команду 1, L, q1.',
      explain: 'Все нули правее первой единицы будут заменены на единицы.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'На ленте записано: ... 0, 0, 1, 0 ... и головка справа.<br>Что произойдёт с нулями <b>левее первой единицы</b>?',
      tape: ['λ', '0', '0', '1', '0', 'λ'], head: 5, state: 'q0', program: PROG_A,
      options: ['Останутся без изменений', 'Заменит все на 1', 'Заменит все на 0', 'Удалит их'],
      correct: 'Останутся без изменений',
      hint: 'После замены 1 на 0 программа останавливается (S). До левых нулей она не дойдёт.',
      explain: 'Головка останавливается на первой единице, поэтому нули левее не изменяются.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Что произойдёт с символом <b>0</b> в состоянии <b>q1</b>?',
      program: PROG_B1, tape: ['λ', '0', 'λ'], head: 1, state: 'q1',
      options: ['Заменится на 1 и переход в q2', 'Заменится на 0 и остановка', 'Останется 0 и сдвиг влево', 'Удалится'],
      correct: 'Заменится на 1 и переход в q2',
      hint: 'Смотрим таблицу: q1 + 0 → команда «1, R, q2».',
      explain: 'Символ 0 заменяется на 1, головка идёт вправо, состояние q2.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Что произойдёт с символом <b>1</b> в состоянии <b>q2</b>?',
      program: PROG_B1, tape: ['λ', '1', 'λ'], head: 1, state: 'q2',
      options: ['Заменится на 0 и остановка', 'Заменится на 1 и сдвиг вправо', 'Останется 1 и сдвиг влево', 'Удалится'],
      correct: 'Заменится на 0 и остановка',
      hint: 'Смотрим таблицу: q2 + 1 → команда «0, S, q2».',
      explain: 'Символ 1 заменяется на 0, команда S — остановка.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Изменится ли лента после выполнения программы?',
      program: PROG_C, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
      options: ['Нет, лента не изменится', 'Да, все 0 станут 1', 'Да, все 1 станут 0', 'Да, лента станет пустой'],
      correct: 'Нет, лента не изменится',
      hint: 'В программе все команды записывают тот же символ, который видит головка.',
      explain: 'Программа только сдвигает головку вправо, ничего не меняя.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Куда сдвинется головка после выполнения программы?',
      program: PROG_C, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
      options: ['Вправо до конца последовательности', 'Влево до начала', 'Останется на месте', 'Будет двигаться туда-сюда'],
      correct: 'Вправо до конца последовательности',
      hint: 'В состоянии q1 все команды имеют движение R (вправо).',
      explain: 'Головка идёт вправо, пока не дойдёт до λ и не остановится.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Что произойдёт со всеми нулями на ленте?',
      program: PROG_D, tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0',
      options: ['Заменит на 1', 'Заменит на 0', 'Оставит как есть', 'Удалит'],
      correct: 'Заменит на 1',
      hint: 'В состоянии q1 команда для 0: «1, L, q1».',
      explain: 'Все нули заменяются на единицы.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Что произойдёт со всеми единицами на ленте?',
      program: PROG_D, tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0',
      options: ['Заменит на 0', 'Заменит на 1', 'Оставит как есть', 'Удалит'],
      correct: 'Заменит на 0',
      hint: 'В состоянии q1 команда для 1: «0, L, q1».',
      explain: 'Все единицы заменяются на нули.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Что произойдёт с первой единицей (при движении слева направо)?',
      program: PROG_E, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
      options: ['Заменится на 0 и переход в q2', 'Заменится на 1 и остановка', 'Останется 1 и сдвиг влево', 'Удалится'],
      correct: 'Заменится на 0 и переход в q2',
      hint: 'В состоянии q1 для 1: «0, R, q2».',
      explain: 'Первая единица заменяется на 0, головка идёт вправо, состояние q2.'
    },
    {
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: 'Что произойдёт с нулями после первой единицы?',
      program: PROG_E, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
      options: ['Заменит на 1', 'Заменит на 0', 'Оставит как есть', 'Удалит'],
      correct: 'Заменит на 1',
      hint: 'В состоянии q2 для 0: «1, L, q1», а в q1 для 0: «1, R, q2».',
      explain: 'Нули после первой единицы заменяются на единицы.'
    }
  ];
  // перемешиваем, чтобы не было однотипных подряд
  for (let i = block4.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [block4[i], block4[j]] = [block4[j], block4[i]];
  }
  block4.forEach(t => tasks.push(t));

  // ---------- БЛОК 5: Задачи с рисунком ленты + промежуточные шаги (36–42) ----------
  // 5.1 — прямая PROG_A
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'Выполните программу для данной ленты. Заполните шаги решения.',
    tape: ['λ', '0', '0', '1', '0', 'λ'], head: 5, state: 'q0', program: PROG_A,
    steps: [
      { label: 'Шаг 1. Головка начинает на λ справа. В состоянии q0 видит λ. Что записывается в эту ячейку?', correct: 'λ', placeholder: 'символ' },
      { label: 'Шаг 2. После сдвига влево головка попадает на последний символ (0) в состоянии q1. По таблице q1 + 0 → 1, L, q1. Значит, этот 0 заменяется на…', correct: '1', placeholder: 'символ' },
      { label: 'Шаг 3. Головка сдвигается влево и видит следующий 0. По той же команде он тоже заменяется на 1. Так продолжается, пока не встретится 1. При встрече с 1 команда — 0, S, q1. Значит, первая встреченная 1 заменяется на…', correct: '0', placeholder: 'символ' },
      { label: 'Шаг 4. Итоговая лента: λ 0 0 0 1 λ (было 0 0 1 0, стало 0 0 0 1). Сколько нулей на итоговой ленте?', correct: '3', placeholder: 'число' }
    ],
    hint: 'Проследите по шагам: сначала головка идёт влево, заменяя все 0 на 1. Как только встречает 1 — меняет её на 0 и останавливается. Всё, что левее, не трогает.',
    explain: 'Итоговая лента: λ 0 0 0 1 λ. Нулей: 3.'
  });

  // 5.2 — PROG_123 обратная (сумма 371)
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'На ленте последовательность из 1000 символов (только 0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя.<br>После выполнения сумма цифр на ленте равна <b>371</b>. Найдите максимально возможное число двоек в исходной последовательности.<br><b>Заполните шаги решения.</b>',
    tape: ['λ', '0', '1', '2', '1', 'λ'], head: 0, state: 'q0', program: PROG_123,
    steps: [
      { label: 'Шаг 1. Программа не меняет символы, значит сумма цифр в исходной последовательности равна…', correct: '371', placeholder: 'число' },
      { label: 'Шаг 2. Пусть k — число двоек. Каждая двойка даёт вклад 2 в сумму. Значит, 2·k ≤ 371. Найдите максимальное целое k.', correct: '185', placeholder: 'число' },
      { label: 'Шаг 3. Ответ (максимальное число двоек):', correct: '185', placeholder: 'число' }
    ],
    hint: 'Программа только перемещает головку, ничего не записывая. Значит, сумма цифр сохраняется. Чтобы двоек было максимум, остальные символы должны давать минимум: одна единица (или ноль) и остальные нули.',
    explain: 'Максимум двоек: 185 (2·185 + 1 = 371, 185 двоек, 1 единица, 814 нулей).'
  });

  // 5.3 — PROG_D инверсия (400, 150 нулей)
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'На ленте последовательность из <b>400</b> символов (0 и 1). Головка справа. Программа инвертирует все биты (0 → 1, 1 → 0).<br>После выполнения осталось <b>150</b> нулей.<br>Сколько нулей было в исходной последовательности?<br><b>Заполните шаги решения.</b>',
    tape: ['λ', '0', '1', '0', '1', 'λ'], head: 5, state: 'q0', program: PROG_D,
    steps: [
      { label: 'Шаг 1. После инверсии каждый бывший 0 стал 1, а каждый бывший 1 стал 0. Значит, нули после инверсии — это бывшие единицы. Сколько единиц было в исходной последовательности?', correct: '150', placeholder: 'число' },
      { label: 'Шаг 2. Всего символов 400. Если единиц было 150, то нулей было 400 − 150 =', correct: '250', placeholder: 'число' },
      { label: 'Шаг 3. Ответ:', correct: '250', placeholder: 'число' }
    ],
    hint: 'Программа инвертирует все биты: 0 → 1 и 1 → 0. Что было нулём, стало единицей, и наоборот. Если после инверсии 150 нулей, значит, до инверсии было 150 единиц.',
    explain: 'Исходных нулей: 400 − 150 = 250.'
  });

  // 5.4 — PROG_468 чередование (999)
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'На ленте последовательность из <b>999</b> символов (4, 6, 8). Головка справа. Программа заменяет 4 и 6 на 0, а 8 на 1.<br>После выполнения все соседние символы различны.<br>Найдите минимально возможное значение суммы цифр в исходной строке.<br><b>Заполните шаги решения.</b>',
    tape: ['λ', '4', '6', '8', '8', 'λ'], head: 5, state: 'q0', program: PROG_468,
    steps: [
      { label: 'Шаг 1. В итоговой строке длины 999 символы чередуются (0 и 1). Минимальное число единиц в такой строке (когда строка 0 1 0 1 ... 0):', correct: '499', placeholder: 'число' },
      { label: 'Шаг 2. Единицы в итоговой строке получаются из восьмёрок. Значит, восьмёрок в исходной строке было:', correct: '499', placeholder: 'число' },
      { label: 'Шаг 3. Остальные 999 − 499 = 500 символов — это 4 или 6. Чтобы сумма была минимальной, берём:', correct: '4', placeholder: 'цифра' },
      { label: 'Шаг 4. Сумма: 499·8 + 500·4 = 3992 + 2000 =', correct: '5992', placeholder: 'число' },
      { label: 'Шаг 5. Ответ:', correct: '5992', placeholder: 'число' }
    ],
    hint: 'Итоговая строка — чередование 0 и 1. В строке длины 999 минимум единиц — 499 (если строка начинается и заканчивается нулём). Единицы — это бывшие восьмёрки. Остальные символы — 4 (чтобы сумма была минимальной).',
    explain: 'Минимальная сумма: 499·8 + 500·4 = 5992.'
  });

  // 5.5 — PROG_BINADD (134287)
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'На ленте двоичное представление числа <b>134287</b> без ведущих нулей. Головка слева.<br>Программа приписывает слева 1, а справа 010.<br>Определите результат работы программы в десятичной системе.<br><b>Заполните шаги решения.</b>',
    tape: ['λ', '1', '0', '0', '0', 'λ'], head: 0, state: 'q0', program: PROG_BINADD,
    steps: [
      { label: 'Шаг 1. Сколько бит в двоичной записи числа 134287? (2^17 ≤ 134287 < 2^18)', correct: '18', placeholder: 'число' },
      { label: 'Шаг 2. Слева приписывается 1 (добавляется разряд 2^(L+3) = 2^21). Справа приписывается 010 (это умножение на 8 и +2). Найдите 2^21 = 2097152. А 134287·8 = 1074296. Сумма: 2097152 + 1074296 + 2 =', correct: '3171450', placeholder: 'число' },
      { label: 'Шаг 3. Ответ:', correct: '3171450', placeholder: 'число' }
    ],
    hint: 'Программа q0 пишет 1 слева от числа (новый старший разряд). Затем q1 проходит все биты вправо, q1 на λ пишет 0 и идёт вправо в q2, q2 на λ пишет 1 вправо в q3, q3 на λ пишет 0 и останавливается. Итог: 1 + binary(N) + 010. Значение = 2^(L+3) + N·8 + 2.',
    explain: 'Результат: 2^21 + 134287·8 + 2 = 2097152 + 1074296 + 2 = 3171450.'
  });

  // 5.6 — PROG_123 (500, сумма 200)
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'На ленте последовательность из <b>500</b> символов (0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя.<br>После выполнения сумма цифр равна <b>200</b>. Найдите максимально возможное число двоек.<br><b>Заполните шаги решения.</b>',
    tape: ['λ', '0', '2', '1', '2', 'λ'], head: 0, state: 'q0', program: PROG_123,
    steps: [
      { label: 'Шаг 1. Сумма цифр сохраняется и равна:', correct: '200', placeholder: 'число' },
      { label: 'Шаг 2. 2·k ≤ 200. Максимальное целое k:', correct: '100', placeholder: 'число' },
      { label: 'Шаг 3. Ответ:', correct: '100', placeholder: 'число' }
    ],
    hint: 'Сумма цифр не меняется. Каждая двойка даёт 2 в сумму, значит 2k ≤ 200.',
    explain: 'Максимум двоек: 100.'
  });

  // 5.7 — PROG_468 (555)
  tasks.push({
    type: 'steps', block: 'Блок 5: Задачи с рисунком ленты',
    instruction: 'На ленте последовательность из <b>555</b> символов (4, 6, 8). Головка справа. Программа заменяет 4 и 6 на 0, а 8 на 1.<br>После выполнения все соседние символы различны.<br>Найдите минимально возможную сумму цифр в исходной строке.<br><b>Заполните шаги решения.</b>',
    tape: ['λ', '8', '4', '6', '8', 'λ'], head: 5, state: 'q0', program: PROG_468,
    steps: [
      { label: 'Шаг 1. Минимальное число единиц в чередующейся строке длины 555 (когда строка 0 1 0 1 ... 0):', correct: '277', placeholder: 'число' },
      { label: 'Шаг 2. Восьмёрок в исходной строке было:', correct: '277', placeholder: 'число' },
      { label: 'Шаг 3. Остальные 555 − 277 = 278 символов — берём 4 (чтобы сумма была минимальной). Сумма: 277·8 + 278·4 = 2216 + 1112 =', correct: '3328', placeholder: 'число' },
      { label: 'Шаг 4. Ответ:', correct: '3328', placeholder: 'число' }
    ],
    hint: 'Строка длины 555, чередование 0 и 1. Минимум единиц: 277 (строка начинается и заканчивается нулём). Единицы = восьмёрки. Остальные символы — 4.',
    explain: 'Минимальная сумма: 277·8 + 278·4 = 3328.'
  });

  // ---------- БЛОК 6: Текстовые задачи с промежуточными шагами (43–50) ----------
  // Перемешиваем, чтобы однотипные не шли подряд
  const block6 = [
    // 6.1 — PROG_BINADD (255)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте двоичное представление числа <b>255</b> без ведущих нулей. Головка слева.<br>Программа приписывает слева 1, а справа 010.<br>Какое число получится в десятичной системе?<br><b>Заполните шаги решения.</b>',
      program: PROG_BINADD,
      steps: [
        { label: 'Шаг 1. Длина двоичной записи числа 255 (255 = 11111111₂):', correct: '8', placeholder: 'число' },
        { label: 'Шаг 2. 2^(L+3) = 2^11 = 2048. 255·8 = 2040. Сумма: 2048 + 2040 + 2 =', correct: '4090', placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: '4090', placeholder: 'число' }
      ],
      hint: 'Программа приписывает 1 слева (старший разряд 2^(L+3)) и 010 справа (умножение на 8 и +2). L — длина двоичной записи.',
      explain: 'Результат: 2^11 + 255·8 + 2 = 2048 + 2040 + 2 = 4090.'
    },
    // 6.2 — PROG_468 (777)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте последовательность из <b>777</b> символов (4, 6, 8). Головка справа. Программа заменяет 4 и 6 на 0, а 8 на 1.<br>После выполнения все соседние символы различны.<br>Найдите минимально возможную сумму цифр в исходной строке.<br><b>Заполните шаги решения.</b>',
      program: PROG_468,
      steps: [
        { label: 'Шаг 1. Минимальное число единиц в чередующейся строке длины 777:', correct: '388', placeholder: 'число' },
        { label: 'Шаг 2. Восьмёрок в исходной строке:', correct: '388', placeholder: 'число' },
        { label: 'Шаг 3. Остальные 777 − 388 = 389 символов — берём 4. Сумма: 388·8 + 389·4 = 3104 + 1556 =', correct: '4660', placeholder: 'число' },
        { label: 'Шаг 4. Ответ:', correct: '4660', placeholder: 'число' }
      ],
      hint: 'Длина 777: минимум единиц 388. Единицы = восьмёрки. Остальные — 4.',
      explain: 'Минимальная сумма: 388·8 + 389·4 = 4660.'
    },
    // 6.3 — PROG_123 (1000, сумма 500)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте последовательность из <b>1000</b> символов (0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя.<br>После выполнения сумма цифр равна <b>500</b>.<br>Найдите максимально возможное число двоек.<br><b>Заполните шаги решения.</b>',
      program: PROG_123,
      steps: [
        { label: 'Шаг 1. Сумма цифр сохраняется и равна:', correct: '500', placeholder: 'число' },
        { label: 'Шаг 2. 2·k ≤ 500. Максимальное целое k:', correct: '250', placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: '250', placeholder: 'число' }
      ],
      hint: 'Программа не меняет символы. 2k ≤ 500.',
      explain: 'Максимум двоек: 250.'
    },
    // 6.4 — PROG_D (400, 150 нулей)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте последовательность из <b>400</b> символов (0 и 1). Головка справа. Программа инвертирует все биты.<br>После выполнения осталось <b>150</b> нулей.<br>Сколько нулей было в исходной последовательности?<br><b>Заполните шаги решения.</b>',
      program: PROG_D,
      steps: [
        { label: 'Шаг 1. После инверсии нули — это бывшие единицы. Исходных единиц было:', correct: '150', placeholder: 'число' },
        { label: 'Шаг 2. Исходных нулей: 400 − 150 =', correct: '250', placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: '250', placeholder: 'число' }
      ],
      hint: 'Инверсия: 0 → 1, 1 → 0. После инверсии нули — это бывшие единицы.',
      explain: 'Исходных нулей: 400 − 150 = 250.'
    },
    // 6.5 — PROG_BINADD (1000)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте двоичное представление числа <b>1000</b>. Головка слева.<br>Программа приписывает слева 1, а справа 010.<br>Какое число получится в десятичной системе?<br><b>Заполните шаги решения.</b>',
      program: PROG_BINADD,
      steps: [
        { label: 'Шаг 1. Длина двоичной записи числа 1000:', correct: '10', placeholder: 'число' },
        { label: 'Шаг 2. 2^(L+3) = 2^13 = 8192. 1000·8 = 8000. Сумма: 8192 + 8000 + 2 =', correct: '16194', placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: '16194', placeholder: 'число' }
      ],
      hint: '1000 < 1024 = 2^10, значит длина 10 бит. Формула: 2^(L+3) + N·8 + 2.',
      explain: 'Результат: 2^13 + 1000·8 + 2 = 8192 + 8000 + 2 = 16194.'
    },
    // 6.6 — PROG_468 (888)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте последовательность из <b>888</b> символов (4, 6, 8). Головка справа. Программа заменяет 4 и 6 на 0, а 8 на 1.<br>После выполнения все соседние символы различны.<br>Найдите минимально возможную сумму цифр в исходной строке.<br><b>Заполните шаги решения.</b>',
      program: PROG_468,
      steps: [
        { label: 'Шаг 1. Минимальное число единиц в чередующейся строке длины 888:', correct: '444', placeholder: 'число' },
        { label: 'Шаг 2. Восьмёрок в исходной строке:', correct: '444', placeholder: 'число' },
        { label: 'Шаг 3. Остальные 888 − 444 = 444 символов — берём 4. Сумма: 444·8 + 444·4 = 3552 + 1776 =', correct: '5328', placeholder: 'число' },
        { label: 'Шаг 4. Ответ:', correct: '5328', placeholder: 'число' }
      ],
      hint: 'Длина 888 (чётная): единиц 444, нулей 444. Единицы = восьмёрки. Остальные — 4.',
      explain: 'Минимальная сумма: 444·8 + 444·4 = 5328.'
    },
    // 6.7 — PROG_123 (1000, сумма 600)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте последовательность из <b>1000</b> символов (0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя.<br>После выполнения сумма цифр равна <b>600</b>.<br>Найдите максимально возможное число двоек.<br><b>Заполните шаги решения.</b>',
      program: PROG_123,
      steps: [
        { label: 'Шаг 1. Сумма цифр сохраняется и равна:', correct: '600', placeholder: 'число' },
        { label: 'Шаг 2. 2·k ≤ 600. Максимальное целое k:', correct: '300', placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: '300', placeholder: 'число' }
      ],
      hint: 'Программа не меняет символы. 2k ≤ 600.',
      explain: 'Максимум двоек: 300.'
    },
    // 6.8 — PROG_D (800, 300 нулей)
    {
      type: 'steps', block: 'Блок 6: Текстовые задачи',
      instruction: 'На ленте последовательность из <b>800</b> символов (0 и 1). Головка справа. Программа инвертирует все биты.<br>После выполнения осталось <b>300</b> нулей.<br>Сколько нулей было в исходной последовательности?<br><b>Заполните шаги решения.</b>',
      program: PROG_D,
      steps: [
        { label: 'Шаг 1. После инверсии нули — это бывшие единицы. Исходных единиц было:', correct: '300', placeholder: 'число' },
        { label: 'Шаг 2. Исходных нулей: 800 − 300 =', correct: '500', placeholder: 'число' },
        { label: 'Шаг 3. Ответ:', correct: '500', placeholder: 'число' }
      ],
      hint: 'Инверсия: 0 → 1, 1 → 0. После инверсии нули — это бывшие единицы.',
      explain: 'Исходных нулей: 800 − 300 = 500.'
    }
  ];
  // перемешиваем блок 6, чтобы однотипные не шли подряд
  for (let i = block6.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [block6[i], block6[j]] = [block6[j], block6[i]];
  }
  block6.forEach(t => tasks.push(t));

  return tasks;
}

/* ==========================================================
   ЛОГИКА И РЕНДЕР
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

function currentTask() { return state.tasks[state.qIndex]; }
function setFeedback(kind, text) { el.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); el.feedback.innerHTML = text || ''; }
function updateProgress(done) {
  const total = state.tasks.length;
  const d = state.qIndex + (done ? 1 : 0);
  el.progressText.textContent = `Задание ${state.qIndex + 1} из ${total}`;
  el.progressFill.style.width = Math.round((d / total) * 100) + '%';
}

function renderTape(tape, head, stateStr, changedIdx = -1) {
  if (!tape) return '';
  let html = '<div class="tape-wrapper"><div class="tape-container">';

  tape.forEach((sym, i) => {
    const isChanged = i === changedIdx ? ' changed' : '';
    const isHead = i === head;

    let cellHtml = `<div class="tape-cell${isChanged}" data-idx="${i}">`;
    if (isHead) {
      cellHtml += `
        <div class="tape-head">
          <div class="tape-head-state">${stateStr}</div>
          <div class="tape-head-arrow"></div>
        </div>
      `;
    }
    cellHtml += `${sym}</div>`;
    html += cellHtml;
  });

  html += '</div></div>';
  return html;
}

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

  if (q.tape) {
    el.tapeArea.innerHTML = renderTape(q.tape, q.head, q.state);
  } else {
    el.tapeArea.innerHTML = '';
  }

  if (q.program) {
    const pDiv = document.createElement('div');
    pDiv.style.cssText = 'display: flex; justify-content: center;';
    pDiv.innerHTML = renderProgramTable(q.program);
    el.taskBody.appendChild(pDiv);
  }

  if (q.type === 'choice') renderChoice(q);
  else if (q.type === 'input') renderInput(q);
  else if (q.type === 'steps') renderSteps(q);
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

  if (q.type === 'choice') {
    if (!state.selection) return setFeedback('warn', 'Выберите вариант.');
    const isCorrect = state.selection === q.correct;
    el.taskBody.querySelectorAll('.option').forEach(btn => {
      btn.disabled = true; btn.classList.remove('selected');
      if (btn.textContent === q.correct) btn.classList.add('ok');
      else if (state.selection === btn.textContent) btn.classList.add('wrong');
    });
    finishCheck(isCorrect, q);
  }
  else if (q.type === 'input') {
    const val = state.selection.value.trim();
    if (!val) return setFeedback('warn', 'Введите ответ.');
    const isCorrect = val === q.correct || parseInt(val, 10) === parseInt(q.correct, 10);
    state.selection.classList.add(isCorrect ? 'ok' : 'wrong');
    state.selection.disabled = true;
    if (!isCorrect) state.selection.value = q.correct;
    finishCheck(isCorrect, q);
  }
  else if (q.type === 'steps') {
    const inputs = state.selection;
    const values = inputs.map(inp => inp.value.trim());
    if (values.some(v => !v)) {
      return setFeedback('warn', 'Заполните все шаги решения.');
    }
    let allCorrect = true;
    inputs.forEach((inp, i) => {
      const expected = String(q.steps[i].correct).trim();
      const val = inp.value.trim();
      const isOk = val === expected ||
                   val.toLowerCase() === expected.toLowerCase() ||
                   (!isNaN(parseFloat(val)) && !isNaN(parseFloat(expected)) && parseFloat(val) === parseFloat(expected));
      inp.classList.add(isOk ? 'ok' : 'wrong');
      if (!isOk) {
        allCorrect = false;
        inp.value = expected;
      }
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

state.tasks = generateTasks();
renderTask();
