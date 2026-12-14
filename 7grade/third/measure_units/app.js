'use strict';

// ==========================================
// УТИЛИТЫ
// ==========================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

function toBytes(val, unit) {
  if (unit === 'Бит') return val / 8;
  if (unit === 'Байт') return val;
  if (unit === 'КБ' || unit === 'КБайт') return val * 1024;
  if (unit === 'МБ' || unit === 'МБайт') return val * 1024 * 1024;
  return 0;
}

// ==========================================
// ГЕНЕРАТОРЫ ЗАДАНИЙ
// ==========================================

function genTask1_SortUnits() {
  const isAsc = Math.random() > 0.5;
  return {
    type: 'sort_simple',
    title: `Расположите единицы измерения в порядке ${isAsc ? 'возрастания (от меньшей к большей)' : 'убывания (от большей к меньшей)'}.`,
    items: shuffle(['Бит', 'Байт', 'Килобайт', 'Мегабайт']),
    correct: isAsc ? ['Бит', 'Байт', 'Килобайт', 'Мегабайт'] : ['Мегабайт', 'Килобайт', 'Байт', 'Бит']
  };
}

function genTask2_FillBlanks() {
  return {
    type: 'fill_blanks',
    title: 'Заполните пропуски в правилах перевода:',
    blanks: [
      { text: '1 байт содержит', unit: 'бит', ans: '8' },
      { text: '1 Кбайт содержит', unit: 'байт', ans: '1024' },
      { text: '1 Мегабайт содержит', unit: 'Кбайт', ans: '1024' }
    ]
  };
}

function genTask3_MatchRules() {
  return {
    type: 'match',
    title: 'Сопоставьте правила перевода единиц измерения:',
    left: [
      'Чтобы перевести Кб в Байт нужно...',
      'Чтобы перевести Байт в Бит нужно...',
      'Чтобы перевести Байт в Мбайт нужно...',
      'Чтобы перевести Бит в КБайт нужно...'
    ],
    right: [
      'умножить на 1024',
      'умножить на 8',
      'разделить на 1024 и разделить на 1024',
      'разделить на 8 и разделить на 1024'
    ]
  };
}

function genTask4_SimpleConvert() {
  const types = ['bits_to_bytes', 'bytes_to_bits', 'bytes_to_kb', 'kb_to_bytes', 'kb_to_mb', 'mb_to_kb'];
  const type = pick(types);
  
  let q = '', ans = 0;
  if (type === 'bits_to_bytes') { const n = randInt(1, 15); q = `Переведи ${n * 8} бит в байты.`; ans = n; }
  if (type === 'bytes_to_bits') { const n = randInt(1, 15); q = `Переведи ${n} байт в биты.`; ans = n * 8; }
  if (type === 'bytes_to_kb') { const n = randInt(1, 5); q = `Переведи ${n * 1024} байт в Кбайты.`; ans = n; }
  if (type === 'kb_to_bytes') { const n = randInt(1, 5); q = `Переведи ${n} Кбайт в байты.`; ans = n * 1024; }
  if (type === 'kb_to_mb') { const n = randInt(1, 5); q = `Переведи ${n * 1024} Кбайт в Мегабайты.`; ans = n; }
  if (type === 'mb_to_kb') { const n = randInt(1, 5); q = `Переведи ${n} Мегабайт в Кбайты.`; ans = n * 1024; }

  return {
    type: 'input',
    title: q + ' В ответе укажите только число.',
    answer: String(ans),
    explanation: `Используй правила перевода: 1 байт = 8 бит, 1 Кбайт = 1024 байт, 1 Мбайт = 1024 Кбайт.`
  };
}

function genTask5_ConvertAndSort() {
  const v1 = { val: randInt(1, 3), unit: 'КБ' };
  const v2 = { val: randInt(100, 900), unit: 'Байт' };
  const v3 = { val: randInt(10, 100) * 8, unit: 'Бит' };
  const v4 = { val: randInt(10, 50), unit: 'Байт' };
  
  const rawItems = [v1, v2, v3, v4];
  const displayItems = shuffle([...rawItems]);
  
  const withBytes = displayItems.map(item => ({
    text: `${item.val} ${item.unit}`,
    bytes: toBytes(item.val, item.unit)
  }));

  const sorted = [...withBytes].sort((a, b) => b.bytes - a.bytes);

  return {
    type: 'sort_complex',
    title: 'Сначала переведите все значения в байты, а затем расположите их в порядке убывания (от большего к меньшему).',
    items: withBytes,
    targetUnit: 'Байт',
    correct: sorted.map(item => item.text),
    explanation: 'Сначала переведите каждое значение в байты (1 КБ = 1024 Б, 1 Б = 8 бит). Затем сравните полученные числа.'
  };
}

// --- ГЕНЕРАТОРЫ ВЫРАЖЕНИЙ ---

function genExpressionWithSteps() {
  const type = randInt(1, 3);
  let exprStr, targetUnit, step1Label, step1Ans, step2Label, finalAns;
  
  if (type === 1) {
    // Биты и Байты
    targetUnit = 'Байт';
    const vBits = pick([16, 24, 32, 64]);
    const vBytes = randInt(2, 16);
    const bitsInBytes = vBits / 8;
    
    if (Math.random() > 0.5 || vBytes < bitsInBytes) {
      exprStr = `${vBits} Бит + ${vBytes} Байт`;
      step1Label = `Переведи ${vBits} Бит в Байты:`;
      step1Ans = bitsInBytes;
      step2Label = `Сложи и запиши итоговый ответ:`;
      finalAns = bitsInBytes + vBytes;
    } else {
      exprStr = `${vBytes} Байт - ${vBits} Бит`;
      step1Label = `Переведи ${vBits} Бит в Байты:`;
      step1Ans = bitsInBytes;
      step2Label = `Вычти и запиши итоговый ответ:`;
      finalAns = vBytes - bitsInBytes;
    }
  } else if (type === 2) {
    // Байты и КБ
    targetUnit = 'КБ';
    const vBytes = pick([1024, 2048, 4096]);
    const vKB = randInt(1, 4);
    
    exprStr = `${vBytes} Байт + ${vKB} КБ`;
    step1Label = `Переведи ${vBytes} Байт в КБ:`;
    step1Ans = vBytes / 1024;
    step2Label = `Сложи и запиши итоговый ответ:`;
    finalAns = (vBytes / 1024) + vKB;
  } else {
    // КБ и МБ
    targetUnit = 'КБ';
    const vKB = pick([512, 1024, 2048]);
    const vMB = randInt(1, 2);
    
    if (Math.random() > 0.5 || (vMB * 1024 < vKB)) {
      exprStr = `${vKB} КБ + ${vMB} МБ`;
      step1Label = `Переведи ${vMB} МБ в КБ:`;
      step1Ans = vMB * 1024;
      step2Label = `Сложи и запиши итоговый ответ:`;
      finalAns = vKB + (vMB * 1024);
    } else {
       exprStr = `${vMB} МБ - ${vKB} КБ`;
       step1Label = `Переведи ${vMB} МБ в КБ:`;
       step1Ans = vMB * 1024;
       step2Label = `Вычти и запиши итоговый ответ:`;
       finalAns = (vMB * 1024) - vKB;
    }
  }

  return {
    type: 'expr_steps',
    title: `Вычисли выражение (в ответе укажи в ${targetUnit}): ${exprStr}`,
    targetUnit: targetUnit,
    steps: [
      { label: step1Label, ans: String(step1Ans) },
      { label: step2Label, ans: String(finalAns) }
    ],
    answer: String(finalAns),
    explanation: `Переведи одно из чисел в нужную единицу измерения, а затем выполни действие.`
  };
}

function genExpressionNoSteps() {
  const type = randInt(1, 3);
  let exprStr, targetUnit, finalAns;
  
  if (type === 1) {
    targetUnit = 'Байт';
    const vBits = pick([16, 24, 32, 64]);
    const vBytes = randInt(2, 16);
    if (Math.random() > 0.5 || vBytes < (vBits/8)) {
      exprStr = `${vBits} Бит + ${vBytes} Байт`;
      finalAns = (vBits / 8) + vBytes;
    } else {
      exprStr = `${vBytes} Байт - ${vBits} Бит`;
      finalAns = vBytes - (vBits / 8);
    }
  } else if (type === 2) {
    targetUnit = 'КБ';
    const vBytes = pick([1024, 2048, 4096]);
    const vKB = randInt(1, 4);
    exprStr = `${vBytes} Байт + ${vKB} КБ`;
    finalAns = (vBytes / 1024) + vKB;
  } else {
    targetUnit = 'КБ';
    const vKB = pick([512, 1024, 2048]);
    const vMB = randInt(1, 2);
    if (Math.random() > 0.5 || (vMB * 1024 < vKB)) {
      exprStr = `${vKB} КБ + ${vMB} МБ`;
      finalAns = vKB + (vMB * 1024);
    } else {
      exprStr = `${vMB} МБ - ${vKB} КБ`;
      finalAns = (vMB * 1024) - vKB;
    }
  }

  return {
    type: 'expr_single',
    title: `Вычисли выражение (в ответе укажи в ${targetUnit}): ${exprStr}`,
    targetUnit: targetUnit,
    answer: String(finalAns),
    explanation: `Переведи одно из чисел в нужную единицу измерения, а затем выполни действие.`
  };
}

// ==========================================
// СБОРКА ЗАДАНИЙ
// ==========================================
function buildTasks() {
  const tasks = [
    genTask1_SortUnits(),
    genTask2_FillBlanks(),
    genTask3_MatchRules()
  ];
  
  for (let i = 0; i < 5; i++) tasks.push(genTask4_SimpleConvert());
  for (let i = 0; i < 3; i++) tasks.push(genTask5_ConvertAndSort());
  
  for (let i = 0; i < 10; i++) tasks.push(genExpressionWithSteps());
  for (let i = 0; i < 10; i++) tasks.push(genExpressionNoSteps());

  return tasks;
}

// ==========================================
// ДВИЖОК
// ==========================================
const state = {
  tasks: [], currentIndex: 0, score: 0, answered: false,
  sortTarget: [], matchLeft: null, matchedPairs: 0, selection: {}
};

const el = {
  progressText: document.getElementById('taskProgressText'),
  scoreText: document.getElementById('scoreText'),
  progressFill: document.getElementById('progressFill'),
  instruction: document.getElementById('instruction'),
  interactiveArea: document.getElementById('interactiveArea'),
  feedback: document.getElementById('feedback'),
  explanationBox: document.getElementById('explanationBox'),
  checkBtn: document.getElementById('checkBtn'),
  retryBtn: document.getElementById('retryBtn'),
  nextBtn: document.getElementById('nextBtn'),
  taskCard: document.querySelector('.task-card'),
  resultScreen: document.getElementById('resultScreen'),
  resultText: document.getElementById('resultText')
};

function init() {
  state.tasks = buildTasks();
  renderTask();
}

function renderTask() {
  const task = state.tasks[state.currentIndex];
  state.answered = false; state.sortTarget = []; state.matchLeft = null; state.matchedPairs = 0; state.selection = {};

  el.progressText.textContent = `Задание ${state.currentIndex + 1} из ${state.tasks.length}`;
  el.scoreText.textContent = `Баллов: ${state.score}`;
  el.progressFill.style.width = `${(state.currentIndex / state.tasks.length) * 100}%`;
  
  el.instruction.innerHTML = task.title;
  el.feedback.className = 'feedback'; el.feedback.innerHTML = '';
  el.explanationBox.hidden = true;
  
  el.checkBtn.hidden = false; el.retryBtn.hidden = true; el.nextBtn.hidden = true;

  el.interactiveArea.innerHTML = '';

  if (task.type === 'sort_simple') renderSortSimple(task);
  else if (task.type === 'sort_complex') renderSortComplex(task);
  else if (task.type === 'fill_blanks') renderFillBlanks(task);
  else if (task.type === 'match') renderMatch(task);
  else if (task.type === 'expr_steps') renderSteps(task);
  else if (task.type === 'input' || task.type === 'expr_single') renderInput(task);
}

// --- РЕНДЕР: ПРОСТАЯ СОРТИРОВКА ---
function renderSortSimple(task) {
  const container = document.createElement('div'); container.className = 'sort-columns';
  const poolCol = document.createElement('div'); poolCol.className = 'sort-column';
  poolCol.innerHTML = `<div class="sort-column-header">Доступные элементы</div>`;
  const poolList = document.createElement('div'); poolList.id = 'sortPool'; poolList.style.display = 'flex'; poolList.style.flexDirection = 'column'; poolList.style.gap = '8px';
  poolCol.appendChild(poolList);

  const targetCol = document.createElement('div'); targetCol.className = 'sort-column'; targetCol.style.borderColor = 'var(--primary)';
  targetCol.innerHTML = `<div class="sort-column-header">Ваш порядок</div>`;
  const targetList = document.createElement('div'); targetList.id = 'sortTarget'; targetList.style.display = 'flex'; targetList.style.flexDirection = 'column'; targetList.style.gap = '8px';
  targetCol.appendChild(targetList);

  container.appendChild(poolCol); container.appendChild(targetCol);
  el.interactiveArea.appendChild(container);
  
  state.selection.pool = [...task.items];
  updateSortUI(task);
}

// --- РЕНДЕР: СЛОЖНАЯ СОРТИРОВКА ---
function renderSortComplex(task) {
  const container = document.createElement('div'); container.className = 'sort-container';
  
  const convArea = document.createElement('div'); convArea.className = 'sort-conversion-area';
  convArea.innerHTML = `<div style="font-weight:bold; margin-bottom:10px;">Шаг 1. Переведите значения в ${task.targetUnit}</div>`;
  
  const convInputs = [];
  task.items.forEach((item, idx) => {
    const row = document.createElement('div'); row.className = 'conv-row';
    row.innerHTML = `<span style="width:120px; display:inline-block;">${item.text}</span> = <input type="text" data-idx="${idx}" placeholder="${task.targetUnit}"> ${task.targetUnit}`;
    convArea.appendChild(row);
    convInputs.push(row.querySelector('input'));
  });
  container.appendChild(convArea);
  state.selection.convInputs = convInputs;

  const sortCols = document.createElement('div'); sortCols.className = 'sort-columns';
  const poolCol = document.createElement('div'); poolCol.className = 'sort-column';
  poolCol.innerHTML = `<div class="sort-column-header">Шаг 2. Сортировка</div>`;
  const poolList = document.createElement('div'); poolList.id = 'sortPool'; poolList.style.display = 'flex'; poolList.style.flexDirection = 'column'; poolList.style.gap = '8px';
  poolCol.appendChild(poolList);

  const targetCol = document.createElement('div'); targetCol.className = 'sort-column'; targetCol.style.borderColor = 'var(--primary)';
  targetCol.innerHTML = `<div class="sort-column-header">Ваш порядок</div>`;
  const targetList = document.createElement('div'); targetList.id = 'sortTarget'; targetList.style.display = 'flex'; targetList.style.flexDirection = 'column'; targetList.style.gap = '8px';
  targetCol.appendChild(targetList);

  sortCols.appendChild(poolCol); sortCols.appendChild(targetCol);
  container.appendChild(sortCols);
  
  el.interactiveArea.appendChild(container);
  
  state.selection.pool = [...task.items.map(i => i.text)];
  updateSortUI(task);
}

function updateSortUI(task) {
  const poolList = document.getElementById('sortPool');
  const targetList = document.getElementById('sortTarget');
  if (!poolList || !targetList) return;
  poolList.innerHTML = ''; targetList.innerHTML = '';

  state.selection.pool.forEach((item, idx) => {
    const div = document.createElement('div'); div.className = 'sort-item'; div.textContent = item;
    div.onclick = () => { if (state.answered) return; state.sortTarget.push(item); state.selection.pool.splice(idx, 1); updateSortUI(task); };
    poolList.appendChild(div);
  });

  state.sortTarget.forEach((item, idx) => {
    const div = document.createElement('div'); div.className = 'sort-item in-target'; div.textContent = item;
    div.onclick = () => { if (state.answered) return; state.selection.pool.push(item); state.sortTarget.splice(idx, 1); updateSortUI(task); };
    targetList.appendChild(div);
  });
}

// --- РЕНДЕР: ЗАПОЛНИТЬ ПРОПУСКИ ---
function renderFillBlanks(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  task.blanks.forEach((blank, idx) => {
    const row = document.createElement('div'); row.className = 'input-row';
    row.innerHTML = `<label>${blank.text}</label> <div style="display:flex; gap:8px; align-items:center;"><input type="text" data-idx="${idx}" placeholder="Число"> <span>${blank.unit}</span></div>`;
    group.appendChild(row);
  });
  el.interactiveArea.appendChild(group);
  state.selection.inputs = group.querySelectorAll('input');
  setTimeout(() => state.selection.inputs[0].focus(), 100);
}

// --- РЕНДЕР: СОПОСТАВЛЕНИЕ ---
function renderMatch(task) {
  const container = document.createElement('div'); container.className = 'match-container';
  const leftCol = document.createElement('div'); leftCol.className = 'match-col';
  const rightCol = document.createElement('div'); rightCol.className = 'match-col';

  const leftItems = shuffle([...task.left]);
  const rightItems = shuffle([...task.right]);

  leftItems.forEach(item => {
    const btn = document.createElement('button'); btn.className = 'match-item'; btn.textContent = item;
    btn.onclick = () => {
      if (state.answered || btn.classList.contains('matched')) return;
      leftCol.querySelectorAll('.match-item').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.matchLeft = item;
    };
    leftCol.appendChild(btn);
  });

  rightItems.forEach(item => {
    const btn = document.createElement('button'); btn.className = 'match-item'; btn.textContent = item;
    btn.onclick = () => {
      if (state.answered || !state.matchLeft || btn.classList.contains('matched')) return;
      
      const leftBtn = Array.from(leftCol.children).find(b => b.textContent === state.matchLeft);
      const leftIdx = task.left.indexOf(state.matchLeft);
      const rightIdx = task.right.indexOf(item);
      
      if (leftIdx === rightIdx) {
        leftBtn.classList.remove('selected'); leftBtn.classList.add('matched');
        btn.classList.add('matched');
        state.matchedPairs++;
      } else {
        leftBtn.classList.remove('selected');
        leftBtn.style.backgroundColor = '#fee2e2'; btn.style.backgroundColor = '#fee2e2';
        setTimeout(() => { leftBtn.style.backgroundColor = ''; btn.style.backgroundColor = ''; }, 300);
      }
      state.matchLeft = null;
    };
    rightCol.appendChild(btn);
  });

  container.appendChild(leftCol); container.appendChild(rightCol);
  el.interactiveArea.appendChild(container);
}

// --- РЕНДЕР: ВВОД ОТВЕТА ---
function renderInput(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  group.innerHTML = `<div class="formula-line">${task.title.split(': ')[1] || task.title}</div><div class="input-row"><label>Ответ:</label><input type="text" id="ansInput" placeholder="Число..."></div>`;
  el.interactiveArea.appendChild(group);
  state.selection.input = group.querySelector('#ansInput');
  setTimeout(() => state.selection.input.focus(), 100);
}

// --- РЕНДЕР: ВЫРАЖЕНИЕ С ШАГАМИ ---
function renderSteps(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  const formula = document.createElement('div'); formula.className = 'formula-line'; formula.textContent = task.title.split(': ')[1] || task.title;
  group.appendChild(formula);

  task.steps.forEach((step, idx) => {
    const box = document.createElement('div'); box.className = 'step-box';
    let ph = idx === 0 ? 'Число' : task.targetUnit;
    box.innerHTML = `<h4>Шаг ${idx + 1}. ${step.label}</h4><input type="text" data-idx="${idx}" placeholder="${ph}">`;
    group.appendChild(box);
  });

  el.interactiveArea.appendChild(group);
  state.selection.steps = group.querySelectorAll('[data-idx]');
  setTimeout(() => state.selection.steps[0].focus(), 100);
}

// ==========================================
// ПРОВЕРКА
// ==========================================
function checkAnswer() {
  if (state.answered) return;
  const task = state.tasks[state.currentIndex];
  let isCorrect = false;
  let errorMsg = '';

  if (task.type === 'sort_simple' || task.type === 'sort_complex') {
    if (state.selection.pool.length > 0) { showFeedback('error', 'Перенесите все элементы в правую колонку!'); return; }
    
    let convCorrect = true;
    if (task.type === 'sort_complex') {
      state.selection.convInputs.forEach((inp, idx) => {
        const expected = task.items[idx].bytes;
        if (inp.value.trim() === String(expected)) inp.classList.add('ok');
        else { inp.classList.add('wrong'); inp.value = expected; convCorrect = false; }
        inp.disabled = true;
      });
    }

    const sortCorrect = state.sortTarget.join('|') === task.correct.join('|');
    document.querySelectorAll('.sort-item.in-target').forEach(el => el.classList.add(sortCorrect ? 'ok' : 'wrong'));
    
    isCorrect = convCorrect && sortCorrect;
    if (!isCorrect) errorMsg = `Правильный порядок: <b>${task.correct.join(' → ')}</b>`;
  } 
  else if (task.type === 'fill_blanks') {
    let allCorrect = true;
    state.selection.inputs.forEach((inp, idx) => {
      if (inp.value.trim() === task.blanks[idx].ans) inp.classList.add('ok');
      else { inp.classList.add('wrong'); inp.value = task.blanks[idx].ans; allCorrect = false; }
      inp.disabled = true;
    });
    isCorrect = allCorrect;
    if (!isCorrect) errorMsg = `1 Байт = 8 бит, 1 Кбайт = 1024 байт, 1 Мбайт = 1024 Кбайт.`;
  }
  else if (task.type === 'match') {
    if (state.matchedPairs < task.left.length) { showFeedback('error', 'Соедините все пары!'); return; }
    isCorrect = true;
  }
  else if (task.type === 'expr_steps') {
    let allFilled = true, allCorrect = true;
    state.selection.steps.forEach((inp, idx) => {
      const val = inp.value.trim();
      if (!val) { allFilled = false; return; }
      if (val === task.steps[idx].ans) inp.classList.add('ok');
      else { inp.classList.add('wrong'); inp.value = task.steps[idx].ans; allCorrect = false; }
      inp.disabled = true;
    });
    if (!allFilled) { showFeedback('error', 'Заполните все шаги!'); return; }
    isCorrect = allCorrect;
    if (!isCorrect) errorMsg = task.explanation;
  }
  else if (task.type === 'input' || task.type === 'expr_single') {
    const val = state.selection.input.value.trim();
    if (!val) { showFeedback('error', 'Введите ответ!'); return; }
    isCorrect = val === task.answer;
    state.selection.input.classList.add(isCorrect ? 'ok' : 'wrong');
    state.selection.input.disabled = true;
    if (!isCorrect) {
      state.selection.input.value = task.answer;
      errorMsg = task.explanation || '';
    }
  }

  state.answered = true;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;
  
  if (isCorrect) {
    state.score++; el.scoreText.textContent = `Баллов: ${state.score}`;
    el.progressFill.style.width = `${((state.currentIndex + 1) / state.tasks.length) * 100}%`;
    showFeedback('success', '✅ Верно! Отличная работа.');
  } else {
    showFeedback('error', '❌ Есть ошибки.');
    el.retryBtn.hidden = false;
    
    if (errorMsg) {
      el.explanationBox.innerHTML = `<b>Объяснение:</b><br>${errorMsg}`;
      el.explanationBox.hidden = false;
    }
  }
}

function showFeedback(type, text) {
  el.feedback.className = 'feedback ' + type;
  el.feedback.innerHTML = text;
}

function retryTask() {
  if (!state.answered) return;
  renderTask();
}

function nextTask() {
  if (!state.answered) return;
  state.currentIndex++;
  if (state.currentIndex >= state.tasks.length) {
    el.taskCard.hidden = true; document.querySelector('.quiz-header').hidden = true;
    el.resultScreen.hidden = false;
    el.resultText.innerHTML = `Вы набрали <b>${state.score} из ${state.tasks.length}</b> баллов!`;
  } else {
    renderTask(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

init();