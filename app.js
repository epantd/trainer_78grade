/* =========================================================
   ГЛАВНОЕ МЕНЮ ТРЕНАЖЁРОВ
   ========================================================= */

/* ---------- Системы проверочных работ и их официальные задания ---------- */
const SYSTEMS = {
  vpr7: {
    label: 'ВПР 7',
    title: 'ВПР · 7 класс',
    tasks: {
      1: 'Устройство компьютера',
      2: 'Файловая система организации данных',
      3: 'Расширение файлов',
      4: 'Кодировка адреса файла',
      5: 'Решение логических задач табличным способом',
      6: 'Кодирование и декодирование информации',
      7: 'Определение объёма информации',
      8: 'Количественные параметры информационных объектов. Информационный объём',
      9: 'Кодирование и декодирование информации. Передача информации',
      10: 'Количественные параметры информационных объектов',
      11: 'Кодирование цвета',
      12: 'Форматирование текста',
      13: 'Использование поиска ОС и текстового редактора',
      14: 'Создание презентации или форматирование текста',
      15: 'Работа в графическом редакторе'
    }
  },
  vpr8: {
    label: 'ВПР 8',
    title: 'ВПР · 8 класс',
    tasks: {
      1: 'Перевод чисел в различные системы счисления',
      2: 'Кодирование чисел в различных системах счисления',
      3: 'Действия с числами в восьмеричной и шестнадцатеричной системах счисления',
      4: 'Действия с числами в двоичной системе счисления',
      5: 'Значение логического выражения',
      6: 'Построение таблиц истинности логического выражения. Выражения для двух высказываний',
      7: 'Простой линейный алгоритм для формального исполнителя',
      8: 'Анализ результатов работы простейших алгоритмов',
      9: 'Программа с условным оператором',
      10: 'Построение таблиц истинности логического выражения. Выражения для трёх и более высказываний',
      11: 'Определение результатов работы простейших алгоритмов',
      12: 'Короткий алгоритм в различных средах исполнения'
    }
  },
  oge: {
    label: 'ОГЭ',
    title: 'ОГЭ · 9 класс',
    tasks: {
      1: 'Количественные параметры информационных объектов',
      2: 'Кодирование и декодирование информации',
      3: 'Значение логического выражения',
      4: 'Формальные описания реальных объектов и процессов',
      5: 'Простой линейный алгоритм для формального исполнителя',
      6: 'Программа с условным оператором',
      7: 'Информационно-коммуникационные технологии',
      8: 'Запросы для поисковых систем с использованием логических выражений',
      9: 'Анализирование информации, представленной в виде схем',
      10: 'Сравнение чисел в различных системах счисления',
      11: 'Использование поиска ОС и текстового редактора',
      12: 'Использование поисковых средств операционной системы',
      13: 'Создание презентации или форматирование текста',
      14: 'Обработка большого массива данных',
      15: 'Короткий алгоритм в различных средах исполнения',
      16: 'Программирование'
    }
  }
};

function taskLink(topic) {
  return topic.path;
}

const GRADES = [
  {
    id: 7,
    title: '7 класс',
    topics: [
      {
        quarter: 'II четверть',
        title: 'Устройства компьютера',
        desc: 'Ввод и вывод информации, оперативная и долговременная память, внутренние и внешние устройства, порты.',
        emoji: '🖥️',
        path: '7grade/second/devices/index.html',
        tasks: { vpr7: [1] }
      },
      {
        quarter: 'II четверть',
        title: 'Файловая система',
        desc: 'Папки, файлы, полные пути, переходы вверх и вниз по дереву каталогов, задачи с перемещением и удалением.',
        emoji: '📁',
        path: '7grade/second/file_system/index.html',
        tasks: { vpr7: [2] }
      },
      {
        quarter: 'II четверть',
        title: 'Расширения файлов',
        desc: 'Типы файлов, категории расширений и соответствия.',
        emoji: '📃',
        path: '7grade/second/file_ext/index.html',
        tasks: { vpr7: [3] }
      },
      {
        quarter: 'II четверть',
        title: 'Адрес файла в сети Интернет',
        desc: 'Составляющие полного адреса файла и его правильное написание.',
        emoji: '🌐',
        path: '7grade/second/file_adress/index.html',
        tasks: { vpr7: [4], oge: [7] }
      },
      {
        quarter: 'III четверть',
        title: 'Единицы измерения информации.',
        desc: 'Единицы измерения информации, перевод из одних единиц измерения в другие, счет различных единиц измерения.',
        emoji: 'ℹ️',
        path: '7grade/third/measure_units/index.html'
      },
      {
        quarter: 'III четверть',
        title: 'Определение объема информации.',
        desc: 'Счет различных единиц измерения, определение объема информации и вместимости хранителей информации.',
        emoji: '💾',
        path: '7grade/third/data_amount/index.html',
        tasks: { vpr7: [7]}
      },
      {
        quarter: 'III четверть',
        title: 'Количественные параметры информационных объектов.',
        desc: 'Счет различных единиц измерения,Количественные параметры информационных объектов. Информационный объем',
        emoji: '📚',
        path: '7grade/third/data_measure/index.html',
        tasks: { vpr7: [8]}
      }
    ]
  },
  {
    id: 8,
    title: '8 класс',
    topics: [
      {
        quarter: 'II четверть',
        title: 'Таблицы истинности · часть 1',
        desc: 'Построение таблиц истинности для логических выражений.',
        emoji: '🧮',
        path: '8grade/second/truth_part1/index.html',
        tasks: { vpr8: [6] }
      },
      {
        quarter: 'II четверть',
        title: 'Таблицы истинности · часть 2',
        desc: 'Случайные выражения с импликацией и эквивалентностью, порядок действий и таблицы истинности.',
        emoji: '🔣',
        path: '8grade/second/truth_part2/index.html',
        tasks: { vpr8: [10] }
      },
      {
        quarter: 'II четверть',
        title: 'Логические высказывания',
        desc: 'Что такое высказывание, простые и составные, отрицание.',
        emoji: '🧠',
        path: '8grade/second/logic/index.html',
        tasks: { vpr8: [5], oge: [3] }
      },
      {
        quarter: 'II четверть',
        title: 'Логические элементы',
        desc: 'Решение задач с различными логическими элементами с помощью кругов Эйлера-Венна.',
        emoji: '⭕',
        path: '8grade/second/logic_element/index.html',
        tasks: { oge: [8] }
      },
      {
        quarter: 'II четверть',
        title: 'Логические элементы c меню',
        desc: 'Решение задач с различными логическими элементами с помощью кругов Эйлера-Венна.',
        emoji: '⭕',
        path: '8grade/second/logic-menu/index.html'
      },
      {
        quarter: 'III четверть',
        title: 'Следование и ветвление',
        desc: 'Алгоритмические конструкции следования и ветвления. Составление блок-схем.',
        emoji: '🧩',
        path: '8grade/third/sequence_branching/index.html',
        tasks: { vpr8: [9], oge: [6] }
      },
      {
        quarter: 'III четверть',
        title: 'Цикл с предусловием и постусловием.',
        desc: 'Алгоритмические конструкции циклов. Составление блок-схем.',
        emoji: '🔄',
        path: '8grade/third/cycle/index.html'
      },
      {
        quarter: 'III четверть',
        title: 'Исполнитель "робот"',
        desc: 'Использование исполнителя "Робот" в среде разработки "КУМИР".',
        emoji: '🤖',
        path: '8grade/third/kumir/index.html',
        tasks: { vpr8: [12], oge: [15] }
      },
      {
        quarter: 'III четверть',
        title: 'Исполнители "Альфа", "Гамма", "Омега"',
        desc: 'Арифмитические действия путем выполнения команд различных исполнителей.',
        emoji: '🔢',
        path: '8grade/third/kumir/index.html',
        tasks: { vpr8: [7], oge: [5] }
      },
      {
        quarter: 'III четверть',
        title: 'Исполнители "Чертежник"',
        desc: 'Вычисление перемещений на декартовой системе координат путем арифмитический действий.',
        emoji: '✏️',
        path: '8grade/third/draftsman/index.html',
        tasks: { vpr8: [8] }
      }
    ]
  },
  {
    id: 9,
    title: '9 класс',
    topics: [
      {
        quarter: 'II четверть',
        title: 'Однотабличные базы данных',
        desc: 'Сортировка, фильтрация, подсчёт ячеек и построение диаграмм на основе таблиц (интерфейс как в LibreOffice Calc).',
        emoji: '📊',
        path: '9grade/base/index.html',
        tasks: { oge: [14] }
      },
      {
        quarter: 'II четверть',
        title: 'Количество путей в графе',
        desc: 'Нахождение количества путей из одной вершины в другую по схеме дорог.',
        emoji: '🕸️',
        path: '9grade/graphs/index.html',
        tasks: { oge: [9] }
      },
      {
        quarter: 'II четверть',
        title: 'Длина пути с построением графа',
        desc: 'Поиск кратчайшего пути с построением графа по картинке',
        emoji: '📏',
        path: '9grade/base_graphs/index.html',
        tasks: { oge: [4] }
      },
      {
        quarter: 'IV четверть',
        title: 'Использование поисковых систем',
        desc: 'Использование поисковых систем в операционной системе Astra Linux',
        emoji: '🔎',
        path: '9grade/file_manager/index.html',
        tasks: { oge: [12] }
      },
      {
        quarter: 'IV четверть',
        title: 'Использование поиска текстового редактора',
        desc: 'Использование поисковых систем в операционной системе Astra Linux и текстовых редакторах.',
        emoji: '🕵️',
        path: '9grade/file_search/index.html',
        tasks: { vpr7: [13], oge: [11] }
      }
    ]
  },
  {
    id: 10,
    title: '10–11 класс',
    topics: [
      {
        quarter: 'II четверть',
        title: 'Сети TCP/IP: Маски и адреса',
        desc: 'IP-адреса, маски подсети, адрес сети и узла, задачи на количество компьютеров. решение задания №13 из ЕГЭ.',
        emoji: '🌐',
        path: 'st_grade/ten_ip/index.html'
      },
      {
        quarter: 'II четверть',
        title: 'Параллельные процессы',
        desc: 'Универсальный алгоритм решения задания №22 с использованием Excel (функция ВПР, диаграмма Ганта и инструмент «Поиск решения»).',
        emoji: '📊',
        path: 'st_grade/many_proces/index.html'
      },
      {
        quarter: 'II четверть',
        title: 'Параллельные процессы 2 Часть',
        desc: 'Универсальный алгоритм решения задания №22 с использованием Excel (функция ВПР, диаграмма Ганта и инструмент «Поиск решения»).',
        emoji: '📊',
        path: 'st_grade/many_proces_2/index.html'
      },
      {
        quarter: 'II четверть',
        title: 'Логические выражения',
        desc: 'Преобразование логических выражений в ДНФ и нахождение неизвестного. Решение одной из вариация 15 задания из ЕГЭ.',
        emoji: '🔤',
        path: 'st_grade/logic_element/index.html'
      },
      {
        quarter: 'II четверть',
        title: 'Обработка и хранение информации',
        desc: 'Хранение и передача текстовых документов, звуковых файлов и изображений. Решение задания №7 из ЕГЭ.',
        emoji: 'ℹ️',
        path: 'st_grade/infomation/index.html'
      },
      {
        quarter: 'II четверть',
        title: 'Машина Тьюринга',
        desc: 'Исполнитель Машины Тьюринга, счет с помощью ленты и каретки, решение задания №12 из ЕГЭ.',
        emoji: '🔻',
        path: 'st_grade/executor_mt/index.html'
      },
      {
        quarter: 'II четверть',
        title: 'Машина Тьюринга Часть 2',
        desc: 'Исполнитель Машины Тьюринга, счет с помощью ленты и каретки, решение задания №12 из ЕГЭ.',
        emoji: '🔻',
        path: 'st_grade/executor_mt2/index.html'
      }
    ]
  }
];

/* ---------------------- DOM ---------------------- */

const el = {
  appSubtitle:  document.getElementById('appSubtitle'),
  screenGrades: document.getElementById('screen-grades'),
  screenTopics: document.getElementById('screen-topics'),
  gradeList:    document.getElementById('gradeList'),
  topicList:    document.getElementById('topicList'),
  backBtn:      document.getElementById('backBtn')
};

const modal = {
  root:  document.getElementById('taskModal'),
  title: document.getElementById('modalTitle'),
  sub:   document.getElementById('modalSub'),
  body:  document.getElementById('modalBody')
};

/* ---------------------- УТИЛИТЫ ---------------------- */

function plural(n, one, few, many) {
  const n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return n + ' ' + one;
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return n + ' ' + few;
  return n + ' ' + many;
}

// Собираем общую карту: к какому экзамену и номеру относится какая ваша тема
const taskMap = {};
GRADES.forEach(grade => {
  grade.topics.forEach(topic => {
    if (topic.tasks) {
      Object.keys(topic.tasks).forEach(sys => {
        if (!taskMap[sys]) taskMap[sys] = {};
        topic.tasks[sys].forEach(num => {
          taskMap[sys][num] = topic;
        });
      });
    }
  });
});

/* ---------------------- ЭКРАН КЛАССОВ ---------------------- */

function renderGrades() {
  el.gradeList.innerHTML = '';
  GRADES.forEach((grade) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'grade-card';

    btn.innerHTML =
      '<span class="grade-num">' + grade.id + '</span>' +
      '<span class="grade-body">' +
        '<span class="grade-title">' + grade.title + '</span>' +
        '<span class="grade-sub">' + plural(grade.topics.length, 'тема', 'темы', 'тем') + '</span>' +
      '</span>';

    btn.addEventListener('click', () => openGrade(grade));
    el.gradeList.appendChild(btn);
  });
}

function showGrades() {
  el.screenGrades.hidden = false;
  el.screenTopics.hidden = true;
  el.appSubtitle.textContent = 'Выберите класс';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------------------- ЭКРАН ТЕМ ---------------------- */

function openGrade(grade) {
  el.screenGrades.hidden = true;
  el.screenTopics.hidden = false;
  el.appSubtitle.textContent = grade.title + ' · выберите тему';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  el.topicList.innerHTML = '';

  const quarters = [];
  grade.topics.forEach((topic) => {
    let q = quarters.find((x) => x.name === topic.quarter);
    if (!q) { q = { name: topic.quarter, topics: [] }; quarters.push(q); }
    q.topics.push(topic);
  });

  quarters.forEach((q) => {
    const heading = document.createElement('h2');
    heading.className = 'quarter-title';
    heading.textContent = q.name;
    el.topicList.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'topics';

    q.topics.forEach((topic) => {
      grid.appendChild(buildTopicCard(topic));
    });

    el.topicList.appendChild(grid);
  });
}

function buildTopicCard(topic) {
  const unavailable = topic.available === false;
  const card = document.createElement('div');
  card.className = 'topic-card' + (unavailable ? ' disabled' : '');

  const systemKeys = Object.keys(topic.tasks || {}).filter(
    (k) => SYSTEMS[k] && Array.isArray(topic.tasks[k]) && topic.tasks[k].length
  );

  const titleHtml = unavailable
    ? '<span class="topic-link topic-link--disabled">' + topic.title + '</span>'
    : '<a class="topic-link" href="' + topic.path + '">' + topic.title + '</a>';

  let tagsHtml = '';
  if (systemKeys.length) {
    tagsHtml = '<span class="topic-tags">' +
      systemKeys.map((k) =>
        '<button type="button" class="tag tag--' + k + '" data-system="' + k + '">' +
          SYSTEMS[k].label +
        '</button>'
      ).join('') +
      '</span>';
  }

  card.innerHTML =
    '<span class="topic-emoji">' + topic.emoji + '</span>' +
    '<h3 class="topic-head">' + titleHtml + tagsHtml + '</h3>' +
    '<p>' + topic.desc + '</p>' +
    '<span class="topic-open">' + (unavailable ? 'Скоро' : 'Открыть →') + '</span>';

  card.querySelectorAll('.tag').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openTaskModal(btn.dataset.system);
    });
  });

  return card;
}

/* ---------------------- МОДАЛКА СПИСКА ЗАДАНИЙ ---------------------- */

function openTaskModal(systemKey) {
  const system = SYSTEMS[systemKey];
  if (!system) return;

  modal.title.textContent = system.title;
  modal.sub.textContent = 'Перечень всех заданий. Нажмите на доступное, чтобы перейти к тренажёру.';
  modal.body.innerHTML = '';

  const list = document.createElement('div');
  list.className = 'task-list';

  const sysMap = taskMap[systemKey] || {};

  // Проходимся по всем официальным заданиям экзамена
  for (const [numStr, officialName] of Object.entries(system.tasks)) {
    const num = parseInt(numStr, 10);
    const matchedTopic = sysMap[num];

    if (matchedTopic) {
      // --- Задание с тренажёром ---
      const row = document.createElement('a');
      row.className = 'task-row task-row--available';
      row.href = taskLink(matchedTopic);
      
      row.innerHTML =
        '<span class="task-num">' + num + '</span>' +
        '<span class="task-info">' +
          '<span class="task-official">' + officialName + '</span>' +
          '<span class="task-trainer">▶ Тренажёр: ' + matchedTopic.emoji + ' ' + matchedTopic.title + '</span>' +
        '</span>' +
        '<span class="task-arrow">→</span>';
        
      row.addEventListener('click', () => closeTaskModal());
      list.appendChild(row);
    } else {
      // --- Задание без тренажёра ---
      const row = document.createElement('div');
      row.className = 'task-row task-row--disabled';
      
      row.innerHTML =
        '<span class="task-num">' + num + '</span>' +
        '<span class="task-info">' +
          '<span class="task-official">' + officialName + '</span>' +
        '</span>';
        
      list.appendChild(row);
    }
  }

  modal.body.appendChild(list);
  modal.root.hidden = false;
  document.body.classList.add('modal-open');
}

function closeTaskModal() {
  modal.root.hidden = true;
  document.body.classList.remove('modal-open');
}

/* ---------------------- СОБЫТИЯ ---------------------- */

el.backBtn.addEventListener('click', showGrades);

modal.root.querySelectorAll('[data-close]').forEach((node) => {
  node.addEventListener('click', closeTaskModal);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.root.hidden) closeTaskModal();
});

/* ---------------------- СТАРТ ---------------------- */

renderGrades();
showGrades();
