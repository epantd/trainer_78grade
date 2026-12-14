'use strict';

// ==========================================
// УТИЛИТЫ
// ==========================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const powersOf2 = {
  2: 1, 4: 2, 8: 3, 16: 4, 32: 5, 64: 6, 128: 7, 256: 8
};

// ==========================================
// ГЕНЕРАТОРЫ ЗАДАНИЙ
// ==========================================

function genTask1_PowerOfTwo() {
  const n = pick([2, 4, 8, 16, 32, 64, 128, 256]);
  const ans = powersOf2[n];
  return {
    type: 'input',
    title: `Число ${n} — это какая степень двойки? В ответе укажи только степень.`,
    answer: String(ans),
    explanation: `Вспомни таблицу степеней двойки: ${n} = 2<sup>${ans}</sup>.`
  };
}

function genTask2_Convert() {
  const isToBytes = Math.random() > 0.5;
  const n = pick([16, 32, 64, 128, 256, 512]);
  const ans = isToBytes ? n / 8 : n * 8;
  const q = isToBytes ? `Переведи ${n} бит в Байты.` : `Переведи ${n} Байт в биты.`;
  
  return {
    type: 'input',
    title: q + ' В ответе укажи только число.',
    answer: String(ans),
    explanation: `Помни: 1 Байт = 8 бит.`
  };
}

function genTask3_AlphabetPower() {
  const n = pick([16, 32, 64, 128, 256]);
  return {
    type: 'input',
    title: `Алфавит является ${n}-символьным. Какова его мощность? В ответе укажи только число.`,
    answer: String(n),
    explanation: `Мощность алфавита (N) — это и есть количество символов в нём. Ответ: ${n}.`
  };
}

function genTask4_CharWeightSteps() {
  const n = pick([16, 32, 64, 128, 256]);
  const ans = powersOf2[n];
  
  return {
    type: 'formula_steps_char',
    title: `Сообщение записано буквами ${n}-символьного алфавита. Сколько бит приходится на одну букву?`,
    n: n, answer: String(ans),
    explanation: `Используем формулу N = 2<sup>i</sup>. Подставляем N: ${n} = 2<sup>i</sup>. Значит i = ${ans}.`
  };
}

function genTask5_CharWeightNoSteps() {
  const n = pick([16, 32, 64, 128, 256]);
  const ans = powersOf2[n];
  return {
    type: 'input',
    title: `Если сообщение записано буквами ${n}-символьного алфавита, сколько бит приходится на одну букву?`,
    answer: String(ans),
    explanation: `${n} = 2<sup>${ans}</sup>, значит вес одного символа = ${ans} бит.`
  };
}

function genTask6_FullVolumeSteps() {
  const n = pick([16, 32, 64, 128, 256]);
  const i = powersOf2[n];
  const k = randInt(10, 100);
  const I_bits = k * i;
  
  const askBytes = I_bits % 8 === 0 && Math.random() > 0.5;
  const I_bytes = I_bits / 8;
  const targetUnit = askBytes ? 'байтах' : 'битах';
  
  return {
    type: 'formula_steps_volume',
    title: `Сообщение, записанное буквами ${n}-символьного алфавита, содержит ${k} символов. Сколько весит всё сообщение в ${targetUnit}?`,
    n, i, k, I_bits, I_bytes, askBytes, targetUnit,
    answer: String(askBytes ? I_bytes : I_bits),
    explanation: `1) Находим вес одного символа: N=2<sup>i</sup> -> ${n}=2<sup>${i}</sup> -> i=${i} бит.<br>
                  2) Находим объем в битах: I = k * i = ${k} * ${i} = ${I_bits} бит.` + 
                  (askBytes ? `<br>3) Переводим в байты: ${I_bits} : 8 = ${I_bytes} байт.` : '')
  };
}

function genTask7_IntermediateVolume() {
  const n = pick([16, 32, 64, 128, 256]);
  const i = powersOf2[n];
  const k = randInt(10, 100);
  const I_bits = k * i;
  
  return {
    type: 'formula_mid_volume',
    title: `Сообщение, записанное буквами ${n}-символьного алфавита, содержит ${k} символов. Каков его информационный объем в битах?`,
    n, i, k, I_bits, answer: String(I_bits),
    explanation: `Вес одного символа: ${n} = 2<sup>${i}</sup> -> i = ${i}. Общий объем: I = ${k} * ${i} = ${I_bits} бит.`
  };
}

function genTask8_DirectVolume() {
  const n = pick([16, 32, 64, 128, 256]);
  const i = powersOf2[n];
  const k = randInt(10, 100);
  const I_bits = k * i;
  
  return {
    type: 'input',
    title: `Сообщение, записанное буквами ${n}-символьного алфавита, содержит ${k} символов. Каков его информационный объем в битах? В ответе укажи только число.`,
    answer: String(I_bits),
    explanation: `Вес символа: ${n} = 2<sup>${i}</sup> -> i = ${i}. Объем: ${k} * ${i} = ${I_bits}.`
  };
}

// ==========================================
// СБОРКА ЗАДАНИЙ
// ==========================================
function buildTasks() {
  const tasks = [];
  
  for (let i = 0; i < 3; i++) tasks.push(genTask1_PowerOfTwo());
  for (let i = 0; i < 3; i++) tasks.push(genTask2_Convert());
  for (let i = 0; i < 5; i++) tasks.push(genTask3_AlphabetPower());
  
  for (let i = 0; i < 5; i++) tasks.push(genTask4_CharWeightSteps());
  for (let i = 0; i < 3; i++) tasks.push(genTask5_CharWeightNoSteps());
  
  for (let i = 0; i < 6; i++) tasks.push(genTask6_FullVolumeSteps());
  for (let i = 0; i < 3; i++) tasks.push(genTask7_IntermediateVolume());
  for (let i = 0; i < 3; i++) tasks.push(genTask8_DirectVolume());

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

  if (task.type === 'input') renderInput(task);
  else if (task.type === 'formula_steps_char') renderFormulaChar(task);
  else if (task.type === 'formula_steps_volume') renderFormulaVolume(task);
  else if (task.type === 'formula_mid_volume') renderFormulaMid(task);
}

function renderInput(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  group.innerHTML = `<div class="input-row"><label>Ответ:</label><input type="text" id="ansInput" placeholder="Число..."></div>`;
  el.interactiveArea.appendChild(group);
  state.selection.input = group.querySelector('#ansInput');
  setTimeout(() => state.selection.input.focus(), 100);
}

function renderFormulaChar(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  
  const box = document.createElement('div'); box.className = 'step-box';
  box.innerHTML = `<h4>Подставь значение в формулу N = 2<sup>i</sup> и найди i:</h4>
    <div class="visual-formula">
      <input type="text" id="nInput" class="form-input-visual" placeholder="N">
      <span>=</span>
      <span>2<sup><input type="text" id="iInput" class="form-input-visual" style="width: 50px;"></sup></span>
    </div>`;
  group.appendChild(box);

  el.interactiveArea.appendChild(group);
  
  state.selection.n = group.querySelector('#nInput');
  state.selection.i = group.querySelector('#iInput');
  setTimeout(() => state.selection.n.focus(), 100);
}

function renderFormulaMid(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  
  const box1 = document.createElement('div'); box1.className = 'step-box';
  box1.innerHTML = `<h4>Шаг 1. Найди вес одного символа (i):</h4>
    <div class="visual-formula">
      <span>${task.n}</span> <span>=</span> <span>2<sup><input type="text" id="iInput" class="form-input-visual" style="width:50px;"></sup></span>
    </div>`;
  group.appendChild(box1);

  const box2 = document.createElement('div'); box2.className = 'step-box';
  box2.innerHTML = `<h4>Шаг 2. Подставь значения в формулу I = k · i:</h4>
    <div class="visual-formula">
      <span>I</span> <span>=</span>
      <input type="text" id="kInput" class="form-input-visual" placeholder="k">
      <span>·</span>
      <input type="text" id="iValInput" class="form-input-visual" placeholder="i">
    </div>`;
  group.appendChild(box2);

  const box3 = document.createElement('div'); box3.className = 'step-box'; box3.style.borderLeftColor = 'var(--green)';
  box3.innerHTML = `<h4>Шаг 3. Итоговый ответ (в битах):</h4>
    <div class="visual-formula">
      <span>I =</span>
      <input type="text" id="volInput" class="form-input-visual" placeholder="Ответ">
    </div>`;
  group.appendChild(box3);

  el.interactiveArea.appendChild(group);
  state.selection.i = group.querySelector('#iInput');
  state.selection.k = group.querySelector('#kInput');
  state.selection.iVal = group.querySelector('#iValInput');
  state.selection.vol = group.querySelector('#volInput');
  setTimeout(() => state.selection.i.focus(), 100);
}

function renderFormulaVolume(task) {
  const group = document.createElement('div'); group.className = 'input-group';
  
  const box1 = document.createElement('div'); box1.className = 'step-box';
  box1.innerHTML = `<h4>Шаг 1. Найди вес одного символа (i):</h4>
    <div class="visual-formula">
      <span>${task.n}</span> <span>=</span> <span>2<sup><input type="text" id="iInput" class="form-input-visual" style="width:50px;"></sup></span>
    </div>`;
  group.appendChild(box1);

  const box2 = document.createElement('div'); box2.className = 'step-box';
  box2.innerHTML = `<h4>Шаг 2. Подставь значения в формулу I = k · i:</h4>
    <div class="visual-formula">
      <span>I</span> <span>=</span>
      <input type="text" id="kInput" class="form-input-visual" placeholder="k">
      <span>·</span>
      <input type="text" id="iValInput" class="form-input-visual" placeholder="i">
    </div>`;
  group.appendChild(box2);

  const box3 = document.createElement('div'); box3.className = 'step-box';
  box3.innerHTML = `<h4>Шаг 3. Вычисли объем в битах:</h4>
    <div class="visual-formula">
      <span>I =</span>
      <input type="text" id="volBitsInput" class="form-input-visual" placeholder="Ответ">
    </div>`;
  group.appendChild(box3);

  if (task.askBytes) {
    const box4 = document.createElement('div'); box4.className = 'step-box'; box4.style.borderLeftColor = 'var(--green)';
    box4.innerHTML = `<h4>Шаг 4. Переведи в байты (итоговый ответ):</h4>
      <div class="visual-formula">
        <span>I =</span>
        <input type="text" id="volBytesInput" class="form-input-visual" placeholder="Байт">
      </div>`;
    group.appendChild(box4);
    state.selection.volBytes = group.querySelector('#volBytesInput');
  }

  el.interactiveArea.appendChild(group);
  state.selection.i = group.querySelector('#iInput');
  state.selection.k = group.querySelector('#kInput');
  state.selection.iVal = group.querySelector('#iValInput');
  state.selection.volBits = group.querySelector('#volBitsInput');
  setTimeout(() => state.selection.i.focus(), 100);
}

// ==========================================
// ПРОВЕРКА
// ==========================================
function checkAnswer() {
  if (state.answered) return;
  const task = state.tasks[state.currentIndex];
  let isCorrect = false;
  let errorMsg = '';

  if (task.type === 'input') {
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
  else if (task.type === 'formula_steps_char') {
    const nVal = state.selection.n.value.trim();
    const iVal = state.selection.i.value.trim();
    if (!nVal || !iVal) { showFeedback('error', 'Заполните все поля!'); return; }

    let allCorrect = true;
    if (nVal === String(task.n)) state.selection.n.classList.add('ok'); 
    else { state.selection.n.classList.add('wrong'); state.selection.n.value = task.n; allCorrect = false; }
    
    if (iVal === task.answer) state.selection.i.classList.add('ok'); 
    else { state.selection.i.classList.add('wrong'); state.selection.i.value = task.answer; allCorrect = false; }

    state.selection.n.disabled = true; state.selection.i.disabled = true;
    isCorrect = allCorrect;
    if (!isCorrect) errorMsg = task.explanation;
  }
  else if (task.type === 'formula_mid_volume') {
    const iVal = state.selection.i.value.trim();
    const kVal = state.selection.k.value.trim();
    const iVal2 = state.selection.iVal.value.trim();
    const volVal = state.selection.vol.value.trim();
    if (!iVal || !kVal || !iVal2 || !volVal) { showFeedback('error', 'Заполните все шаги!'); return; }

    let allCorrect = true;
    if (iVal === String(task.i)) state.selection.i.classList.add('ok'); 
    else { state.selection.i.classList.add('wrong'); state.selection.i.value = task.i; allCorrect = false; }
    
    if (kVal === String(task.k)) state.selection.k.classList.add('ok'); 
    else { state.selection.k.classList.add('wrong'); state.selection.k.value = task.k; allCorrect = false; }

    if (iVal2 === String(task.i)) state.selection.iVal.classList.add('ok'); 
    else { state.selection.iVal.classList.add('wrong'); state.selection.iVal.value = task.i; allCorrect = false; }
    
    if (volVal === task.answer) state.selection.vol.classList.add('ok'); 
    else { state.selection.vol.classList.add('wrong'); state.selection.vol.value = task.answer; allCorrect = false; }

    state.selection.i.disabled = true; state.selection.k.disabled = true; state.selection.iVal.disabled = true; state.selection.vol.disabled = true;
    isCorrect = allCorrect;
    if (!isCorrect) errorMsg = task.explanation;
  }
  else if (task.type === 'formula_steps_volume') {
    const iVal = state.selection.i.value.trim();
    const kVal = state.selection.k.value.trim();
    const iVal2 = state.selection.iVal.value.trim();
    const bitsVal = state.selection.volBits.value.trim();
    let allCorrect = true;

    if (!iVal || !kVal || !iVal2 || !bitsVal) { showFeedback('error', 'Заполните все шаги!'); return; }

    if (iVal === String(task.i)) state.selection.i.classList.add('ok'); 
    else { state.selection.i.classList.add('wrong'); state.selection.i.value = task.i; allCorrect = false; }
    
    if (kVal === String(task.k)) state.selection.k.classList.add('ok'); 
    else { state.selection.k.classList.add('wrong'); state.selection.k.value = task.k; allCorrect = false; }

    if (iVal2 === String(task.i)) state.selection.iVal.classList.add('ok'); 
    else { state.selection.iVal.classList.add('wrong'); state.selection.iVal.value = task.i; allCorrect = false; }
    
    if (bitsVal === String(task.I_bits)) state.selection.volBits.classList.add('ok'); 
    else { state.selection.volBits.classList.add('wrong'); state.selection.volBits.value = task.I_bits; allCorrect = false; }

    state.selection.i.disabled = true; state.selection.k.disabled = true; state.selection.iVal.disabled = true; state.selection.volBits.disabled = true;

    if (task.askBytes) {
      const bytesVal = state.selection.volBytes.value.trim();
      if (!bytesVal) { showFeedback('error', 'Заполните все шаги!'); return; }
      if (bytesVal === String(task.I_bytes)) state.selection.volBytes.classList.add('ok'); 
      else { state.selection.volBytes.classList.add('wrong'); state.selection.volBytes.value = task.I_bytes; allCorrect = false; }
      state.selection.volBytes.disabled = true;
    }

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