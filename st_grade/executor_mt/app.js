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

  let html = '<table class="program-table" style="border-collapse: collapse; text-align: center; font-family: monospace; margin: 0 auto 20px;">';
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

  // 5 заданий с PROG_A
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

  // 5 заданий с PROG_B1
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
    // Проверяем, что симуляция не ушла в бесконечный цикл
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

  // ---------- БЛОК 4: Логика программы (26–35) ----------
  // PROG_A
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'На ленте записано: ... 0, 1, 0 ... и головка справа.<br>Что сделает программа с нулями <b>правее первой единицы</b>?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0', program: PROG_A,
    options: ['Оставит как есть', 'Заменит все на 1', 'Заменит все на 0', 'Удалит их'],
    correct: 'Заменит все на 1',
    hint: 'Программа в состоянии q1 видит 0 и выполняет команду 1, L, q1.',
    explain: 'Все нули правее первой единицы будут заменены на единицы.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'На ленте записано: ... 0, 1, 0 ... и головка справа.<br>Что произойдёт с нулями <b>левее первой единицы</b>?',
    tape: ['λ', '0', '0', '1', '0', 'λ'], head: 5, state: 'q0', program: PROG_A,
    options: ['Останутся без изменений', 'Заменит все на 1', 'Заменит все на 0', 'Удалит их'],
    correct: 'Останутся без изменений',
    hint: 'После замены 1 на 0 программа останавливается (S). До левых нулей она не дойдёт.',
    explain: 'Головка останавливается на первой единице, поэтому нули левее не изменяются.'
  });
  // PROG_B1
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Что произойдёт с символом <b>0</b> в состоянии <b>q1</b>?',
    program: PROG_B1, tape: ['λ', '0', 'λ'], head: 1, state: 'q1',
    options: ['Заменится на 1 и переход в q2', 'Заменится на 0 и остановка', 'Останется 0 и сдвиг влево', 'Удалится'],
    correct: 'Заменится на 1 и переход в q2',
    hint: 'Смотрим таблицу: q1 + 0 → команда «1, R, q2».',
    explain: 'Символ 0 заменяется на 1, головка идёт вправо, состояние q2.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Что произойдёт с символом <b>1</b> в состоянии <b>q2</b>?',
    program: PROG_B1, tape: ['λ', '1', 'λ'], head: 1, state: 'q2',
    options: ['Заменится на 0 и остановка', 'Заменится на 1 и сдвиг вправо', 'Останется 1 и сдвиг влево', 'Удалится'],
    correct: 'Заменится на 0 и остановка',
    hint: 'Смотрим таблицу: q2 + 1 → команда «0, S, q2».',
    explain: 'Символ 1 заменяется на 0, команда S — остановка.'
  });
  // PROG_C
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Изменится ли лента после выполнения программы?',
    program: PROG_C, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
    options: ['Нет, лента не изменится', 'Да, все 0 станут 1', 'Да, все 1 станут 0', 'Да, лента станет пустой'],
    correct: 'Нет, лента не изменится',
    hint: 'В программе все команды записывают тот же символ, который видит головка.',
    explain: 'Программа только сдвигает головку вправо, ничего не меняя.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Куда сдвинется головка после выполнения программы?',
    program: PROG_C, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
    options: ['Вправо до конца последовательности', 'Влево до начала', 'Останется на месте', 'Будет двигаться туда-сюда'],
    correct: 'Вправо до конца последовательности',
    hint: 'В состоянии q1 все команды имеют движение R (вправо).',
    explain: 'Головка идёт вправо, пока не дойдёт до λ и не остановится.'
  });
  // PROG_D
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Что произойдёт со всеми нулями на ленте?',
    program: PROG_D, tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0',
    options: ['Заменит на 1', 'Заменит на 0', 'Оставит как есть', 'Удалит'],
    correct: 'Заменит на 1',
    hint: 'В состоянии q1 команда для 0: «1, L, q1».',
    explain: 'Все нули заменяются на единицы.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Что произойдёт со всеми единицами на ленте?',
    program: PROG_D, tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0',
    options: ['Заменит на 0', 'Заменит на 1', 'Оставит как есть', 'Удалит'],
    correct: 'Заменит на 0',
    hint: 'В состоянии q1 команда для 1: «0, L, q1».',
    explain: 'Все единицы заменяются на нули.'
  });
  // PROG_E
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Что произойдёт с первой единицей (при движении слева направо)?',
    program: PROG_E, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
    options: ['Заменится на 0 и переход в q2', 'Заменится на 1 и остановка', 'Останется 1 и сдвиг влево', 'Удалится'],
    correct: 'Заменится на 0 и переход в q2',
    hint: 'В состоянии q1 для 1: «0, R, q2».',
    explain: 'Первая единица заменяется на 0, головка идёт вправо, состояние q2.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 4: Как работает программа',
    instruction: 'Что произойдёт с нулями после первой единицы?',
    program: PROG_E, tape: ['λ', '0', '1', '0', 'λ'], head: 0, state: 'q0',
    options: ['Заменит на 1', 'Заменит на 0', 'Оставит как есть', 'Удалит'],
    correct: 'Заменит на 1',
    hint: 'В состоянии q2 для 0: «1, L, q1», а в q1 для 0: «1, R, q2».',
    explain: 'Нули после первой единицы заменяются на единицы.'
  });

  // ---------- БЛОК 5: Обратные и прямые задачи с рисунком (36–42) ----------
  // 36. Прямая с PROG_A
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: 'Выполните программу для данной ленты.<br><b>Сколько нулей</b> останется на ленте?',
    tape: ['λ', '0', '0', '1', '0', 'λ'], head: 5, state: 'q0', program: PROG_A,
    correct: '3',
    hint: 'Головка начинает справа. q0 сдвигает влево в q1. Затем идём влево, заменяя 0 на 1, пока не встретим 1.',
    explain: 'Итоговая лента: λ 0 0 0 1 λ. Нулей: 3.'
  });
  // 37. Прямая с PROG_B1
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: 'Выполните программу для данной ленты.<br><b>Какая сумма цифр</b> будет на ленте?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q0', program: PROG_B1,
    correct: '1',
    hint: 'Проследите по шагам: q0 → q1 (влево). q1 на 0 → 1, вправо в q2. q2 на 1 → 0, стоп.',
    explain: 'Итоговая лента: λ 0 1 0 λ? Проверьте симуляцией. Сумма = 1.'
  });
  // 38. Обратная (скриншот 1)
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: 'На ленте записана последовательность из 1000 символов (только 0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя.<br>После выполнения сумма цифр на ленте равна <b>371</b>.<br>Найдите <b>максимально возможное</b> число двоек в исходной последовательности.',
    tape: ['λ', '0', '1', '2', '1', 'λ'], head: 0, state: 'q0', program: PROG_123,
    correct: '185',
    hint: 'Сумма цифр не изменилась (371). Чтобы двоек было максимум, остальные символы должны давать минимальную сумму — единицы и нули. 2·k ≤ 371, значит k ≤ 185.',
    explain: 'Максимум двоек: 185 (сумма 370, ещё 1 даёт единица).'
  });
  // 39. Обратная (скриншот 2)
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: 'На ленте последовательность из 999 символов (только 4, 6, 8). Головка справа. Программа заменяет 4 и 6 на 0, а 8 на 1.<br>После выполнения все соседние символы различны.<br>Найдите <b>минимально возможное</b> значение суммы цифр в исходной строке.',
    tape: ['λ', '4', '6', '8', 'λ'], head: 4, state: 'q0', program: PROG_468,
    correct: '5992',
    hint: 'Итоговая строка — чередование 0 и 1 длины 999. Единиц в ней 499 (минимум). Значит, восьмёрок 499, остальные 500 — четвёрки. Сумма = 499·8 + 500·4 = 5992.',
    explain: 'Минимальная сумма: 499 восьмёрок и 500 четвёрок → 5992.'
  });
  // 40. Прямая (скриншот 3)
  const num40 = 134287;
  const bits40 = num40.toString(2);
  const result40 = Math.pow(2, bits40.length + 3) + num40 * 8 + 2;
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: `На ленте записано двоичное представление числа <b>${num40}</b> без ведущих нулей. Головка слева.<br>Программа дописывает символы слева и справа.<br>Определите результат работы программы в десятичной системе счисления.`,
    tape: ['λ', ...bits40.split(''), 'λ'], head: 0, state: 'q0', program: PROG_BINADD,
    correct: String(result40),
    hint: 'Программа приписывает слева 1, а справа 010. Это равносильно добавлению старшего разряда и умножению на 8 с прибавлением 2.',
    explain: `Результат: 2^${bits40.length + 3} + ${num40}·8 + 2 = ${result40}.`
  });
  // 41. Обратная (инверсия)
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: 'На ленте последовательность из 300 символов (0 и 1). Головка справа. Программа инвертирует все биты (0→1, 1→0).<br>После выполнения осталось <b>110</b> нулей.<br>Сколько нулей было в исходной последовательности?',
    tape: ['λ', '0', '1', '0', '1', 'λ'], head: 6, state: 'q0', program: PROG_D,
    correct: '190',
    hint: 'После инверсии нули — это бывшие единицы. Значит, исходных единиц 110. Тогда исходных нулей 300 − 110 = 190.',
    explain: 'Исходных нулей: 190.'
  });
  // 42. Обратная (PROG_123)
  tasks.push({
    type: 'input', block: 'Блок 5: Задачи с рисунком',
    instruction: 'На ленте последовательность из 500 символов (0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя.<br>После выполнения сумма цифр равна <b>200</b>.<br>Найдите <b>максимально возможное</b> число двоек в исходной последовательности.',
    tape: ['λ', '0', '1', '2', '1', 'λ'], head: 0, state: 'q0', program: PROG_123,
    correct: '100',
    hint: 'Сумма 200. Максимум двоек: 2·k ≤ 200 → k ≤ 100.',
    explain: 'Максимум двоек: 100.'
  });

  // ---------- БЛОК 6: Текстовые задачи (43–50) ----------
  // 43–44. PROG_BINADD с разными числами
  const num43 = 255;
  const bits43 = num43.toString(2);
  const res43 = Math.pow(2, bits43.length + 3) + num43 * 8 + 2;
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: `На ленте двоичное представление числа <b>${num43}</b>. Головка слева. Программа приписывает слева 1, а справа 010.<br>Какое число получится в десятичной системе?`,
    program: PROG_BINADD,
    correct: String(res43),
    hint: 'Слева добавляется старший разряд (степень двойки), справа — умножение на 8 и +2.',
    explain: `Результат: ${res43}.`
  });
  const num44 = 1000;
  const bits44 = num44.toString(2);
  const res44 = Math.pow(2, bits44.length + 3) + num44 * 8 + 2;
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: `На ленте двоичное представление числа <b>${num44}</b>. Головка слева. Программа приписывает слева 1, а справа 010.<br>Какое число получится в десятичной системе?`,
    program: PROG_BINADD,
    correct: String(res44),
    hint: 'Слева добавляется старший разряд (степень двойки), справа — умножение на 8 и +2.',
    explain: `Результат: ${res44}.`
  });
  // 45–46. PROG_468
  const len45 = 777;
  const res45 = 4 * len45 + 4 * Math.floor(len45 / 2);
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: `Последовательность из <b>${len45}</b> символов (4, 6, 8). Программа заменяет 4 и 6 на 0, а 8 на 1. После выполнения все соседние символы различны.<br>Найдите минимально возможную сумму цифр в исходной строке.`,
    program: PROG_468,
    correct: String(res45),
    hint: 'Итоговая строка — чередование 0 и 1. Единиц минимум floor(N/2). Восьмёрок столько же. Остальные — четвёрки.',
    explain: `Минимальная сумма: ${res45}.`
  });
  const len46 = 888;
  const res46 = 4 * len46 + 4 * Math.floor(len46 / 2);
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: `Последовательность из <b>${len46}</b> символов (4, 6, 8). Программа заменяет 4 и 6 на 0, а 8 на 1. После выполнения все соседние символы различны.<br>Найдите минимально возможную сумму цифр в исходной строке.`,
    program: PROG_468,
    correct: String(res46),
    hint: 'Итоговая строка — чередование 0 и 1. Единиц минимум floor(N/2). Восьмёрок столько же. Остальные — четвёрки.',
    explain: `Минимальная сумма: ${res46}.`
  });
  // 47–48. PROG_123
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: 'Последовательность из <b>1000</b> символов (0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя. Сумма цифр после выполнения равна <b>500</b>.<br>Найдите максимально возможное число двоек в исходной последовательности.',
    program: PROG_123,
    correct: '250',
    hint: 'Сумма 500. 2·k ≤ 500 → k ≤ 250.',
    explain: 'Максимум двоек: 250.'
  });
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: 'Последовательность из <b>1000</b> символов (0, 1, 2). Головка слева. Программа бежит вправо, ничего не меняя. Сумма цифр после выполнения равна <b>501</b>.<br>Найдите максимально возможное число двоек в исходной последовательности.',
    program: PROG_123,
    correct: '250',
    hint: 'Сумма 501. 2·k ≤ 501 → k ≤ 250.',
    explain: 'Максимум двоек: 250.'
  });
  // 49–50. PROG_D (инверсия)
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: 'Последовательность из <b>400</b> символов (0 и 1). Головка справа. Программа инвертирует все биты. После выполнения осталось <b>150</b> нулей.<br>Сколько нулей было в исходной последовательности?',
    program: PROG_D,
    correct: '250',
    hint: 'После инверсии нули — это бывшие единицы. Значит, исходных единиц 150, а нулей 400 − 150 = 250.',
    explain: 'Исходных нулей: 250.'
  });
  tasks.push({
    type: 'input', block: 'Блок 6: Текстовые задачи',
    instruction: 'Последовательность из <b>500</b> символов (0 и 1). Головка справа. Программа инвертирует все биты. После выполнения осталось <b>200</b> нулей.<br>Сколько нулей было в исходной последовательности?',
    program: PROG_D,
    correct: '300',
    hint: 'После инверсии нули — это бывшие единицы. Значит, исходных единиц 200, а нулей 500 − 200 = 300.',
    explain: 'Исходных нулей: 300.'
  });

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
