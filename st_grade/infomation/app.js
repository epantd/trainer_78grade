'use strict';

// ==========================================
// СОСТОЯНИЕ И УТИЛИТЫ
// ==========================================

const state = {
  modules: [],
  currentModuleIndex: -1,
  currentTaskIndex: 0,
  score: 0,
  answered: false,
  selection: {},
  progress: {},
  hintIndex: 0
};

const el = {
  menu: document.getElementById('screen-menu'),
  quiz: document.getElementById('screen-quiz'),
  modulesGrid: document.getElementById('modulesGrid'),
  moduleTitle: document.getElementById('moduleTitle'),
  taskProgressText: document.getElementById('taskProgressText'),
  progressFill: document.getElementById('progressFill'),
  instruction: document.getElementById('instruction'),
  taskBody: document.getElementById('taskBody'),
  feedback: document.getElementById('feedback'),
  hintBtn: document.getElementById('hintBtn'),
  checkBtn: document.getElementById('checkBtn'),
  nextBtn: document.getElementById('nextBtn'),
  helpModal: document.getElementById('helpModal')
};

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }
function escapeHtml(str) { return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])); }
function normalizeFormula(str) { return str.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9+\-*=/^]/g, ''); }

// ==========================================
// ГЕНЕРАТОРЫ МОДУЛЕЙ
// ==========================================

// МОДУЛЬ 1: Анатомия формул (20 заданий)
function buildModule1() {
  const tasks = [];
  
  const matchTemplates = [
    {
      q: 'Сопоставьте переменные в формуле I = m · n · i с их смыслом:',
      left: ['I', 'm', 'n', 'i'],
      right: ['Информационный объём', 'Ширина в пикселях', 'Высота в пикселях', 'Глубина цвета'],
      hints: ['Вспомните, что мы ищем в задачах про графику. Это всегда объем файла.', 'm и n — это размеры картинки. Обычно записываются как "ширина × высота".', 'i — это то, сколько бит отводится на один пиксель. Чем больше i, тем больше цветов.']
    },
    {
      q: 'Сопоставьте переменные в формуле V = Ch · t · i · v с их смыслом:',
      left: ['V', 'Ch', 't', 'i', 'v'],
      right: ['Объём звукового файла', 'Количество каналов', 'Время звучания', 'Глубина звука', 'Частота дискретизации'],
      hints: ['V — volume (объем).', 'Ch — channels (каналы). Моно = 1, стерео = 2.', 't — time (время в секундах).', 'i — глубина звука в битах (разрешение).', 'v — частота дискретизации (сколько раз в секунду записывается звук).']
    },
    {
      q: 'Сопоставьте переменные в формуле I = k · i с их смыслом:',
      left: ['I', 'k', 'i'],
      right: ['Информационный объём текста', 'Количество символов', 'Вес одного символа'],
      hints: ['I — объём файла.', 'k — количество символов в тексте.', 'i — сколько бит весит один символ.']
    }
  ];

  // 5 заданий на сопоставление
  for (let i = 0; i < 5; i++) {
    const t = matchTemplates[i % matchTemplates.length];
    tasks.push({ type: 'match', ...t });
  }

  const choiceTemplates = [
    { q: 'Что означает N в формуле N = 2^i?', options: ['Количество цветов в палитре / символов в алфавите', 'Информационный объём файла', 'Глубина кодирования'], ans: 'Количество цветов в палитре / символов в алфавите', hints: ['N — мощность алфавита. То есть сколько всего разных вариантов (цветов или букв) мы можем закодировать.', 'Например, если i = 8, то N = 2^8 = 256.'] },
    { q: 'Что означает i в формуле N = 2^i?', options: ['Глубина кодирования (бит на символ/пиксель)', 'Количество символов', 'Частота дискретизации'], ans: 'Глубина кодирования (бит на символ/пиксель)', hints: ['i — это сколько бит отводится на кодирование одного элемента (символа, пикселя).', 'Чем больше i, тем больше вариантов можно закодировать.'] },
    { q: 'Что означает k в формуле I = k · i?', options: ['Количество символов в тексте', 'Глубина цвета', 'Количество каналов'], ans: 'Количество символов в тексте', hints: ['k — это количество символов.', 'В формуле объема текста k умножается на вес одного символа.'] },
    { q: 'Что означает v в формуле V = Ch · t · i · v?', options: ['Частота дискретизации (Гц)', 'Объём файла', 'Время звучания'], ans: 'Частота дискретизации (Гц)', hints: ['v — это frequency (частота).', 'Измеряется в Герцах. Показывает, сколько замеров звука делается в секунду.'] },
    { q: 'Что означает Ch в формуле V = Ch · t · i · v?', options: ['Количество каналов записи', 'Глубина звука', 'Частота дискретизации'], ans: 'Количество каналов записи', hints: ['Ch — channels (каналы).', 'Моно = 1, стерео = 2, квадро = 4.'] }
  ];

  // 15 заданий на выбор определения
  for (let i = 0; i < 15; i++) {
    const t = choiceTemplates[i % choiceTemplates.length];
    tasks.push({ type: 'choice', ...t });
  }

  return { id: 'm1', title: '1. Анатомия формул', desc: 'Что означают буквы в формулах', tasks };
}

// МОДУЛЬ 2: Текст (20 заданий)
function genTextStepTask() {
  const k = randInt(100, 2000);
  const i = pick([8, 16, 32]);
  return {
    type: 'step_by_step',
    q: `Прочитайте задачу: "Текст содержит ${k} символов. Он закодирован в ${i}-битной кодировке. Найдите его информационный объём в битах." Выделите известные данные:`,
    steps: [
      { label: 'Количество символов (k)', ans: k, hint: 'Найдите в тексте число символов.' },
      { label: 'Вес одного символа (i)', ans: i, hint: 'Обратите внимание на кодировку.' }
    ],
    finalQ: 'Информационный объём (I) в битах',
    finalAns: k * i,
    hints: ['Вспомните формулу объёма текста: I = k · i.', `У вас есть k = ${k} и i = ${i}. Подставьте их в формулу.`, `${k} × ${i} = ?`]
  };
}

function genTextFormulaBuild() {
  const variants = [
    { q: 'Соберите формулу для нахождения информационного объёма текста (I):', tokens: ['I', '=', 'k', '·', 'i', 'V', 'm', 'n'], ans: 'I=k·i', hints: ['Объём текста зависит от количества символов и веса одного...', 'Используйте умножение.'] },
    { q: 'Соберите формулу для нахождения количества символов (k):', tokens: ['k', '=', 'I', '/', 'i', '+', '-', 'V'], ans: 'k=I/i', hints: ['Выразите k из формулы I = k · i...', 'Разделите объём на вес одного символа.'] },
    { q: 'Соберите формулу для нахождения веса одного символа (i):', tokens: ['i', '=', 'I', '/', 'k', '+', '-', 'N'], ans: 'i=I/k', hints: ['Выразите i из формулы I = k · i...', 'Разделите объём на количество символов.'] }
  ];
  return { type: 'formula_build', ...variants[randInt(0, variants.length - 1)] };
}

function genTextInputTask() {
  const k = randInt(100, 5000);
  const i = pick([8, 16, 32]);
  const unit = pick(['битах', 'Байтах', 'КБ']);
  let ans, q;
  if (unit === 'битах') {
    ans = k * i;
    q = `Текст из ${k} символов закодирован ${i}-битным алфавитом. Найдите объём в битах.`;
  } else if (unit === 'Байтах') {
    ans = (k * i) / 8;
    q = `Текст из ${k} символов закодирован ${i}-битным алфавитом. Найдите объём в Байтах.`;
  } else {
    ans = Math.round((k * i) / 8 / 1024);
    q = `Текст из ${k} символов закодирован ${i}-битным алфавитом. Найдите объём в КБ (округлите до целого).`;
  }
  return {
    type: 'input',
    q,
    ans,
    hints: ['Используйте формулу I = k · i.', `k = ${k}, i = ${i}.`, unit === 'битах' ? `Умножьте: ${k} × ${i}.` : unit === 'Байтах' ? `Сначала найдите биты (${k} × ${i}), затем разделите на 8.` : `Найдите биты, затем байты (÷8), затем КБ (÷1024).`]
  };
}

function buildModule2() {
  const tasks = [];
  for (let i = 0; i < 5; i++) tasks.push(genTextStepTask());
  for (let i = 0; i < 5; i++) tasks.push(genTextFormulaBuild());
  for (let i = 0; i < 10; i++) tasks.push(genTextInputTask());
  return { id: 'm2', title: '2. Текст', desc: 'Чтение условий, выделение данных и формулы', tasks };
}

// МОДУЛЬ 3: Графика (20 заданий)
function genGraphicStepTask() {
  const w = pick([640, 800, 1024, 1280]);
  const h = pick([480, 600, 768, 1024]);
  const colors = pick([16, 64, 256, 1024]);
  const i = Math.log2(colors);
  return {
    type: 'step_by_step',
    q: `Прочитайте задачу: "Изображение имеет размер ${w}×${h} пикселей. Палитра содержит ${colors} цветов. Найдите объём файла в битах." Выделите данные:`,
    steps: [
      { label: 'Ширина (m)', ans: w, hint: 'Ищите первое число в разрешении.' },
      { label: 'Высота (n)', ans: h, hint: 'Второе число в разрешении.' },
      { label: 'Глубина цвета (i)', ans: i, hint: `В палитре ${colors} цветов. Используйте формулу N = 2^i. Какая степень двойки дает ${colors}?` }
    ],
    finalQ: 'Объём в битах (I)',
    finalAns: w * h * i,
    hints: [`Сначала нужно найти глубину цвета i из количества цветов N. N = 2^i.`, `${colors} = 2^${i}, значит i = ${i} бит.`, `Теперь используйте формулу I = m · n · i.`]
  };
}

function genGraphicFormulaBuild() {
  const variants = [
    { q: 'Соберите формулу для нахождения объёма изображения (I):', tokens: ['I', '=', 'm', '·', 'n', '·', 'i', 'V', 'k'], ans: 'I=m·n·i', hints: ['Объём зависит от количества пикселей и глубины цвета...', 'Перемножьте ширину, высоту и глубину.'] },
    { q: 'Соберите формулу для нахождения количества цветов (N):', tokens: ['N', '=', '2', '^', 'i', 'I', 'm', 'n'], ans: 'N=2^i', hints: ['Количество цветов зависит от глубины цвета...', 'Используйте возведение двойки в степень.'] },
    { q: 'Соберите формулу для нахождения глубины цвета (i) из объёма:', tokens: ['i', '=', 'I', '/', '(', 'm', '·', 'n', ')', '+', '-'], ans: 'i=I/(m·n)', hints: ['Выразите i из формулы I = m · n · i...', 'Разделите объём на количество пикселей.'] }
  ];
  return { type: 'formula_build', ...variants[randInt(0, variants.length - 1)] };
}

function genGraphicInputTask() {
  const w = pick([640, 800, 1024, 1280]);
  const h = pick([480, 600, 768, 1024]);
  const colors = pick([16, 64, 256, 1024]);
  const i = Math.log2(colors);
  const unit = pick(['битах', 'Байтах', 'КБ']);
  let ans, q;
  const bits = w * h * i;
  if (unit === 'битах') {
    ans = bits;
    q = `Изображение ${w}×${h} пикселей. Палитра ${colors} цветов. Найдите объём в битах.`;
  } else if (unit === 'Байтах') {
    ans = bits / 8;
    q = `Изображение ${w}×${h} пикселей. Палитра ${colors} цветов. Найдите объём в Байтах.`;
  } else {
    ans = Math.round(bits / 8 / 1024);
    q = `Изображение ${w}×${h} пикселей. Палитра ${colors} цветов. Найдите объём в КБ (округлите до целого).`;
  }
  return {
    type: 'input',
    q,
    ans,
    hints: [`Сначала найдите глубину цвета i из количества цветов N = 2^i. ${colors} = 2^${i}, значит i = ${i}.`, `Используйте формулу I = m · n · i.`, unit === 'битах' ? `Умножьте: ${w} × ${h} × ${i}.` : unit === 'Байтах' ? `Найдите биты, затем разделите на 8.` : `Найдите биты, байты (÷8), затем КБ (÷1024).`]
  };
}

function buildModule3() {
  const tasks = [];
  for (let i = 0; i < 5; i++) tasks.push(genGraphicStepTask());
  for (let i = 0; i < 5; i++) tasks.push(genGraphicFormulaBuild());
  for (let i = 0; i < 10; i++) tasks.push(genGraphicInputTask());
  return { id: 'm3', title: '3. Графика', desc: 'Разрешение, палитра и поиск объёма', tasks };
}

// МОДУЛЬ 4: Звук (20 заданий)
function genSoundStepTask() {
  const ch = pick([1, 2, 4]);
  const chName = ch === 1 ? 'моно' : ch === 2 ? 'стерео' : 'квадро';
  const depth = pick([8, 16, 24]);
  const freq = pick([8000, 16000, 32000, 44100]);
  const time = randInt(5, 60);
  return {
    type: 'step_by_step',
    q: `Прочитайте задачу: "Звук записан в ${chName}-формате. Глубина звука ${depth} бит, частота дискретизации ${freq} Гц, время записи ${time} секунд. Найдите объём в битах." Выделите данные:`,
    steps: [
      { label: 'Количество каналов (Ch)', ans: ch, hint: `${chName} означает ${ch} канал(а/ов).` },
      { label: 'Глубина звука (i)', ans: depth, hint: 'Это число бит на один замер.' },
      { label: 'Частота дискретизации (v)', ans: freq, hint: 'Измеряется в Герцах (Гц).' },
      { label: 'Время (t)', ans: time, hint: 'Время в секундах.' }
    ],
    finalQ: 'Объём в битах (V)',
    finalAns: ch * depth * freq * time,
    hints: ['Используйте формулу V = Ch · t · i · v.', 'Перемножьте все найденные значения: каналы × время × глубину × частоту.', `${ch} × ${time} × ${depth} × ${freq} = ?`]
  };
}

function genSoundFormulaBuild() {
  const variants = [
    { q: 'Соберите формулу для нахождения объёма звука (V):', tokens: ['V', '=', 'Ch', '·', 't', '·', 'i', '·', 'v', 'I', 'm'], ans: 'V=Ch·t·i·v', hints: ['Объём звука зависит от количества каналов, времени, глубины и частоты...', 'Все эти параметры перемножаются.'] },
    { q: 'Соберите формулу для нахождения глубины звука (i) из объёма:', tokens: ['i', '=', 'V', '/', '(', 'Ch', '·', 't', '·', 'v', ')', '+'], ans: 'i=V/(Ch·t·v)', hints: ['Выразите i из формулы V = Ch · t · i · v...', 'Разделите объём на все остальные множители.'] },
    { q: 'Соберите формулу для нахождения времени (t) из объёма:', tokens: ['t', '=', 'V', '/', '(', 'Ch', '·', 'i', '·', 'v', ')', '-'], ans: 't=V/(Ch·i·v)', hints: ['Выразите t из формулы V = Ch · t · i · v...', 'Разделите объём на каналы, глубину и частоту.'] }
  ];
  return { type: 'formula_build', ...variants[randInt(0, variants.length - 1)] };
}

function genSoundInputTask() {
  const ch = pick([1, 2, 4]);
  const chName = ch === 1 ? 'моно' : ch === 2 ? 'стерео' : 'квадро';
  const depth = pick([8, 16, 24]);
  const freq = pick([8000, 16000, 32000, 44100]);
  const time = randInt(5, 60);
  const unit = pick(['битах', 'Байтах', 'КБ']);
  const bits = ch * depth * freq * time;
  let ans, q;
  if (unit === 'битах') {
    ans = bits;
    q = `Звук (${chName}), глубина ${depth} бит, частота ${freq} Гц, время ${time} с. Найдите объём в битах.`;
  } else if (unit === 'Байтах') {
    ans = bits / 8;
    q = `Звук (${chName}), глубина ${depth} бит, частота ${freq} Гц, время ${time} с. Найдите объём в Байтах.`;
  } else {
    ans = Math.round(bits / 8 / 1024);
    q = `Звук (${chName}), глубина ${depth} бит, частота ${freq} Гц, время ${time} с. Найдите объём в КБ (округлите до целого).`;
  }
  return {
    type: 'input',
    q,
    ans,
    hints: [`Используйте формулу V = Ch · t · i · v. Ch = ${ch}, t = ${time}, i = ${depth}, v = ${freq}.`, `Перемножьте: ${ch} × ${time} × ${depth} × ${freq}.`, unit === 'Байтах' ? 'Разделите результат на 8.' : unit === 'КБ' ? 'Разделите на 8, затем на 1024.' : '']
  };
}

function buildModule4() {
  const tasks = [];
  for (let i = 0; i < 5; i++) tasks.push(genSoundStepTask());
  for (let i = 0; i < 5; i++) tasks.push(genSoundFormulaBuild());
  for (let i = 0; i < 10; i++) tasks.push(genSoundInputTask());
  return { id: 'm4', title: '4. Звуковые файлы', desc: 'Каналы, частота, глубина и время', tasks };
}

// МОДУЛЬ 5: Конструктор формул (20 заданий)
function buildModule5() {
  const tasks = [];
  const formulaVariants = [
    { q: 'Соберите формулу для нахождения объёма текста (I):', tokens: ['I', '=', 'k', '·', 'i', 'V', 'm'], ans: 'I=k·i', hints: ['Объём текста = количество символов × вес одного.', 'Используйте умножение.'] },
    { q: 'Соберите формулу для нахождения объёма изображения (I):', tokens: ['I', '=', 'm', '·', 'n', '·', 'i', 'V', 'k'], ans: 'I=m·n·i', hints: ['Объём = ширина × высота × глубина цвета.', 'Перемножьте три величины.'] },
    { q: 'Соберите формулу для нахождения объёма звука (V):', tokens: ['V', '=', 'Ch', '·', 't', '·', 'i', '·', 'v', 'I', 'k'], ans: 'V=Ch·t·i·v', hints: ['Объём звука = каналы × время × глубина × частота.', 'Все параметры перемножаются.'] },
    { q: 'Соберите формулу для нахождения количества цветов (N):', tokens: ['N', '=', '2', '^', 'i', 'I', 'm'], ans: 'N=2^i', hints: ['N = 2 в степени i.', 'Используйте возведение в степень.'] },
    { q: 'Соберите формулу для нахождения глубины цвета (i) из объёма:', tokens: ['i', '=', 'I', '/', '(', 'm', '·', 'n', ')', '+', '-'], ans: 'i=I/(m·n)', hints: ['Выразите i из I = m·n·i.', 'Разделите объём на количество пикселей.'] },
    { q: 'Соберите формулу для нахождения количества символов (k):', tokens: ['k', '=', 'I', '/', 'i', '+', '-', 'V'], ans: 'k=I/i', hints: ['Выразите k из I = k·i.', 'Разделите объём на вес символа.'] },
    { q: 'Соберите формулу для нахождения частоты дискретизации (v):', tokens: ['v', '=', 'V', '/', '(', 'Ch', '·', 't', '·', 'i', ')', '+'], ans: 'v=V/(Ch·t·i)', hints: ['Выразите v из V = Ch·t·i·v.', 'Разделите объём на остальные множители.'] },
    { q: 'Соберите формулу для нахождения времени (t) из объёма звука:', tokens: ['t', '=', 'V', '/', '(', 'Ch', '·', 'i', '·', 'v', ')', '-'], ans: 't=V/(Ch·i·v)', hints: ['Выразите t из V = Ch·t·i·v.', 'Разделите объём на каналы, глубину и частоту.'] },
    { q: 'Соберите формулу для нахождения глубины звука (i):', tokens: ['i', '=', 'V', '/', '(', 'Ch', '·', 't', '·', 'v', ')', '+'], ans: 'i=V/(Ch·t·v)', hints: ['Выразите i из V = Ch·t·i·v.', 'Разделите объём на каналы, время и частоту.'] },
    { q: 'Соберите формулу для нахождения объёма текста через количество символов и алфавит (I):', tokens: ['I', '=', 'k', '·', 'i', 'N', 'V'], ans: 'I=k·i', hints: ['Объём текста = k × i.', 'Используйте умножение.'] }
  ];
  for (let i = 0; i < 10; i++) tasks.push({ type: 'formula_build', ...formulaVariants[i % formulaVariants.length] });

  const choiceVariants = [
    { q: 'Как изменится объём файла, если разрешение изображения увеличить в 2 раза по ширине и в 2 раза по высоте?', options: ['Увеличится в 2 раза', 'Увеличится в 4 раза', 'Увеличится в 8 раз'], ans: 'Увеличится в 4 раза', hints: ['Формула объёма: I = m · n · i.', 'Если m увеличить в 2 раза, а n — в 2 раза, то произведение увеличится в 2 × 2 = 4 раза.'] },
    { q: 'Как изменится объём файла, если глубину цвета увеличить с 8 до 16 бит?', options: ['Увеличится в 2 раза', 'Увеличится в 4 раза', 'Не изменится'], ans: 'Увеличится в 2 раза', hints: ['Объём прямо пропорционален глубине цвета.', '16 / 8 = 2.'] },
    { q: 'Как изменится объём звукового файла, если перейти с моно на стерео?', options: ['Увеличится в 2 раза', 'Уменьшится в 2 раза', 'Не изменится'], ans: 'Увеличится в 2 раза', hints: ['Моно = 1 канал, стерео = 2 канала.', 'Объём пропорционален количеству каналов.'] },
    { q: 'Как изменится объём звукового файла, если частоту дискретизации уменьшить в 2 раза?', options: ['Увеличится в 2 раза', 'Уменьшится в 2 раза', 'Не изменится'], ans: 'Уменьшится в 2 раза', hints: ['Объём прямо пропорционален частоте.', 'Если частоту уменьшить, объём тоже уменьшится.'] },
    { q: 'Как изменится объём текста, если количество символов увеличить в 3 раза?', options: ['Увеличится в 3 раза', 'Увеличится в 9 раз', 'Не изменится'], ans: 'Увеличится в 3 раза', hints: ['I = k · i.', 'Объём прямо пропорционален количеству символов.'] },
    { q: 'Что произойдет с объёмом изображения, если палитру увеличить с 256 до 65536 цветов?', options: ['Увеличится в 2 раза', 'Увеличится в 4 раза', 'Увеличится в 8 раз'], ans: 'Увеличится в 2 раза', hints: ['256 = 2^8 (i=8), 65536 = 2^16 (i=16).', 'Глубина выросла в 16/8 = 2 раза.'] },
    { q: 'Как изменится объём файла, если время записи звука увеличить в 4 раза?', options: ['Увеличится в 2 раза', 'Увеличится в 4 раза', 'Уменьшится в 4 раза'], ans: 'Увеличится в 4 раза', hints: ['Объём звука пропорционален времени.', 'V = Ch · t · i · v.'] },
    { q: 'Как изменится объём, если глубину звука уменьшить в 2 раза, а частоту увеличить в 2 раза?', options: ['Не изменится', 'Увеличится в 2 раза', 'Уменьшится в 2 раза'], ans: 'Не изменится', hints: ['Объём пропорционален произведению i × v.', 'Если один множитель уменьшить в 2 раза, а другой увеличить в 2 раза, произведение не изменится.'] },
    { q: 'Как изменится объём текста, если вес одного символа уменьшить с 16 до 8 бит?', options: ['Увеличится в 2 раза', 'Уменьшится в 2 раза', 'Не изменится'], ans: 'Уменьшится в 2 раза', hints: ['I = k · i.', 'Объём прямо пропорционален весу символа.'] },
    { q: 'Как изменится объём изображения, если и ширину, и высоту увеличить в 3 раза?', options: ['Увеличится в 3 раза', 'Увеличится в 6 раз', 'Увеличится в 9 раз'], ans: 'Увеличится в 9 раз', hints: ['I = m · n · i.', '3 × 3 = 9.'] }
  ];
  for (let i = 0; i < 10; i++) tasks.push({ type: 'choice', ...choiceVariants[i % choiceVariants.length] });

  return { id: 'm5', title: '5. Конструктор формул', desc: 'Сборка формул и логика изменений', tasks };
}

// МОДУЛЬ 6: Задачи ЕГЭ (25 заданий)
function genScanTask() {
  const textPct = pick([40, 50, 60, 70]);
  const imagePct = 100 - textPct;
  const oldDpi = pick([100, 150, 200]);
  const dpiMult = pick([2, 3, 4]);
  const newDpi = oldDpi * dpiMult;
  const oldCompress = randInt(10, 50);
  const newCompress = randInt(10, 80);
  const resolutionMult = dpiMult * dpiMult;
  const oldPercentLeft = 100 - oldCompress;
  const newPercentLeft = 100 - newCompress;
  const newImagePct = imagePct * resolutionMult * (newPercentLeft / oldPercentLeft);
  const newTotal = textPct + newImagePct;
  const answer = Math.round((textPct / newTotal) * 100);
  return {
    type: 'step_by_step',
    q: `Запись содержит текст (${textPct}% объёма) и сканированную копию (${imagePct}%). Копию отсканировали с разрешением ${oldDpi} dpi и сжали на ${oldCompress}%. Затем заменили копию на новую: ${newDpi} dpi, сжатие ${newCompress}%. Сколько процентов объёма будет занимать текст теперь?`,
    steps: [
      { label: 'Во сколько раз увеличилось разрешение (линейно)?', ans: dpiMult, hint: `Было ${oldDpi} dpi, стало ${newDpi} dpi.` },
      { label: 'Во сколько раз увеличилась площадь (объём)?', ans: resolutionMult, hint: 'Разрешение выросло линейно. Площадь растет квадратично.' },
      { label: 'Сколько процентов составляет старая копия после сжатия?', ans: oldPercentLeft, hint: `Сжали на ${oldCompress}%, значит осталось ${oldPercentLeft}%.` },
      { label: 'Сколько процентов составляет новая копия после сжатия?', ans: newPercentLeft, hint: `Сжали на ${newCompress}%, значит осталось ${newPercentLeft}%.` }
    ],
    finalQ: 'Сколько процентов (целое число) теперь занимает текст?',
    finalAns: answer,
    hints: [
      `Пусть весь файл изначально весит 100 единиц. Текст — ${textPct}, картинка — ${imagePct}.`,
      `Новая картинка стала больше в ${resolutionMult} раз (из-за разрешения), но её сильнее сжали. Отношение сжатий: ${newPercentLeft} / ${oldPercentLeft} = ${(newPercentLeft / oldPercentLeft).toFixed(2)}.`,
      `Вес новой картинки = ${imagePct} × ${resolutionMult} × ${(newPercentLeft / oldPercentLeft).toFixed(2)} = ${newImagePct.toFixed(1)}.`,
      `Новый общий вес = ${textPct} + ${newImagePct.toFixed(1)} = ${newTotal.toFixed(1)}.`,
      `Текст весит ${textPct}. Доля от ${newTotal.toFixed(1)} в процентах: (${textPct} / ${newTotal.toFixed(1)}) × 100 = ${answer}%.`
    ]
  };
}

function genVoiceTransferTask() {
  const ch = pick([1, 2]);
  const depth = pick([8, 16, 24]);
  const freq = pick([8000, 16000, 32000, 44100]);
  const time = randInt(30, 120);
  const speed = pick([32000, 64000, 128000]);
  const volume = ch * depth * freq * time;
  const transferTime = Math.ceil(volume / speed);
  return {
    type: 'step_by_step',
    q: `Голосовое сообщение (${ch === 1 ? 'моно' : 'стерео'}) передается со скоростью ${speed} бит/с. Параметры записи: глубина ${depth} бит, частота ${freq} Гц, время ${time} с. Сколько секунд будет передаваться файл?`,
    steps: [
      { label: 'Объём файла в битах', ans: volume, hint: `Используйте формулу V = Ch · t · i · v. ${ch === 1 ? 'Моно = 1 канал' : 'Стерео = 2 канала'}.` }
    ],
    finalQ: 'Время передачи в секундах',
    finalAns: transferTime,
    hints: [
      `Сначала найдите информационный объём файла в битах по формуле V = Ch · t · i · v.`,
      `V = ${ch} × ${time} × ${depth} × ${freq} = ${volume} бит.`,
      `Время передачи = Объём / Скорость. Разделите ${volume} на ${speed} и округлите вверх.`
    ]
  };
}

function genCameraTask() {
  const w = pick([1024, 1280, 1536]);
  const h = pick([768, 960, 1024]);
  const colors = pick([256, 1024, 4096, 8192]);
  const depth = Math.log2(colors);
  const packetSize = pick([50, 100, 150]);
  const speedKB = pick([64, 128, 256]);
  const timeSec = pick([180, 240, 360]);
  const photoBits = w * h * depth;
  const maxBits = speedKB * 1024 * 8 * timeSec;
  const maxPhotos = Math.floor(maxBits / photoBits);
  const percentNeeded = Math.round((maxPhotos / packetSize) * 100);
  const compressPercent = 100 - percentNeeded;
  return {
    type: 'step_by_step',
    q: `Камера делает фото ${w}×${h}, палитра ${colors} цветов. Пакет = ${packetSize} фото. Канал: ${speedKB} КБайт/с. Нужно передать пакет за ${timeSec / 60} минут. На сколько % нужно сжать изображения?`,
    steps: [
      { label: 'Глубина цвета 1 фото (бит)', ans: depth, hint: `N = ${colors}. Какая степень двойки дает ${colors}?` },
      { label: 'Объём 1 фото (в битах)', ans: photoBits, hint: 'I = m · n · i.' },
      { label: 'Максимальный объём данных за указанное время (в битах)', ans: maxBits, hint: `${timeSec / 60} минут = ${timeSec} сек. Скорость ${speedKB} КБ/с = ${speedKB} × 1024 × 8 бит/с. Умножьте.` },
      { label: 'Сколько таких фото влезет в этот объём?', ans: maxPhotos, hint: 'Максимальный объём разделите на объём одного фото.' }
    ],
    finalQ: 'На сколько процентов НУЖНО СЖАТЬ?',
    finalAns: compressPercent,
    hints: [
      `Найдите вес одного фото в битах. Глубина = ${depth} бит. Вес фото = ${w} × ${h} × ${depth} = ${photoBits} бит.`,
      `Сколько бит мы можем передать за ${timeSec / 60} минут? Объём = ${speedKB} КБ/с × 1024 × 8 × ${timeSec} = ${maxBits} бит.`,
      `Сколько таких фото влезет в этот объём? ${maxBits} / ${photoBits} = ${maxPhotos} фото.`,
      `Исходно в пакете ${packetSize} фото, а влезает только ${maxPhotos}. Значит, нужно сжать на ${compressPercent}%.`
    ]
  };
}

function genAlbumDownloadTask() {
  const freq = pick([44100, 48000]);
  const depth = pick([16, 24, 34]);
  const tracks = randInt(10, 15);
  const minutes = randInt(30, 60);
  const seconds = randInt(0, 59);
  const totalSeconds = minutes * 60 + seconds;
  const headerKB = randInt(50, 200);
  const speed = pick([314572800, 157286400]);
  const ch = 2;
  const musicBits = ch * freq * depth * totalSeconds;
  const headerBits = tracks * headerKB * 1024 * 8;
  const totalBits = musicBits + headerBits;
  const downloadTime = Math.floor(totalBits / speed);
  return {
    type: 'step_by_step',
    q: `Альбом: стерео, ${freq} Гц, ${depth} бит. ${tracks} треков, всего ${minutes} мин ${seconds} сек. Каждый трек имеет заголовок ${headerKB} КБайт. Скорость ${speed} бит/с. За сколько секунд скачается альбом?`,
    steps: [
      { label: 'Общее время в секундах', ans: totalSeconds, hint: `${minutes} минут = ${minutes * 60} сек. Плюс ${seconds} сек.` },
      { label: 'Объём всей музыки (в битах)', ans: musicBits, hint: `${ch} × ${freq} × ${depth} × ${totalSeconds}.` },
      { label: 'Объём всех заголовков (в битах)', ans: headerBits, hint: `${tracks} треков × ${headerKB} КБ. Переведите КБ в биты.` },
      { label: 'Общий объём файла (бит)', ans: totalBits, hint: 'Сложите музыку и заголовки.' }
    ],
    finalQ: 'Время скачивания в секундах (целая часть)',
    finalAns: downloadTime,
    hints: [
      `Общее время = ${minutes * 60} + ${seconds} = ${totalSeconds} сек.`,
      `Объём музыки = ${ch} × ${freq} × ${depth} × ${totalSeconds} = ${musicBits} бит.`,
      `Объём заголовков = ${tracks} × ${headerKB} × 1024 × 8 = ${headerBits} бит.`,
      `Общий объём = ${totalBits} бит.`,
      `Время = ${totalBits} / ${speed} = ${downloadTime} сек.`
    ]
  };
}

function genMonoToStereoTask() {
  const sizeMB = randInt(10, 50);
  const depthMult = pick([2, 3, 3.5, 4]);
  const freqMult = pick([0.5, 1, 2]);
  const chMult = 2;
  const newSize = Math.round(sizeMB * chMult * depthMult * freqMult);
  const freqText = freqMult === 0.5 ? 'в 2 раза меньше' : freqMult === 2 ? 'в 2 раза больше' : 'та же';
  return {
    type: 'input',
    q: `Файл моно (${sizeMB} МБ). Записали заново: стерео, разрешение в ${depthMult} раза выше, частота ${freqText}. Сжатия нет. Размер в МБ?`,
    ans: newSize,
    hints: [
      `Исходный: 1 канал, частота f, глубина i.`,
      `Новый: 2 канала, частота ${freqMult}f, глубина ${depthMult}i.`,
      `Перемножаем изменения: 2 × ${depthMult} × ${freqMult} = ${chMult * depthMult * freqMult}.`,
      `Новый размер = ${sizeMB} × ${chMult * depthMult * freqMult} = ${newSize} МБ.`
    ]
  };
}

function buildModule6() {
  const tasks = [];
  for (let i = 0; i < 5; i++) tasks.push(genScanTask());
  for (let i = 0; i < 5; i++) tasks.push(genVoiceTransferTask());
  for (let i = 0; i < 5; i++) tasks.push(genCameraTask());
  for (let i = 0; i < 5; i++) tasks.push(genAlbumDownloadTask());
  for (let i = 0; i < 5; i++) tasks.push(genMonoToStereoTask());
  return { id: 'm6', title: '6. Разбор задач ЕГЭ', desc: 'Сложные задачи с пошаговым разбором', tasks };
}

// ==========================================
// ДВИЖОК ТРЕНАЖЁРА
// ==========================================

function init() {
  state.modules = [
    buildModule1(),
    buildModule2(),
    buildModule3(),
    buildModule4(),
    buildModule5(),
    buildModule6()
  ];
  renderMenu();
}

function goToMenu() {
  el.quiz.hidden = true;
  el.menu.hidden = false;
  renderMenu();
}

function renderMenu() {
  el.modulesGrid.innerHTML = '';
  state.modules.forEach((mod, index) => {
    const card = document.createElement('div');
    card.className = 'module-card';
    card.onclick = () => startModule(index);
    
    const prog = state.progress[mod.id];
    let statusHtml = '';
    if (prog && prog.done) {
      statusHtml = `<div class="module-status status-done">✅ Пройден: ${prog.correct}/${prog.total}</div>`;
    } else {
      statusHtml = `<div class="module-status status-pending">⏳ Не пройден (${mod.tasks.length} заданий)</div>`;
    }

    card.innerHTML = `
      <h3>${mod.title}</h3>
      <p>${mod.desc}</p>
      ${statusHtml}
    `;
    el.modulesGrid.appendChild(card);
  });
}

function startModule(index) {
  state.currentModuleIndex = index;
  state.currentTaskIndex = 0;
  state.score = 0;
  el.menu.hidden = true;
  el.quiz.hidden = false;
  renderTask();
}

function currentTask() {
  return state.modules[state.currentModuleIndex].tasks[state.currentTaskIndex];
}

function renderTask() {
  const task = currentTask();
  const mod = state.modules[state.currentModuleIndex];
  
  state.answered = false;
  state.selection = {};
  state.hintIndex = 0;

  el.moduleTitle.textContent = mod.title;
  el.taskProgressText.textContent = `Задание ${state.currentTaskIndex + 1} из ${mod.tasks.length}`;
  el.progressFill.style.width = `${((state.currentTaskIndex) / mod.tasks.length) * 100}%`;
  
  el.instruction.innerHTML = task.q;
  el.taskBody.innerHTML = '';
  el.feedback.className = 'feedback';
  el.feedback.innerHTML = '';
  
  el.checkBtn.hidden = false;
  el.nextBtn.hidden = true;
  el.hintBtn.hidden = false;
  el.hintBtn.textContent = '💡 Подсказка';
  el.hintBtn.disabled = false;
  
  const hintBox = document.createElement('div');
  hintBox.id = 'hintBox';
  hintBox.className = 'hint-box';
  el.taskBody.appendChild(hintBox);

  if (task.type === 'input') {
    const group = document.createElement('div');
    group.className = 'input-group';
    group.innerHTML = `
      <div class="input-row">
        <label>Ответ:</label>
        <input type="text" id="ansInput" placeholder="Число...">
      </div>
    `;
    el.taskBody.appendChild(group);
    state.selection.input = group.querySelector('#ansInput');
    setTimeout(() => state.selection.input.focus(), 100);
  } 
  else if (task.type === 'choice') {
    const list = document.createElement('div');
    list.className = 'options-list';
    task.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.onclick = () => {
        if (state.answered) return;
        Array.from(list.children).forEach(c => c.classList.remove('selected'));
        btn.classList.add('selected');
        state.selection.choice = opt;
      };
      list.appendChild(btn);
    });
    el.taskBody.appendChild(list);
  }
  else if (task.type === 'step_by_step') {
    const group = document.createElement('div');
    group.className = 'input-group';
    task.steps.forEach((step, i) => {
      const row = document.createElement('div');
      row.className = 'input-row';
      row.innerHTML = `
        <label>${i+1}. ${step.label}</label>
        <input type="text" data-step="${i}" placeholder="Число...">
      `;
      group.appendChild(row);
    });
    
    const finalRow = document.createElement('div');
    finalRow.className = 'input-row';
    finalRow.style.background = '#eff6ff';
    finalRow.style.border = '2px solid #3b82f6';
    finalRow.innerHTML = `
      <label>🏁 ${task.finalQ}</label>
      <input type="text" id="finalAns" placeholder="Ответ...">
    `;
    group.appendChild(finalRow);
    
    el.taskBody.appendChild(group);
    state.selection.steps = group.querySelectorAll('[data-step]');
    state.selection.final = group.querySelector('#finalAns');
    setTimeout(() => state.selection.steps[0]?.focus(), 100);
  }
  else if (task.type === 'match') {
    state.selection.matchLeft = null;
    state.selection.matchedPairs = 0;
    
    const container = document.createElement('div');
    container.className = 'match-container';
    
    const leftCol = document.createElement('div');
    leftCol.className = 'match-col';
    const leftItems = shuffle([...task.left]);
    leftItems.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'match-item';
      btn.textContent = item;
      btn.onclick = () => {
        if (state.answered || btn.classList.contains('matched')) return;
        leftCol.querySelectorAll('.match-item').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.selection.matchLeft = item;
      };
      leftCol.appendChild(btn);
    });
    
    const rightCol = document.createElement('div');
    rightCol.className = 'match-col';
    const rightItems = shuffle([...task.right]);
    rightItems.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'match-item';
      btn.textContent = item;
      btn.onclick = () => {
        if (state.answered || !state.selection.matchLeft || btn.classList.contains('matched')) return;
        
        const leftItem = state.selection.matchLeft;
        const leftBtn = Array.from(leftCol.children).find(b => b.textContent === leftItem);
        
        const leftIdx = task.left.indexOf(leftItem);
        const rightIdx = task.right.indexOf(item);
        
        if (leftIdx === rightIdx) {
          leftBtn.classList.remove('selected');
          leftBtn.classList.add('matched');
          btn.classList.add('matched');
          state.selection.matchedPairs++;
        } else {
          leftBtn.classList.remove('selected');
          leftBtn.classList.add('wrong-flash');
          btn.classList.add('wrong-flash');
          setTimeout(() => {
            leftBtn.classList.remove('wrong-flash');
            btn.classList.remove('wrong-flash');
          }, 500);
        }
        state.selection.matchLeft = null;
      };
      rightCol.appendChild(btn);
    });
    
    container.appendChild(leftCol);
    container.appendChild(rightCol);
    el.taskBody.appendChild(container);
  }
  else if (task.type === 'formula_build') {
    state.selection.formulaStr = '';
    const display = document.createElement('div');
    display.className = 'formula-display';
    display.id = 'formulaDisplay';
    el.taskBody.appendChild(display);
    
    const tokenRow = document.createElement('div');
    tokenRow.className = 'token-row';
    task.tokens.forEach(tok => {
      const btn = document.createElement('button');
      btn.className = 'token-btn';
      btn.textContent = tok;
      btn.onclick = () => {
        if (state.answered) return;
        state.selection.formulaStr += tok;
        display.textContent = state.selection.formulaStr;
      };
      tokenRow.appendChild(btn);
    });
    el.taskBody.appendChild(tokenRow);
    
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-help';
    clearBtn.textContent = 'Стереть';
    clearBtn.style.marginTop = '10px';
    clearBtn.onclick = () => {
      if (state.answered) return;
      state.selection.formulaStr = '';
      display.textContent = '';
    };
    el.taskBody.appendChild(clearBtn);
  }
}

function toggleHelp() {
  el.helpModal.hidden = !el.helpModal.hidden;
}

function showHint() {
  const task = currentTask();
  if (!task.hints || state.hintIndex >= task.hints.length) return;
  
  const hintBox = document.getElementById('hintBox');
  const hints = task.hints;
  
  if (state.hintIndex === 0) {
    hintBox.innerHTML = '';
    hintBox.classList.add('visible');
  }
  
  const p = document.createElement('div');
  p.style.marginBottom = '8px';
  p.innerHTML = `<b>Шаг ${state.hintIndex + 1}:</b> ${hints[state.hintIndex]}`;
  hintBox.appendChild(p);
  
  state.hintIndex++;
  
  if (state.hintIndex >= hints.length) {
    el.hintBtn.disabled = true;
    el.hintBtn.textContent = 'Больше подсказок нет';
  }
}

function checkAnswer() {
  if (state.answered) return;
  const task = currentTask();
  let isCorrect = true;
  let allFilled = true;

  if (task.type === 'input') {
    const val = state.selection.input.value.trim().replace(',', '.');
    if (!val) { allFilled = false; }
    else {
      const num = parseFloat(val);
      if (Math.abs(num - task.ans) > 0.01) {
        isCorrect = false;
        state.selection.input.classList.add('wrong');
        state.selection.input.value = task.ans;
      } else {
        state.selection.input.classList.add('ok');
      }
      state.selection.input.disabled = true;
    }
  } 
  else if (task.type === 'choice') {
    if (!state.selection.choice) { allFilled = false; }
    else {
      const btns = el.taskBody.querySelectorAll('.option-btn');
      btns.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === task.ans) btn.classList.add('ok');
        else if (btn.textContent === state.selection.choice) btn.classList.add('wrong');
      });
      if (state.selection.choice !== task.ans) isCorrect = false;
    }
  }
  else if (task.type === 'match') {
    const totalPairs = task.left.length;
    if (state.selection.matchedPairs < totalPairs) {
      allFilled = false;
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = 'Соедините все пары!';
      return;
    }
  }
  else if (task.type === 'formula_build') {
    if (!state.selection.formulaStr) { allFilled = false; }
    else {
      const userAns = normalizeFormula(state.selection.formulaStr);
      const correctAns = normalizeFormula(task.ans);
      if (userAns !== correctAns) {
        isCorrect = false;
        document.getElementById('formulaDisplay').style.borderColor = 'var(--red)';
        document.getElementById('formulaDisplay').style.color = 'var(--red)';
        const correctDiv = document.createElement('div');
        correctDiv.innerHTML = `<br><b>Правильно:</b> ${task.ans}`;
        correctDiv.style.color = 'var(--green)';
        document.getElementById('formulaDisplay').appendChild(correctDiv);
      } else {
        document.getElementById('formulaDisplay').style.borderColor = 'var(--green)';
        document.getElementById('formulaDisplay').style.color = 'var(--green)';
      }
    }
  }
  else if (task.type === 'step_by_step') {
    task.steps.forEach((step, i) => {
      const inp = state.selection.steps[i];
      const val = parseFloat(inp.value.trim().replace(',', '.'));
      if (isNaN(val)) { allFilled = false; return; }
      if (Math.abs(val - step.ans) > 0.1) {
        isCorrect = false;
        inp.classList.add('wrong');
        inp.value = step.ans;
      } else {
        inp.classList.add('ok');
      }
      inp.disabled = true;
    });

    const fVal = parseFloat(state.selection.final.value.trim().replace(',', '.'));
    if (isNaN(fVal)) { allFilled = false; }
    else {
      if (Math.abs(fVal - task.finalAns) > 0.1) {
        isCorrect = false;
        state.selection.final.classList.add('wrong');
        state.selection.final.value = task.finalAns;
      } else {
        state.selection.final.classList.add('ok');
      }
      state.selection.final.disabled = true;
    }
  }

  if (!allFilled) {
    el.feedback.className = 'feedback error';
    el.feedback.innerHTML = 'Заполните все поля!';
    return;
  }

  state.answered = true;
  el.checkBtn.hidden = true;
  el.nextBtn.hidden = false;
  el.hintBtn.hidden = true;

  if (isCorrect) {
    state.score++;
    el.feedback.className = 'feedback success';
    el.feedback.innerHTML = '✅ Верно! Отличная работа.';
    el.progressFill.style.width = `${((state.currentTaskIndex + 1) / state.modules[state.currentModuleIndex].tasks.length) * 100}%`;
  } else {
    el.feedback.className = 'feedback error';
    el.feedback.innerHTML = '❌ Есть ошибки. Изучите правильные ответы и подсказки.';
  }
}

function nextTask() {
  if (!state.answered) return;
  const mod = state.modules[state.currentModuleIndex];
  
  if (state.currentTaskIndex + 1 < mod.tasks.length) {
    state.currentTaskIndex++;
    renderTask();
  } else {
    state.progress[mod.id] = { correct: state.score, total: mod.tasks.length, done: true };
    alert(`Модуль "${mod.title}" завершен!\nПравильных ответов: ${state.score} из ${mod.tasks.length}`);
    goToMenu();
  }
}

// Запуск
init();