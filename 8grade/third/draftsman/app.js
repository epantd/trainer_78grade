'use strict';

// ==========================================
// УТИЛИТЫ
// ==========================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ==========================================
// ГЕНЕРАТОРЫ ЗАДАНИЙ (С ПРОМЕЖУТОЧНЫМИ ШАГАМИ)
// ==========================================

// --- Тип 1: Простое смещение (1-4) ---
function genType1() {
  const start = { x: randInt(-5, 5), y: randInt(-5, 5) };
  const count = randInt(1, 3);
  const cmds = [];
  let sumX = 0, sumY = 0;
  
  for (let i = 0; i < count; i++) {
    const dx = randInt(-4, 4), dy = randInt(-4, 4);
    cmds.push({ dx, dy });
    sumX += dx; sumY += dy;
  }
  const finalX = start.x + sumX;
  const finalY = start.y + sumY;

  const codeLines = cmds.map(c => `Сместиться на (${c.dx}, ${c.dy})`).join('\n');
  const steps = [];
  
  if (count > 1) {
    steps.push({
      label: 'Шаг 1. Найди суммарное смещение (сложи все команды):',
      ansX: sumX, ansY: sumY
    });
    steps.push({
      label: 'Шаг 2. Прибавь суммарное смещение к начальной точке:',
      ansX: finalX, ansY: finalY,
      isFinal: true
    });
  } else {
    steps.push({
      label: 'Прибавь смещение к начальной точке:',
      ansX: finalX, ansY: finalY,
      isFinal: true
    });
  }

  return {
    title: `Исполнитель находился в точке (${start.x}; ${start.y}). Ему дали команды:\n${codeLines}\nВ какой точке он оказался? Заполни шаги решения.`,
    type: 'steps_xy',
    steps,
    explanation: `Из (${start.x}; ${start.y}) после команд получаем (${finalX}; ${finalY}).`
  };
}

// --- Тип 2: Цикл с 1-2 действиями (5-8) ---
function genType2() {
  const start = { x: randInt(-4, 4), y: randInt(-4, 4) };
  const k = randInt(2, 4);
  const innerCount = randInt(1, 2);
  const inner = [];
  let sumX = 0, sumY = 0;

  for (let i = 0; i < innerCount; i++) {
    const dx = randInt(-3, 3), dy = randInt(-3, 3);
    inner.push({ dx, dy });
    sumX += dx; sumY += dy;
  }

  const totalX = sumX * k;
  const totalY = sumY * k;
  const finalX = start.x + totalX;
  const finalY = start.y + totalY;

  const code = `Повтори ${k} раз\n${inner.map(c => `  Сместиться на (${c.dx}, ${c.dy})`).join('\n')}\nКонец`;

  const steps = [
    { label: 'Шаг 1. Найди сумму команд внутри цикла (за 1 повтор):', ansX: sumX, ansY: sumY },
    { label: 'Шаг 2. Умножь на количество повторений:', ansX: totalX, ansY: totalY },
    { label: 'Шаг 3. Прибавь к начальной точке (итоговые координаты):', ansX: finalX, ansY: finalY, isFinal: true }
  ];

  return {
    title: `Исполнитель находился в точке (${start.x}; ${start.y}). Выполнил алгоритм:\n${code}\nВ какой точке он оказался? Заполни шаги решения.`,
    type: 'steps_xy',
    steps,
    explanation: `Сумма внутри цикла: (${sumX}; ${sumY}). За ${k} повторов: (${totalX}; ${totalY}). Начало + смещение = (${finalX}; ${finalY}).`
  };
}

// --- Тип 3: Заменить алгоритм на 1 команду (9-12) ---
function genType3() {
  const k = randInt(2, 5);
  const inner = [];
  const innerCount = 2;
  let sumX = 0, sumY = 0;
  
  for (let i = 0; i < innerCount; i++) {
    const dx = randInt(-3, 3), dy = randInt(-3, 3);
    inner.push({ dx, dy });
    sumX += dx; sumY += dy;
  }
  const out = { dx: randInt(-4, 4), dy: randInt(-4, 4) };
  const totalX = sumX * k + out.dx;
  const totalY = sumY * k + out.dy;

  const code = `Повтори ${k} раз\n${inner.map(c => `  Сместиться на (${c.dx}, ${c.dy})`).join('\n')}\nКонец\nСместиться на (${out.dx}, ${out.dy})`;

  const steps = [
    { label: 'Шаг 1. Сумма команд внутри цикла:', ansX: sumX, ansY: sumY },
    { label: 'Шаг 2. Умножь на количество повторений:', ansX: sumX*k, ansY: sumY*k },
    { label: 'Шаг 3. Прибавь внешнюю команду (итоговая команда):', ansX: totalX, ansY: totalY, isFinal: true }
  ];

  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nНа какую одну команду можно заменить этот алгоритм (начиная с 0;0)? Заполни шаги.`,
    type: 'steps_xy',
    steps,
    explanation: `Сумма цикла: (${sumX}; ${sumY}). За ${k} повторов: (${sumX*k}; ${sumY*k}). Плюс внешняя: (${totalX}; ${totalY}).`
  };
}

// --- Тип 4: Вернуться в исходную точку (13-16) ---
function genType4() {
  const init = { dx: randInt(-3, 3), dy: randInt(-3, 3) };
  const k = randInt(2, 4);
  const inner = [];
  let sumX = 0, sumY = 0;

  for (let i = 0; i < 3; i++) {
    const dx = randInt(-3, 3), dy = randInt(-3, 3);
    inner.push({ dx, dy });
    sumX += dx; sumY += dy;
  }
  const totalX = init.dx + sumX * k;
  const totalY = init.dy + sumY * k;

  const code = `Сместиться на (${init.dx}, ${init.dy})\nПовтори ${k} раз\n${inner.map(c => `  Сместиться на (${c.dx}, ${c.dy})`).join('\n')}\nКонец`;

  const steps = [
    { label: 'Шаг 1. Сумма команд внутри цикла:', ansX: sumX, ansY: sumY },
    { label: 'Шаг 2. Умножь на количество повторений:', ansX: sumX*k, ansY: sumY*k },
    { label: 'Шаг 3. Прибавь начальную команду (общее смещение):', ansX: totalX, ansY: totalY },
    { label: 'Шаг 4. Команда для возврата (противоположная):', ansX: -totalX, ansY: -totalY, isFinal: true }
  ];

  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nКакую команду надо выполнить, чтобы вернуться в исходную точку? Заполни шаги.`,
    type: 'steps_xy',
    steps,
    explanation: `Общее смещение: (${totalX}; ${totalY}). Возврат: (${-totalX}; ${-totalY}).`
  };
}

// --- Тип 5: Найти начальную точку (17-20) ---
function genType5() {
  const k = randInt(4, 7);
  const inner = [];
  let sumX = 0, sumY = 0;

  for (let i = 0; i < 3; i++) {
    const dx = randInt(-3, 3), dy = randInt(-3, 3);
    inner.push({ dx, dy });
    sumX += dx; sumY += dy;
  }
  const endPoint = { x: randInt(-5, 5), y: randInt(-5, 5) };
  const totalX = sumX * k, totalY = sumY * k;
  const startX = endPoint.x - totalX;
  const startY = endPoint.y - totalY;

  const code = `Повтори ${k} раз\n${inner.map(c => `  Сместиться на (${c.dx}, ${c.dy})`).join('\n')}\nКонец`;

  const steps = [
    { label: 'Шаг 1. Сумма команд внутри цикла:', ansX: sumX, ansY: sumY },
    { label: 'Шаг 2. Умножь на количество повторений (смещение за весь цикл):', ansX: totalX, ansY: totalY },
    { label: `Шаг 3. Вычти смещение из конечной точки (${endPoint.x}; ${endPoint.y}):`, ansX: startX, ansY: startY, isFinal: true }
  ];

  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nКаковы координаты начальной точки, если в конце он оказался в (${endPoint.x}; ${endPoint.y})? Заполни шаги.`,
    type: 'steps_xy',
    steps,
    explanation: `Смещение: (${totalX}; ${totalY}). Начало = Конец - Смещение = (${startX}; ${startY}).`
  };
}

// --- Тип 6: Уравнение, найти Команда1 (21-24) ---
function genType6() {
  const k = randInt(2, 5);
  const u = { x: randInt(-4, 4), y: randInt(-4, 4) };
  const v1 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v2 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  
  const knownInnerX = v1.x + v2.x;
  const knownInnerY = v1.y + v2.y;

  const fullInnerX = knownInnerX + u.x;
  const fullInnerY = knownInnerY + u.y;

  const out = { dx: -k * fullInnerX, dy: -k * fullInnerY };

  const step1 = { x: knownInnerX, y: knownInnerY };
  const step2 = { x: knownInnerX * k, y: knownInnerY * k };
  const step3 = { x: knownInnerX * k + out.dx, y: knownInnerY * k + out.dy };
  const step4 = { x: -step3.x / k, y: -step3.y / k };
  const step5 = { x: step4.x - knownInnerX, y: step4.y - knownInnerY };

  const code = `Повтори ${k} раз\n  Команда1\n  Сместиться на (${v1.x}, ${v1.y})\n  Сместиться на (${v2.x}, ${v2.y})\nКонец\nСместиться на (${out.dx}, ${out.dy})`;

  const steps = [
    { label: 'Шаг 1. Сумма известных команд внутри цикла:', ansX: step1.x, ansY: step1.y },
    { label: 'Шаг 2. Умножь на количество повторений:', ansX: step2.x, ansY: step2.y },
    { label: 'Шаг 3. Прибавь внешнюю команду:', ansX: step3.x, ansY: step3.y },
    { label: 'Шаг 4. Раздели на количество повторений и поменяй знак (это Команда1 + известные):', ansX: step4.x, ansY: step4.y },
    { label: 'Шаг 5. Вычти известные внутренние команды (итоговая Команда1):', ansX: step5.x, ansY: step5.y, isFinal: true }
  ];

  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nПосле выполнения Чертёжник вернулся в исходную точку. Найдите команду Команда1.`,
    type: 'steps_xy',
    steps,
    explanation: `Уравнение: ${k}·(Команда1 + (${knownInnerX}; ${knownInnerY})) + (${out.dx}; ${out.dy}) = (0;0). Отсюда Команда1 = (${u.x}; ${u.y}).`
  };
}

// ==========================================
// ГЕНЕРАТОРЫ ИТОГОВЫХ ЗАДАНИЙ (БЕЗ ШАГОВ)
// ==========================================

function genDirectReplace() {
  const k = randInt(2, 5);
  const v1 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v2 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const out = { dx: randInt(-4, 4), dy: randInt(-4, 4) };
  const totalX = (v1.x + v2.x) * k + out.dx;
  const totalY = (v1.y + v2.y) * k + out.dy;
  const code = `Повтори ${k} раз\n  Сместиться на (${v1.x}, ${v1.y})\n  Сместиться на (${v2.x}, ${v2.y})\nКонец\nСместиться на (${out.dx}, ${out.dy})`;
  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nНа какую одну команду можно заменить этот алгоритм? В ответе укажи итоговое смещение (x; y).`,
    type: 'steps_xy',
    steps: [{ label: 'Итоговый ответ (координаты команды):', ansX: totalX, ansY: totalY, isFinal: true }],
    explanation: `Сумма цикла: (${v1.x+v2.x}; ${v1.y+v2.y}). Умножаем на ${k}: (${(v1.x+v2.x)*k}; ${(v1.y+v2.y)*k}). Плюс (${out.dx}; ${out.dy}) -> (${totalX}; ${totalY}).`
  };
}

function genDirectReturn() {
  const init = { dx: randInt(-3, 3), dy: randInt(-3, 3) };
  const k = randInt(2, 4);
  const v1 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v2 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v3 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const sumX = v1.x + v2.x + v3.x;
  const sumY = v1.y + v2.y + v3.y;
  const totalX = init.dx + sumX * k;
  const totalY = init.dy + sumY * k;
  const code = `Сместиться на (${init.dx}, ${init.dy})\nПовтори ${k} раз\n  Сместиться на (${v1.x}, ${v1.y})\n  Сместиться на (${v2.x}, ${v2.y})\n  Сместиться на (${v3.x}, ${v3.y})\nКонец`;
  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nКакую команду надо выполнить Чертёжнику, чтобы вернуться в исходную точку? В ответе укажи координаты команды (x; y).`,
    type: 'steps_xy',
    steps: [{ label: 'Итоговый ответ (команда возврата):', ansX: -totalX, ansY: -totalY, isFinal: true }],
    explanation: `Общее смещение: (${totalX}; ${totalY}). Возврат: (${-totalX}; ${-totalY}).`
  };
}

function genDirectFindStart() {
  const k = randInt(4, 7);
  const v1 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v2 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v3 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const sumX = v1.x + v2.x + v3.x;
  const sumY = v1.y + v2.y + v3.y;
  const endPoint = { x: randInt(-5, 5), y: randInt(-5, 5) };
  const startX = endPoint.x - sumX * k;
  const startY = endPoint.y - sumY * k;
  const code = `Повтори ${k} раз\n  Сместиться на (${v1.x}, ${v1.y})\n  Сместиться на (${v2.x}, ${v2.y})\n  Сместиться на (${v3.x}, ${v3.y})\nКонец`;
  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nКаковы координаты точки, с которой Чертёжник начинал движение, если в конце он оказался в точке (${endPoint.x}; ${endPoint.y})?`,
    type: 'steps_xy',
    steps: [{ label: 'Итоговый ответ (координаты начальной точки):', ansX: startX, ansY: startY, isFinal: true }],
    explanation: `Смещение за весь цикл: (${sumX*k}; ${sumY*k}). Начальная точка: (${startX}; ${startY}).`
  };
}

function genDirectUnknown() {
  const k = randInt(2, 5);
  const u = { x: randInt(-4, 4), y: randInt(-4, 4) };
  const v1 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const v2 = { x: randInt(-3, 3), y: randInt(-3, 3) };
  const fullX = u.x + v1.x + v2.x;
  const fullY = u.y + v1.y + v2.y;
  const out = { dx: -k * fullX, dy: -k * fullY };
  const code = `Повтори ${k} раз\n  Команда1\n  Сместиться на (${v1.x}, ${v1.y})\n  Сместиться на (${v2.x}, ${v2.y})\nКонец\nСместиться на (${out.dx}, ${out.dy})`;
  return {
    title: `Чертёжнику был дан алгоритм:\n${code}\nПосле выполнения Чертёжник вернулся в исходную точку. Какую команду надо поставить вместо Команда1? В ответе укажи (x; y).`,
    type: 'steps_xy',
    steps: [{ label: 'Итоговый ответ (координаты Команда1):', ansX: u.x, ansY: u.y, isFinal: true }],
    explanation: `Уравнение: ${k}·(Команда1 + (${v1.x+v2.x}; ${v1.y+v2.y})) + (${out.dx}; ${out.dy}) = (0;0). Отсюда Команда1 = (${u.x}; ${u.y}).`
  };
}

// ==========================================
// СБОРКА ЗАДАНИЙ (30 ШТУК)
// ==========================================
function buildTasks() {
  const tasks = [];
  
  // 1-24: С промежуточными шагами
  for (let i = 0; i < 4; i++) tasks.push(genType1());
  for (let i = 0; i < 4; i++) tasks.push(genType2());
  for (let i = 0; i < 4; i++) tasks.push(genType3());
  for (let i = 0; i < 4; i++) tasks.push(genType4());
  for (let i = 0; i < 4; i++) tasks.push(genType5());
  for (let i = 0; i < 4; i++) tasks.push(genType6());

  // 25-30: 6 полноценных заданий без шагов
  tasks.push(genDirectReplace());
  tasks.push(genDirectReturn());
  tasks.push(genDirectFindStart());
  tasks.push(genDirectUnknown());
  tasks.push(genDirectReplace());
  tasks.push(genDirectReturn());

  return tasks;
}

// ==========================================
// ДВИЖОК
// ==========================================
const state = {
  tasks: [], currentIndex: 0, score: 0, answered: false,
  selection: {}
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
  renderSteps(task);
}

function renderSteps(task) {
  const group = document.createElement('div'); group.className = 'interactive-area';
  
  task.steps.forEach((step, idx) => {
    const box = document.createElement('div');
    box.className = 'step-box' + (step.isFinal ? ' final-step' : '');
    box.innerHTML = `<h4>${step.label}</h4>
      <div class="xy-inputs">
        <span class="axis-label">X:</span> <input type="text" data-idx="${idx}" data-axis="x" placeholder="X">
        <span class="axis-label">Y:</span> <input type="text" data-idx="${idx}" data-axis="y" placeholder="Y">
      </div>`;
    group.appendChild(box);
  });

  el.interactiveArea.appendChild(group);
  state.selection.inputs = group.querySelectorAll('input');
  setTimeout(() => state.selection.inputs[0]?.focus(), 100);
}

// ==========================================
// ПРОВЕРКА
// ==========================================
function checkAnswer() {
  if (state.answered) return;
  const task = state.tasks[state.currentIndex];
  let allFilled = true;
  let allCorrect = true;

  task.steps.forEach((step, idx) => {
    const inpX = el.interactiveArea.querySelector(`input[data-idx="${idx}"][data-axis="x"]`);
    const inpY = el.interactiveArea.querySelector(`input[data-idx="${idx}"][data-axis="y"]`);
    const valX = inpX.value.trim();
    const valY = inpY.value.trim();

    if (!valX || !valY) { allFilled = false; return; }

    if (valX === String(step.ansX) && valY === String(step.ansY)) {
      inpX.classList.add('ok');
      inpY.classList.add('ok');
    } else {
      inpX.classList.add('wrong'); inpX.value = step.ansX;
      inpY.classList.add('wrong'); inpY.value = step.ansY;
      allCorrect = false;
    }
    inpX.disabled = true; inpY.disabled = true;
  });

  if (!allFilled) {
    showFeedback('error', 'Заполните все поля X и Y!');
    state.selection.inputs.forEach(inp => {
      inp.disabled = false;
      inp.classList.remove('ok', 'wrong');
      if (inp.value.trim() === '') inp.value = '';
    });
    return;
  }

  state.answered = true;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;

  if (allCorrect) {
    state.score++; el.scoreText.textContent = `Баллов: ${state.score}`;
    el.progressFill.style.width = `${((state.currentIndex + 1) / state.tasks.length) * 100}%`;
    showFeedback('success', '✅ Верно! Отличная работа.');
  } else {
    showFeedback('error', '❌ Есть ошибки.');
    el.retryBtn.hidden = false;
    if (task.explanation) {
      el.explanationBox.innerHTML = `<b>Объяснение:</b><br>${task.explanation}`;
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