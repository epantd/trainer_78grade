'use strict';

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

/* ==========================================================
   ГЕНЕРАТОРЫ ИЗВЕСТНЫХ КОМАНД (для steps / answer)
   ========================================================== */
function makeKnownCommandSet() {
  // Разные пары команд, включая вычитание, деление и квадрат
  const pairs = [
    () => {
      const a = randInt(2, 7), b = randInt(2, 5);
      return {
        c1: { type: 'add', val: a, text: `прибавь ${a}` },
        c2: { type: 'mul', val: b, text: `умножь на ${b}` }
      };
    },
    () => {
      const a = randInt(2, 6), b = randInt(2, 4);
      return {
        c1: { type: 'sub', val: a, text: `вычти ${a}` },
        c2: { type: 'mul', val: b, text: `умножь на ${b}` }
      };
    },
    () => {
      const a = randInt(2, 4), b = randInt(2, 6);
      return {
        c1: { type: 'mul', val: a, text: `умножь на ${a}` },
        c2: { type: 'sub', val: b, text: `вычти ${b}` }
      };
    },
    () => {
      const a = randInt(2, 5), b = randInt(2, 4);
      return {
        c1: { type: 'div', val: b, text: `раздели на ${b}` },
        c2: { type: 'add', val: a, text: `прибавь ${a}` }
      };
    },
    () => {
      const a = randInt(2, 6);
      return {
        c1: { type: 'add', val: a, text: `прибавь ${a}` },
        c2: { type: 'sq', val: 0, text: 'возведи в квадрат' }
      };
    },
    () => {
      const a = randInt(2, 5);
      return {
        c1: { type: 'mul', val: a, text: `умножь на ${a}` },
        c2: { type: 'div', val: 2, text: 'раздели на 2' }
      };
    }
  ];

  return pick(pairs)();
}

function applyKnownCmd(cur, cmd) {
  if (cmd.type === 'add') return cur + cmd.val;
  if (cmd.type === 'sub') return cur - cmd.val;
  if (cmd.type === 'mul') return cur * cmd.val;
  if (cmd.type === 'div') {
    if (cur % cmd.val !== 0) return null;
    return cur / cmd.val;
  }
  if (cmd.type === 'sq') return cur * cur;
  return null;
}

/* ==========================================================
   ОБРАТНЫЕ КОМАНДЫ И ГЕНЕРАЦИЯ ДЛЯ НЕИЗВЕСТНОЙ b
   ========================================================== */
function inverseKnownCmd(val, cmd) {
  if (cmd.type === 'add') return val - cmd.val;
  if (cmd.type === 'sub') return val + cmd.val;
  if (cmd.type === 'mul') {
    if (val % cmd.val !== 0) return null;
    return val / cmd.val;
  }
  if (cmd.type === 'div') return val * cmd.val;
  if (cmd.type === 'sq') {
    const sq = Math.sqrt(val);
    return Number.isInteger(sq) ? sq : null;
  }
  return null;
}

function inverseKnownDesc(cmd) {
  if (cmd.type === 'add') return `вычти ${cmd.val}`;
  if (cmd.type === 'sub') return `прибавь ${cmd.val}`;
  if (cmd.type === 'mul') return `раздели на ${cmd.val}`;
  if (cmd.type === 'div') return `умножь на ${cmd.val}`;
  if (cmd.type === 'sq') return 'извлеки корень';
  return '';
}

function unknownCmdSymbol(op) {
  if (op === 'divB') return '÷ b';
  if (op === 'mulB') return '× b';
  if (op === 'addB') return '+ b';
  if (op === 'subB') return '- b';
  return '? b';
}

function applyUnknownCmd(val, op, b) {
  if (op === 'divB') {
    if (val % b !== 0) return null;
    return val / b;
  }
  if (op === 'mulB') return val * b;
  if (op === 'addB') return val + b;
  if (op === 'subB') {
    if (val - b <= 0) return null;
    return val - b;
  }
  return null;
}

function makeUnknownTaskConfig() {
  const cmd1Variants = [
    () => { const a = randInt(2, 6); return { type: 'add', val: a, text: `прибавь ${a}` }; },
    () => { const a = randInt(2, 6); return { type: 'sub', val: a, text: `вычти ${a}` }; },
    () => { const a = randInt(2, 4); return { type: 'mul', val: a, text: `умножь на ${a}` }; }
  ];
  const cmd1 = pick(cmd1Variants)();

  const cmd2Variants = [
    () => ({ op: 'divB', text: 'раздели на b' }),
    () => ({ op: 'mulB', text: 'умножь на b' }),
    () => ({ op: 'addB', text: 'прибавь b' }),
    () => ({ op: 'subB', text: 'вычти b' })
  ];
  const cmd2 = pick(cmd2Variants)();

  // Программа длины 4 или 5, с одной '2' не в самом конце и не в самом начале
  const seqLen = randInt(4, 5);
  const pos2 = randInt(1, seqLen - 2);
  let seq = '';
  for (let i = 0; i < seqLen; i++) seq += (i === pos2 ? '2' : '1');

  // Пытаемся сгенерировать цепочку
  for (let attempt = 0; attempt < 200; attempt++) {
    const b = randInt(2, 9);
    const k = randInt(3, 12); // число перед неизвестной командой

    // Влево от k (обратные команды для '1' до позиции 2)
    const leftVals = [k];
    let ok = true;
    for (let i = pos2 - 1; i >= 0; i--) {
      const prev = inverseKnownCmd(leftVals[leftVals.length - 1], cmd1);
      if (prev === null || prev <= 0 || prev > 300) { ok = false; break; }
      leftVals.push(prev);
    }
    if (!ok) continue;
    leftVals.reverse(); // теперь leftVals[0] = start ... leftVals[pos2] = k

    // Вправо от k: сначала неизвестная команда
    const afterB = applyUnknownCmd(k, cmd2.op, b);
    if (afterB === null || afterB <= 0 || afterB > 500) continue;
    const rightVals = [afterB];
    for (let i = pos2 + 1; i < seqLen; i++) {
      const next = applyKnownCmd(rightVals[rightVals.length - 1], cmd1);
      if (next === null || next <= 0 || next > 1000) { ok = false; break; }
      rightVals.push(next);
    }
    if (!ok) continue;

    const chain = [...leftVals, ...rightVals];
    return {
      cmd1, cmd2, seq, pos2, b,
      start: chain[0],
      end: chain[chain.length - 1],
      chain,
      leftVal: k,
      rightVal: afterB
    };
  }

  // Запасной вариант, если не удалось
  return {
    cmd1: { type: 'add', val: 4, text: 'прибавь 4' },
    cmd2: { op: 'divB', text: 'раздели на b' },
    seq: '12111', pos2: 1, b: 9,
    start: 41, end: 17,
    chain: [41, 45, 5, 9, 13, 17],
    leftVal: 45, rightVal: 5
  };
}

/* ==========================================================
   КОНФИГУРАЦИИ ДЕРЕВА (6 случайных типов)
   ========================================================== */
function getTreeConfig(id) {
  const a = randInt(2, 5);
  const b = randInt(2, 5);
  if (id === 0) return {
    id: 0, a, b,
    op1Text: `умножь на ${a}`, op2Text: `вычти ${b}`,
    inv1Desc: `раздели на ${a}`, inv2Desc: `прибавь ${b}`
  };
  if (id === 1) return {
    id: 1, a, b,
    op1Text: `прибавь ${a}`, op2Text: `умножь на ${b}`,
    inv1Desc: `вычти ${a}`, inv2Desc: `раздели на ${b}`
  };
  if (id === 2) return {
    id: 2, a: 1, b: 0,
    op1Text: 'прибавь 1', op2Text: 'возведи в квадрат',
    inv1Desc: 'вычти 1', inv2Desc: 'извлеки корень'
  };
  if (id === 3) return {
    id: 3, a, b,
    op1Text: `вычти ${b}`, op2Text: `умножь на ${a}`,
    inv1Desc: `прибавь ${b}`, inv2Desc: `раздели на ${a}`
  };
  if (id === 4) return {
    id: 4, a, b,
    op1Text: `умножь на ${a}`, op2Text: `прибавь ${b}`,
    inv1Desc: `раздели на ${a}`, inv2Desc: `вычти ${b}`
  };
  return {
    id: 5, a: 1, b: 0,
    op1Text: 'возведи в квадрат', op2Text: 'прибавь 1',
    inv1Desc: 'извлеки корень', inv2Desc: 'вычти 1'
  };
}

function treeForward(val, cmd, cfg) {
  const id = cfg.id;
  if (id === 0) return cmd === 1 ? val * cfg.a : val - cfg.b;
  if (id === 1) return cmd === 1 ? val + cfg.a : val * cfg.b;
  if (id === 2) return cmd === 1 ? val + 1 : val * val;
  if (id === 3) return cmd === 1 ? val - cfg.b : val * cfg.a;
  if (id === 4) return cmd === 1 ? val * cfg.a : val + cfg.b;
  if (id === 5) return cmd === 1 ? val * val : val + 1;
  return NaN;
}

function treeInverse(val, cmd, cfg) {
  const id = cfg.id;
  if (id === 0) {
    if (cmd === 1) return (val % cfg.a === 0 && val / cfg.a >= 1) ? val / cfg.a : 'X';
    return (val + cfg.b <= 300) ? val + cfg.b : 'X';
  }
  if (id === 1) {
    if (cmd === 1) return (val - cfg.a >= 1) ? val - cfg.a : 'X';
    return (val % cfg.b === 0 && val / cfg.b >= 1) ? val / cfg.b : 'X';
  }
  if (id === 2) {
    if (cmd === 1) return (val - 1 >= 1) ? val - 1 : 'X';
    const sq = Math.sqrt(val);
    return (Number.isInteger(sq) && sq >= 1) ? sq : 'X';
  }
  if (id === 3) {
    if (cmd === 1) return (val + cfg.b <= 300) ? val + cfg.b : 'X';
    return (val % cfg.a === 0 && val / cfg.a >= 1) ? val / cfg.a : 'X';
  }
  if (id === 4) {
    if (cmd === 1) return (val % cfg.a === 0 && val / cfg.a >= 1) ? val / cfg.a : 'X';
    return (val - cfg.b >= 1) ? val - cfg.b : 'X';
  }
  if (id === 5) {
    if (cmd === 1) {
      const sq = Math.sqrt(val);
      return (Number.isInteger(sq) && sq >= 1) ? sq : 'X';
    }
    return (val - 1 >= 1) ? val - 1 : 'X';
  }
  return 'X';
}

/* ==========================================================
   ГЕНЕРАЦИЯ 24 ЗАДАНИЙ
   ========================================================== */
function generateTasks() {
  const tasks = [];
  const names = ['Альфа', 'Бета', 'Гамма', 'Омега', 'Дельта'];

  // 1. 5 заданий: шаги с известными числами (разные команды)
  for (let i = 0; i < 5; i++) {
    const name = pick(names);
    let seq = '', start = 0, steps = [], c1, c2;
    for (let attempt = 0; attempt < 200; attempt++) {
      const pair = makeKnownCommandSet();
      c1 = pair.c1; c2 = pair.c2;
      const len = 5;
      let s = '';
      for (let j = 0; j < len; j++) s += randInt(1, 2);
      const st = randInt(2, 10);
      let cur = st;
      const arr = [st];
      let ok = true;
      for (const ch of s) {
        const next = applyKnownCmd(cur, ch === '1' ? c1 : c2);
        if (next === null || next <= 0 || next > 10000) { ok = false; break; }
        cur = next;
        arr.push(cur);
      }
      if (ok) { seq = s; start = st; steps = arr; break; }
    }
    tasks.push({
      type: 'steps',
      instruction: `У исполнителя <b>${name}</b> две команды:<br>1. ${c1.text};<br>2. ${c2.text}.<br><br>Впишите числа, которые получаются после выполнения каждой команды.`,
      seq, start, steps, c1, c2
    });
  }

  // 2. 3 задания: только ответ (разные команды)
  for (let i = 0; i < 3; i++) {
    const name = pick(names);
    let seq = '', start = 0, correct = 0, c1, c2;
    for (let attempt = 0; attempt < 200; attempt++) {
      const pair = makeKnownCommandSet();
      c1 = pair.c1; c2 = pair.c2;
      const len = 4;
      let s = '';
      for (let j = 0; j < len; j++) s += randInt(1, 2);
      const st = randInt(2, 10);
      let cur = st;
      let ok = true;
      for (const ch of s) {
        const next = applyKnownCmd(cur, ch === '1' ? c1 : c2);
        if (next === null || next <= 0 || next > 10000) { ok = false; break; }
        cur = next;
      }
      if (ok) { seq = s; start = st; correct = cur; break; }
    }
    tasks.push({
      type: 'answer',
      instruction: `У исполнителя <b>${name}</b> две команды:<br>1. ${c1.text};<br>2. ${c2.text}.<br><br>Какое число получится после выполнения команд <b>${seq}</b> из числа <b>${start}</b>?`,
      correct
    });
  }

  // 3. 5 заданий: поиск b с шагами (динамическая программа и операции)
  for (let i = 0; i < 5; i++) {
    const name = pick(names);
    const cfg = makeUnknownTaskConfig();
    tasks.push({
      type: 'b_steps',
      instruction: `У исполнителя <b>${name}</b> две команды:<br>1. ${cfg.cmd1.text};<br>2. ${cfg.cmd2.text}.<br><br>Известно, что программа <b>${cfg.seq}</b> переводит число <b>${cfg.start}</b> в число <b>${cfg.end}</b>. Определите значение b.`,
      ...cfg
    });
  }

  // 4. 3 задания: поиск b без шагов
  for (let i = 0; i < 3; i++) {
    const name = pick(names);
    const cfg = makeUnknownTaskConfig();
    tasks.push({
      type: 'b_answer',
      instruction: `У исполнителя <b>${name}</b> две команды:<br>1. ${cfg.cmd1.text};<br>2. ${cfg.cmd2.text}.<br><br>Известно, что программа <b>${cfg.seq}</b> переводит число <b>${cfg.start}</b> в число <b>${cfg.end}</b>. Определите значение b.`,
      correct: cfg.b
    });
  }

  // 5. 5 заданий: построение дерева (случайные из 6 конфигураций)
  for (let i = 0; i < 5; i++) {
    const name = pick(names);
    const cfgId = i < 6 ? i : randInt(0, 5); // гарантируем разнообразие в первых 5
    const cfg = getTreeConfig(cfgId);

    let start = 3, seq = '', end = 0;
    for (let attempt = 0; attempt < 200; attempt++) {
      const st = randInt(2, 10);
      const len = randInt(3, 5);
      let s = '';
      for (let j = 0; j < len; j++) s += randInt(1, 2);
      let cur = st;
      let ok = true;
      for (const ch of s) {
        const next = treeForward(cur, Number(ch), cfg);
        if (!Number.isInteger(next) || next <= 0 || next > 500) { ok = false; break; }
        cur = next;
      }
      if (ok) { start = st; seq = s; end = cur; break; }
    }

    tasks.push({
      type: 'tree',
      instruction: `У исполнителя <b>${name}</b> две команды:<br>1. ${cfg.op1Text};<br>2. ${cfg.op2Text}.<br><br>Составьте алгоритм получения из числа <b>${start}</b> числа <b>${end}</b>, содержащий не более 5 команд.`,
      start, end, seq, treeConfig: cfg
    });
  }

  // 6. 3 задания: дерево, только ответ (случайные конфигурации)
  for (let i = 0; i < 3; i++) {
    const name = pick(names);
    const cfg = getTreeConfig(randInt(0, 5));

    let start = 3, seq = '', end = 0;
    for (let attempt = 0; attempt < 200; attempt++) {
      const st = randInt(2, 10);
      const len = randInt(3, 4);
      let s = '';
      for (let j = 0; j < len; j++) s += randInt(1, 2);
      let cur = st;
      let ok = true;
      for (const ch of s) {
        const next = treeForward(cur, Number(ch), cfg);
        if (!Number.isInteger(next) || next <= 0 || next > 500) { ok = false; break; }
        cur = next;
      }
      if (ok) { start = st; seq = s; end = cur; break; }
    }

    tasks.push({
      type: 'tree_answer',
      instruction: `У исполнителя <b>${name}</b> две команды:<br>1. ${cfg.op1Text};<br>2. ${cfg.op2Text}.<br><br>Составьте алгоритм получения из числа <b>${start}</b> числа <b>${end}</b>, содержащий не более 5 команд. В ответе запишите только номера команд.`,
      correct: seq, start, end, treeConfig: cfg
    });
  }

  return tasks;
}

/* ==========================================================
   СОСТОЯНИЕ И DOM
   ========================================================== */
const state = { qIndex: 0, correct: 0, answered: false, selection: null, tasks: [] };
const el = {
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),
  screenQuiz: document.getElementById('screen-quiz'),
  screenResult: document.getElementById('screen-result'),
  instruction: document.getElementById('instruction'),
  taskBody: document.getElementById('taskBody'),
  feedback: document.getElementById('feedback'),
  checkBtn: document.getElementById('checkBtn'),
  nextBtn: document.getElementById('nextBtn'),
  finishEmoji: document.getElementById('finishEmoji'),
  finishTitle: document.getElementById('finishTitle'),
  finishText: document.getElementById('finishText'),
  retryBtn: document.getElementById('retryBtn')
};

let retryCurrentBtn = document.getElementById('retryCurrentBtn');
if (!retryCurrentBtn) {
  retryCurrentBtn = document.createElement('button');
  retryCurrentBtn.type = 'button';
  retryCurrentBtn.id = 'retryCurrentBtn';
  retryCurrentBtn.className = 'btn btn-outline';
  retryCurrentBtn.textContent = 'Решить ещё раз';
  el.checkBtn.parentNode.insertBefore(retryCurrentBtn, el.nextBtn);
}

function currentTask() { return state.tasks[state.qIndex]; }
function setFeedback(kind, text) { el.feedback.className = 'feedback' + (kind ? ' ' + kind : ''); el.feedback.innerHTML = text || ''; }
function updateProgress(done) {
  const total = state.tasks.length;
  const d = state.qIndex + (done ? 1 : 0);
  el.progressText.textContent = `Задание ${state.qIndex + 1} из ${total}`;
  el.progressFill.style.width = Math.round((d / total) * 100) + '%';
}

/* ==========================================================
   РЕНДЕР
   ========================================================== */
function renderTask() {
  const q = currentTask();
  state.answered = false;
  state.selection = null;

  el.instruction.innerHTML = q.instruction;
  el.taskBody.innerHTML = '';
  setFeedback('', '');

  el.checkBtn.hidden = false;
  el.checkBtn.disabled = false;
  el.nextBtn.hidden = true;
  el.nextBtn.textContent = (state.qIndex === state.tasks.length - 1) ? 'Завершить ✓' : 'Далее →';
  updateProgress(false);

  if (q.type === 'steps') renderSteps(q);
  else if (q.type === 'answer') renderAnswer(q);
  else if (q.type === 'b_steps') renderBSteps(q);
  else if (q.type === 'b_answer') renderBAnswer(q);
  else if (q.type === 'tree') renderTree(q);
  else if (q.type === 'tree_answer') renderTreeAnswer(q);
}

/* ---------- 1. Шаги ---------- */
function renderSteps(q) {
  const container = document.createElement('div');
  container.className = 'steps-container';

  const cmds = document.createElement('div');
  cmds.className = 'steps-cmds';
  const startLabel = document.createElement('div');
  startLabel.className = 'steps-cmd';
  startLabel.style.background = 'transparent';
  startLabel.style.color = 'var(--muted)';
  startLabel.textContent = 'Старт';
  cmds.appendChild(startLabel);

  for (let i = 0; i < q.seq.length; i++) {
    const c = document.createElement('div');
    c.className = 'steps-cmd';
    c.textContent = q.seq[i];
    cmds.appendChild(c);
  }

  const nums = document.createElement('div');
  nums.className = 'steps-nums';

  const startBox = document.createElement('div');
  startBox.className = 'step-box-fixed';
  startBox.textContent = q.start;
  nums.appendChild(startBox);

  state.selection = [];
  for (let i = 0; i < q.seq.length; i++) {
    const arrow = document.createElement('div');
    arrow.className = 'step-arrow';
    arrow.textContent = '→';
    nums.appendChild(arrow);

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'step-box';
    inp.inputMode = 'numeric';
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!state.answered) checkAnswer();
        else if (!el.nextBtn.hidden) el.nextBtn.click();
      }
    });
    nums.appendChild(inp);
    state.selection.push(inp);
  }

  container.appendChild(cmds);
  container.appendChild(nums);
  el.taskBody.appendChild(container);
}

/* ---------- 2. Только ответ ---------- */
function renderAnswer(q) {
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.className = 'input-answer';
  inp.placeholder = 'Ответ';
  inp.inputMode = 'numeric';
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

/* ---------- 3. Поиск b с шагами (динамическая цепочка) ---------- */
function renderBSteps(q) {
  const hintDiv = document.createElement('div');
  hintDiv.style.cssText = 'background:#fef3c7; border-left:4px solid #b45309; padding:10px 14px; border-radius:8px; font-size:14px; color:#78350f; margin-bottom:16px;';
  hintDiv.innerHTML = `<b>💡 Помни:</b> если мы считаем с конца (от конечного числа к начальному), известное действие меняется на противоположное: «${q.cmd1.text}» → «${inverseKnownDesc(q.cmd1)}».`;
  el.taskBody.appendChild(hintDiv);

  const block1 = document.createElement('div');
  block1.className = 'b-step-block';
  block1.innerHTML = `<div class="b-step-title"><span>1</span> Заполните известные шаги с двух сторон (в центре — ячейка b)</div>`;

  const container = document.createElement('div');
  container.className = 'steps-container';

  const cmds = document.createElement('div');
  cmds.className = 'steps-cmds';
  const labels = ['Старт', ...q.seq.split(''), 'Финиш'];
  labels.forEach((lbl, idx) => {
    const c = document.createElement('div');
    c.className = 'steps-cmd';
    if (idx === 0 || idx === labels.length - 1) {
      c.style.background = 'transparent';
      c.style.color = 'var(--muted)';
    }
    c.textContent = lbl;
    cmds.appendChild(c);
  });

  const nums = document.createElement('div');
  nums.className = 'steps-nums';

  const makeArrow = () => {
    const a = document.createElement('div');
    a.className = 'step-arrow';
    a.textContent = '→';
    return a;
  };

  const makeInput = () => {
    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'step-box';
    inp.inputMode = 'numeric';
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (!state.answered) checkAnswer();
      }
    });
    return inp;
  };

  const startBox = document.createElement('div');
  startBox.className = 'step-box-fixed';
  startBox.textContent = q.start;
  nums.appendChild(startBox);

  const chainInputs = []; // все поля ввода в цепочке (кроме start, b, end)
  const leftInputs = [];  // поля слева от b
  const rightInputs = []; // поля справа от b

  // Числа в цепочке: индексы 0..seqLen (chain)
  // На позиции pos2 стоит команда '2' (между chain[pos2] и chain[pos2+1])
  // Мы знаем chain[0]=start, chain[pos2]=leftVal, chain[pos2+1]=rightVal, chain[end]=end
  // Ученик должен вписать все промежуточные числа, кроме тех, что вокруг b?
  // В нашем UI: [start] -> поля до b -> [b] -> поля после b -> [end]
  // Слева от b: chain[1] ... chain[pos2]
  // Справа от b: chain[pos2+1] ... chain[seqLen-1]
  // Но chain[pos2] и chain[pos2+1] тоже могут вписываться? В шаге 2 они подставляются в уравнение.
  // На скриншоте пользователя: [39] -> [?=42] -> [b] -> [?=7] -> [?=10] -> [?=13] -> [16].
  // Там слева от b одно поле (42 = chain[1] = leftVal), справа три поля (7, 10, 13 = chain[2], chain[3], chain[4] = rightVal, ...).
  // Значит, chain[pos2] (leftVal) — это поле слева от b (последнее слева), а chain[pos2+1] (rightVal) — первое поле справа от b.

  for (let i = 1; i <= q.pos2; i++) {
    nums.appendChild(makeArrow());
    const inp = makeInput();
    nums.appendChild(inp);
    leftInputs.push(inp);
    chainInputs.push({ inp, expected: q.chain[i] });
  }

  nums.appendChild(makeArrow());
  const bBox = document.createElement('div');
  bBox.className = 'step-box-b';
  bBox.textContent = 'b';
  nums.appendChild(bBox);

  for (let i = q.pos2 + 1; i < q.seq.length; i++) {
    nums.appendChild(makeArrow());
    const inp = makeInput();
    nums.appendChild(inp);
    rightInputs.push(inp);
    chainInputs.push({ inp, expected: q.chain[i] });
  }

  nums.appendChild(makeArrow());
  const endBox = document.createElement('div');
  endBox.className = 'step-box-fixed';
  endBox.textContent = q.end;
  nums.appendChild(endBox);

  container.appendChild(cmds);
  container.appendChild(nums);
  block1.appendChild(container);
  el.taskBody.appendChild(block1);

  // Шаг 2: уравнение
  const block2 = document.createElement('div');
  block2.className = 'b-step-block';
  block2.innerHTML = `<div class="b-step-title"><span>2</span> Составьте уравнение для неизвестной команды 2 (${q.cmd2.text}) — подставьте числа</div>`;
  const eqRow = document.createElement('div');
  eqRow.className = 'eq-row';

  const leftInp = document.createElement('input');
  leftInp.type = 'text'; leftInp.inputMode = 'numeric'; leftInp.placeholder = '?';

  const divBox = document.createElement('span');
  divBox.className = 'b-box';
  divBox.textContent = unknownCmdSymbol(q.cmd2.op);

  const eqSign = document.createElement('span');
  eqSign.textContent = '=';

  const rightInp = document.createElement('input');
  rightInp.type = 'text'; rightInp.inputMode = 'numeric'; rightInp.placeholder = '?';

  eqRow.appendChild(leftInp);
  eqRow.appendChild(divBox);
  eqRow.appendChild(eqSign);
  eqRow.appendChild(rightInp);

  block2.appendChild(eqRow);
  el.taskBody.appendChild(block2);

  // Шаг 3: ответ
  const block3 = document.createElement('div');
  block3.className = 'b-step-block';
  block3.innerHTML = `<div class="b-step-title"><span>3</span> Найдите b</div>`;
  const ansRow = document.createElement('div');
  ansRow.className = 'eq-row';
  const bLabel = document.createElement('span');
  bLabel.textContent = 'b = ';
  const ansInp = document.createElement('input');
  ansInp.type = 'text'; ansInp.inputMode = 'numeric';
  ansRow.appendChild(bLabel);
  ansRow.appendChild(ansInp);
  block3.appendChild(ansRow);
  el.taskBody.appendChild(block3);

  state.selection = {
    chainInputs, leftInputs, rightInputs,
    leftInp, rightInp, ansInp
  };
}

/* ---------- 4. Поиск b без шагов ---------- */
function renderBAnswer(q) {
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.className = 'input-answer';
  inp.placeholder = 'b = ?';
  inp.inputMode = 'numeric';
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

/* ---------- 5. Дерево ---------- */
function renderTree(q) {
  const cfg = q.treeConfig;
  const legend = document.createElement('div');
  legend.className = 'tree-legend';
  legend.innerHTML = `
    <b>Правила построения дерева (от конца к началу):</b><br>
    • <b>Обратная команда 1:</b> ${cfg.inv1Desc}<br>
    • <b>Обратная команда 2:</b> ${cfg.inv2Desc}<br>
    • Если обратное действие <u>невозможно выполнить</u> (деление не нацело, корень не извлекается или число ≤ 0) — впишите <b>X</b>, и эта ветка остановится.<br>
    • Вводите числа в пустые узлы. Как только ввод верный, появятся следующие две ветки (если вы ещё не дошли до начального числа из условия).
  `;
  el.taskBody.appendChild(legend);

  const treeContainer = document.createElement('div');
  treeContainer.className = 'tree-container';
  el.taskBody.appendChild(treeContainer);

  const rootWrap = document.createElement('div');
  rootWrap.className = 'tree-root';
  treeContainer.appendChild(rootWrap);

  const treeCtx = {
    q,
    goalReached: false,
    allInputs: []
  };

  const makeNode = (expected, depth, cmd = null, isRoot = false) => ({
    expected,
    depth,
    cmd,
    isRoot,
    solved: isRoot,
    val: isRoot ? expected : undefined,
    isGoal: isRoot && expected === q.start,
    _inp: null
  });

  const rootNode = makeNode(q.end, 0, null, true);
  if (rootNode.isGoal) treeCtx.goalReached = true;

  function expandNode(node) {
    if (node.depth >= 5 || node.isGoal || node.expected === 'X') return;

    const exp1 = treeInverse(node.expected, 1, cfg);
    const exp2 = treeInverse(node.expected, 2, cfg);

    const branchesEl = document.createElement('div');
    branchesEl.className = 'tree-branches';

    [1, 2].forEach(cmd => {
      const exp = cmd === 1 ? exp1 : exp2;
      const childNode = makeNode(exp, node.depth + 1, cmd);

      const branchEl = document.createElement('div');
      branchEl.className = 'tree-branch';

      const label = document.createElement('div');
      label.className = 'tree-edge-label';
      label.textContent = `Команда ${cmd} (обр.)`;
      branchEl.appendChild(label);

      branchEl.appendChild(buildNodeElement(childNode));
      branchesEl.appendChild(branchEl);
    });

    const host = node.isRoot ? rootWrap : node._inp.parentElement.parentElement;
    host.appendChild(branchesEl);
  }

  function buildNodeElement(node) {
    const wrap = document.createElement('div');
    wrap.className = 'tree-node-wrap';

    const inp = document.createElement('input');
    inp.type = 'text';
    inp.className = 'tree-val-input';
    node._inp = inp;

    if (node.isRoot) {
      inp.value = node.expected;
      inp.disabled = true;
      inp.classList.add('ok');
    } else {
      inp.placeholder = '? / X';
      inp.addEventListener('input', () => {
        if (state.answered) return;
        const raw = inp.value.trim().toUpperCase();

        if (raw === 'X' || raw === 'Х') {
          if (node.expected === 'X') {
            node.solved = true;
            node.val = 'X';
            inp.value = 'X';
            inp.classList.remove('wrong');
            inp.classList.add('dead');
            inp.disabled = true;
          } else {
            inp.classList.add('wrong');
          }
          return;
        }

        const num = parseInt(raw, 10);
        if (!isNaN(num) && raw !== '') {
          if (node.expected !== 'X' && num === node.expected) {
            node.solved = true;
            node.val = num;
            inp.value = num;
            inp.classList.remove('wrong');
            inp.disabled = true;

            if (num === q.start) {
              node.isGoal = true;
              inp.classList.add('goal');
              treeCtx.goalReached = true;
              setFeedback('success', `🎯 Вы дошли до начального числа! Теперь впишите прямую последовательность команд.`);
            } else {
              inp.classList.add('ok');
              expandNode(node);
            }
          } else {
            inp.classList.add('wrong');
          }
        } else {
          inp.classList.remove('wrong');
        }
      });
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); inp.blur(); }
      });
    }

    treeCtx.allInputs.push({ inp, node });
    wrap.appendChild(inp);
    return wrap;
  }

  const rootElem = buildNodeElement(rootNode);
  rootWrap.appendChild(rootElem);
  expandNode(rootNode);

  const ansWrap = document.createElement('div');
  ansWrap.style.cssText = 'margin-top:16px; text-align:center;';
  ansWrap.innerHTML = `<p style="font-weight:600;margin-bottom:8px;">Введите прямую последовательность команд (например, 1121):</p>`;
  const ansInp = document.createElement('input');
  ansInp.type = 'text';
  ansInp.className = 'input-answer';
  ansInp.style.width = '200px';
  ansInp.placeholder = 'Ответ';
  ansInp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!state.answered) checkAnswer();
      else if (!el.nextBtn.hidden) el.nextBtn.click();
    }
  });
  ansWrap.appendChild(ansInp);
  el.taskBody.appendChild(ansWrap);

  state.selection = { treeCtx, ansInp };
}

/* ---------- 6. Дерево, только ответ ---------- */
function renderTreeAnswer(q) {
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.className = 'input-answer';
  inp.placeholder = 'Ответ';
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
function evaluateTreeSeq(seqStr, q) {
  const cfg = q.treeConfig;
  let cur = q.start;
  if (!seqStr || seqStr.length === 0 || seqStr.length > 5) return NaN;
  for (const ch of seqStr) {
    if (ch !== '1' && ch !== '2') return NaN;
    cur = treeForward(cur, Number(ch), cfg);
    if (!Number.isInteger(cur) || cur <= 0 || cur > 100000) return NaN;
  }
  return cur;
}

function checkAnswer() {
  if (state.answered) return;
  const q = currentTask();

  if (q.type === 'steps') {
    let allCorrect = true;
    state.selection.forEach((inp, i) => {
      const val = parseInt(inp.value, 10);
      const correct = q.steps[i + 1];
      if (val === correct) inp.classList.add('ok');
      else { inp.classList.add('wrong'); inp.value = correct; allCorrect = false; }
      inp.disabled = true;
    });
    finishCheck(allCorrect, q);
  }
  else if (q.type === 'answer' || q.type === 'b_answer' || q.type === 'tree_answer') {
    const val = state.selection.value.trim();
    if (!val) return setFeedback('warn', 'Введите ответ.');
    const correctStr = String(q.correct);
    const isCorrect = val === correctStr || parseInt(val, 10) === parseInt(correctStr, 10);

    state.selection.classList.add(isCorrect ? 'ok' : 'wrong');
    state.selection.disabled = true;
    if (!isCorrect) state.selection.value = correctStr;
    finishCheck(isCorrect, q);
  }
  else if (q.type === 'b_steps') {
    let allCorrect = true;
    const { chainInputs, leftInp, rightInp, ansInp } = state.selection;

    chainInputs.forEach(({ inp, expected }) => {
      const val = parseInt(inp.value, 10);
      if (val === expected) inp.classList.add('ok');
      else { inp.classList.add('wrong'); inp.value = expected; allCorrect = false; }
      inp.disabled = true;
    });

    const checkBox = (inp, correct) => {
      const val = parseInt(inp.value, 10);
      if (val === correct) inp.classList.add('ok');
      else { inp.classList.add('wrong'); inp.value = correct; allCorrect = false; }
      inp.disabled = true;
    };

    checkBox(leftInp, q.leftVal);
    checkBox(rightInp, q.rightVal);
    checkBox(ansInp, q.b);

    finishCheck(allCorrect, q);
  }
  else if (q.type === 'tree') {
    const { treeCtx, ansInp } = state.selection;
    let allNodeInputsOk = true;

    treeCtx.allInputs.forEach(({ inp, node }) => {
      if (node.isRoot) return;
      if (inp.disabled) return;

      const raw = inp.value.trim().toUpperCase();
      if (raw === '') return;

      if (raw === 'X' || raw === 'Х') {
        if (node.expected === 'X') {
          inp.classList.add('dead');
          inp.disabled = true;
        } else {
          inp.classList.add('wrong');
          inp.value = node.expected;
          inp.disabled = true;
          allNodeInputsOk = false;
        }
      } else {
        const num = parseInt(raw, 10);
        if (node.expected !== 'X' && num === node.expected) {
          inp.classList.add('ok');
          inp.disabled = true;
        } else {
          inp.classList.add('wrong');
          inp.value = node.expected === 'X' ? 'X' : node.expected;
          inp.disabled = true;
          allNodeInputsOk = false;
        }
      }
    });

    const ansVal = ansInp.value.trim();
    let ansCorrect = false;
    if (ansVal) {
      ansCorrect = evaluateTreeSeq(ansVal, q) === q.end;
      ansInp.classList.add(ansCorrect ? 'ok' : 'wrong');
      if (!ansCorrect) ansInp.value = q.seq;
    } else {
      ansInp.classList.add('wrong');
      ansInp.value = q.seq;
    }
    ansInp.disabled = true;

    const isCorrect = treeCtx.goalReached && allNodeInputsOk && ansCorrect;
    finishCheck(isCorrect, q);
  }
}

function finishCheck(isCorrect, q) {
  state.answered = true;
  if (isCorrect) state.correct++;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;
  updateProgress(true);

  if (isCorrect) setFeedback('success', '✅ Правильно!' + (q.type === 'tree' ? ` Последовательность: ${q.seq}.` : ''));
  else {
    let msg = '❌ Есть ошибки. Проверьте красные ячейки.';
    if (q.type === 'tree' && !state.selection.treeCtx.goalReached) {
      msg += ` В дереве нужно было самостоятельно дойти до начального числа из условия (вписывая верные числа и X для невозможных действий).`;
    }
    if (q.type === 'tree') msg += ` Правильная последовательность: ${q.seq}.`;
    setFeedback('error', msg);
  }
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

el.checkBtn.addEventListener('click', checkAnswer);
el.nextBtn.addEventListener('click', nextTask);
el.retryBtn.addEventListener('click', startOver);
retryCurrentBtn.addEventListener('click', () => {
  renderTask();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

state.tasks = generateTasks();
renderTask();