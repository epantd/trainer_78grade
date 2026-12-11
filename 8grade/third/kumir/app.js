'use strict';

const CELL_SIZE = 40;
const GRID_ROWS = 10;
const GRID_COLS = 10;

const COLOR_BG = '#2e8b57'; 
const COLOR_EDIT_BG = '#add8e6'; 
const COLOR_WALL = '#d4d400'; 
const COLOR_PAINT = '#9370db'; 
const COLOR_ROBOT = '#ffffff'; 

let robot = { x: 5, y: 5 }; 
let initialRobot = { x: 5, y: 5 };
let paintedCells = new Set(); 
let walls = new Set(); 

let isExecuting = false;
let executionInterval = null;
let isEditMode = false;

// ==========================================
// БАНК ЗАДАНИЙ (С КАРТИНКАМИ)
// ==========================================
const taskBank = [
  {
    desc: "Напишите программу, чтобы закрасить все клетки слева от вертикальной стены.",
    walls: [[5,2,'left'],[5,3,'left'],[5,4,'left'],[5,5,'left'],[5,6,'left']],
    start: { x: 4, y: 2 },
    target: ["4,2", "4,3", "4,4", "4,5", "4,6"]
  },
  {
    desc: "Напишите программу, чтобы закрасить все клетки над горизонтальной стеной.",
    walls: [[2,5,'top'],[3,5,'top'],[4,5,'top'],[5,5,'top'],[6,5,'top']],
    start: { x: 2, y: 4 },
    target: ["2,4", "3,4", "4,4", "5,4", "6,4"]
  },
  {
    desc: "Напишите программу, чтобы закрасить клетки внутри угла (слева и сверху).",
    walls: [[4,2,'left'],[4,3,'left'],[4,4,'left'],[4,5,'left'], [2,2,'top'],[3,2,'top'],[4,2,'top']],
    start: { x: 3, y: 4 },
    target: ["3,4", "3,3", "3,2", "2,1", "3,1"]
  },
  {
    desc: "Напишите программу, чтобы закрасить клетки слева от стены с проходом.",
    walls: [[5,1,'left'],[5,2,'left'],[5,3,'left'], [5,5,'left'],[5,6,'left'],[5,7,'left']],
    start: { x: 4, y: 1 },
    target: ["4,1", "4,2", "4,3", "4,5", "4,6", "4,7"]
  },
  {
    desc: "Напишите программу, чтобы закрасить клетки слева и сверху от перевернутой Т.",
    walls: [[5,3,'left'],[5,4,'left'],[5,5,'left'],[5,6,'left'],[5,7,'left'],[5,8,'left'], [5,3,'top'],[6,3,'top'],[7,3,'top'],[8,3,'top']],
    start: { x: 4, y: 8 },
    target: ["4,8", "4,7", "4,6", "4,5", "4,4", "4,3", "5,2", "6,2", "7,2", "8,2"]
  },
  {
    desc: "Напишите программу, чтобы закрасить клетки справа и сверху от Т-образной стены.",
    walls: [[5,3,'left'],[5,4,'left'],[5,5,'left'],[5,6,'left'],[5,7,'left'], [2,3,'top'],[3,3,'top'],[4,3,'top'],[5,3,'top']],
    start: { x: 2, y: 2 },
    target: ["6,3", "6,4", "6,5", "6,6", "6,7", "2,2", "3,2", "4,2"]
  },
  {
    desc: "Напишите программу, чтобы закрасить клетки слева и сверху от Т-образной стены.",
    walls: [[5,3,'left'],[5,4,'left'],[5,5,'left'],[5,6,'left'], [2,3,'top'],[3,3,'top'],[4,3,'top'],[5,3,'top']],
    start: { x: 2, y: 2 },
    target: ["4,3", "4,4", "4,5", "4,6", "2,2", "3,2"]
  },
  {
    desc: "Напишите программу, чтобы закрасить клетки справа и слева от стены с двумя проходами.",
    walls: [[5,1,'left'],[5,2,'left'],[5,3,'left'], [5,5,'left'],[5,6,'left'],[5,7,'left']],
    start: { x: 4, y: 1 },
    target: ["4,1", "4,2", "4,3", "6,1", "6,2", "6,3", "4,5", "4,6", "4,7", "6,5", "6,6", "6,7"]
  },
  {
    desc: "Напишите программу, чтобы закрасить внутреннюю часть П-образной стены.",
    walls: [[3,3,'left'],[3,4,'left'],[3,5,'left'],[3,6,'left'], [7,3,'right'],[7,4,'right'],[7,5,'right'],[7,6,'right'], [3,7,'top'],[4,7,'top'],[5,7,'top'],[6,7,'top'],[7,7,'top']],
    start: { x: 4, y: 3 },
    target: ["4,3", "5,3", "6,3", "4,4", "5,4", "6,4", "4,5", "5,5", "6,5", "4,6", "5,6", "6,6"]
  },
  {
    desc: "Напишите программу, чтобы закрасить все клетки под лесенкой.",
    walls: [[2,2,'top'],[3,2,'top'],[3,3,'top'],[4,3,'top'],[4,4,'top'],[5,4,'top']],
    start: { x: 2, y: 1 },
    target: ["2,1", "3,1", "3,2", "4,2", "4,3", "5,3"]
  }
];

let currentTasks = [];
let taskIndex = 0;

// --- ИНИЦИАЛИЗАЦИЯ ---
function init() {
  currentTasks = taskBank; 
  loadTask(0);
  setupAutoIndent();
  
  document.addEventListener('click', (e) => {
    document.getElementById('robotMenu').classList.remove('active');
    document.getElementById('programMenu').classList.remove('active');
  });
}

function loadTask(index) {
  taskIndex = index;
  const task = currentTasks[index];
  
  document.getElementById('taskTitle').textContent = `Задание ${index + 1} из 10`;
  document.getElementById('taskDescription').textContent = task.desc;
  document.getElementById('progressText').textContent = `Задание ${index + 1} из 10`;
  document.getElementById('btnNextTask').style.display = 'none';
  
  drawTargetPreview(task);

  walls.clear();
  paintedCells.clear();
  initialRobot = { x: 5, y: 5 }; 
  robot = { x: initialRobot.x, y: initialRobot.y };
  
  for (let i = 0; i < GRID_COLS; i++) { toggleWall(i, 0, 'top', true); toggleWall(i, GRID_ROWS - 1, 'bottom', true); }
  for (let i = 0; i < GRID_ROWS; i++) { toggleWall(0, i, 'left', true); toggleWall(GRID_COLS - 1, i, 'right', true); }

  // Полностью пустой редактор
  document.getElementById('codeArea').value = "";
  
  isEditMode = false;
  document.getElementById('btnEditMode').style.color = '#000';
  document.getElementById('btnEditMode').style.fontWeight = 'normal';
  document.getElementById('statusMessage').textContent = "Постройте обстановку по картинке и напишите код";
  document.getElementById('statusMessage').style.color = '#333';
  
  drawGrid();
}

// --- ОТРИСОВКА ПРЕВЬЮ ---
function drawTargetPreview(task) {
  const previewCanvas = document.getElementById('targetEnvCanvas');
  const pCtx = previewCanvas.getContext('2d');
  const pSize = 20; 
  
  pCtx.fillStyle = COLOR_BG;
  pCtx.fillRect(0, 0, previewCanvas.width, previewCanvas.height);

  pCtx.strokeStyle = '#1e5b37'; pCtx.lineWidth = 1;
  for (let i = 0; i <= GRID_COLS; i++) { pCtx.beginPath(); pCtx.moveTo(i * pSize, 0); pCtx.lineTo(i * pSize, GRID_ROWS * pSize); pCtx.stroke(); }
  for (let i = 0; i <= GRID_ROWS; i++) { pCtx.beginPath(); pCtx.moveTo(0, i * pSize); pCtx.lineTo(GRID_COLS * pSize, i * pSize); pCtx.stroke(); }

  pCtx.strokeStyle = COLOR_WALL; pCtx.lineWidth = 3;
  
  let tempWalls = new Set();
  const toggle = (x, y, dir) => {
    const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
    let oppX = x, oppY = y;
    if (dir === 'top') oppY--; if (dir === 'bottom') oppY++;
    if (dir === 'left') oppX--; if (dir === 'right') oppX++;
    tempWalls.add(`${x},${y},${dir}`); tempWalls.add(`${oppX},${oppY},${opposite[dir]}`);
  };
  for (let i = 0; i < GRID_COLS; i++) { toggle(i, 0, 'top'); toggle(i, GRID_ROWS-1, 'bottom'); }
  for (let i = 0; i < GRID_ROWS; i++) { toggle(0, i, 'left'); toggle(GRID_COLS-1, i, 'right'); }
  task.walls.forEach(w => toggle(w[0], w[1], w[2]));

  tempWalls.forEach(wall => {
    const [x, y, dir] = wall.split(',');
    const cx = parseInt(x), cy = parseInt(y);
    pCtx.beginPath();
    if (dir === 'top') { pCtx.moveTo(cx * pSize, cy * pSize); pCtx.lineTo((cx + 1) * pSize, cy * pSize); }
    if (dir === 'bottom') { pCtx.moveTo(cx * pSize, (cy + 1) * pSize); pCtx.lineTo((cx + 1) * pSize, (cy + 1) * pSize); }
    if (dir === 'left') { pCtx.moveTo(cx * pSize, cy * pSize); pCtx.lineTo(cx * pSize, (cy + 1) * pSize); }
    if (dir === 'right') { pCtx.moveTo((cx + 1) * pSize, cy * pSize); pCtx.lineTo((cx + 1) * pSize, (cy + 1) * pSize); }
    pCtx.stroke();
  });

  const rx = task.start.x * pSize + pSize / 2; const ry = task.start.y * pSize + pSize / 2;
  pCtx.fillStyle = COLOR_ROBOT; pCtx.strokeStyle = '#000'; pCtx.lineWidth = 1;
  pCtx.beginPath(); pCtx.moveTo(rx, ry - 5); pCtx.lineTo(rx + 5, ry); pCtx.lineTo(rx, ry + 5); pCtx.lineTo(rx - 5, ry); pCtx.closePath(); pCtx.fill(); pCtx.stroke();
}

// --- СТЕНЫ И МЕНЮ ---
function toggleWall(x, y, dir, forceAdd = false) {
  const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
  let oppX = x, oppY = y;
  if (dir === 'top') oppY--; if (dir === 'bottom') oppY++;
  if (dir === 'left') oppX--; if (dir === 'right') oppX++;
  const key1 = `${x},${y},${dir}`; const key2 = `${oppX},${oppY},${opposite[dir]}`;

  if (forceAdd) { walls.add(key1); walls.add(key2); } 
  else {
    if (walls.has(key1)) { walls.delete(key1); walls.delete(key2); } 
    else { walls.add(key1); walls.add(key2); }
  }
}

function toggleRobotMenu(e) { e.stopPropagation(); document.getElementById('robotMenu').classList.toggle('active'); document.getElementById('programMenu').classList.remove('active'); }
function toggleProgramMenu(e) { e.stopPropagation(); document.getElementById('programMenu').classList.toggle('active'); document.getElementById('robotMenu').classList.remove('active'); }
function toggleEditMode() { isEditMode = !isEditMode; document.getElementById('btnEditMode').style.color = isEditMode ? '#0000ff' : '#000'; document.getElementById('btnEditMode').style.fontWeight = isEditMode ? 'bold' : 'normal'; document.getElementById('statusMessage').textContent = isEditMode ? "Клик по краю - стена, клик в центр - робот" : "Готов к работе"; drawGrid(); }
function toggleExecutorWindow() { const win = document.getElementById('executorWindow'); win.style.display = win.style.display === 'none' ? 'flex' : 'none'; }

// --- РИСОВАНИЕ ---
const canvas = document.getElementById('robotCanvas');
const ctx = canvas.getContext('2d');

function drawGrid() {
  ctx.fillStyle = isEditMode ? COLOR_EDIT_BG : COLOR_BG;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#1e5b37'; ctx.lineWidth = 1;
  for (let i = 0; i <= GRID_COLS; i++) { ctx.beginPath(); ctx.moveTo(i * CELL_SIZE, 0); ctx.lineTo(i * CELL_SIZE, GRID_ROWS * CELL_SIZE); ctx.stroke(); }
  for (let i = 0; i <= GRID_ROWS; i++) { ctx.beginPath(); ctx.moveTo(0, i * CELL_SIZE); ctx.lineTo(GRID_COLS * CELL_SIZE, i * CELL_SIZE); ctx.stroke(); }
  
  ctx.fillStyle = '#333'; ctx.font = '12px Arial';
  for (let i = 0; i < GRID_COLS; i++) { ctx.fillText(i, i * CELL_SIZE + CELL_SIZE / 2 - 3, 15); }
  for (let i = 0; i < GRID_ROWS; i++) { ctx.fillText(i, 5, i * CELL_SIZE + CELL_SIZE / 2 + 4); }

  ctx.fillStyle = COLOR_PAINT;
  paintedCells.forEach(cell => { const [x, y] = cell.split(',').map(Number); ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE); });

  ctx.strokeStyle = COLOR_WALL; ctx.lineWidth = 4;
  walls.forEach(wall => {
    const [x, y, dir] = wall.split(','); const cx = parseInt(x), cy = parseInt(y);
    ctx.beginPath();
    if (dir === 'top') { ctx.moveTo(cx * CELL_SIZE, cy * CELL_SIZE); ctx.lineTo((cx + 1) * CELL_SIZE, cy * CELL_SIZE); }
    if (dir === 'bottom') { ctx.moveTo(cx * CELL_SIZE, (cy + 1) * CELL_SIZE); ctx.lineTo((cx + 1) * CELL_SIZE, (cy + 1) * CELL_SIZE); }
    if (dir === 'left') { ctx.moveTo(cx * CELL_SIZE, cy * CELL_SIZE); ctx.lineTo(cx * CELL_SIZE, (cy + 1) * CELL_SIZE); }
    if (dir === 'right') { ctx.moveTo((cx + 1) * CELL_SIZE, cy * CELL_SIZE); ctx.lineTo((cx + 1) * CELL_SIZE, (cy + 1) * CELL_SIZE); }
    ctx.stroke();
  });

  const rx = robot.x * CELL_SIZE + CELL_SIZE / 2; const ry = robot.y * CELL_SIZE + CELL_SIZE / 2;
  ctx.fillStyle = COLOR_ROBOT; ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(rx, ry - 10); ctx.lineTo(rx + 10, ry); ctx.lineTo(rx, ry + 10); ctx.lineTo(rx - 10, ry); ctx.closePath(); ctx.fill(); ctx.stroke();
}

canvas.addEventListener('click', (e) => {
  if (!isEditMode) return;
  const rect = canvas.getBoundingClientRect(); const clickX = e.clientX - rect.left; const clickY = e.clientY - rect.top;
  const gridX = Math.floor(clickX / CELL_SIZE); const gridY = Math.floor(clickY / CELL_SIZE);
  const offsetX = clickX % CELL_SIZE; const offsetY = clickY % CELL_SIZE;

  if (offsetX < 10) toggleWall(gridX, gridY, 'left');
  else if (offsetX > CELL_SIZE - 10) toggleWall(gridX, gridY, 'right');
  else if (offsetY < 10) toggleWall(gridX, gridY, 'top');
  else if (offsetY > CELL_SIZE - 10) toggleWall(gridX, gridY, 'bottom');
  else { initialRobot.x = gridX; initialRobot.y = gridY; robot.x = gridX; robot.y = gridY; }
  drawGrid();
});

// --- АВТООТСТУПЫ ---
function setupAutoIndent() {
  const codeArea = document.getElementById('codeArea');
  codeArea.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      e.preventDefault(); const start = this.selectionStart; const end = this.selectionEnd;
      this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
      this.selectionStart = this.selectionEnd = start + 4;
    } else if (e.key === 'Enter') {
      e.preventDefault(); const start = this.selectionStart; const textBefore = this.value.substring(0, start);
      const lines = textBefore.split('\n'); const currentLine = lines[lines.length - 1];
      let indent = currentLine.match(/^\s*/)[0]; const trimmed = currentLine.trim();
      if (trimmed.startsWith('кц') || trimmed.startsWith('все')) { indent = indent.substring(0, Math.max(0, indent.length - 4)); } 
      else if (trimmed.match(/^(нц|если)/) || trimmed.endsWith('то') || trimmed.startsWith('иначе')) { indent += "    "; }
      this.value = textBefore + '\n' + indent + this.value.substring(start);
      this.selectionStart = this.selectionEnd = start + 1 + indent.length;
    }
  });
}

// --- СОХРАНЕНИЕ И ПРОВЕРКА ---
function openSaveDialog() {
  document.getElementById('saveModal').style.display = 'flex';
  document.getElementById('robotMenu').classList.remove('active'); document.getElementById('programMenu').classList.remove('active');
  setTimeout(() => { const input = document.getElementById('fileNameInput'); input.value = "newfile.kum"; input.focus(); input.select(); }, 100);
}
function closeSaveDialog() { document.getElementById('saveModal').style.display = 'none'; }
function saveFile() {
  const name = document.getElementById('fileNameInput').value.trim();
  if (!name || name === 'newfile.kum') { alert("Пожалуйста, дайте файлу другое имя."); return; }
  closeSaveDialog(); checkSolution();
}

function checkSolution() {
  const code = document.getElementById('codeArea').value;
  
  let ast;
  try {
    ast = parseCode(code);
  } catch (syntaxError) {
    document.getElementById('statusMessage').textContent = "❌ Синтаксическая ошибка";
    document.getElementById('statusMessage').style.color = "red";
    showErrorBanner(syntaxError.message);
    return;
  }

  robot = { x: initialRobot.x, y: initialRobot.y };
  paintedCells.clear();
  
  try { runSync(ast); } 
  catch (e) {
    document.getElementById('statusMessage').textContent = "❌ Ошибка выполнения";
    document.getElementById('statusMessage').style.color = "red";
    showErrorBanner(e.message); 
    return;
  }
  
  const target = currentTasks[taskIndex].target;
  let isCorrect = target.length === paintedCells.size && target.every(cell => paintedCells.has(cell));
  
  if (isCorrect) {
    showSuccessBanner();
    document.getElementById('statusMessage').textContent = "✅ Результат верный!";
    document.getElementById('statusMessage').style.color = "green";
    document.getElementById('btnNextTask').style.display = "block";
  } else {
    showErrorBanner("Результат не совсем тот, попробуй еще раз!");
    document.getElementById('statusMessage').textContent = "❌ Результат не совсем тот.";
    document.getElementById('statusMessage').style.color = "red";
    document.getElementById('btnNextTask').style.display = "none";
  }
  drawGrid();
}

function showSuccessBanner() { const banner = document.getElementById('successBanner'); banner.classList.add('show'); setTimeout(() => banner.classList.remove('show'), 4000); }
function showErrorBanner(msg) { const banner = document.getElementById('errorBanner'); banner.innerHTML = "❌ " + msg; banner.classList.add('show'); setTimeout(() => banner.classList.remove('show'), 5000); }

function nextTask() {
  if (taskIndex + 1 < currentTasks.length) { loadTask(taskIndex + 1); } 
  else { alert("Вы прошли все 10 заданий! Молодец!"); }
}

// --- СТРОГИЙ ПАРСЕР (ПРОВЕРКА СИНТАКСИСА) ---
function parseCode(code) {
  const rawLines = code.split('\n');
  const lines = rawLines.map(l => l.replace(/\/\/.*/, '').trim()).filter(l => l !== '');

  if (lines.length < 4) throw new Error("Программа слишком короткая. Ожидается каркас: использовать Робот, алг, нач, кон.");

  // Проверка каркаса
  if (!lines[0].toLowerCase().startsWith('использовать робот')) throw new Error("Первая строка должна быть 'использовать Робот'");
  if (lines[1] !== 'алг') throw new Error("Вторая строка должна быть 'алг'");
  if (lines[2] !== 'нач') throw new Error("Третья строка должна быть 'нач'");
  if (lines[lines.length - 1] !== 'кон') throw new Error("Последняя строка должна быть 'кон'");

  const bodyLines = lines.slice(3, lines.length - 1);
  const ast = []; let stack = [{ block: ast, type: 'root' }];

  for (let line of bodyLines) {
    if (line.startsWith('нц пока')) {
      const cond = line.replace('нц пока', '').trim();
      if (!cond) throw new Error("Отсутствует условие после 'нц пока'");
      const node = { type: 'while', cond, body: [] };
      stack[stack.length-1].block.push(node); 
      stack.push({ block: node.body, type: 'while' });
    } 
    else if (line === 'кц') {
      if (stack.length === 1) throw new Error("Лишний 'кц' без 'нц'");
      const top = stack.pop();
      if (top.type !== 'while') throw new Error("'кц' закрывает не тот блок");
    } 
    else if (line.startsWith('если')) {
      let cond = line.replace('если', '').trim();
      if (cond.endsWith('то')) cond = cond.slice(0, -2).trim();
      else throw new Error("Отсутствует 'то' в условии 'если'");
      
      if (!cond) throw new Error("Отсутствует условие после 'если'");
      const node = { type: 'if', cond, thenBody: [], elseBody: [], inElse: false };
      stack[stack.length-1].block.push(node); 
      stack.push({ block: node.thenBody, type: 'if', node });
    }
    else if (line === 'иначе') {
      const top = stack[stack.length-1];
      if (top.type !== 'if') throw new Error("'иначе' без 'если'");
      if (top.node.inElse) throw new Error("Два 'иначе' в одном 'если'");
      top.node.inElse = true; 
      top.block = top.node.elseBody;
    }
    else if (line === 'все') {
      if (stack.length === 1) throw new Error("Лишний 'все' без 'если'");
      const top = stack.pop();
      if (top.type !== 'if') throw new Error("'все' закрывает не тот блок");
    } 
    else {
      const validCmds = ['вниз', 'вверх', 'влево', 'вправо', 'закрасить'];
      if (!validCmds.includes(line)) throw new Error(`Неизвестная команда: ${line}`);
      stack[stack.length-1].block.push({ type: 'cmd', name: line });
    }
  }

  if (stack.length > 1) {
    const unclosed = stack[stack.length-1].type === 'while' ? "'нц'" : "'если'";
    throw new Error(`Не закрыт блок ${unclosed}. Не хватает 'кц' или 'все'.`);
  }

  return ast;
}

// --- ЛОГИКА ИСПОЛНЕНИЯ ---
function isFree(dir) {
  const x = robot.x; const y = robot.y;
  if (dir === 'down' || dir === 'снизу') return !walls.has(`${x},${y},bottom`);
  if (dir === 'right' || dir === 'справа') return !walls.has(`${x},${y},right`);
  if (dir === 'left' || dir === 'слева') return !walls.has(`${x},${y},left`);
  if (dir === 'up' || dir === 'сверху') return !walls.has(`${x},${y},top`);
  return false;
}

function evalCond(condStr) {
  condStr = condStr.toLowerCase();
  if (condStr.includes('снизу свободно')) return isFree('down');
  if (condStr.includes('снизу стена')) return !isFree('down');
  if (condStr.includes('справа свободно')) return isFree('right');
  if (condStr.includes('справа стена')) return !isFree('right');
  if (condStr.includes('слева свободно')) return isFree('left');
  if (condStr.includes('слева стена')) return !isFree('left');
  if (condStr.includes('сверху свободно')) return isFree('up');
  if (condStr.includes('сверху стена')) return !isFree('up');
  return false;
}

function runSync(nodes) {
  for (const node of nodes) {
    if (node.type === 'cmd') {
      if (node.name === 'вниз') { if (!isFree('down')) throw new Error('Робот разбился о стену'); robot.y++; }
      else if (node.name === 'вверх') { if (!isFree('up')) throw new Error('Робот разбился о стену'); robot.y--; }
      else if (node.name === 'вправо') { if (!isFree('right')) throw new Error('Робот разбился о стену'); robot.x++; }
      else if (node.name === 'влево') { if (!isFree('left')) throw new Error('Робот разбился о стену'); robot.x--; }
      else if (node.name === 'закрасить') { paintedCells.add(`${robot.x},${robot.y}`); }
    } 
    else if (node.type === 'while') {
      let maxIter = 1000;
      while (evalCond(node.cond)) { runSync(node.body); if (--maxIter < 0) throw new Error('Бесконечный цикл'); }
    } 
    else if (node.type === 'if') { if (evalCond(node.cond)) { runSync(node.thenBody); } else { runSync(node.elseBody); } }
  }
}

let execGen = null;

function startExecution() {
  if (isExecuting) return;
  if (isEditMode) { isEditMode = false; document.getElementById('btnEditMode').style.color = '#000'; document.getElementById('btnEditMode').style.fontWeight = 'normal'; }
  
  const code = document.getElementById('codeArea').value;
  let execAST;
  try {
    execAST = parseCode(code);
  } catch (syntaxError) {
    document.getElementById('statusMessage').textContent = "❌ Синтаксическая ошибка";
    document.getElementById('statusMessage').style.color = "red";
    showErrorBanner(syntaxError.message);
    return;
  }

  robot = { x: initialRobot.x, y: initialRobot.y }; paintedCells.clear(); drawGrid();
  isExecuting = true; document.getElementById('btnRun').disabled = true; document.getElementById('btnStep').disabled = true;
  document.getElementById('statusMessage').textContent = "Выполнение..."; document.getElementById('statusMessage').style.color = '#333';
  execGen = runBlock(execAST); tick();
}

function stepExecution() {
  if (isExecuting) return;
  if (!execGen) {
    const code = document.getElementById('codeArea').value;
    let execAST;
    try { execAST = parseCode(code); } 
    catch (syntaxError) {
      document.getElementById('statusMessage').textContent = "❌ Синтаксическая ошибка";
      document.getElementById('statusMessage').style.color = "red";
      showErrorBanner(syntaxError.message);
      return;
    }
    robot = { x: initialRobot.x, y: initialRobot.y }; paintedCells.clear(); drawGrid(); execGen = runBlock(execAST);
  }
  try {
    const res = execGen.next();
    if (res.done) { document.getElementById('statusMessage').textContent = "Выполнение завершено"; execGen = null; } 
    else { drawGrid(); document.getElementById('statusMessage').textContent = "Шаг..."; }
  } catch (error) { document.getElementById('statusMessage').textContent = "❌ " + error.message; document.getElementById('statusMessage').style.color = 'red'; execGen = null; }
}

function tick() {
  if (!isExecuting) return;
  try {
    const res = execGen.next();
    if (res.done) {
      document.getElementById('statusMessage').textContent = "Выполнение завершено"; isExecuting = false;
      document.getElementById('btnRun').disabled = false; document.getElementById('btnStep').disabled = false; execGen = null; return;
    }
    drawGrid(); executionInterval = setTimeout(tick, 300);
  } catch (error) {
    document.getElementById('statusMessage').textContent = "❌ " + error.message; document.getElementById('statusMessage').style.color = 'red';
    isExecuting = false; document.getElementById('btnRun').disabled = false; document.getElementById('btnStep').disabled = false; execGen = null;
  }
}

function stopExecution() { isExecuting = false; clearTimeout(executionInterval); execGen = null; document.getElementById('btnRun').disabled = false; document.getElementById('btnStep').disabled = false; document.getElementById('statusMessage').textContent = "Остановлено"; }

function* runBlock(nodes) {
  for (const node of nodes) {
    if (node.type === 'cmd') {
      if (node.name === 'вниз') { if (!isFree('down')) throw new Error('Робот разбился о стену'); robot.y++; }
      else if (node.name === 'вверх') { if (!isFree('up')) throw new Error('Робот разбился о стену'); robot.y--; }
      else if (node.name === 'вправо') { if (!isFree('right')) throw new Error('Робот разбился о стену'); robot.x++; }
      else if (node.name === 'влево') { if (!isFree('left')) throw new Error('Робот разбился о стену'); robot.x--; }
      else if (node.name === 'закрасить') { paintedCells.add(`${robot.x},${robot.y}`); }
      yield; 
    } 
    else if (node.type === 'while') {
      let maxIter = 1000;
      while (evalCond(node.cond)) { yield* runBlock(node.body); if (--maxIter < 0) throw new Error('Бесконечный цикл'); }
    } 
    else if (node.type === 'if') { if (evalCond(node.cond)) { yield* runBlock(node.thenBody); } else { yield* runBlock(node.elseBody); } }
  }
}

init();