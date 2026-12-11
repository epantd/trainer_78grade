'use strict';

// ==========================================
// УТИЛИТЫ ДЛЯ РАНДОМИЗАЦИИ
// ==========================================
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);

// ==========================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ДЛЯ БЛОК-СХЕМ (SVG)
// ==========================================
function getShape(type, text, x, y, w = 120, h = 40) {
  const cx = x + w / 2;
  const cy = y + h / 2;
  let shapeHtml = '';
  
  if (type === 'startend') {
    shapeHtml = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="white" stroke="black" stroke-width="2"/>`;
  } else if (type === 'io') {
    shapeHtml = `<polygon points="${x+15},${y} ${x+w},${y} ${x+w-15},${y+h} ${x},${y+h}" fill="white" stroke="black" stroke-width="2"/>`;
  } else if (type === 'process') {
    shapeHtml = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="white" stroke="black" stroke-width="2"/>`;
  } else if (type === 'condition') {
    shapeHtml = `<polygon points="${cx},${y} ${x+w},${cy} ${cx},${y+h} ${x},${cy}" fill="white" stroke="black" stroke-width="2"/>`;
  } else if (type === 'loop') {
    shapeHtml = `<polygon points="${x+20},${y} ${x+w-20},${y} ${x+w},${cy} ${x+w-20},${y+h} ${x+20},${y+h} ${x},${cy}" fill="white" stroke="black" stroke-width="2"/>`;
  }
  
  let textHtml = '';
  if (text) {
    textHtml = `<text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="sans-serif" font-size="14" font-weight="bold">${text}</text>`;
  }
  
  return shapeHtml + textHtml;
}

function getLine(x1, y1, x2, y2, label = '') {
  let labelSvg = '';
  if (label) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - 8;
    labelSvg = `<text x="${mx}" y="${my}" text-anchor="middle" font-size="14" font-weight="bold" font-family="sans-serif" fill="black">${label}</text>`;
  }
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>` + labelSvg;
}

function getSVGContent(shapes, lines) {
  return `
    <svg width="500" height="520" viewBox="0 0 500 520">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="black" />
        </marker>
      </defs>
      ${lines.join('')}
      ${shapes.join('')}
    </svg>
  `;
}

function getBlockSVG(type, text) {
  return `<svg width="140" height="46" viewBox="0 0 140 46">
    ${getShape(type, text, 10, 3, 120, 40)}
  </svg>`;
}

// ==========================================
// СИМУЛЯТОРЫ С ТРАССИРОВКОЙ (Для объяснений)
// ==========================================
function simLoopPre(initialX, condVal, step) {
  let x = initialX;
  let iter = 0;
  let trace = [`Начало: x = ${x}`];
  while (x < condVal) {
    x += step;
    iter++;
    trace.push(`Шаг ${iter}: x = ${x}`);
  }
  trace.push(`Условие ${x} < ${condVal} ложно. Цикл завершен.`);
  return { iterations: iter, finalX: x, trace };
}

function simLoopPost(initialX, condVal, step) {
  let x = initialX;
  let iter = 0;
  let trace = [`Начало: x = ${x}`];
  while (true) {
    x += step;
    iter++;
    trace.push(`Шаг ${iter}: x = ${x}`);
    if (x >= condVal) break;
  }
  trace.push(`Условие ${x} < ${condVal} ложно. Цикл завершен.`);
  return { iterations: iter, finalX: x, trace };
}

function simBranch(initialX, condVal, step, branchVal, branchStep) {
  let x = initialX;
  let iter = 0;
  let trace = [`Начало: x = ${x}`];
  while (x < condVal) {
    x += step;
    iter++;
    trace.push(`Шаг ${iter}: x = x + ${step} = ${x}`);
    if (x === branchVal) {
      trace.push(`  -> Условие x = ${branchVal} ВЫПОЛНЕНО (Да).`);
      x += branchStep;
      trace.push(`  -> x = x ${branchStep} = ${x}. Выход из цикла.`);
      break;
    } else {
      trace.push(`  -> Условие x = ${branchVal} НЕ выполнено (Нет).`);
    }
  }
  if (x >= condVal) trace.push(`Условие ${x} < ${condVal} ложно. Цикл завершен.`);
  return { iterations: iter, finalX: x, trace };
}

function simTwoVars(limit, step, yStep) {
  let x = 0, y = 0;
  let iter = 0;
  let trace = [`Начало: x = 0, y = 0`];
  while (x < limit) {
    x += step;
    iter++;
    let stepTrace = `Шаг ${iter}: x = ${x}.`;
    if (x % 2 === 0) {
      y += yStep;
      stepTrace += ` x четное -> y = y + ${yStep} = ${y}.`;
    } else {
      stepTrace += ` x нечетное -> y без изменений (${y}).`;
    }
    trace.push(stepTrace);
  }
  trace.push(`Условие ${x} < ${limit} ложно. Цикл завершен. Y = ${y}`);
  return { y, trace };
}

// ==========================================
// ГЕНЕРАТОРЫ ЗАДАНИЙ (С ОБЪЯСНЕНИЯМИ)
// ==========================================

function genTask1_UnrollFlowchart() {
  const n = randInt(2, 3);
  const act = `x + ${randInt(1, 4)}`;
  const correct = ['начало', 'ввод x'];
  for (let i = 0; i < n; i++) correct.push(act);
  correct.push('вывод x', 'конец');
  const pool = shuffle(['начало', 'ввод x', act, 'вывод x', 'конец']);

  return {
    type: 'sort_infinite',
    title: `На схеме изображен цикл, который выполнится <b>${n} раза</b>. Расставьте действия в правильном порядке.`,
    svg: getSVGContent([
      getShape('startend', 'начало', 190, 20),
      getShape('io', 'ввод x', 190, 80),
      getShape('loop', `${n} раз`, 190, 140),
      getShape('process', act, 190, 220),
      getShape('io', 'вывод x', 310, 220),
      getShape('startend', 'конец', 310, 320)
    ], [
      getLine(250, 60, 250, 80), getLine(250, 120, 250, 140),
      getLine(250, 180, 250, 220),
      getLine(310, 160, 370, 160), getLine(370, 160, 370, 220),
      getLine(250, 260, 250, 280), getLine(250, 280, 140, 280), getLine(140, 280, 140, 160), getLine(140, 160, 190, 160),
      getLine(370, 260, 370, 320)
    ]),
    pool: pool, correct: correct,
    explanation: `Цикл выполняется ${n} раз. Значит, действие "${act}" должно повториться ${n} раза подряд. После выхода из цикла идет вывод.`
  };
}

function genTask2_UnrollCode() {
  const n = randInt(2, 3);
  const act = `x * ${randInt(2, 3)}`;
  const correct = ['начало', 'ввод x'];
  for (let i = 0; i < n; i++) correct.push(act);
  correct.push('вывод x', 'конец');
  const pool = shuffle(['начало', 'ввод x', act, 'вывод x', 'конец']);

  return {
    type: 'sort_infinite',
    title: `Расставьте в правильном порядке действия алгоритма. Действие внутри цикла выполнится <b>${n} раза</b>.`,
    code: `нач\n    ввод x\n    нц ${n} раз\n        ${act}\n    кц\n    вывод x\nкон`,
    pool: pool, correct: correct,
    explanation: `Внутри цикла "${act}" повторяется ${n} раз подряд, затем выполняется вывод.`
  };
}

function genTask3_DNDBuild() {
  const n = randInt(2, 3);
  const act1 = `x + ${randInt(1, 5)}`;
  const act2 = `x * 2`;
  
  return {
    type: 'dnd_builder_loop',
    title: 'Постройте блок-схему для алгоритма. Перетащите блоки в нужные ячейки.',
    code: `нач\n    ввод x\n    нц ${n} раз\n        ${act1}\n    кц\n    ${act2}\n    вывод x\nкон`,
    palette: shuffle([
      { type: 'startend', text: 'начало' }, { type: 'io', text: 'ввод x' },
      { type: 'loop', text: `${n} раз` }, { type: 'process', text: act1 },
      { type: 'process', text: act2 }, { type: 'io', text: 'вывод x' },
      { type: 'startend', text: 'конец' }
    ]),
    correctSlots: {
      1: 'начало', 2: 'ввод x', 3: `${n} раз`, 4: act1, 5: act2, 6: 'вывод x', 7: 'конец'
    },
    explanation: `Сверху вниз: Начало -> Ввод -> Условие цикла -> Тело (${act1}) -> Действие после цикла (${act2}) -> Вывод -> Конец.`
  };
}

function genTask4_PreCondCountCode() {
  const initialX = randInt(1, 5);
  const step = randInt(2, 4);
  const condVal = initialX + step * randInt(2, 4); 
  const res = simLoopPre(initialX, condVal, step);
  
  return {
    type: 'input',
    title: `Сколько раз выполнится тело цикла, если на вход поступит число <b>x = ${initialX}</b>?`,
    code: `нач\n    ввод x\n    нц пока x < ${condVal}\n        x = x + ${step}\n    кц\nкон`,
    answer: String(res.iterations),
    explanation: res.trace.join('<br>')
  };
}

function genTask5_PreCondCountSVG() {
  const initialX = randInt(1, 5);
  const step = randInt(2, 4);
  const condVal = initialX + step * randInt(2, 4); 
  const res = simLoopPre(initialX, condVal, step);
  
  return {
    type: 'input',
    title: `Сколько раз выполнится тело цикла, если на вход поступит число <b>x = ${initialX}</b>?`,
    svg: getSVGContent([
      getShape('startend', 'начало', 190, 20), getShape('io', 'ввод x', 190, 80),
      getShape('loop', `x < ${condVal}`, 190, 140), getShape('process', `x = x + ${step}`, 190, 220),
      getShape('startend', 'конец', 310, 320)
    ], [
      getLine(250, 60, 250, 80), getLine(250, 120, 250, 140),
      getLine(250, 180, 250, 220),
      getLine(310, 160, 370, 160), getLine(370, 160, 370, 320),
      getLine(250, 260, 250, 280), getLine(250, 280, 140, 280), getLine(140, 280, 140, 160), getLine(140, 160, 190, 160)
    ]),
    answer: String(res.iterations),
    explanation: res.trace.join('<br>')
  };
}

function genTask6_PostCondValueCode() {
  const initialX = randInt(1, 5);
  const step = randInt(2, 5);
  const condVal = initialX + step * randInt(1, 3);
  const res = simLoopPost(initialX, condVal, step);
  
  return {
    type: 'input',
    title: `Чему будет равно значение <b>x</b> после завершения алгоритма, если на вход поступит <b>${initialX}</b>?`,
    code: `нач\n    ввод x\n    нц\n        x = x + ${step}\n    кц при x < ${condVal}\n    вывод x\nкон`,
    answer: String(res.finalX),
    explanation: res.trace.join('<br>')
  };
}

function genTask7_PostCondValueSVG() {
  const initialX = randInt(1, 5);
  const step = randInt(2, 5);
  const condVal = initialX + step * randInt(1, 3);
  const res = simLoopPost(initialX, condVal, step);
  
  return {
    type: 'input',
    title: `Чему будет равно значение <b>x</b> после завершения алгоритма, если на вход поступит <b>${initialX}</b>?`,
    svg: getSVGContent([
      getShape('startend', 'начало', 190, 20), getShape('io', 'ввод x', 190, 80),
      getShape('process', `x = x + ${step}`, 190, 140), getShape('loop', `x < ${condVal}`, 190, 220),
      getShape('startend', 'конец', 310, 320)
    ], [
      getLine(250, 60, 250, 80), getLine(250, 120, 250, 140), getLine(250, 180, 250, 220),
      getLine(250, 260, 250, 280), getLine(250, 280, 140, 280), getLine(140, 280, 140, 120), getLine(140, 120, 190, 120), 
      getLine(310, 240, 370, 240), getLine(370, 240, 370, 320)
    ]),
    answer: String(res.finalX),
    explanation: res.trace.join('<br>')
  };
}

// --- СЛОЖНЫЕ ЗАДАНИЯ (СТРОГО В КОНЦЕ) ---

function genTask8_BranchCountCode() {
  const initialX = randInt(0, 4);
  const condVal = initialX + randInt(10, 15);
  const step = randInt(2, 3);
  const branchVal = initialX + step * 2;
  const branchStep = -1;
  const res = simBranch(initialX, condVal, step, branchVal, branchStep);
  
  return {
    type: 'input',
    title: `Сколько раз выполнится тело цикла, если на вход поступит <b>x = ${initialX}</b>?`,
    code: `нач\n    ввод x\n    нц пока x < ${condVal}\n        x = x + ${step}\n        если x = ${branchVal}\n            то x = x ${branchStep}\n        все\n    кц\nкон`,
    answer: String(res.iterations),
    explanation: res.trace.join('<br>')
  };
}

function genTask9_BranchCountSVG() {
  const initialX = randInt(0, 4);
  const condVal = initialX + randInt(10, 15);
  const step = randInt(2, 3);
  const branchVal = initialX + step * 2;
  const branchStep = -1;
  const res = simBranch(initialX, condVal, step, branchVal, branchStep);
  
  return {
    type: 'input',
    title: `Сколько раз выполнится тело цикла, если на вход поступит <b>x = ${initialX}</b>?`,
    svg: getSVGContent([
      getShape('startend', 'начало', 190, 20), getShape('io', 'ввод x', 190, 80),
      getShape('loop', `x < ${condVal}`, 190, 140), getShape('process', `x = x + ${step}`, 190, 220),
      getShape('condition', `x = ${branchVal}?`, 190, 300), getShape('process', `x = x ${branchStep}`, 190, 380),
      getShape('startend', 'конец', 190, 460),
      getShape('process', `x = x * 2`, 340, 220), getShape('startend', 'конец', 340, 320)
    ], [
      getLine(250, 60, 250, 80), getLine(250, 120, 250, 140), getLine(250, 180, 250, 220, 'Да'),
      getLine(250, 260, 250, 300), getLine(250, 340, 250, 380, 'Да'), getLine(250, 420, 250, 460),
      getLine(310, 160, 400, 160, 'Нет'), getLine(400, 160, 400, 220), getLine(400, 260, 400, 320),
      getLine(190, 340, 100, 340, 'Нет'), getLine(100, 340, 100, 160), getLine(100, 160, 190, 160)
    ]),
    answer: String(res.iterations),
    explanation: res.trace.join('<br>')
  };
}

function genTask10_TwoVarsCode() {
  const limit = randInt(10, 15);
  const step = randInt(2, 3);
  const yStep = randInt(1, 3);
  const res = simTwoVars(limit, step, yStep);
  
  return {
    type: 'input',
    title: `Каково будет значение Y после завершения алгоритма? (Начинает с x=0, y=0)`,
    code: `нач\n    x = 0\n    y = 0\n    нц пока x < ${limit}\n        x = x + ${step}\n        если x четное\n            то y = y + ${yStep}\n        все\n    кц\nкон`,
    answer: String(res.y),
    explanation: res.trace.join('<br>')
  };
}

function genTask11_TwoVarsSVG() {
  const limit = randInt(10, 15);
  const step = randInt(2, 3);
  const yStep = randInt(1, 3);
  const res = simTwoVars(limit, step, yStep);
  
  return {
    type: 'input',
    title: `Каково будет значение Y после завершения алгоритма? (Начинает с x=0, y=0)`,
    svg: getSVGContent([
      getShape('startend', 'начало', 190, 20), getShape('process', 'x = 0, y = 0', 190, 80),
      getShape('loop', `x < ${limit}`, 190, 140), getShape('process', `x = x + ${step}`, 190, 220),
      getShape('condition', `x четное?`, 190, 300), getShape('process', `y = y + ${yStep}`, 190, 380),
      getShape('startend', 'конец', 190, 460),
      getShape('process', `вывод y`, 340, 220), getShape('startend', 'конец', 340, 320)
    ], [
      getLine(250, 60, 250, 80), getLine(250, 120, 250, 140), getLine(250, 180, 250, 220, 'Да'),
      getLine(250, 260, 250, 300), getLine(250, 340, 250, 380, 'Да'), getLine(250, 420, 250, 460),
      getLine(310, 160, 400, 160, 'Нет'), getLine(400, 160, 400, 220), getLine(400, 260, 400, 320),
      getLine(190, 340, 100, 340, 'Нет'), getLine(100, 340, 100, 160), getLine(100, 160, 190, 160)
    ]),
    answer: String(res.y),
    explanation: res.trace.join('<br>')
  };
}

// ==========================================
// СБОРКА ВСЕХ ЗАДАНИЙ (СТРОГИЙ ПОРЯДОК)
// ==========================================
function buildTasks() {
  // Сначала собираем ВСЕ базовые задания (без ветвлений и двух переменных)
  const baseTasks = [
    // 1-2: Схема (Размотка)
    genTask1_UnrollFlowchart(), genTask1_UnrollFlowchart(),
    // 3-4: Код (Размотка)
    genTask2_UnrollCode(), genTask2_UnrollCode(),
    // 5-6: DND (Схема)
    genTask3_DNDBuild(), genTask3_DNDBuild(),
    // 7-8: Код (Предусловие)
    genTask4_PreCondCountCode(), genTask4_PreCondCountCode(),
    // 9-10: Схема (Предусловие)
    genTask5_PreCondCountSVG(), genTask5_PreCondCountSVG(),
    // 11-12: Код (Постусловие)
    genTask6_PostCondValueCode(), genTask6_PostCondValueCode(),
    // 13-14: Схема (Постусловие)
    genTask7_PostCondValueSVG(), genTask7_PostCondValueSVG(),
    
    // Добиваем базовые задания, чтобы их было ровно 22
    genTask4_PreCondCountCode(), genTask5_PreCondCountSVG(),
    genTask6_PostCondValueCode(), genTask7_PostCondValueSVG(),
    genTask4_PreCondCountCode(), genTask5_PreCondCountSVG(),
    genTask6_PostCondValueCode(), genTask7_PostCondValueSVG()
  ];

  // Затем собираем ВСЕ сложные задания (ветвления и две переменные)
  const complexTasks = [
    // 23-24: Код (Ветвление)
    genTask8_BranchCountCode(), genTask8_BranchCountCode(),
    // 25-26: Схема (Ветвление)
    genTask9_BranchCountSVG(), genTask9_BranchCountSVG(),
    // 27-28: Код (Две переменные)
    genTask10_TwoVarsCode(), genTask10_TwoVarsCode(),
    // 29-30: Схема (Две переменные)
    genTask11_TwoVarsSVG(), genTask11_TwoVarsSVG(),
    
    // Добор для объема
    genTask8_BranchCountCode(), genTask9_BranchCountSVG(),
    genTask10_TwoVarsCode(), genTask11_TwoVarsSVG()
  ];

  return [...baseTasks, ...complexTasks];
}

// ==========================================
// ДВИЖОК
// ==========================================
const state = {
  tasks: [], currentIndex: 0, score: 0,
  answered: false, selection: null,
  sortTarget: [], dndSlots: {}
};

const el = {
  progressText: document.getElementById('taskProgressText'),
  scoreText: document.getElementById('scoreText'),
  progressFill: document.getElementById('progressFill'),
  instruction: document.getElementById('instruction'),
  svgContainer: document.getElementById('svgContainer'),
  interactiveArea: document.getElementById('interactiveArea'),
  feedback: document.getElementById('feedback'),
  checkBtn: document.getElementById('checkBtn'),
  nextBtn: document.getElementById('nextBtn'),
  taskCard: document.querySelector('.task-card'),
  resultScreen: document.getElementById('resultScreen'),
  resultText: document.getElementById('resultText')
};

function init() { state.tasks = buildTasks(); renderTask(); }

function renderTask() {
  const task = state.tasks[state.currentIndex];
  state.answered = false; state.selection = null; state.sortTarget = []; state.dndSlots = {};

  el.progressText.textContent = `Задание ${state.currentIndex + 1} из ${state.tasks.length}`;
  el.scoreText.textContent = `Баллов: ${state.score}`;
  el.progressFill.style.width = `${(state.currentIndex / state.tasks.length) * 100}%`;
  
  el.instruction.innerHTML = task.title;
  el.feedback.className = 'feedback'; el.feedback.innerHTML = '';
  el.checkBtn.hidden = false; el.nextBtn.hidden = true;

  if (task.svg) {
    el.svgContainer.hidden = false; el.svgContainer.innerHTML = task.svg;
  } else {
    el.svgContainer.hidden = true;
  }

  el.interactiveArea.innerHTML = '';
  
  if (task.code) {
    const codeDiv = document.createElement('div');
    codeDiv.className = 'code-block';
    codeDiv.innerHTML = task.code.replace(/\n/g, '<br>').replace(/ /g, '&nbsp;');
    el.interactiveArea.appendChild(codeDiv);
  }

  if (task.type === 'sort_infinite') renderSortInfinite(task);
  else if (task.type === 'dnd_builder_loop') renderDnDBuilderLoop(task);
  else if (task.type === 'input') {
    const group = document.createElement('div');
    group.className = 'input-group';
    group.innerHTML = `<input type="text" id="ansInput" placeholder="Введите число..." autocomplete="off">`;
    el.interactiveArea.appendChild(group);
    state.selection = group.querySelector('#ansInput');
    setTimeout(() => state.selection.focus(), 100);
  }
}

function renderSortInfinite(task) {
  const container = document.createElement('div'); container.className = 'sort-container';
  const poolCol = document.createElement('div'); poolCol.className = 'sort-column';
  poolCol.innerHTML = `<div class="sort-column-header">Блоки (кликните)</div>`;
  const poolList = document.createElement('div'); poolList.id = 'sortPool'; poolCol.appendChild(poolList);

  const targetCol = document.createElement('div'); targetCol.className = 'sort-column'; targetCol.style.borderColor = 'var(--primary)';
  targetCol.innerHTML = `<div class="sort-column-header">Ваш алгоритм</div>`;
  const targetList = document.createElement('div'); targetList.id = 'sortTarget'; targetCol.appendChild(targetList);

  container.appendChild(poolCol); container.appendChild(targetCol); el.interactiveArea.appendChild(container);
  updateSortInfiniteLists(task);
}

function updateSortInfiniteLists(task) {
  const poolList = document.getElementById('sortPool'); const targetList = document.getElementById('sortTarget');
  if (!poolList || !targetList) return;
  poolList.innerHTML = ''; targetList.innerHTML = '';

  task.pool.forEach((item) => {
    const div = document.createElement('div'); div.className = 'sort-item'; div.textContent = item;
    div.onclick = () => { if (state.answered) return; state.sortTarget.push(item); updateSortInfiniteLists(task); };
    poolList.appendChild(div);
  });

  state.sortTarget.forEach((item, idx) => {
    const div = document.createElement('div'); div.className = 'sort-item in-target'; div.textContent = item;
    div.onclick = () => { if (state.answered) return; state.sortTarget.splice(idx, 1); updateSortInfiniteLists(task); };
    targetList.appendChild(div);
  });
}

function renderDnDBuilderLoop(task) {
  const container = document.createElement('div'); container.className = 'dnd-container';
  const palette = document.createElement('div'); palette.className = 'dnd-palette';
  palette.innerHTML = '<div class="sort-column-header" style="margin-bottom:8px;">Блоки</div>';

  task.palette.forEach((item) => {
    const block = document.createElement('div'); block.className = 'dnd-block'; block.innerHTML = getBlockSVG(item.type, item.text); block.draggable = true;
    block.addEventListener('dragstart', (e) => { e.dataTransfer.setData('application/json', JSON.stringify(item)); });
    palette.appendChild(block);
  });

  const canvas = document.createElement('div'); canvas.className = 'flowchart-builder-loop';
  
  canvas.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 500 480" style="position: absolute; top: 0; left: 0; z-index: 1;">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="black" />
        </marker>
      </defs>
      <line x1="220" y1="60" x2="220" y2="80" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="220" y1="120" x2="220" y2="140" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="220" y1="180" x2="220" y2="220" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="280" y1="160" x2="380" y2="160" stroke="black" stroke-width="2"/>
      <line x1="380" y1="160" x2="380" y2="220" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>
      
      <line x1="220" y1="260" x2="220" y2="280" stroke="black" stroke-width="2"/>
      <line x1="220" y1="280" x2="100" y2="280" stroke="black" stroke-width="2"/>
      <line x1="100" y1="280" x2="100" y2="160" stroke="black" stroke-width="2"/>
      <line x1="100" y1="160" x2="160" y2="160" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>

      <line x1="380" y1="260" x2="380" y2="300" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>
      <line x1="380" y1="340" x2="380" y2="380" stroke="black" stroke-width="2" marker-end="url(#arrow)"/>
    </svg>
    <div class="dnd-slot slot-1" data-slot="1">1</div>
    <div class="dnd-slot slot-2" data-slot="2">2</div>
    <div class="dnd-slot slot-3" data-slot="3">3</div>
    <div class="dnd-slot slot-4" data-slot="4">4</div>
    <div class="dnd-slot slot-5" data-slot="5">5</div>
    <div class="dnd-slot slot-6" data-slot="6">6</div>
    <div class="dnd-slot slot-7" data-slot="7">7</div>
  `;

  canvas.querySelectorAll('.dnd-slot').forEach(slotEl => {
    const slotId = slotEl.dataset.slot;
    slotEl.addEventListener('dragover', (e) => { e.preventDefault(); if (!state.answered) slotEl.classList.add('drag-over'); });
    slotEl.addEventListener('dragleave', () => { slotEl.classList.remove('drag-over'); });
    slotEl.addEventListener('drop', (e) => {
      e.preventDefault(); slotEl.classList.remove('drag-over');
      const dataStr = e.dataTransfer.getData('application/json');
      if (dataStr) {
        const item = JSON.parse(dataStr);
        state.dndSlots[slotId] = item.text;
        slotEl.innerHTML = getBlockSVG(item.type, item.text);
        slotEl.classList.add('filled');
      }
    });
    slotEl.addEventListener('click', () => {
      if (state.answered) return;
      if (state.dndSlots[slotId]) {
        delete state.dndSlots[slotId];
        slotEl.innerHTML = slotId;
        slotEl.classList.remove('filled');
      }
    });
  });

  container.appendChild(palette); container.appendChild(canvas); el.interactiveArea.appendChild(container);
}

function checkAnswer() {
  if (state.answered) return;
  const task = state.tasks[state.currentIndex];
  let isCorrect = false;

  if (task.type === 'sort_infinite') {
    if (state.sortTarget.length === 0) return;
    isCorrect = (state.sortTarget.join('|') === task.correct.join('|'));
    if (!isCorrect) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = `❌ Неверный порядок. Правильно: <br><b>${task.correct.join(' → ')}</b><br><br><b>Объяснение:</b> ${task.explanation}`;
    }
  }
  else if (task.type === 'dnd_builder_loop') {
    let allFilled = true, allCorrect = true;
    Object.keys(task.correctSlots).forEach(slotId => {
      if (!state.dndSlots[slotId]) allFilled = false;
      else if (state.dndSlots[slotId] !== task.correctSlots[slotId]) allCorrect = false;
    });
    if (!allFilled) {
      el.feedback.className = 'feedback error'; el.feedback.innerHTML = 'Заполните все ячейки!'; return;
    }
    isCorrect = allCorrect;
    if (!isCorrect) { 
      el.feedback.className = 'feedback error'; 
      el.feedback.innerHTML = `❌ Схема собрана неверно.<br><br><b>Объяснение:</b> ${task.explanation}`; 
    }
  }
  else if (task.type === 'input') {
    const val = state.selection.value.trim();
    if (!val) return;
    isCorrect = (val === task.answer);
    if (isCorrect) state.selection.style.borderColor = 'var(--green)';
    else {
      state.selection.style.borderColor = 'var(--red)';
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = `❌ Неверно. Правильный ответ: <b>${task.answer}</b><br><br><b>Объяснение:</b><br>${task.explanation}`;
    }
  }

  state.answered = true; el.checkBtn.hidden = true; el.nextBtn.hidden = false;
  if (isCorrect) {
    state.score++; el.scoreText.textContent = `Баллов: ${state.score}`;
    el.feedback.className = 'feedback success'; el.feedback.innerHTML = '✅ Верно!';
  }
}

function nextTask() {
  if (!state.answered) return;
  state.currentIndex++;
  if (state.currentIndex >= state.tasks.length) {
    el.progressFill.style.width = '100%'; el.taskCard.hidden = true;
    document.querySelector('.quiz-header').hidden = true;
    el.resultScreen.hidden = false;
    el.resultText.innerHTML = `Вы набрали <b>${state.score} из ${state.tasks.length}</b> баллов!`;
  } else {
    renderTask(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

init();