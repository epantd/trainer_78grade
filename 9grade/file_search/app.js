'use strict';

// ==========================================
// УТИЛИТЫ
// ==========================================
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

function generateLargeText(coreText) {
  const paragraph1 = `Анна Павловна Шерер, несмотря на свой сороковой год, была преисполнена оживления и порывов. Она говорила на французском языке, и речь её лилась плавно и естественно. Вечер, устроенный ею, был одним из тех вечеров, которые она давала для своих высокопоставленных гостей. Гости съезжались на блеск и роскошь её салона, чтобы обменяться новостями, посудачить о политике и насладиться изысканным ужином. В углу гостиной уже собралась небольшая группа, обсуждающая последние события в Европе. Молодые люди танцевали, а старшее поколение играло в карты. Все было наполнено светской суетой и привычным ритуалом.`;
  const paragraph2 = `В то же самое время, в другом конце города, жизнь текла совершенно иначе. Там не было ни званых обедов, ни блеска бриллиантов. Там были простые человеческие судьбы, тяжелый труд и тихие разговоры у камина. Старик сидел в кресле и читал газету, попивая горячий чай. За окном моросил дождь, и капли медленно стекали по стеклу. В такие минуты думалось о вечном, о смысле жизни и о том, что все суета сует. Тишина в доме нарушалась лишь тиканьем старых часов да треском дров в печи.`;
  const paragraph3 = `На следующий день погода резко переменилась. Солнце ярко светило, и на улицах стало многолюдно. Купцы открывали свои лавки, извозчики предлагали свои услуги, а дети бегали по мостовой. Жизнь кипела ключом, и казалось, что все заботы остались позади. В парке гуляли нарядные дамы с зонтиками, а кавалеры обсуждали последние новости. В воздухе витал запах весны и надежды. Но мало кто знал, какие страсти кипят в душах этих внешне безмятежных людей.`;

  const fillerCount = 6;
  let largeText = '';
  for (let i = 0; i < fillerCount; i++) largeText += paragraph1 + '\n\n';
  largeText += coreText + '\n\n';
  for (let i = 0; i < fillerCount; i++) largeText += paragraph2 + '\n\n' + paragraph3 + '\n\n';
  return largeText;
}

// ==========================================
// БАНК ЗАДАНИЙ (БЕЗ ИЗМЕНЕНИЙ)
// ==========================================
const simpleTextsPool = [
  { question: 'В одном из произведений И.С. Тургенева, текст которого приведен в подкаталоге Проза, присутствует эпизод, происходящий на речке Гнилотерке. Выясните фамилию главного героя.', keyword: 'Гнилотерка', answer: 'Базаров', coreText: `— А вот и Гнилотерка, — сказал Аркадий, указывая на небольшую речку, видневшуюся вдали. Базаров посмотрел и промолвил: «Вода-то, должно быть, холодная».` },
  { question: 'В одном из произведений А.П. Чехова, текст которого приведен в подкаталоге Проза, присутствует сцена, где герой сообщает о покупке имения. Выясните фамилию этого героя.', keyword: 'купил вишневый', answer: 'Лопахин', coreText: `Лопахин. Я купил имение, где дед и отец были рабами. Я купил вишневый сад! Раневская заплакала.` },
  { question: 'В одном из произведений А.С. Пушкина, текст которого приведен в подкаталоге Проза, присутствует эпизод на псарне, где произошла ссора двух друзей. Выясните фамилию хозяина псарни.', keyword: 'на псарне', answer: 'Троекуров', coreText: `Кирила Петрович Троекуров уважал одного Андрея Гавриловича Дубровского. Однажды на псарне Троекурова произошла ссора.` },
  { question: 'В одном из произведений М.Ю. Лермонтова, текст которого приведен в подкаталоге Проза, присутствует эпизод, где герой смотрит на Кавказские горы и держит записку. Выясните фамилию этого героя.', keyword: 'Кавказские горы', answer: 'Печорин', coreText: `Печорин сидел на скамье, глядя на Кавказские горы. В руке он держал записку от Веры.` },
  { question: 'В одном из произведений Н.В. Гоголя, текст которого приведен в подкаталоге Проза, присутствует эпизод въезда в губернский город на бричке. Выясните фамилию приехавшего господина.', keyword: 'бричка', answer: 'Чичиков', coreText: `В ворота гостиницы губернского города NN въехала довольно красивая рессорная небольшая бричка. В ней сидел господин по фамилии Чичиков.` },
  { question: 'В одном из произведений М.А. Булгакова, текст которого приведен в подкаталоге Проза, присутствует эпизод, где профессор кормит подобранного пса колбасой. Выясните кличку этого пса.', keyword: 'колбасой', answer: 'Шарик', coreText: `Профессор Преображенский подобрал на улице бездомного пса. Пса звали Шарик. Профессор привел его домой и накормил колбасой.` },
  { question: 'В одном из произведений А.И. Куприна, текст которого приведен в подкаталоге Проза, присутствует эпизод, где герой смотрит на зеленый гранатовый браслет и пишет письмо. Выясните фамилию этого героя.', keyword: 'зеленый гранатовый браслет', answer: 'Желтков', coreText: `Желтков сидел в своей маленькой комнате и писал письмо. Он достал из футляра зеленый гранатовый браслет и долго смотрел на него.` },
  { question: 'В одном из произведений Л.Н. Толстого, текст которого приведен в подкаталоге Проза, присутствует эпизод на балу, где герой приглашает героиню на танец под звуки вальса. Выясните фамилию героя.', keyword: 'звуки вальса', answer: 'Болконский', coreText: `Наташа Ростова сидела у окна. В соседней комнате играла музыка, и слышались звуки вальса. В этот момент в дверях показался Андрей Болконский.` },
  { question: 'В одном из произведений А.С. Пушкина, текст которого приведен в подкаталоге Проза, присутствует эпизод, где бунтовщик помиловал главного героя. Выясните фамилию (или прозвище) этого бунтовщика.', keyword: 'помиловал', answer: 'Пугачев', coreText: `Гринев был арестован, но Пугачев вспомнил его доброту и помиловал. — Казнить, так казнить, жаловать, так жаловать, — сказал Пугачев.` },
  { question: 'В одном из произведений Ф.М. Достоевского, текст которого приведен в подкаталоге Проза, присутствует эпизод с рассказом о городе, в котором жил Степан Трофимович «почти весь зимний сезон». Выясните название города.', keyword: 'почти весь зимний сезон', answer: 'Петербург', coreText: `Степан Трофимович Верховенский провел почти весь зимний сезон в Петербурге. В этом городе он чувствовал себя особенно одиноким.` },
  { question: 'В одном из произведений М. Горького, текст которого приведен в подкаталоге Проза, присутствует эпизод, где старуха рассказывает легенду о юноше, который вырвал свое сердце, чтобы осветить путь людям. Выясните имя этого юноши.', keyword: 'вырвал свое сердце', answer: 'Данко', coreText: `Старуха Изергиль рассказывала легенду о Данко. Чтобы вывести людей из тьмы, юноша вырвал свое сердце и высоко поднял его над головой.` },
  { question: 'В одном из произведений А.С. Пушкина, текст которого приведен в подкаталоге Проза, присутствует сцена письма, в котором героиня признается в любви. Выясните фамилию героини.', keyword: 'письмо Татьяны', answer: 'Ларина', coreText: `Письмо Татьяны к Онегину было полно искренних чувств. Татьяна Ларина писала его ночью, не смыкая глаз.` },
  { question: 'В одном из произведений Н.В. Гоголя, текст которого приведен в подкаталоге Проза, присутствует эпизод, где герой покупает шинель. Выясните фамилию этого героя.', keyword: 'новая шинель', answer: 'Башмачкин', coreText: `Акакий Акакиевич Башмачкин наконец-то надел новую шинель. Это был самый счастливый день в его жизни.` },
  { question: 'В одном из произведений Л.Н. Толстого, текст которого приведен в подкаталоге Проза, присутствует эпизод, где героиня бросается под поезд. Выясните имя этой героини.', keyword: 'бросилась под поезд', answer: 'Анна', coreText: `Анна Каренина, доведенная до отчаяния, бросилась под поезд на железнодорожной станции.` },
  { question: 'В одном из произведений А.П. Чехова, текст которого приведен в подкаталоге Проза, присутствует эпизод, где герой стреляет в чайку. Выясните фамилию этого героя.', keyword: 'убил чайку', answer: 'Треплев', coreText: `Константин Треплев убил чайку и положил ее к ногам Нины Заречной. Этот эпизод стал символом их отношений.` }
];

const complexTextsPool = [
  { question: 'В одном из произведений Ф.М. Достоевского, текст которого приведен в подкаталоге Поэзия, присутствует фраза «почти весь зимний сезон». Прочитайте соседние предложения и выясните, в каком городе провел это время герой.', keyword: 'почти весь зимний сезон', answer: 'Петербург', coreText: `Степан Трофимович часто вспоминал рассказ о городе, в котором жил «почти весь зимний сезон». Это был Петербург. Улицы там были мокрыми от дождя, а туман скрывал дома.` },
  { question: 'В одном из произведений Л.Н. Толстого, текст которого приведен в подкаталоге Поэзия, присутствует фраза «пригласил на танец». Выясните фамилию героя, который это сделал.', keyword: 'пригласил на танец', answer: 'Болконский', coreText: `В соседней комнате играла музыка, слышались звуки вальса. — Как хочется танцевать, — прошептала Наташа. В этот момент в дверях показался Андрей Болконский. Он пригласил ее на танец.` },
  { question: 'В одном из произведений М.Ю. Лермонтова, текст которого приведен в подкаталоге Поэзия, присутствует фраза «держал записку». Выясните имя и отчество персонажа, который задал вопрос герою сразу после этого.', keyword: 'держал записку', answer: 'Максим Максимыч', coreText: `Печорин сидел на скамье, глядя на Кавказские горы и держал записку от Веры. — Что с тобой? — спросил Максим Максимыч. — Ничего, — ответил Печорин.` },
  { question: 'В одном из произведений А.И. Куприна, текст которого приведен в подкаталоге Поэзия, присутствует фраза «смотрел на браслет». Выясните имя женщины, которой был подарен этот браслет.', keyword: 'смотрел на браслет', answer: 'Вера', coreText: `Он достал из футляра зеленый гранатовый браслет и долго смотрел на него. Браслет был подарен Вере Николаевне. Он не мог больше скрывать свои чувства.` },
  { question: 'В одном из произведений Н.В. Гоголя, текст которого приведен в подкаталоге Поэзия, присутствует фраза «въехала бричка». Выясните имя и отчество господина, который в ней сидел.', keyword: 'въехала бричка', answer: 'Павел Иванович', coreText: `В ворота гостиницы въехала довольно красивая рессорная небольшая бричка. В ней сидел господин, не красавец, но и не дурной наружности. Звали его Павел Иванович Чичиков.` },
  { question: 'В одном из произведений М.А. Булгакова, текст которого приведен в подкаталоге Поэзия, присутствует фраза «накормил колбасой». Выясните кличку существа, которое съело угощение.', keyword: 'накормил колбасой', answer: 'Шарик', coreText: `Профессор привел пса домой и накормил колбасой. — Кушай, кушай, — приговаривал он. Шарик с жадностью съел угощение и уснул на ковре.` },
  { question: 'В одном из произведений А.С. Пушкина, текст которого приведен в подкаталоге Поэзия, присутствует фраза «произошла ссора». Выясните фамилию героя, который после этого обиделся и уехал.', keyword: 'произошла ссора', answer: 'Дубровский', coreText: `Кирила Петрович Троекуров уважал Андрея Гавриловича Дубровского. Однажды на псарне Троекурова произошла ссора. Дубровский обиделся и уехал.` },
  { question: 'В одном из произведений А.П. Чехова, текст которого приведен в подкаталоге Поэзия, присутствует фраза «купил имение». Выясните фамилию героини, которая заплакала, услышав эту новость.', keyword: 'купил имение', answer: 'Раневская', coreText: `Лопахин сообщил, что купил имение. Раневская заплакала. Аня подошла к матери и обняла ее. — Не плачь, мама, — сказала она.` },
  { question: 'В одном из произведений Л.Н. Толстого, текст которого приведен в подкаталоге Поэзия, присутствует фраза «прошептала она». Выясните имя героини, которая произнесла эти слова.', keyword: 'прошептала она', answer: 'Наташа', coreText: `В соседней комнате играла музыка. — Как хочется танцевать, — прошептала она. В этот момент в дверях показался Андрей Болконский.` },
  { question: 'В одном из произведений И.С. Тургенева, текст которого приведен в подкаталоге Поэзия, присутствует фраза «холодная вода». Выясните имя героя, который произнес эту фразу.', keyword: 'холодная вода', answer: 'Базаров', coreText: `— А вот и Гнилотерка, — сказал Аркадий, указывая на небольшую речку. Базаров посмотрел и промолвил: «Вода-то, должно быть, холодная».` },
  { question: 'В одном из произведений М. Горького, текст которого приведен в подкаталоге Поэзия, присутствует фраза «горящее сердце». Выясните имя героя, чье сердце стало символом самопожертвования.', keyword: 'горящее сердце', answer: 'Данко', coreText: `Он вырвал из груди свое горящее сердце и поднял его высоко над головой. Люди ахнули и пошли за Данко, освещая путь.` },
  { question: 'В одном из произведений А.С. Пушкина, текст которого приведен в подкаталоге Поэзия, присутствует фраза «письмо Татьяны». Выясните фамилию героини, которая его написала.', keyword: 'письмо Татьяны', answer: 'Ларина', coreText: `Евгений получил письмо Татьяны. Оно было написано на французском языке, с ошибками, но полно искренности. Татьяна Ларина ждала ответа.` },
  { question: 'В одном из произведений Н.В. Гоголя, текст которого приведен в подкаталоге Поэзия, присутствует фраза «новая шинель». Выясните фамилию героя, который ее приобрел.', keyword: 'новая шинель', answer: 'Башмачкин', coreText: `Акакий Акакиевич Башмачкин шел по улице в новой шинели. Он чувствовал себя именинником и не замечал холода.` },
  { question: 'В одном из произведений Л.Н. Толстого, текст которого приведен в подкаталоге Поэзия, присутствует фраза «бросилась под поезд». Выясните имя героини, которая это сделала.', keyword: 'бросилась под поезд', answer: 'Анна', coreText: `Анна Каренина стояла на платформе и вспоминала свою жизнь. Внезапно она бросилась под поезд, ища избавления от страданий.` },
  { question: 'В одном из произведений А.П. Чехова, текст которого приведен в подкаталоге Поэзия, присутствует фраза «убил чайку». Выясните фамилию героя, который это сделал.', keyword: 'убил чайку', answer: 'Треплев', coreText: `Константин Треплев убил чайку и принес ее Нине. Этот поступок стал символом его неудавшейся любви и творческих мук.` }
];

const docsNamesPool = [
  'Кошкин_дом', 'Отчет', 'Памятка', 'Список', 'Инструкция', 
  'Приказ', 'Договор', 'Заявление', 'Смета', 'Письмо', 
  'Акт', 'Протокол', 'Расписка', 'Справка', 'Устав'
];

// ==========================================
// ГЕНЕРАЦИЯ ЗАДАНИЙ И ФС
// ==========================================
let currentFS = null;

function buildModule1Data() {
  const selectedNames = shuffle([...docsNamesPool]).slice(0, 10);
  const tasks = [];
  const docsFiles = [];

  selectedNames.forEach(name => {
    const fileCount = randInt(1, 3);
    for (let i = 0; i < fileCount; i++) {
      let suffix = i === 0 ? '' : `_${pick(['копия', 'финал', 'черновик', 'версия2', 'архив'])}`;
      docsFiles.push({ name: `${name}${suffix}.txt`, type: 'file', content: 'Служебный документ.', keyword: '', answer: '' });
    }
    tasks.push({
      type: 'fm_read',
      question: `В папке DEMO-12 найдите все файлы, в названии которых есть слово "${name}". Сколько таких файлов?`,
      keyword: name, answer: fileCount, hint: `Введите "${name}" в поиск и посмотрите на статус-бар внизу.`
    });
  });
  return { tasks: shuffle(tasks), docsFiles };
}

function generateFileSystem(simpleFiles, complexFiles, docsFiles) {
  const fakeProza = [
    { name: 'Война_и_мир_том1.txt', type: 'file', content: generateLargeText('Это первый том эпопеи.'), keyword: 'нет', answer: 'нет' },
    { name: 'Преступление_и_наказание.txt', type: 'file', content: generateLargeText('Это роман Достоевского.'), keyword: 'нет', answer: 'нет' }
  ];
  const fakePoeziya = [
    { name: 'Стихи_о_природе.txt', type: 'file', content: generateLargeText('Стихи.'), keyword: 'нет', answer: 'нет' },
    { name: 'Поэма_Мцыри_отрывок.txt', type: 'file', content: generateLargeText('Отрывок.'), keyword: 'нет', answer: 'нет' }
  ];

  return {
    name: 'DEMO-12', type: 'folder',
    children: [
      { name: 'Проза', type: 'folder', children: [...simpleFiles, ...fakeProza] },
      { name: 'Поэзия', type: 'folder', children: [...complexFiles, ...fakePoeziya] },
      { name: 'Документы', type: 'folder', children: docsFiles }
    ]
  };
}

const state = {
  modules: [], currentModuleIndex: -1, currentTaskIndex: 0,
  answered: false, progress: {}, hintIndex: 0,
  fmPath: [], searchQuery: '', searchInContent: false,
  currentFile: null
};

function generateAllTasksAndFS() {
  const mod1Data = buildModule1Data();
  let fCounter = 1;
  
  // Функция для генерации безопасного имени файла (не выдающего ответ)
  const getSafeFileName = () => {
    const prefixes = ['Текст', 'Отрывок', 'Глава', 'Часть', 'Вариант', 'Произведение'];
    return `${pick(prefixes)}_${fCounter++}.txt`;
  };
  
  const selectedSimple = shuffle([...simpleTextsPool]).slice(0, 10);
  const prozaFiles = selectedSimple.map(data => ({
    name: getSafeFileName(), 
    type: 'file', 
    content: generateLargeText(data.coreText), 
    keyword: data.keyword, 
    answer: data.answer, 
    question: data.question
  }));
  const mod2Tasks = prozaFiles.map(fileObj => ({
    type: 'fm_read', question: fileObj.question, keyword: fileObj.keyword, answer: fileObj.answer, hint: `Включите галочку "В текстах" в ФМ, введите "${fileObj.keyword}". Откройте файл и нажмите Ctrl+F.`
  }));

  const selectedComplex = shuffle([...complexTextsPool]).slice(0, 10);
  const poeziyaFiles = selectedComplex.map(data => ({
    name: getSafeFileName(), 
    type: 'file', 
    content: generateLargeText(data.coreText), 
    keyword: data.keyword, 
    answer: data.answer, 
    question: data.question
  }));
  const mod3Tasks = poeziyaFiles.map(fileObj => ({
    type: 'fm_read', question: fileObj.question, keyword: fileObj.keyword, answer: fileObj.answer, hint: `Найдите файл по фразе "${fileObj.keyword}" (галочка "В текстах"). Откройте его, найдите фразу и прочитайте соседние предложения.`
  }));

  currentFS = generateFileSystem(prozaFiles, poeziyaFiles, mod1Data.docsFiles);

  return [
    { id: 'm1', title: '1. Поиск по названию', desc: 'Найдите файлы по имени в файловом менеджере', tasks: mod1Data.tasks },
    { id: 'm2', title: '2. Поиск по смыслу (Простой)', desc: 'Найдите текст и ответ в том же предложении', tasks: mod2Tasks },
    { id: 'm3', title: '3. Поиск по смыслу (Сложный)', desc: 'Найдите текст и прочитайте контекст', tasks: mod3Tasks }
  ];
}

// ==========================================
// РЕНДЕР
// ==========================================
const el = {
  menu: document.getElementById('screen-menu'), quiz: document.getElementById('screen-quiz'),
  modulesGrid: document.getElementById('modulesGrid'), moduleTitle: document.getElementById('moduleTitle'),
  taskProgressText: document.getElementById('taskProgressText'), progressFill: document.getElementById('progressFill'),
  instruction: document.getElementById('instruction'), workspace: document.getElementById('workspace'),
  fmPath: document.getElementById('fmPath'), fmSearchInput: document.getElementById('fmSearchInput'),
  fmSearchContent: document.getElementById('fmSearchContent'), fmSidebar: document.getElementById('fmSidebar'),
  fmList: document.getElementById('fmList'), fmStatusText: document.getElementById('fmStatusText'),
  editorWindow: document.getElementById('editorWindow'), editorFileName: document.getElementById('editorFileName'),
  editorContent: document.getElementById('editorContent'), findDialog: document.getElementById('findDialog'),
  findInput: document.getElementById('findInput'), findStatus: document.getElementById('findStatus'),
  feedback: document.getElementById('feedback'), hintBtn: document.getElementById('hintBtn'),
  answerBlock: document.getElementById('answerBlock'), answerInput: document.getElementById('answerInput'),
  nextBtn: document.getElementById('nextBtn')
};

function init() { state.modules = generateAllTasksAndFS(); renderMenu(); setupDragAndDrop(); }
function goToMenu() { el.quiz.hidden = true; el.menu.hidden = false; renderMenu(); }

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
  state.modules = generateAllTasksAndFS();
  el.menu.hidden = true; el.quiz.hidden = false;
  renderTask();
}

function currentTask() { return state.modules[state.currentModuleIndex].tasks[state.currentTaskIndex]; }

function renderTask() {
  const task = currentTask();
  const mod = state.modules[state.currentModuleIndex];
  state.answered = false; state.hintIndex = 0;
  el.moduleTitle.textContent = mod.title;
  el.taskProgressText.textContent = `Задание ${state.currentTaskIndex + 1} из ${mod.tasks.length}`;
  el.progressFill.style.width = `${((state.currentTaskIndex) / mod.tasks.length) * 100}%`;
  el.instruction.innerHTML = task.question;
  el.feedback.className = 'feedback'; el.feedback.innerHTML = '';
  state.fmPath = []; state.searchQuery = ''; state.searchInContent = false;
  el.fmSearchInput.value = ''; el.fmSearchContent.checked = false;
  closeEditor();
  el.hintBtn.hidden = false; el.hintBtn.textContent = '💡 Подсказка'; el.hintBtn.disabled = false;
  el.nextBtn.hidden = true;
  el.answerBlock.hidden = false; el.answerInput.value = ''; el.answerInput.disabled = false;
  const oldHint = document.getElementById('hintBox'); if (oldHint) oldHint.remove();
  renderFM();
}

// ==========================================
// ЛОГИКА ФМ
// ==========================================
function getCurrentFolder() {
  let current = currentFS;
  for (const dir of state.fmPath) {
    const found = current.children.find(c => c.name === dir && c.type === 'folder');
    if (found) current = found;
  }
  return current;
}

function renderFM() {
  const folder = getCurrentFolder();
  const q = state.searchQuery.trim().toLowerCase();
  const inContent = state.searchInContent;
  el.fmPath.textContent = 'DEMO-12' + (state.fmPath.length ? ' / ' + state.fmPath.join(' / ') : '');
  
  el.fmSidebar.innerHTML = '';
  const shortcuts = [{ name: 'DEMO-12', path: [] }, { name: 'Проза', path: ['Проза'] }, { name: 'Поэзия', path: ['Поэзия'] }, { name: 'Документы', path: ['Документы'] }];
  shortcuts.forEach(s => {
    const item = document.createElement('div');
    item.className = 'fm-sidebar-item';
    if (JSON.stringify(state.fmPath) === JSON.stringify(s.path)) item.classList.add('active');
    item.innerHTML = `<span>📁</span> ${s.name}`;
    item.onclick = () => { state.fmPath = [...s.path]; renderFM(); };
    el.fmSidebar.appendChild(item);
  });

  let items = folder.children || [];
  let isSearching = q !== '';

  if (isSearching) {
    items = searchFilesRecursive(folder, state.fmPath, q, inContent);
  } else {
    items = [...items.filter(i => i.type === 'folder'), ...items.filter(i => i.type === 'file')];
  }

  el.fmList.innerHTML = '';
  if (items.length === 0) {
    el.fmList.innerHTML = `<div style="padding:20px; text-align:center; color:#888;">Ничего не найдено</div>`;
  } else {
    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'fm-item';
      let icon = item.type === 'folder' ? '📁' : '📄';
      const pathStr = item.path ? `<div class="fm-item-path">${item.path}</div>` : '';
      row.innerHTML = `<div class="fm-item-name"><span>${icon}</span><div style="display:flex; flex-direction:column;">${item.name}${pathStr}</div></div><div>${item.type === 'folder' ? 'Папка' : 'Документ'}</div>`;
      if (item.type === 'folder') {
        row.ondblclick = () => { state.fmPath.push(item.name); el.fmSearchInput.value = ''; state.searchQuery = ''; renderFM(); };
      } else {
        row.ondblclick = () => openEditor(item);
      }
      el.fmList.appendChild(row);
    });
  }
  if (isSearching) el.fmStatusText.innerHTML = `<b>Найдено объектов: ${items.length}</b>`;
  else el.fmStatusText.textContent = `Элементов: ${items.length}`;
}

function searchFilesRecursive(folder, currentPathArr, query, inContent) {
  let results = [];
  for (let item of folder.children) {
    const newPath = [...currentPathArr, item.name];
    if (item.type === 'folder') results = results.concat(searchFilesRecursive(item, newPath, query, inContent));
    else {
      let matchName = item.name.toLowerCase().includes(query);
      let matchContent = inContent && item.content && item.content.toLowerCase().includes(query);
      if (matchName || matchContent) results.push({ ...item, path: currentPathArr.join(' / ') });
    }
  }
  return results;
}

function fmGoBack() { if (state.fmPath.length > 0) { state.fmPath.pop(); renderFM(); } }

el.fmSearchInput.addEventListener('input', (e) => { state.searchQuery = e.target.value; renderFM(); });
el.fmSearchContent.addEventListener('change', (e) => { state.searchInContent = e.target.checked; renderFM(); });

// ==========================================
// ЛОГИКА РЕДАКТОРА
// ==========================================
function openEditor(fileObj) {
  state.currentFile = fileObj;
  el.editorFileName.textContent = fileObj.name;
  const paragraphs = fileObj.content.split('\n').filter(p => p.trim() !== '');
  el.editorContent.innerHTML = `<div class="editor-page" id="editorPage">${paragraphs.map(p => `<p>${p.trim()}</p>`).join('')}</div>`;
  el.editorWindow.hidden = false;
  el.findDialog.hidden = true;
  el.findInput.value = '';
  el.findStatus.textContent = '';
  
  // Сброс позиции окна поиска на дефолтную при открытии
  el.findDialog.style.left = '40px';
  el.findDialog.style.top = '80px';
}

function closeEditor() {
  el.editorWindow.hidden = true;
  state.currentFile = null;
}

function toggleFindDialog() {
  el.findDialog.hidden = !el.findDialog.hidden;
  if (!el.findDialog.hidden) el.findInput.focus();
}

function executeFind() {
  const query = el.findInput.value.trim();
  const page = document.getElementById('editorPage');
  if (!query || !page) return;
  
  page.innerHTML = page.innerHTML.replace(/<span class="highlight[^>]*>|<\/span>/g, '');
  const regex = new RegExp(`(${query})`, 'gi');
  let count = 0;
  page.innerHTML = page.innerHTML.replace(regex, (match) => { count++; return `<span class="highlight">${match}</span>`; });
  
  const firstHighlight = page.querySelector('.highlight');
  if (firstHighlight) {
    firstHighlight.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.findStatus.textContent = `Найдено совпадений: ${count}`;
  } else {
    el.findStatus.textContent = 'Не найдено';
  }
}

function executeFindAll() { executeFind(); }

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'f' && !el.editorWindow.hidden) {
    e.preventDefault();
    if (el.findDialog.hidden) toggleFindDialog();
    else el.findInput.focus();
  }
});

// ==========================================
// DRAG AND DROP ДЛЯ ОКНА ПОИСКА
// ==========================================
function setupDragAndDrop() {
  const findTitle = el.findDialog.querySelector('.find-dialog-title');
  let isDragging = false;
  let startX, startY, startLeft, startTop;

  findTitle.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('find-close')) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    
    const rect = el.findDialog.getBoundingClientRect();
    const parentRect = el.findDialog.parentElement.getBoundingClientRect();
    
    startLeft = rect.left - parentRect.left;
    startTop = rect.top - parentRect.top;
    
    el.findDialog.style.right = 'auto'; // Отключаем дефолтный right
    el.findDialog.style.left = startLeft + 'px';
    el.findDialog.style.top = startTop + 'px';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    
    el.findDialog.style.left = (startLeft + dx) + 'px';
    el.findDialog.style.top = (startTop + dy) + 'px';
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });
}

// ==========================================
// ПРОВЕРКА И НАВИГАЦИЯ
// ==========================================
function showHint() {
  const task = currentTask();
  if (!task.hint || state.hintIndex > 0) return;
  state.hintIndex++;
  el.hintBtn.disabled = true; el.hintBtn.textContent = 'Больше подсказок нет';
  let hintDiv = document.getElementById('hintBox');
  if (!hintDiv) {
    hintDiv = document.createElement('div'); hintDiv.id = 'hintBox'; hintDiv.className = 'hint-box visible';
    el.workspace.parentNode.insertBefore(hintDiv, el.workspace);
  }
  hintDiv.innerHTML = `<b>Подсказка:</b> ${task.hint}`;
}

function checkAnswer() {
  if (state.answered) return;
  const task = currentTask();
  const val = el.answerInput.value.trim();
  if (!val) { el.feedback.className = 'feedback error'; el.feedback.innerHTML = 'Введите ответ!'; return; }

  let isCorrect = false;
  if (!isNaN(parseInt(val, 10)) && !isNaN(parseInt(task.answer, 10))) isCorrect = parseInt(val, 10) === parseInt(task.answer, 10);
  else isCorrect = val.toLowerCase() === String(task.answer).toLowerCase();

  state.answered = true; el.answerInput.disabled = true; el.nextBtn.hidden = false;
  if (isCorrect) {
    state.score++;
    el.feedback.className = 'feedback success'; el.feedback.innerHTML = '✅ Верно! Отличная работа.';
    el.progressFill.style.width = `${((state.currentTaskIndex + 1) / state.modules[state.currentModuleIndex].tasks.length) * 100}%`;
  } else {
    el.feedback.className = 'feedback error'; el.feedback.innerHTML = `❌ Неверно. Правильный ответ: <b>${task.answer}</b>`;
  }
}

function nextTask() {
  if (!state.answered) return;
  const mod = state.modules[state.currentModuleIndex];
  if (state.currentTaskIndex + 1 < mod.tasks.length) {
    state.currentTaskIndex++; renderTask(); window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    state.progress[mod.id] = { correct: state.score, total: mod.tasks.length, done: true };
    alert(`Модуль "${mod.title}" завершен!\nПравильных ответов: ${state.score} из ${mod.tasks.length}`);
    goToMenu();
  }
}

init();