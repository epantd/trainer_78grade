'use strict';

/* ==========================================================
   СИМУЛЯТОР МТ (для генерации правильных ответов)
   ========================================================== */
function simulateMT(tape, head, maxSteps = 1000) {
  let state = 'q0';
  let currentTape = [...tape];
  let currentHead = head;
  for (let step = 0; step < maxSteps; step++) {
    let sym = currentTape[currentHead];
    if (sym === undefined) sym = 'λ';
    
    let cmd = null;
    if (state === 'q0') {
      if (sym === 'λ') cmd = 'λ, L, q1';
    } else if (state === 'q1') {
      if (sym === 'λ') cmd = 'λ, S, q1';
      else if (sym === '1') cmd = '0, S, q1';
      else if (sym === '0') cmd = '1, L, q1';
    }
    
    if (!cmd) break;
    
    let [writeSym, move, nextState] = cmd.split(', ');
    currentTape[currentHead] = writeSym;
    
    if (move === 'S') {
      state = nextState;
      break;
    } else if (move === 'L') {
      currentHead--;
    } else if (move === 'R') {
      currentHead++;
    }
    state = nextState;
  }
  return currentTape;
}

/* ==========================================================
   ГЕНЕРАЦИЯ 50 ЗАДАНИЙ
   ========================================================== */

function generateTasks() {
  const tasks = [];
  
  const PROG_TABLE_HTML = `
    <table style="border-collapse: collapse; text-align: center; font-family: monospace; margin-bottom: 20px;">
      <tr><th style="border: 1px solid #ccc; padding: 6px 12px;"> </th><th style="border: 1px solid #ccc; padding: 6px 12px;">λ</th><th style="border: 1px solid #ccc; padding: 6px 12px;">1</th><th style="border: 1px solid #ccc; padding: 6px 12px;">0</th></tr>
      <tr><td style="border: 1px solid #ccc; padding: 6px 12px; font-weight: bold;">q0</td><td style="border: 1px solid #ccc; padding: 6px 12px;">λ, L, q1</td><td style="border: 1px solid #ccc; padding: 6px 12px;"></td><td style="border: 1px solid #ccc; padding: 6px 12px;"></td></tr>
      <tr><td style="border: 1px solid #ccc; padding: 6px 12px; font-weight: bold;">q1</td><td style="border: 1px solid #ccc; padding: 6px 12px;">λ, S, q1</td><td style="border: 1px solid #ccc; padding: 6px 12px;">0, S, q1</td><td style="border: 1px solid #ccc; padding: 6px 12px;">1, L, q1</td></tr>
    </table>
  `;

  // --- БЛОК 1: Анатомия (1-5) ---
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Перед вами лента, головка (красный треугольник) и её состояние. <br><b>Вопрос:</b> Какой символ сейчас обозревает головка?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 2, state: 'q0', program: PROG_TABLE_HTML,
    options: ['λ', '0', '1'], correct: '1',
    hint: 'Головка всегда находится ровно над одной ячейкой. Посмотрите, на какую клетку указывает треугольник.',
    explain: 'Головка указывает на ячейку с символом «1».'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'В каком состоянии находится исполнитель?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 2, state: 'q0', program: PROG_TABLE_HTML,
    options: ['q0', 'q1'], correct: 'q0',
    hint: 'Состояние написано на красной плашке прямо над головкой.',
    explain: 'Над головкой указано состояние q0.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Что означает символ «λ» (лямбда) на ленте?',
    tape: ['λ', '0', '1', '0', 'λ'], head: 4, state: 'q1', program: PROG_TABLE_HTML,
    options: ['Это буква', 'Это пустая ячейка', 'Это конец ленты', 'Это ошибка'], correct: 'Это пустая ячейка',
    hint: 'Лента бесконечна. В задачах ЕГЭ пустые ячейки заполнены специальным символом λ.',
    explain: 'λ — это пустой символ, означающий, что в ячейке ничего не записано.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Посмотрите на программу. Что выполнит МТ, если головка в состоянии <b>q1</b> видит символ <b>0</b>?',
    program: PROG_TABLE_HTML, tape: ['λ', '0', 'λ'], head: 1, state: 'q1',
    options: ['λ, S, q1', '0, S, q1', '1, L, q1'], correct: '1, L, q1',
    hint: 'Найдите в таблице строку q1 и столбец 0.',
    explain: 'В строке q1 и столбце 0 записана команда «1, L, q1».'
  });
  tasks.push({
    type: 'choice', block: 'Блок 1: Знакомство с МТ',
    instruction: 'Что означает буква <b>L</b> в команде «1, L, q1»?',
    tape: ['λ', '0', 'λ'], head: 1, state: 'q1', program: PROG_TABLE_HTML,
    options: ['Повернуть налево', 'Сдвинуться влево', 'Остановиться', 'Стереть символ'], correct: 'Сдвинуться влево',
    hint: 'В МТ есть 4 команды движения: L (Left), R (Right), N (None), S (Stop).',
    explain: 'L (Left) означает сдвиг головки на одну ячейку влево.'
  });

  // --- БЛОК 2: Чтение команд (6-15) ---
  for (let i = 0; i < 5; i++) {
    tasks.push({
      type: 'choice', block: 'Блок 2: Выполнение команд',
      instruction: 'Команда: <b>0, R, q1</b>. Что произойдёт с символом в текущей ячейке?',
      tape: ['λ', '1', 'λ'], head: 1, state: 'q0', program: PROG_TABLE_HTML,
      options: ['Сотрётся', 'Заменится на 0', 'Останется 1'], correct: 'Заменится на 0',
      hint: 'Первый элемент команды — это символ, который записывается в текущую ячейку.',
      explain: 'Первый элемент команды (0) записывается вместо текущего (1).'
    });
  }
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>0</b>. Какой символ будет записан в ячейку? (Введите один символ)',
    tape: ['0', '0', '0'], head: 1, state: 'q1', program: PROG_TABLE_HTML,
    correct: '1',
    hint: 'Смотрим таблицу: q1 + 0 -> команда «1, L, q1».',
    explain: 'Команда предписывает записать «1».'
  });
  tasks.push({
    type: 'input', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>1</b>. Какой символ будет записан в ячейку?',
    tape: ['0', '1', '0'], head: 1, state: 'q1', program: PROG_TABLE_HTML,
    correct: '0',
    hint: 'Смотрим таблицу: q1 + 1 -> команда «0, S, q1».',
    explain: 'Команда предписывает записать «0».'
  });
  tasks.push({
    type: 'choice', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q1</b>, головка смотрит на <b>1</b>. Что сделает исполнитель?',
    tape: ['0', '1', '0'], head: 1, state: 'q1', program: PROG_TABLE_HTML,
    options: ['Сдвинется влево', 'Запишет 0 и остановится', 'Запишет 0 и сдвинется влево'], correct: 'Запишет 0 и остановится',
    hint: 'Смотрим таблицу: q1 + 1 -> команда «0, S, q1». S — это остановка.',
    explain: 'Команда S означает завершение работы.'
  });
  tasks.push({
    type: 'choice', block: 'Блок 2: Выполнение команд',
    instruction: 'МТ находится в состоянии <b>q0</b>, головка смотрит на <b>λ</b>. Что она сделает?',
    tape: ['λ', '0', '0'], head: 0, state: 'q0', program: PROG_TABLE_HTML,
    options: ['Остановится', 'Запишет λ и сдвинется влево', 'Запишет λ и сдвинется вправо'], correct: 'Запишет λ и сдвинется влево',
    hint: 'Смотрим таблицу: q0 + λ -> команда «λ, L, q1».',
    explain: 'Команда L означает сдвиг влево.'
  });

  // --- БЛОК 3: Трассировка (16-25) ---
  for (let i = 0; i < 10; i++) {
    let tape = ['λ'];
    for (let j = 0; j < 5; j++) tape.push(Math.random() > 0.5 ? '0' : '1');
    tape.push('λ');
    const head = tape.length - 1;
    const finalTape = simulateMT(tape, head);
    const zeros = finalTape.filter(x => x === '0').length;
    
    tasks.push({
      type: 'input', block: 'Блок 3: Трассировка',
      instruction: 'Выполните программу в уме.<br><b>Сколько нулей</b> останется на ленте в итоге?',
      tape: tape, head: head, state: 'q0', program: PROG_TABLE_HTML,
      correct: String(zeros),
      hint: 'Идите справа налево. Каждый 0 меняется на 1. Как только встретили 1 — меняете её на 0 и останавливаетесь.',
      explain: `Итоговая лента: ${finalTape.join(' ')}. Нулей: ${zeros}.`
    });
  }

  // --- БЛОК 4: Логика программы (26-35) ---
  for (let i = 0; i < 10; i++) {
    const zerosRight = i + 1;
    const tape = ['λ', '0', '1'].concat(Array(zerosRight).fill('0')).concat(['λ']);
    tasks.push({
      type: 'choice', block: 'Блок 4: Как работает программа',
      instruction: `На ленте записано: ... 0, 1, ${zerosRight} нулей ... и головка справа.<br>Что сделает программа с этими <b>${zerosRight}</b> нулями?`,
      tape: tape, head: tape.length - 1, state: 'q0', program: PROG_TABLE_HTML,
      options: ['Оставит как есть', 'Заменит все на 1', 'Заменит все на 0', 'Удалит их'],
      correct: 'Заменит все на 1',
      hint: 'Программа в состоянии q1 видит 0 и выполняет команду 1, L, q1.',
      explain: 'Все нули правее первой единицы будут заменены на единицы.'
    });
  }

  // --- БЛОК 5: Обратная задача (36-42) ---
  for (let i = 0; i < 7; i++) {
    const finalZeros = 3 + i * 2;
    const length = 20 + i * 5;
    tasks.push({
      type: 'input', block: 'Блок 5: Обратная задача',
      instruction: `На ленте была последовательность длины <b>${length}</b>.<br>После программы осталось <b>${finalZeros}</b> нулей.<br>Найдите <b>минимально возможное</b> число нулей в исходной последовательности.`,
      correct: String(finalZeros - 1),
      hint: 'Один из нулей — это бывшая 1, на которой остановилась головка. Значит, слева осталось нетронутых нулей на 1 меньше. Чтобы исходных нулей было минимум, все символы правее остановки должны были быть 1.',
      explain: `Ответ: ${finalZeros - 1}.`
    });
  }

  // --- БЛОК 6: Оригинальная задача (43-50) ---
  const originalTasks = [
    { len: 610, zeros: 215, ans: 214 },
    { len: 500, zeros: 100, ans: 99 },
    { len: 800, zeros: 300, ans: 299 },
    { len: 1000, zeros: 50, ans: 49 },
    { len: 256, zeros: 64, ans: 63 },
    { len: 700, zeros: 120, ans: 119 },
    { len: 450, zeros: 25, ans: 24 },
    { len: 900, zeros: 400, ans: 399 },
  ];
  originalTasks.forEach(t => {
    tasks.push({
      type: 'input', block: 'Блок 6: Оригинальная задача',
      instruction: `На ленте последовательность из <b>${t.len}</b> символов (0 и 1).<br>После программы осталось <b>${t.zeros}</b> нулей.<br>Найдите <b>минимально возможное</b> число нулей в исходной последовательности.`,
      correct: String(t.ans),
      hint: 'Вспомните логику: программа оставляет нетронутыми нули слева, а все нули справа меняет на единицы, и одну единицу (первую встреченную) меняет на ноль. Чтобы нулей было минимум, все изначально правые символы должны быть единицами.',
      explain: `Ответ: ${t.ans}. Один ноль — это изменённая единица, остальные ${t.ans} нулей были нетронуты слева.`
    });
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
    // Головка рендерится прямо внутри ячейки, над которой она находится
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

  el.tapeArea.innerHTML = renderTape(q.tape, q.head, q.state);

  if (q.program) {
    const pDiv = document.createElement('div');
    pDiv.style.cssText = 'display: flex; justify-content: center;';
    pDiv.innerHTML = q.program;
    el.taskBody.appendChild(pDiv);
  }

  if (q.type === 'choice') renderChoice(q);
  else if (q.type === 'input') renderInput(q);
  else if (q.type === 'trace') renderTrace(q);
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

function renderTrace(q) {
  const hintText = document.createElement('p');
  hintText.style.textAlign = 'center';
  hintText.style.fontSize = '14px';
  hintText.style.color = '#64748b';
  hintText.innerHTML = 'Нажмите на ячейку, куда переместится головка, или на кнопку «Остановка».';
  el.taskBody.appendChild(hintText);

  const btnStop = document.createElement('button');
  btnStop.type = 'button';
  btnStop.className = 'btn btn-outline';
  btnStop.textContent = 'Остановка (S)';
  btnStop.style.margin = '0 auto 16px';
  btnStop.style.display = 'block';
  
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex; justify-content:center; gap:10px;';
  wrap.appendChild(btnStop);
  el.taskBody.appendChild(wrap);

  state.selection = { head: null, state: q.correctNextState };

  el.tapeArea.querySelectorAll('.tape-cell').forEach(cell => {
    cell.style.cursor = 'pointer';
    cell.addEventListener('click', () => {
      if (state.answered) return;
      const idx = parseInt(cell.dataset.idx);
      state.selection.head = idx;
      el.tapeArea.querySelectorAll('.tape-cell').forEach(c => c.style.borderColor = '');
      cell.style.borderColor = 'var(--accent)';
      cell.style.borderWidth = '2px';
    });
  });

  btnStop.addEventListener('click', () => {
    if (state.answered) return;
    state.selection.head = 'stop';
    el.tapeArea.querySelectorAll('.tape-cell').forEach(c => c.style.borderColor = '');
    btnStop.style.borderColor = 'var(--accent)';
  });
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
  else if (q.type === 'trace') {
    if (state.selection.head === null) return setFeedback('warn', 'Выберите ячейку или остановку.');
    const isCorrect = String(state.selection.head) === String(q.correctNextHead);
    
    if (isCorrect) {
      if (q.correctNextHead !== 'stop') {
        el.tapeArea.querySelectorAll('.tape-cell').forEach((c, i) => {
          if (i === q.correctNextHead) c.classList.add('changed');
        });
      } else {
        setFeedback('success', 'Верно! Исполнитель остановился.');
      }
    } else {
      setFeedback('error', 'Неверно.');
    }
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