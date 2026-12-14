'use strict';

// ==========================================
// УТИЛИТЫ
// ==========================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ==========================================
// ГЕНЕРАТОРЫ ЗАДАНИЙ
// ==========================================

function genTask1_Convert() {
  // Убрали терабайты
  const types = ['gb_to_mb', 'mb_to_kb', 'kb_to_bytes'];
  const type = pick(types);
  
  let q = '', ans = 0;
  const n = pick([1, 2, 4, 8]); 
  
  if (type === 'gb_to_mb') { q = `Переведи ${n} ГБ в МБ.`; ans = n * 1024; }
  if (type === 'mb_to_kb') { q = `Переведи ${n} МБ в КБ.`; ans = n * 1024; }
  if (type === 'kb_to_bytes') { q = `Переведи ${n} КБ в Байты.`; ans = n * 1024; }

  return {
    type: 'input',
    title: q + ' В ответе укажите только число.',
    answer: String(ans),
    explanation: `Используй правила перевода: 1 ГБ = 1024 МБ, 1 МБ = 1024 КБ, 1 КБ = 1024 Байт.`
  };
}

function genTask2_Expression() {
  const op = Math.random() > 0.5 ? '+' : '-';
  let v1, u1, v2, u2, finalAns, exprStr;

  if (Math.random() > 0.5) {
    v1 = pick([1, 2, 4]); u1 = 'ГБ';
    v2 = pick([512, 1024, 2048]); u2 = 'МБ';
    if (v1 * 1024 >= v2) {
      finalAns = op === '+' ? (v1 * 1024) + v2 : (v1 * 1024) - v2;
      exprStr = `${v1} ГБ ${op} ${v2} МБ`;
    } else {
      finalAns = (v2) - (v1 * 1024);
      exprStr = `${v2} МБ - ${v1} ГБ`;
    }
  } else {
    v1 = pick([1, 2, 4]); u1 = 'МБ';
    v2 = pick([512, 1024, 2048]); u2 = 'КБ';
    if (v1 * 1024 >= v2) {
      finalAns = op === '+' ? (v1 * 1024) + v2 : (v1 * 1024) - v2;
      exprStr = `${v1} МБ ${op} ${v2} КБ`;
    } else {
      finalAns = (v2) - (v1 * 1024);
      exprStr = `${v2} КБ - ${v1} МБ`;
    }
  }

  return {
    type: 'input',
    title: `Вычисли выражение (в ответе укажи в МБ): ${exprStr}`,
    answer: String(finalAns),
    explanation: `Переведи все значения в МБ и выполни действие.`
  };
}

// Вспомогательная функция для генерации пар единиц (без ТБ)
function getUnitCombo() {
  const combos = [
    { driveUnit: 'ГБ', fileUnit: 'МБ', mult: 1024 },
    { driveUnit: 'МБ', fileUnit: 'КБ', mult: 1024 },
    { driveUnit: 'КБ', fileUnit: 'Байт', mult: 1024 }
  ];
  return pick(combos);
}

// 7-16: Количество файлов (ровное деление)
function genTask3_EvenFiles(withSteps) {
  const combo = getUnitCombo();
  let driveVal, fileVal, ans;
  
  do {
    driveVal = pick([1, 2, 4, 8]);
    const driveConverted = driveVal * combo.mult;
    
    // Подбираем размер файла так, чтобы ответ был красивым и не слишком большим
    const validFiles = [16, 32, 64, 128, 256, 512].filter(f => {
        const a = driveConverted / f;
        return a >= 2 && a <= 100 && Number.isInteger(a);
    });
    
    if (validFiles.length > 0) {
        fileVal = pick(validFiles);
        ans = driveConverted / fileVal;
    }
  } while (!ans);

  const driveConverted = driveVal * combo.mult;

  return {
    type: withSteps ? 'visual_formula_even' : 'expr_single',
    title: `Сколько файлов размером ${fileVal} ${combo.fileUnit} может уместиться на носителе объемом ${driveVal} ${combo.driveUnit}?`,
    driveVal, driveUnit: combo.driveUnit, fileVal, fileUnit: combo.fileUnit, driveConverted, answer: String(ans),
    explanation: `Переводим объем носителя в ${combo.fileUnit}: ${driveVal} * 1024 = ${driveConverted}. Затем делим: ${driveConverted} / ${fileVal} = ${ans}.`
  };
}

// 17-26: Количество файлов (с округлением)
function genTask4_OddFiles(withSteps) {
  const combo = getUnitCombo();
  let driveVal, fileVal, exact, ans;
  
  do {
    driveVal = pick([1, 2, 4, 8]);
    const driveConverted = driveVal * combo.mult;
    fileVal = pick([300, 400, 500, 600, 700]);
    
    exact = driveConverted / fileVal;
    ans = Math.floor(exact);
  } while (exact < 1 || exact > 100 || Number.isInteger(exact));

  const driveConverted = driveVal * combo.mult;

  return {
    type: withSteps ? 'visual_formula_odd' : 'expr_single',
    title: `Определите максимальное количество файлов размером ${fileVal} ${combo.fileUnit} каждый, которые можно сохранить на носителе объёмом ${driveVal} ${combo.driveUnit}.`,
    driveVal, driveUnit: combo.driveUnit, fileVal, fileUnit: combo.fileUnit, driveConverted, exactAns: exact.toFixed(2), answer: String(ans),
    explanation: `Переводим объем носителя в ${combo.fileUnit}: ${driveVal} * 1024 = ${driveConverted}. Делим: ${driveConverted} / ${fileVal} = ${exact.toFixed(2)}. Округляем в меньшую сторону. Ответ: ${ans}.`
  };
}

// ==========================================
// СБОРКА ЗАДАНИЙ
// ==========================================
function buildTasks() {
  const tasks = [];
  for (let i = 0; i < 3; i++) tasks.push(genTask1_Convert());
  for (let i = 0; i < 3; i++) tasks.push(genTask2_Expression());
  
  for (let i = 0; i < 5; i++) tasks.push(genTask3_EvenFiles(true));
  for (let i = 0; i < 5; i++) tasks.push(genTask3_EvenFiles(false));
  
  for (let i = 0; i < 5; i++) tasks.push(genTask4_OddFiles(true));
  for (let i = 0; i < 5; i++) tasks.push(genTask4_OddFiles(false));

  return tasks;
}

// ==========================================
// ДВИЖОК
// ==========================================
const state = {
  tasks: [], currentIndex: 0, score: 0, answered: false, selection: {}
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
  state.answered = false; state.selection = {};

  el.progressText.textContent = `Задание ${state.currentIndex + 1} из ${state.tasks.length}`;
  el.scoreText.textContent = `Баллов: ${state.score}`;
  el.progressFill.style.width = `${(state.currentIndex / state.tasks.length) * 100}%`;
  
  el.instruction.innerHTML = task.title;
  el.feedback.className = 'feedback'; el.feedback.innerHTML = '';
  el.explanationBox.hidden = true;
  
  el.checkBtn.hidden = false; el.retryBtn.hidden = true; el.nextBtn.hidden = true;

  el.interactiveArea.innerHTML = '';

  if (task.type === 'input' || task.type === 'expr_single') renderInput(task);
  else if (task.type === 'visual_formula_even') renderVisualFormulaEven(task);
  else if (task.type === 'visual_formula_odd') renderVisualFormulaOdd(task);
}

// --- РЕНДЕР: ВВОД ОТВЕТА ---
function renderInput(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  group.innerHTML = `<div class="input-row"><label>Ответ:</label><input type="text" id="ansInput" placeholder="Число..."></div>`;
  el.interactiveArea.appendChild(group);
  state.selection.input = group.querySelector('#ansInput');
  setTimeout(() => state.selection.input.focus(), 100);
}

// --- РЕНДЕР: ВИЗУАЛЬНАЯ ФОРМУЛА (РОВНОЕ) ---
function renderVisualFormulaEven(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  
  const step1 = document.createElement('div'); step1.className = 'step-box';
  step1.innerHTML = `<h4>Шаг 1. Переведи объем носителя в ${task.fileUnit}:</h4>
    <div style="font-family:monospace; font-size:18px; display:flex; align-items:center; gap:5px;">
      ${task.driveVal} ${task.driveUnit} = <input type="text" id="convInput" placeholder="${task.fileUnit}">
    </div>`;
  group.appendChild(step1);
  
  const formulaBox = document.createElement('div'); formulaBox.className = 'step-box'; formulaBox.style.borderLeftColor = 'var(--green)';
  formulaBox.innerHTML = `<h4>Шаг 2. Подставь значения в формулу и вычисли:</h4>
    <div class="visual-formula">
      <div class="math-fraction-visual">
        <div class="numerator"><input type="text" id="numInput" class="form-input-visual" placeholder="Объем"></div>
        <div class="denominator"><input type="text" id="denInput" class="form-input-visual" placeholder="Размер"></div>
      </div>
      <span>=</span>
      <input type="text" id="ansInput" class="form-input-visual" placeholder="Ответ">
      <span style="font-size:16px; font-family:'Segoe UI';">файлов</span>
    </div>`;
  group.appendChild(formulaBox);

  el.interactiveArea.appendChild(group);
  
  state.selection.conv = group.querySelector('#convInput');
  state.selection.num = group.querySelector('#numInput');
  state.selection.den = group.querySelector('#denInput');
  state.selection.ans = group.querySelector('#ansInput');
  setTimeout(() => state.selection.conv.focus(), 100);
}

// --- РЕНДЕР: ВИЗУАЛЬНАЯ ФОРМУЛА (НЕРОВНОЕ) ---
function renderVisualFormulaOdd(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  
  const step1 = document.createElement('div'); step1.className = 'step-box';
  step1.innerHTML = `<h4>Шаг 1. Переведи объем носителя в ${task.fileUnit}:</h4>
    <div style="font-family:monospace; font-size:18px; display:flex; align-items:center; gap:5px;">
      ${task.driveVal} ${task.driveUnit} = <input type="text" id="convInput" placeholder="${task.fileUnit}">
    </div>`;
  group.appendChild(step1);
  
  const formulaBox = document.createElement('div'); formulaBox.className = 'step-box';
  formulaBox.innerHTML = `<h4>Шаг 2. Вычисли без округления (до сотых):</h4>
    <div class="visual-formula">
      <div class="math-fraction-visual">
        <div class="numerator"><input type="text" id="numInput" class="form-input-visual" placeholder="Объем"></div>
        <div class="denominator"><input type="text" id="denInput" class="form-input-visual" placeholder="Размер"></div>
      </div>
      <span>=</span>
      <input type="text" id="exactInput" class="form-input-visual" placeholder="Дробь">
    </div>`;
  group.appendChild(formulaBox);

  const step3 = document.createElement('div'); step3.className = 'step-box'; step3.style.borderLeftColor = 'var(--green)';
  step3.innerHTML = `<h4>Шаг 3. Округли в меньшую сторону (итоговый ответ):</h4>
    <input type="text" id="ansInput" placeholder="Целое число"> <span>файлов</span>`;
  group.appendChild(step3);

  el.interactiveArea.appendChild(group);
  
  state.selection.conv = group.querySelector('#convInput');
  state.selection.num = group.querySelector('#numInput');
  state.selection.den = group.querySelector('#denInput');
  state.selection.exact = group.querySelector('#exactInput');
  state.selection.ans = group.querySelector('#ansInput');
  setTimeout(() => state.selection.conv.focus(), 100);
}

// ==========================================
// ПРОВЕРКА
// ==========================================
function checkAnswer() {
  if (state.answered) return;
  const task = state.tasks[state.currentIndex];
  let isCorrect = false;
  let errorMsg = '';

  if (task.type === 'input' || task.type === 'expr_single') {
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
  else if (task.type === 'visual_formula_even') {
    const convVal = state.selection.conv.value.trim();
    const numVal = state.selection.num.value.trim();
    const denVal = state.selection.den.value.trim();
    const ansVal = state.selection.ans.value.trim();
    
    if (!convVal || !numVal || !denVal || !ansVal) { showFeedback('error', 'Заполните все поля!'); return; }

    let allCorrect = true;
    if (convVal === String(task.driveConverted)) state.selection.conv.classList.add('ok'); 
    else { state.selection.conv.classList.add('wrong'); state.selection.conv.value = task.driveConverted; allCorrect = false; }
    
    if (numVal === String(task.driveConverted)) state.selection.num.classList.add('ok'); 
    else { state.selection.num.classList.add('wrong'); state.selection.num.value = task.driveConverted; allCorrect = false; }
    
    if (denVal === String(task.fileVal)) state.selection.den.classList.add('ok'); 
    else { state.selection.den.classList.add('wrong'); state.selection.den.value = task.fileVal; allCorrect = false; }
    
    if (ansVal === task.answer) state.selection.ans.classList.add('ok'); 
    else { state.selection.ans.classList.add('wrong'); state.selection.ans.value = task.answer; allCorrect = false; }

    state.selection.conv.disabled = true; state.selection.num.disabled = true; 
    state.selection.den.disabled = true; state.selection.ans.disabled = true;

    isCorrect = allCorrect;
    if (!isCorrect) errorMsg = task.explanation;
  }
  else if (task.type === 'visual_formula_odd') {
    const convVal = state.selection.conv.value.trim();
    const numVal = state.selection.num.value.trim();
    const denVal = state.selection.den.value.trim();
    const exactVal = state.selection.exact.value.trim().replace(',', '.');
    const ansVal = state.selection.ans.value.trim();
    
    if (!convVal || !numVal || !denVal || !exactVal || !ansVal) { showFeedback('error', 'Заполните все поля!'); return; }

    let allCorrect = true;
    if (convVal === String(task.driveConverted)) state.selection.conv.classList.add('ok'); 
    else { state.selection.conv.classList.add('wrong'); state.selection.conv.value = task.driveConverted; allCorrect = false; }
    
    if (numVal === String(task.driveConverted)) state.selection.num.classList.add('ok'); 
    else { state.selection.num.classList.add('wrong'); state.selection.num.value = task.driveConverted; allCorrect = false; }
    
    if (denVal === String(task.fileVal)) state.selection.den.classList.add('ok'); 
    else { state.selection.den.classList.add('wrong'); state.selection.den.value = task.fileVal; allCorrect = false; }
    
    if (Math.abs(parseFloat(exactVal) - parseFloat(task.exactAns)) < 0.02) state.selection.exact.classList.add('ok'); 
    else { state.selection.exact.classList.add('wrong'); state.selection.exact.value = task.exactAns; allCorrect = false; }
    
    if (ansVal === task.answer) state.selection.ans.classList.add('ok'); 
    else { state.selection.ans.classList.add('wrong'); state.selection.ans.value = task.answer; allCorrect = false; }

    state.selection.conv.disabled = true; state.selection.num.disabled = true; 
    state.selection.den.disabled = true; state.selection.exact.disabled = true; state.selection.ans.disabled = true;

    isCorrect = allCorrect;
    if (!isCorrect) errorMsg = task.explanation;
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