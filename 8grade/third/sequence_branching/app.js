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
    <svg width="350" height="450" viewBox="0 0 350 450">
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
// ГЕНЕРАТОРЫ ЗАДАНИЙ
// ==========================================

// 1-2: Сортировка (Клик)
function genTask1_SortSequence() {
  const a = randInt(1, 9);
  const b = randInt(1, 9);
  const c = randInt(2, 5);
  
  const act1 = `x + ${a}`;
  const act2 = `x - ${b}`;
  const act3 = `x * ${c}`;
  
  return {
    type: 'sort',
    title: 'Посмотрите на блок-схему "Следование". Соберите такую же цепочку в правой колонке в правильном порядке (сверху вниз).',
    svg: getSVGContent([
      getShape('startend', 'начало', 115, 20),
      getShape('io', 'ввод x', 115, 80),
      getShape('process', act1, 115, 140),
      getShape('process', act2, 115, 200),
      getShape('process', act3, 115, 260),
      getShape('io', 'вывод x', 115, 320),
      getShape('startend', 'конец', 115, 380)
    ], [
      getLine(175, 60, 175, 80), getLine(175, 120, 175, 140),
      getLine(175, 180, 175, 200), getLine(175, 240, 175, 260),
      getLine(175, 300, 175, 320), getLine(175, 360, 175, 380)
    ]),
    items: shuffle(['ввод x', act1, act2, act3, 'вывод x']),
    correct: ['ввод x', act1, act2, act3, 'вывод x']
  };
}

function genTask2_SortBranching() {
  const condVal = randInt(2, 9);
  const cond = `x > ${condVal}?`;
  const yesAct = `x * ${randInt(2, 4)}`;
  const noAct = `x + ${randInt(1, 5)}`;
  
  return {
    type: 'sort',
    title: 'Посмотрите на блок-схему "Ветвление". Соберите цепочку в правой колонке (сначала верхние блоки, затем левая ветка "Да", затем правая "Нет").',
    svg: getSVGContent([
      getShape('startend', 'начало', 115, 20),
      getShape('io', 'ввод x', 115, 80),
      getShape('condition', cond, 115, 140, 120, 80),
      getShape('process', yesAct, 20, 250),
      getShape('process', noAct, 210, 250),
      getShape('io', 'вывод x', 115, 330),
      getShape('startend', 'конец', 115, 390)
    ], [
      getLine(175, 60, 175, 80), getLine(175, 120, 175, 140),
      getLine(115, 180, 80, 180, 'Да'), getLine(80, 180, 80, 250),
      getLine(235, 180, 270, 180, 'Нет'), getLine(270, 180, 270, 250),
      getLine(80, 290, 80, 310), getLine(80, 310, 175, 310),
      getLine(270, 290, 270, 310), getLine(270, 310, 175, 310),
      getLine(175, 310, 175, 330), getLine(175, 370, 175, 390)
    ]),
    items: shuffle(['ввод x', cond, yesAct, noAct, 'вывод x']),
    correct: ['ввод x', cond, yesAct, noAct, 'вывод x']
  };
}

// 3-4: Таблица
function genTask3_TableCondition() {
  const condVal = randInt(2, 8);
  const yesAct = `x * ${randInt(2, 4)}`;
  const noAct = `x + ${randInt(1, 5)}`;
  
  const xVals = [];
  for (let i = 0; i < 4; i++) xVals.push(randInt(condVal + 1, 15));
  for (let i = 0; i < 3; i++) xVals.push(randInt(1, condVal));
  shuffle(xVals);
  
  const tableData = xVals.map(x => ({
    x: x,
    correct: (x > condVal) ? yesAct : noAct
  }));
  
  return {
    type: 'table_input',
    title: 'На схеме изображено ветвление. Для каждого числа из таблицы определите, какое действие будет выполнено.',
    svg: getSVGContent([
      getShape('startend', 'начало', 115, 20),
      getShape('io', 'ввод x', 115, 80),
      getShape('condition', `x > ${condVal}?`, 115, 140, 120, 80),
      getShape('process', yesAct, 20, 250),
      getShape('process', noAct, 210, 250),
      getShape('io', 'вывод x', 115, 330),
      getShape('startend', 'конец', 115, 390)
    ], [
      getLine(175, 60, 175, 80), getLine(175, 120, 175, 140),
      getLine(115, 180, 80, 180, 'Да'), getLine(80, 180, 80, 250),
      getLine(235, 180, 270, 180, 'Нет'), getLine(270, 180, 270, 250),
      getLine(80, 290, 80, 310), getLine(80, 310, 175, 310),
      getLine(270, 290, 270, 310), getLine(270, 310, 175, 310),
      getLine(175, 310, 175, 330), getLine(175, 370, 175, 390)
    ]),
    options: [yesAct, noAct],
    data: tableData
  };
}

// 5-9: DND Builder
function genTask5_BuilderDnD() {
  const condVal = randInt(2, 9);
  const act1 = `x + ${randInt(1, 5)}`;
  const act2 = `x - ${randInt(1, 5)}`;
  
  return {
    type: 'dnd_builder',
    title: 'Постройте блок-схему для алгоритма. Перетащите блоки из левой колонки в пустые ячейки на поле.',
    code: `нач\n    ввод x\n    если x > ${condVal}\n        то ${act1}\n        иначе ${act2}\n    все\n    вывод x\nкон`,
    palette: shuffle([
      { type: 'startend', text: 'начало' },
      { type: 'io', text: 'ввод x' },
      { type: 'condition', text: `x > ${condVal}` },
      { type: 'process', text: act1 },
      { type: 'process', text: act2 },
      { type: 'io', text: 'вывод x' },
      { type: 'startend', text: 'конец' }
    ]),
    correctSlots: {
      1: 'начало',
      2: 'ввод x',
      3: `x > ${condVal}`,
      4: act1,
      5: act2,
      6: 'вывод x',
      7: 'конец'
    }
  };
}

// 10+: Расчеты
function genTask6_CalcSequence() {
  const x = randInt(1, 10);
  const a = randInt(1, 10);
  const b = randInt(1, 10);
  
  const step1 = x + a;
  const step2 = step1 - b;
  const step3 = step2 * step2;
  
  return {
    type: 'input',
    title: `Какой будет результат работы этого алгоритма, если ввести в него число <b>${x}</b>?`,
    svg: getSVGContent([
      getShape('startend', 'начало', 115, 20),
      getShape('io', 'ввод x', 115, 80),
      getShape('process', `x + ${a}`, 115, 140),
      getShape('process', `x - ${b}`, 115, 200),
      getShape('process', 'x ^ 2', 115, 260),
      getShape('io', 'вывод x', 115, 320),
      getShape('startend', 'конец', 115, 380)
    ], [
      getLine(175, 60, 175, 80), getLine(175, 120, 175, 140),
      getLine(175, 180, 175, 200), getLine(175, 240, 175, 260),
      getLine(175, 300, 175, 320), getLine(175, 360, 175, 380)
    ]),
    answer: String(step3)
  };
}

function genTask7_CalcBranching() {
  const condVal = randInt(2, 10);
  const x = randInt(1, 15);
  const a = randInt(2, 5);
  const b = randInt(1, 10);
  
  const isYes = x > condVal;
  const ans = isYes ? x * a : x - b;
  
  return {
    type: 'input',
    title: `Какой будет результат работы этого алгоритма, если ввести в него число <b>${x}</b>?`,
    code: `нач\n    если x > ${condVal}\n        то x * ${a}\n        иначе x - ${b}\n    все\n    вывод x\nкон`,
    answer: String(ans)
  };
}

function genTask8_LogicEval() {
  const x = randInt(-10, 10);
  const y = randInt(-10, 10);
  const condA = randInt(-5, 5);
  const condB = randInt(-5, 5);
  const isOr = Math.random() > 0.5;
  
  const isYes = isOr ? (x > condA || y > condB) : (x > condA && y > condB);
  const ans = isYes ? 'Да' : 'Нет';
  
  return {
    type: 'input',
    title: `Какой будет результат работы этого алгоритма, если ввести числа <b>x = ${x}, y = ${y}</b>?`,
    code: `нач\n    если x > ${condA} ${isOr ? 'или' : 'и'} y > ${condB}\n        то напиши "Да"\n        иначе напиши "Нет"\n    все\nкон`,
    answer: ans
  };
}

function genTask9_CountOutputs() {
  const condA = randInt(-5, 5);
  const condB = randInt(-5, 5);
  const isOr = Math.random() > 0.5;
  const op = isOr ? 'или' : 'и';
  
  const runs = randInt(3, 4);
  let yesCount = 0;
  let runsText = '';
  
  for (let i = 0; i < runs; i++) {
    const x = randInt(-10, 10);
    const y = randInt(-10, 10);
    const isYes = isOr ? (x > condA || y > condB) : (x > condA && y > condB);
    if (isYes) yesCount++;
    runsText += `${i+1}) x=${x}, y=${y}<br>`;
  }
  
  return {
    type: 'input',
    title: `Сколько раз эта программа напишет "Да", если её запустить ${runs} раза со следующими входными данными:<br>${runsText}`,
    code: `нач\n    если x > ${condA} ${op} y > ${condB}\n        то напиши "Да"\n        иначе напиши "Нет"\n    все\nкон`,
    answer: String(yesCount)
  };
}

// ==========================================
// СБОРКА ВСЕХ ЗАДАНИЙ
// ==========================================
function buildTasks() {
  return [
    genTask1_SortSequence(),               // 1
    genTask2_SortBranching(),              // 2
    genTask3_TableCondition(),             // 3
    genTask3_TableCondition(),             // 4
    genTask5_BuilderDnD(),                 // 5
    genTask5_BuilderDnD(),                 // 6
    genTask5_BuilderDnD(),                 // 7
    genTask5_BuilderDnD(),                 // 8
    genTask5_BuilderDnD(),                 // 9
    genTask6_CalcSequence(),               // 10
    genTask6_CalcSequence(),               // 11
    genTask7_CalcBranching(),              // 12
    genTask7_CalcBranching(),              // 13
    genTask7_CalcBranching(),              // 14
    genTask8_LogicEval(),                  // 15
    genTask8_LogicEval(),                  // 16
    genTask8_LogicEval(),                  // 17
    genTask8_LogicEval(),                  // 18
    genTask8_LogicEval(),                  // 19
    genTask8_LogicEval(),                  // 20
    genTask9_CountOutputs(),               // 21
    genTask9_CountOutputs(),               // 22
    genTask9_CountOutputs(),               // 23
    genTask9_CountOutputs(),               // 24
    genTask9_CountOutputs(),               // 25
    genTask9_CountOutputs(),               // 26
    genTask9_CountOutputs(),               // 27
    genTask9_CountOutputs()                // 28
  ];
}

// ==========================================
// ДВИЖОК
// ==========================================
const state = {
  tasks: [],
  currentIndex: 0,
  score: 0,
  answered: false,
  selection: null,
  sortTarget: [],
  sortPool: [],
  dndSlots: {}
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

function init() {
  state.tasks = buildTasks();
  renderTask();
}

function renderTask() {
  const task = state.tasks[state.currentIndex];
  state.answered = false;
  state.selection = null;
  state.sortTarget = [];
  state.sortPool = [...task.items || []];
  state.dndSlots = {};

  el.progressText.textContent = `Задание ${state.currentIndex + 1} из ${state.tasks.length}`;
  el.scoreText.textContent = `Баллов: ${state.score}`;
  el.progressFill.style.width = `${(state.currentIndex / state.tasks.length) * 100}%`;
  
  el.instruction.innerHTML = task.title;
  el.feedback.className = 'feedback';
  el.feedback.innerHTML = '';
  el.checkBtn.hidden = false;
  el.nextBtn.hidden = true;

  if (task.svg) {
    el.svgContainer.hidden = false;
    el.svgContainer.innerHTML = task.svg;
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

  if (task.type === 'table_input') {
    const table = document.createElement('table');
    table.className = 'task-table';
    let html = '<tr><th>Входное число x</th><th>Какое действие выполнится?</th></tr>';
    task.data.forEach((row, idx) => {
      let optionsHtml = task.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
      html += `<tr>
        <td><b>${row.x}</b></td>
        <td><select data-idx="${idx}"><option value="">-- Выберите --</option>${optionsHtml}</select></td>
      </tr>`;
    });
    table.innerHTML = html;
    el.interactiveArea.appendChild(table);
  }
  else if (task.type === 'dnd_builder') {
    renderDnDBuilder(task);
  }
  else if (task.type === 'input') {
    const group = document.createElement('div');
    group.className = 'input-group';
    group.innerHTML = `<input type="text" id="ansInput" placeholder="Введите ответ..." autocomplete="off">`;
    el.interactiveArea.appendChild(group);
    state.selection = group.querySelector('#ansInput');
    setTimeout(() => state.selection.focus(), 100);
  }
  else if (task.type === 'sort') {
    renderSortUI();
  }
}

// --- РЕНДЕР DRAG AND DROP ---
function renderDnDBuilder(task) {
  const container = document.createElement('div');
  container.className = 'dnd-container';

  // Палитра
  const palette = document.createElement('div');
  palette.className = 'dnd-palette';
  palette.innerHTML = '<div class="sort-column-header" style="margin-bottom:8px;">Доступные блоки</div>';

  task.palette.forEach((item, idx) => {
    const block = document.createElement('div');
    block.className = 'dnd-block';
    block.innerHTML = getBlockSVG(item.type, item.text);
    block.draggable = true;
    
    block.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('application/json', JSON.stringify(item));
      e.dataTransfer.effectAllowed = 'copy';
    });
    
    palette.appendChild(block);
  });

  // Холст (со слотами)
  const canvas = document.createElement('div');
  canvas.className = 'flowchart-builder';
  
  // Создаем HTML-структуру для схемы ветвления
  canvas.innerHTML = `
    <div class="flowchart-slot" data-slot="1">1</div>
    <div class="arrow-down"><span>↓</span></div>
    <div class="flowchart-slot" data-slot="2">2</div>
    <div class="arrow-down"><span>↓</span></div>
    <div class="flowchart-slot" data-slot="3">3</div>
    
    <div class="branching-row">
      <div class="branch-side">
        <div class="arrow-down">Да <span>↓</span></div>
        <div class="flowchart-slot" data-slot="4">4</div>
      </div>
      <div class="branch-side">
        <div class="arrow-down">Нет <span>↓</span></div>
        <div class="flowchart-slot" data-slot="5">5</div>
      </div>
    </div>
    
    <div class="arrow-down" style="margin-top:10px;"><span>↓</span></div>
    <div class="flowchart-slot" data-slot="6">6</div>
    <div class="arrow-down"><span>↓</span></div>
    <div class="flowchart-slot" data-slot="7">7</div>
  `;

  // Обработчики для слотов
  canvas.querySelectorAll('.flowchart-slot').forEach(slotEl => {
    const slotId = slotEl.dataset.slot;

    slotEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (!state.answered) slotEl.classList.add('drag-over');
    });

    slotEl.addEventListener('dragleave', () => {
      slotEl.classList.remove('drag-over');
    });

    slotEl.addEventListener('drop', (e) => {
      e.preventDefault();
      slotEl.classList.remove('drag-over');
      
      const dataStr = e.dataTransfer.getData('application/json');
      if (dataStr) {
        const item = JSON.parse(dataStr);
        state.dndSlots[slotId] = item.text;
        
        slotEl.innerHTML = getBlockSVG(item.type, item.text);
        slotEl.classList.add('filled');
      }
    });

    // Удаление блока по клику
    slotEl.addEventListener('click', () => {
      if (state.answered) return;
      if (state.dndSlots[slotId]) {
        delete state.dndSlots[slotId];
        slotEl.innerHTML = slotId;
        slotEl.classList.remove('filled');
      }
    });
  });

  container.appendChild(palette);
  container.appendChild(canvas);
  el.interactiveArea.appendChild(container);
}

// --- РЕНДЕР СОРТИРОВКИ (Клик) ---
function renderSortUI() {
  const container = document.createElement('div');
  container.className = 'sort-container';

  const poolCol = document.createElement('div');
  poolCol.className = 'sort-column';
  poolCol.innerHTML = `<div class="sort-column-header">Доступные действия</div>`;
  const poolList = document.createElement('div');
  poolList.id = 'sortPool';
  poolList.style.display = 'flex';
  poolList.style.flexDirection = 'column';
  poolList.style.gap = '8px';
  poolCol.appendChild(poolList);

  const targetCol = document.createElement('div');
  targetCol.className = 'sort-column';
  targetCol.style.borderColor = 'var(--primary)';
  targetCol.innerHTML = `<div class="sort-column-header">Ваша последовательность</div>`;
  const targetList = document.createElement('div');
  targetList.id = 'sortTarget';
  targetList.style.display = 'flex';
  targetList.style.flexDirection = 'column';
  targetList.style.gap = '8px';
  targetCol.appendChild(targetList);

  container.appendChild(poolCol);
  container.appendChild(targetCol);
  el.interactiveArea.appendChild(container);

  updateSortLists();
}

function updateSortLists() {
  const poolList = document.getElementById('sortPool');
  const targetList = document.getElementById('sortTarget');
  if (!poolList || !targetList) return;

  poolList.innerHTML = '';
  targetList.innerHTML = '';

  state.sortPool.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'sort-item';
    div.textContent = item;
    div.onclick = () => {
      if (state.answered) return;
      state.sortPool.splice(idx, 1);
      state.sortTarget.push(item);
      updateSortLists();
    };
    poolList.appendChild(div);
  });

  state.sortTarget.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'sort-item in-target';
    div.textContent = item;
    div.onclick = () => {
      if (state.answered) return;
      state.sortTarget.splice(idx, 1);
      state.sortPool.push(item);
      updateSortLists();
    };
    targetList.appendChild(div);
  });
}

// ==========================================
// ПРОВЕРКА ОТВЕТОВ
// ==========================================
function checkAnswer() {
  if (state.answered) return;
  const task = state.tasks[state.currentIndex];
  let isCorrect = false;

  if (task.type === 'table_input') {
    const selects = el.interactiveArea.querySelectorAll('select');
    let allFilled = true;
    let allCorrect = true;
    
    selects.forEach((sel, idx) => {
      if (!sel.value) allFilled = false;
      
      const expected = task.data[idx].correct;
      if (sel.value !== expected) {
        allCorrect = false;
        sel.classList.add('wrong');
      } else {
        sel.classList.add('ok');
      }
      sel.disabled = true;
    });

    if (!allFilled) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = 'Выберите действие для каждого числа!';
      selects.forEach(sel => {
        sel.disabled = false;
        sel.classList.remove('ok', 'wrong');
      });
      return;
    }
    isCorrect = allCorrect;
  }
  else if (task.type === 'dnd_builder') {
    // Проверяем все слоты
    let allFilled = true;
    let allCorrect = true;

    Object.keys(task.correctSlots).forEach(slotId => {
      if (!state.dndSlots[slotId]) {
        allFilled = false;
      } else if (state.dndSlots[slotId] !== task.correctSlots[slotId]) {
        allCorrect = false;
      }
    });

    if (!allFilled) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = 'Заполните все пустые ячейки на схеме!';
      return;
    }
    isCorrect = allCorrect;

    if (!isCorrect) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = `❌ Схема собрана неверно. Проверьте, правильно ли распределены действия по веткам «Да» и «Нет».`;
    }
  }
  else if (task.type === 'input') {
    const val = state.selection.value.trim().toLowerCase();
    if (!val) return;
    isCorrect = (val === String(task.answer).toLowerCase());
    if (isCorrect) state.selection.style.borderColor = 'var(--green)';
    else {
      state.selection.style.borderColor = 'var(--red)';
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = `❌ Неверно. Правильный ответ: <b>${task.answer}</b>`;
    }
  }
  else if (task.type === 'sort') {
    const userArr = state.sortTarget.join('|');
    const corrArr = task.correct.join('|');
    isCorrect = (userArr === corrArr);
    
    document.querySelectorAll('.sort-item.in-target').forEach(el => {
      if (isCorrect) el.classList.add('ok');
      else el.classList.add('wrong');
    });

    if (!isCorrect) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = `❌ Неверный порядок. Правильная последовательность: <br><b>${task.correct.join(' → ')}</b>`;
    }
  }

  state.answered = true;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;

  if (isCorrect) {
    state.score++;
    el.scoreText.textContent = `Баллов: ${state.score}`;
    el.feedback.className = 'feedback success';
    el.feedback.innerHTML = '✅ Верно! Отличная работа.';
  } else if (task.type !== 'input' && task.type !== 'sort' && task.type !== 'table_input' && task.type !== 'dnd_builder') {
    el.feedback.className = 'feedback error';
    el.feedback.innerHTML = '❌ Неверно.';
  }
}

function nextTask() {
  if (!state.answered) return;
  state.currentIndex++;
  
  if (state.currentIndex >= state.tasks.length) {
    el.progressFill.style.width = '100%';
    el.taskCard.hidden = true;
    document.querySelector('.quiz-header').hidden = true;
    el.resultScreen.hidden = false;
    el.resultText.innerHTML = `Вы набрали <b>${state.score} из ${state.tasks.length}</b> баллов!`;
  } else {
    renderTask();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

init();