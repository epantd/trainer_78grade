'use strict';

// ==========================================
// УТИЛИТЫ ДЛЯ РАНДОМИЗАЦИИ
// ==========================================
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

// ==========================================
// ГЕНЕРАЦИЯ СЛУЧАЙНОЙ ФАЙЛОВОЙ СИСТЕМЫ
// ==========================================
const extList = ['txt', 'pdf', 'jpeg', 'jpg', 'doc', 'png'];
const nameWords = ['doc', 'img', 'report', 'text', 'data', 'file', 'scan', 'photo', 'note', 'backup', 'archive', 'temp'];

function createRandomFile() {
  const size = randInt(5, 500); // Размер от 5 до 500 КБ
  const nameBase = pick(nameWords);

  // 20% шанс создать файл-обманку
  if (Math.random() < 0.2) {
    const trapType = randInt(1, 4);
    let trapName = '';
    let actualExt = '';

    if (trapType === 1) {
      // Обманка: расширение в середине имени (например, report.txt.pdf)
      actualExt = pick(['pdf', 'docx', 'jpg']);
      trapName = `${nameBase}_${randInt(1,99)}.txt.${actualExt}`;
    } else if (trapType === 2) {
      // Обманка: имя начинается с расширения
      actualExt = pick(['pdf', 'docx', 'jpeg']);
      trapName = `txt_${nameBase}_${randInt(1,99)}.${actualExt}`;
    } else if (trapType === 3) {
      // Обманка: в имени есть jpeg, а расширение jpg
      actualExt = 'jpg';
      trapName = `${nameBase}_jpeg_${randInt(1,99)}.${actualExt}`;
    } else {
      // Обманка: вообще без точки (типа "backup_txt")
      actualExt = 'none';
      trapName = `${nameBase}_txt_${randInt(1,99)}`;
    }

    return {
      name: trapName,
      type: 'file',
      size: size,
      ext: actualExt
    };
  } else {
    // Обычный файл
    const ext = pick(extList);
    return {
      name: `${nameBase}_${randInt(1, 999)}.${ext}`,
      type: 'file',
      size: size,
      ext: ext
    };
  }
}

function createRandomFolder(name, depth = 0) {
  const folder = { name, type: 'folder', children: [] };

  // В каждой папке создаем 5-15 файлов
  const numFiles = randInt(5, 15);
  for (let i = 0; i < numFiles; i++) {
    folder.children.push(createRandomFile());
  }

  // Создаем подпапки
  if (depth < 2) {
    const numSubfolders = randInt(1, 3);
    for (let i = 0; i < numSubfolders; i++) {
      folder.children.push(createRandomFolder(`Том_${i + 1}`, depth + 1));
    }
  }

  return folder;
}

function generateBigFileSystem() {
  return {
    name: 'demo12',
    type: 'folder',
    children: [
      {
        name: 'Живопись',
        type: 'folder',
        children: [
          createRandomFolder('Васнецов'),
          createRandomFolder('Верещагин'),
          createRandomFolder('Репин')
        ]
      },
      {
        name: 'Проза',
        type: 'folder',
        children: [
          createRandomFolder('Куприн'),
          createRandomFolder('Пушкин'),
          createRandomFolder('Толстой'),
          createRandomFolder('Чехов')
        ]
      },
      {
        name: 'Поэзия',
        type: 'folder',
        children: [
          createRandomFolder('Лермонтов'),
          createRandomFolder('Есенин'),
          createRandomFolder('Блок')
        ]
      }
    ]
  };
}

// Вспомогательная функция для преобразования маски в регулярное выражение
// Например, *.txt превращается в /^.*\.txt$/i
function getMaskRegex(mask) {
  if (!mask || mask === '*') return null;
  // Экранируем спецсимволы регулярки, кроме * и ?
  const escaped = mask.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  // Заменяем * на .* и ? на .
  const pattern = '^' + escaped.replace(/\*/g, '.*').replace(/\?/g, '.') + '$';
  return new RegExp(pattern, 'i');
}

// Рекурсивный поиск файлов с поддержкой массива регулярок (для поиска по нескольким расширениям)
function searchFilesRecursive(folder, currentPathArr, regexes, sizeFilter) {
  let results = [];

  for (const item of folder.children) {
    const newPath = [...currentPathArr, item.name];

    if (item.type === 'folder') {
      results = results.concat(searchFilesRecursive(item, newPath, regexes, sizeFilter));
    } else {
      let matchName = true;
      let matchSize = true;

      // Проверка по регулярным выражениям (маскам)
      if (regexes && regexes.length > 0) {
        matchName = regexes.some(regex => regex.test(item.name));
      }

      // Проверка по размеру
      if (sizeFilter) {
        if (sizeFilter.type === '>') matchSize = item.size > sizeFilter.value;
        if (sizeFilter.type === '<') matchSize = item.size < sizeFilter.value;
      }

      if (matchName && matchSize) {
        results.push({ ...item, path: currentPathArr.join(' / ') });
      }
    }
  }

  return results;
}

// Поиск папки по пути
function getFolderByPath(root, pathArr) {
  let current = root;
  for (let folderName of pathArr) {
    const next = current.children.find(c => c.type === 'folder' && c.name === folderName);
    if (next) current = next;
    else return null;
  }
  return current;
}

// ==========================================
// СОСТОЯНИЕ
// ==========================================
const state = {
  modules: [],
  currentModuleIndex: -1,
  currentTaskIndex: 0,
  answered: false,
  progress: {},
  hintIndex: 0,
  fileSystem: null,
  fm: { currentPath: [], searchQuery: '', sizeFilter: 'none' }
};

// ==========================================
// ГЕНЕРАТОРЫ ЗАДАНИЙ
// ==========================================

function buildModule1() {
  const tasks = [];
  const baseTasks = [
    { q: 'Какая маска используется для поиска всех файлов с расширением .txt?', opts: ['*.txt', '?.txt', '*.*', 'txt.*'], ans: '*.txt', hint: 'Звёздочка (*) заменяет любое количество символов.' },
    { q: 'Какая маска найдет все файлы с расширением .pdf?', opts: ['*.pdf', '*.doc', '?.pdf', 'pdf*'], ans: '*.pdf', hint: 'Звёздочка перед точкой означает "любое имя файла".' },
    { q: 'Какая маска найдет все файлы с расширением .txt, имя которых начинается на "report"?', opts: ['report*.txt', 'report?.txt', '*report.txt', 'report.*'], ans: 'report*.txt', hint: 'Звёздочка после слова означает "любое продолжение имени", а .txt ограничивает расширение.' },
    { q: 'Что найдет маска "*.?"?', opts: ['Файлы с расширением из 1 символа', 'Все файлы', 'Файлы без расширения', 'Файлы с именем из 1 символа'], ans: 'Файлы с расширением из 1 символа', hint: 'Вопросительный знак (?) заменяет ровно один символ.' },
    { q: 'Какая маска найдет файлы .jpeg и .jpg одновременно?', opts: ['*.jp?g', '*.jpeg', '*.jpg', '*.j*'], ans: '*.jp?g', hint: 'Вопросительный знак заменит любую букву (e или ничего).' },
    { q: 'Как найти все файлы размером больше 100 КБ?', opts: ['Указать в поиске размер > 100 КБ', 'Написать в поиске *.100', 'Написать в поиске 100*', 'Это невозможно'], ans: 'Указать в поиске размер > 100 КБ', hint: 'В файловых менеджерах есть специальные фильтры по размеру.' },
    { q: 'Как найти все файлы с расширением .docx?', opts: ['*.docx', '*.doc', '?.docx', '*docx'], ans: '*.docx', hint: 'Просто звездочка и точка с расширением.' },
    { q: 'Какая маска найдет все файлы, состоящие ровно из 3 символов в имени (например, abc.txt)?', opts: ['???.txt', '*.txt', '***.txt', '?.txt'], ans: '???.txt', hint: 'Три вопросительных знака означают ровно 3 символа.' },
    { q: 'Какая маска найдет все файлы с расширением .png?', opts: ['*.png', '?.png', '*png', 'png.*'], ans: '*.png', hint: 'Звездочка и точка.' },
    { q: 'Что найдет маска "data_*.csv"?', opts: ['Все csv файлы, начинающиеся на data_', 'Все файлы', 'Файлы с именем data_', 'Файлы .csv без data_'], ans: 'Все csv файлы, начинающиеся на data_', hint: 'Звездочка может заменять любые символы после нижнего подчеркивания.' }
  ];

  const selected = shuffle([...baseTasks]).slice(0, 10);
  selected.forEach(t => {
    tasks.push({ type: 'choice', q: t.q, options: shuffle([...t.opts]), ans: t.ans, hints: [t.hint] });
  });

  return { id: 'm1', title: '1. Теория поиска (Маски)', desc: 'Как работают символы * и ? и поиск по размеру', tasks };
}

function buildModule2() {
  const tasks = [];
  const fs = generateBigFileSystem();

  const folders = [
    { path: ['Живопись', 'Васнецов'], name: 'Васнецов' },
    { path: ['Проза', 'Куприн'], name: 'Куприн' },
    { path: ['Проза', 'Пушкин'], name: 'Пушкин' },
    { path: ['Поэзия', 'Лермонтов'], name: 'Лермонтов' },
    { path: ['Поэзия', 'Есенин'], name: 'Есенин' }
  ];

  const exts = ['txt', 'pdf', 'jpeg', 'jpg'];

  for (let i = 0; i < 10; i++) {
    const folder = folders[i % folders.length];
    const folderObj = getFolderByPath(fs, folder.path);

    if (i < 5) {
      const ext = exts[i % exts.length];
      // Формируем правильную маску и регулярку для поиска
      const regex = getMaskRegex(`*.${ext}`);
      const results = searchFilesRecursive(folderObj, folder.path, [regex], null);

      tasks.push({
        type: 'fm_task',
        q: `Сколько файлов с расширением .${ext} содержится в папке demo12/${folder.path.join('/')} (включая все подпапки)?`,
        initialPath: folder.path,
        search: `*.${ext}`,
        sizeFilter: 'none',
        ans: results.length,
        hints: [`Перейдите в папку ${folder.name}.`, `В строке поиска введите *.${ext}.`, 'Обратите внимание, что поиск идет и по подпапкам (Том_1, Том_2 и т.д.).']
      });
    } else {
      const sizeLimit = pick([50, 80, 100, 150]);
      const isGreater = Math.random() > 0.5;
      const results = searchFilesRecursive(folderObj, folder.path, null, { type: isGreater ? '>' : '<', value: sizeLimit });

      tasks.push({
        type: 'fm_task',
        q: `Сколько файлов размером ${isGreater ? 'больше' : 'меньше'} ${sizeLimit} КБ содержится в папке demo12/${folder.path.join('/')} (включая все подпапки)?`,
        initialPath: folder.path,
        search: `*`,
        sizeFilter: isGreater ? `>${sizeLimit}` : `<${sizeLimit}`,
        ans: results.length,
        hints: [`Перейдите в папку ${folder.name}.`, `В поиске оставьте "*", а в фильтре размера выберите "${isGreater ? '>' : '<'} ${sizeLimit} КБ".`]
      });
    }
  }

  return { id: 'm2', title: '2. Базовый поиск', desc: 'Поиск по расширению или размеру в одной папке', tasks, fs };
}

function buildModule3() {
  const tasks = [];
  const fs = generateBigFileSystem();

  const folderPairs = [
    [{ path: ['Живопись', 'Васнецов'], name: 'Васнецов' }, { path: ['Живопись', 'Верещагин'], name: 'Верещагин' }],
    [{ path: ['Проза', 'Куприн'], name: 'Куприн' }, { path: ['Проза', 'Пушкин'], name: 'Пушкин' }],
    [{ path: ['Поэзия', 'Лермонтов'], name: 'Лермонтов' }, { path: ['Поэзия', 'Есенин'], name: 'Есенин' }],
    [{ path: ['Проза', 'Толстой'], name: 'Толстой' }, { path: ['Проза', 'Чехов'], name: 'Чехов' }]
  ];

  const exts = ['txt', 'pdf', 'jpeg', 'jpg'];

  for (let i = 0; i < 10; i++) {
    const pair = folderPairs[i % folderPairs.length];
    const f1 = getFolderByPath(fs, pair[0].path);
    const f2 = getFolderByPath(fs, pair[1].path);

    if (i < 5) {
      const ext1 = exts[i % exts.length];
      const ext2 = exts[(i + 1) % exts.length];

      const regex1 = getMaskRegex(`*.${ext1}`);
      const regex2 = getMaskRegex(`*.${ext2}`);

      const res1 = searchFilesRecursive(f1, pair[0].path, [regex1, regex2], null);
      const res2 = searchFilesRecursive(f2, pair[1].path, [regex1, regex2], null);
      const total = res1.length + res2.length;

      tasks.push({
        type: 'fm_task',
        q: `Сколько всего файлов с расширениями .${ext1} и .${ext2} содержится в папках ${pair[0].name} и ${pair[1].name} (включая подпапки)?`,
        initialPath: pair[0].path,
        search: `*.${ext1}`,
        sizeFilter: 'none',
        ans: total,
        hints: [
          `Посчитайте файлы .${ext1} и .${ext2} в папке ${pair[0].name} (с учетом подпапок).`,
          `Затем перейдите в папку ${pair[1].name} и сделайте то же самое.`,
          'Сложите оба результата.'
        ]
      });
    } else {
      const sizeLimit = pick([50, 80, 100]);
      const isGreater = Math.random() > 0.5;

      const res1 = searchFilesRecursive(f1, pair[0].path, null, { type: isGreater ? '>' : '<', value: sizeLimit });
      const res2 = searchFilesRecursive(f2, pair[1].path, null, { type: isGreater ? '>' : '<', value: sizeLimit });
      const total = res1.length + res2.length;

      tasks.push({
        type: 'fm_task',
        q: `Сколько файлов размером ${isGreater ? 'больше' : 'меньше'} ${sizeLimit} КБ содержится в папках ${pair[0].name} и ${pair[1].name} (включая подпапки)?`,
        initialPath: pair[0].path,
        search: `*`,
        sizeFilter: isGreater ? `>${sizeLimit}` : `<${sizeLimit}`,
        ans: total,
        hints: [
          `Посчитайте файлы в ${pair[0].name} с фильтром "${isGreater ? '>' : '<'} ${sizeLimit} КБ" (с учетом подпапок).`,
          `Перейдите в ${pair[1].name} и сделайте то же самое.`,
          'Сложите результаты.'
        ]
      });
    }
  }

  return { id: 'm3', title: '3. Сложный поиск', desc: 'Поиск в нескольких папках и по нескольким критериям', tasks, fs };
}

// ==========================================
// ДВИЖОК ТРЕНАЖЁРА
// ==========================================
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
  nextBtn: document.getElementById('nextBtn')
};

function init() {
  state.modules = [buildModule1(), buildModule2(), buildModule3()];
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
    let statusHtml = prog && prog.done
      ? `<div style="color:var(--green); font-size:13px; font-weight:bold; margin-top:10px;">✅ Пройден: ${prog.correct}/${prog.total}</div>`
      : `<div style="color:var(--amber); font-size:13px; font-weight:bold; margin-top:10px;">⏳ Не пройден (${mod.tasks.length} заданий)</div>`;

    card.innerHTML = `<h3>${mod.title}</h3><p>${mod.desc}</p>${statusHtml}`;
    el.modulesGrid.appendChild(card);
  });
}

function startModule(index) {
  state.currentModuleIndex = index;
  state.currentTaskIndex = 0;
  state.score = 0;

  if (index > 0) {
    state.modules[index] = index === 1 ? buildModule2() : buildModule3();
  }
  state.fileSystem = state.modules[index].fs;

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

  if (task.type === 'choice') {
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
        state.selection = opt;
      };
      list.appendChild(btn);
    });
    el.taskBody.appendChild(list);
  }
  else if (task.type === 'fm_task') {
    state.fm.currentPath = [...task.initialPath];
    state.fm.searchQuery = '';
    state.fm.sizeFilter = 'none';

    renderFileManager(task, el.taskBody);

    const ansBlock = document.createElement('div');
    ansBlock.className = 'search-answer-block';
    ansBlock.innerHTML = `<label style="font-weight:600;">Сколько файлов вы нашли?</label><input type="number" id="fmAnswer" placeholder="Число">`;
    el.taskBody.appendChild(ansBlock);
    state.selection = ansBlock.querySelector('#fmAnswer');
  }
}

function renderFileManager(task, container) {
  const fmWindow = document.createElement('div');
  fmWindow.className = 'fm-window';
  let pathStr = 'demo12 / ' + state.fm.currentPath.join(' / ');

  fmWindow.innerHTML = `
    <div class="fm-toolbar">
      <button class="fm-nav-btn" onclick="fmGoBack()">←</button>
      <div class="fm-path">${pathStr}</div>
      <div class="fm-search-box">
        <span>🔍</span>
        <input type="text" id="fmSearchInput" placeholder="Поиск (например, *.txt)" value="${state.fm.searchQuery}">
      </div>
      <select id="fmSizeFilter" style="background:#222; color:white; border:1px solid #444; border-radius:4px; padding:4px;">
        <option value="none">Любой размер</option>
        <option value="<50">Меньше 50 КБ</option>
        <option value=">50">Больше 50 КБ</option>
        <option value=">80">Больше 80 КБ</option>
        <option value=">100">Больше 100 КБ</option>
        <option value=">150">Больше 150 КБ</option>
      </select>
    </div>
    <div class="fm-main">
      <div class="fm-sidebar" id="fmSidebar"></div>
      <div class="fm-content">
        <div class="fm-list-header">
          <span>Имя файла / Папка</span>
          <span>Размер</span>
          <span>Тип</span>
        </div>
        <div class="fm-list" id="fmList"></div>
      </div>
    </div>
    <div class="fm-statusbar">
      <span id="fmStatusText">Элементов: 0</span>
      <span>Свободно: 4.2 ГБ</span>
    </div>
  `;

  container.appendChild(fmWindow);

  const sidebar = fmWindow.querySelector('#fmSidebar');
  const shortcuts = [
    { name: 'demo12', path: [] },
    { name: 'Живопись', path: ['Живопись'] },
    { name: 'Проза', path: ['Проза'] },
    { name: 'Поэзия', path: ['Поэзия'] }
  ];

  shortcuts.forEach(s => {
    const item = document.createElement('div');
    item.className = 'fm-sidebar-item';
    item.innerHTML = `<span>📁</span> ${s.name}`;
    item.onclick = () => {
      state.fm.currentPath = [...s.path];
      updateFMList(task);
    };
    sidebar.appendChild(item);
  });

  fmWindow.querySelector('#fmSearchInput').addEventListener('input', (e) => {
    state.fm.searchQuery = e.target.value;
    updateFMList(task);
  });

  fmWindow.querySelector('#fmSizeFilter').addEventListener('change', (e) => {
    state.fm.sizeFilter = e.target.value;
    updateFMList(task);
  });

  updateFMList(task);
}

function getCurrentFolder() {
  let current = state.fileSystem;
  for (const dir of state.fm.currentPath) {
    const found = current.children.find(c => c.name === dir && c.type === 'folder');
    if (found) current = found;
  }
  return current;
}

function updateFMList(task) {
  const listEl = document.getElementById('fmList');
  const statusEl = document.getElementById('fmStatusText');
  const sidebarEl = document.getElementById('fmSidebar');
  const pathEl = document.querySelector('.fm-path');

  if (!listEl) return;

  pathEl.textContent = 'demo12 / ' + state.fm.currentPath.join(' / ');

  const shortcuts = [
    { name: 'demo12', path: [] },
    { name: 'Живопись', path: ['Живопись'] },
    { name: 'Проза', path: ['Проза'] },
    { name: 'Поэзия', path: ['Поэзия'] }
  ];
  sidebarEl.querySelectorAll('.fm-sidebar-item').forEach((item, idx) => {
    item.classList.toggle('active', JSON.stringify(state.fm.currentPath) === JSON.stringify(shortcuts[idx].path));
  });

  const currentFolder = getCurrentFolder();
  const q = state.fm.searchQuery.trim();
  const sizeFilterStr = state.fm.sizeFilter;

  let itemsToShow = [];
  let isSearching = (q !== '' && q !== '*') || sizeFilterStr !== 'none';

  if (isSearching) {
    // Формируем регулярку из маски
    let regex = getMaskRegex(q);
    let regexes = regex ? [regex] : [];

    let sizeFilter = null;
    if (sizeFilterStr !== 'none') {
      const type = sizeFilterStr[0];
      const val = parseInt(sizeFilterStr.substring(1), 10);
      sizeFilter = { type, value: val };
    }

    // Ищем рекурсивно
    itemsToShow = searchFilesRecursive(currentFolder, state.fm.currentPath, regexes, sizeFilter);
  } else {
    // Показываем содержимое текущей папки
    const folders = currentFolder.children.filter(c => c.type === 'folder').map(c => ({...c, path: state.fm.currentPath.join(' / ')}));
    const files = currentFolder.children.filter(c => c.type === 'file').map(c => ({...c, path: state.fm.currentPath.join(' / ')}));
    itemsToShow = [...folders, ...files];
  }

  // Рендер списка
  listEl.innerHTML = '';
  if (itemsToShow.length === 0) {
    listEl.innerHTML = `<div style="padding:20px; text-align:center; color:#888;">Файлы не найдены</div>`;
  } else {
    itemsToShow.forEach(item => {
      const row = document.createElement('div');
      row.className = 'fm-item';

      let icon = '📄';
      if (item.type === 'folder') icon = '📁';
      else if (item.ext === 'txt') icon = '📝';
      else if (item.ext === 'pdf') icon = '📕';
      else if (['jpeg', 'jpg', 'png'].includes(item.ext)) icon = '🖼️';

      const pathHtml = (isSearching && item.type === 'file') ? `<div class="fm-item-path">${item.path}</div>` : '';

      row.innerHTML = `
        <div class="fm-item-name">
          <span class="fm-item-icon">${icon}</span>
          <div style="display:flex; flex-direction:column;">
            ${item.name}
            ${pathHtml}
          </div>
        </div>
        <div>${item.type === 'folder' ? '—' : item.size + ' КБ'}</div>
        <div>${item.type === 'folder' ? 'Папка' : (item.ext !== 'none' ? item.ext.toUpperCase() + ' файл' : 'Файл')}</div>
      `;

      if (item.type === 'folder') {
        row.ondblclick = () => {
          state.fm.currentPath.push(item.name);
          state.fm.searchQuery = '';
          document.getElementById('fmSearchInput').value = '';
          updateFMList(task);
        };
      }

      listEl.appendChild(row);
    });
  }

  if (isSearching) {
    statusEl.innerHTML = `<b>Найдено файлов: ${itemsToShow.length}</b>`;
  } else {
    statusEl.textContent = `Элементов в папке: ${itemsToShow.length}`;
  }
}

function fmGoBack() {
  if (state.fm.currentPath.length > 0) {
    state.fm.currentPath.pop();
    updateFMList(currentTask());
  }
}

function showHint() {
  const task = currentTask();
  if (!task.hints || state.hintIndex >= task.hints.length) return;

  const hintBox = document.getElementById('hintBox');
  if (state.hintIndex === 0) {
    hintBox.innerHTML = '';
    hintBox.classList.add('visible');
  }

  const p = document.createElement('div');
  p.style.marginBottom = '8px';
  p.innerHTML = `<b>Шаг ${state.hintIndex + 1}:</b> ${task.hints[state.hintIndex]}`;
  hintBox.appendChild(p);

  state.hintIndex++;

  if (state.hintIndex >= task.hints.length) {
    el.hintBtn.disabled = true;
    el.hintBtn.textContent = 'Больше подсказок нет';
  }
}

function checkAnswer() {
  if (state.answered) return;
  const task = currentTask();
  let isCorrect = false;

  if (task.type === 'choice') {
    if (!state.selection) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = 'Выберите вариант!';
      return;
    }
    const btns = el.taskBody.querySelectorAll('.option-btn');
    btns.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === task.ans) btn.classList.add('ok');
      else if (btn.textContent === state.selection) btn.classList.add('wrong');
    });
    isCorrect = (state.selection === task.ans);
  }
  else if (task.type === 'fm_task') {
    const val = parseInt(state.selection.value.trim(), 10);
    if (isNaN(val)) {
      el.feedback.className = 'feedback error';
      el.feedback.innerHTML = 'Введите число!';
      return;
    }
    isCorrect = (val === task.ans);
    if (isCorrect) state.selection.classList.add('ok');
    else {
      state.selection.classList.add('wrong');
      state.selection.value = task.ans;
    }
    state.selection.disabled = true;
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
    el.feedback.innerHTML = `❌ Неверно. Правильный ответ: ${task.ans}`;
  }
}

function nextTask() {
  if (!state.answered) return;
  const mod = state.modules[state.currentModuleIndex];

  if (state.currentTaskIndex + 1 < mod.tasks.length) {
    state.currentTaskIndex++;
    renderTask();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    state.progress[mod.id] = { correct: state.score, total: mod.tasks.length, done: true };
    alert(`Модуль "${mod.title}" завершен!\nПравильных ответов: ${state.score} из ${mod.tasks.length}`);
    goToMenu();
  }
}

// Запуск
init();
