/* =========================================================
   Лекция 09 · Учебный кабинет
   Данные модулей + интерактив
   ========================================================= */

// ---------- ХЕЛПЕР ЛОКАЛЬНОГО ВИДЕО ----------
// Объявлена через function — значит hoisted и доступна внутри modulesData ниже.
function localVideo(src, title) {
  return `<div class="video-frame">
    <video controls preload="metadata" playsinline aria-label="${title}">
      <source src="${src}" type="video/mp4">
      Ваш браузер не поддерживает видео. <a href="${src}">Скачать файл</a>.
    </video>
  </div>`;
}

// ---------- ДАННЫЕ ----------
const modulesData = [
  {
    id: 1,
    title: "HTML и структура страницы",
    desc: "Разметка и элементы",
    lessons: [
      {
        id: "1-1",
        title: "Структура HTML-документа",
        sub: "Разберём основу HTML-документа, служебную часть head и содержимое body.",
        lecture: `
          <h3>📘 Лекция</h3>
          <p><b>HTML</b> задаёт структуру страницы. В начале документа указывают <code>&lt;!DOCTYPE html&gt;</code>, затем корневой элемент <code>&lt;html lang="ru"&gt;</code>.</p>
          <ul>
            <li><code>&lt;head&gt;</code> содержит кодировку, viewport, title и подключение стилей.</li>
            <li><code>&lt;body&gt;</code> содержит всё видимое содержимое страницы.</li>
            <li>Атрибут <code>alt</code> описывает изображение, а <code>src</code> указывает путь к нему.</li>
          </ul>
          <pre class="code"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="ru"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;Мой сайт&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Привет, мир!&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
        `,
        video: localVideo("1-1-struktura-html.mp4", "Структура HTML-документа"),
        practice: `
          <h3>🛠 Практическое задание</h3>
          <p>Создайте HTML-файл <code>index.html</code> со следующей структурой:</p>
          <ul>
            <li>Объявление <code>&lt;!DOCTYPE html&gt;</code>.</li>
            <li>Корневой тег <code>&lt;html lang="ru"&gt;</code>.</li>
            <li>В <code>&lt;head&gt;</code>: кодировка UTF-8, viewport, заголовок «Моя первая страница».</li>
            <li>В <code>&lt;body&gt;</code>: заголовок <code>&lt;h1&gt;</code> с текстом «Привет, мир!» и параграф <code>&lt;p&gt;</code>.</li>
          </ul>
        `
      },
      {
        id: "1-2",
        title: "Теги, вложенность и элементы",
        lecture: `
          <h3>📘 Лекция</h3>
          <p><b>Блочные</b> элементы занимают всю ширину и начинаются с новой строки (<code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>). <b>Строчные</b> занимают только содержимое (<code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;img&gt;</code>).</p>
          <p>Универсальные контейнеры: <code>&lt;div&gt;</code> (блочный) и <code>&lt;span&gt;</code> (строчный).</p>
          <p>Изображения: <code>&lt;img src="путь" alt="описание" width="..." height="..."&gt;</code>. Атрибут <code>alt</code> обязателен.</p>
        `,
        video: localVideo("1-2-tegi-vlozhennost.mp4", "Теги и вложенность"),
        practice: `
          <h3>🛠 Практическое задание</h3>
          <ul>
            <li>Создайте страницу с блочным контейнером <code>&lt;div&gt;</code>, внутри которого есть заголовок и параграф.</li>
            <li>Добавьте изображение с корректным <code>alt</code>.</li>
            <li>Используйте <code>&lt;span&gt;</code> для выделения части текста внутри параграфа.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: 2,
    title: "Основы JavaScript",
    desc: "Переменные, типы и условия",
    lessons: [
      {
        id: "2-1",
        title: "Переменные и типы данных",
        lecture: `
          <h3>📘 Лекция</h3>
          <p><code>let</code> — переменная, <code>const</code> — константа. Правило: всегда начинайте с <code>const</code>, переходите на <code>let</code> только при необходимости.</p>
          <p>Типы данных: строка (<code>"текст"</code>), число (<code>67</code>), логический (<code>true/false</code>), <code>null</code>, <code>undefined</code>, объект (<code>{ name: "Артур" }</code>), массив (<code>["HTML", "CSS"]</code>).</p>
          <pre class="code"><code>const name = "Ардан";
let age = 25;
const skills = ["HTML", "CSS", "JS"];</code></pre>
        `,
        video: localVideo("2-1-peremennye-tipy.mp4", "Переменные и типы данных JS"),
        practice: `
          <h3>🛠 Практическое задание</h3>
          <ul>
            <li>Объявите константу <code>city</code> со значением вашего города.</li>
            <li>Объявите переменную <code>temperature</code> и присвойте число.</li>
            <li>Выведите в консоль строку: «В <code>city</code> сейчас <code>temperature</code> градусов».</li>
          </ul>
        `
      },
      {
        id: "2-2",
        title: "Условия и шаблонные строки",
        lecture: `
          <h3>📘 Лекция</h3>
          <p>Шаблонные строки: <code>\`Привет, \${name}!\`</code>. Условия: <code>if (hour &lt; 12) { ... } else if (hour &lt; 18) { ... } else { ... }</code>.</p>
          <pre class="code"><code>const hour = 14;
if (hour < 12) {
  console.log("Доброе утро");
} else if (hour < 18) {
  console.log("Добрый день");
} else {
  console.log("Добрый вечер");
}</code></pre>
        `,
        video: localVideo("2-2-usloviya-shablony.mp4", "Условия и шаблонные строки"),
        practice: `
          <h3>🛠 Практическое задание</h3>
          <p>Напишите скрипт, который запрашивает у пользователя время (число от 0 до 23) и выводит приветствие: «Доброе утро» (0–11), «Добрый день» (12–17), «Добрый вечер» (18–23).</p>
        `
      }
    ]
  },
  {
    id: 3,
    title: "Веб-разработка и публикация",
    desc: "Интернет, URL, хостинг, GitHub Pages",
    lessons: [



      {
        id: "3-4",
        title: "HTTPS и коды состояния",
        lecture: `
          <h3>📘 Лекция</h3>
          <p>HTTPS шифрует данные. Коды состояния: <b>200</b> — OK, <b>301/302</b> — перенаправление, <b>404</b> — не найдено, <b>403</b> — доступ запрещён, <b>500</b> — ошибка сервера.</p>
        `,
        video: `<p>🎬 <a href="https://www.youtube.com/results?search_query=https+коды+состояния+http" target="_blank" rel="noopener">Смотреть видео: HTTPS и коды состояния</a></p>`,
        practice: `<h3>🛠 Практическое задание</h3><p>Определите, какой код состояния вероятен: страница не найдена; сайт переехал; сервер упал; успешная загрузка.</p>`
      }
    ]
  },
  {
    id: 4,
    title: "API, JSON и Fetch",
    desc: "Обмен данными, заголовки, CORS",
    lessons: [
      {
        id: "4-1",
        title: "Что такое API и JSON",
        lecture: `
          <h3>📘 Лекция</h3>
          <p>API — интерфейс для обмена данными. JSON — текстовый формат: <code>{ "name": "Артур", "age": 25 }</code>.</p>
        `,
        video: localVideo("4-1-api-json.mp4", "API и JSON"),
        practice: `<h3>🛠 Практическое задание</h3><p>Создайте JSON-объект с данными о книге (название, автор, год) и выведите его в консоль.</p>`
      },
      {
        id: "4-2",
        title: "Запросы fetch",
        lecture: `
          <h3>📘 Лекция</h3>
          <p><code>fetch(url)</code> возвращает промис. Обработка: <code>.then(r =&gt; r.json())</code>, затем <code>.then(data =&gt; ...)</code>, ошибки — <code>.catch(err =&gt; ...)</code>.</p>
        `,
        video: `<p>🎬 <a href="https://www.youtube.com/results?search_query=fetch+api+javascript" target="_blank" rel="noopener">Смотреть видео: Fetch API</a></p>`,
        practice: `<h3>🛠 Практическое задание</h3><p>Сделайте запрос к <code>https://jsonplaceholder.typicode.com/users</code> и выведите в консоль имена всех пользователей.</p>`
      },

    ]
  },
  {
    id: 5,
    title: "Обработка ошибок",
    desc: "Надёжные запросы и валидация",
    lessons: [
      {
        id: "5-1",
        title: "Обработка ошибок fetch",
        lecture: `
          <h3>📘 Лекция</h3>
          <p>Проверяйте <code>response.ok</code>. Используйте <code>try/catch</code> или <code>.catch()</code>.</p>
          <pre class="code"><code>fetch(url)
  .then(r =&gt; {
    if (!r.ok) throw new Error("Ошибка сети");
    return r.json();
  })
  .catch(err =&gt; console.error(err));</code></pre>
        `,
        video: localVideo("5-1-oshibki-fetch.mp4", "Обработка ошибок fetch"),
        practice: `<h3>🛠 Практическое задание</h3><p>Сделайте запрос к несуществующему URL (<code>https://jsonplaceholder.typicode.com/nonexistent</code>) и обработайте ошибку, выведя сообщение.</p>`
      },

    ]
  },
  {
    id: 6,
    title: "Компоненты интерфейса",
    desc: "Меню, формы, CSS, доступность",
    lessons: [
      {
        id: "6-1",
        title: "Семантическая навигация",
        lecture: `<h3>📘 Лекция</h3><p>Используйте тег <code>&lt;nav&gt;</code> для навигации. Добавляйте <code>aria-label</code> для доступности.</p>`,
        video: localVideo("6-1-semantic-nav.mp4", "Семантическая навигация"),
        practice: `<h3>🛠 Практическое задание</h3><p>Создайте навигационное меню с тегом <code>&lt;nav&gt;</code> и тремя ссылками. Добавьте <code>aria-label="Основная навигация"</code>.</p>`
      },



    ]
  },
  {
    id: 7,
    title: "Заключение и рост",
    desc: "Планы и дальнейший путь",
    lessons: [
      {
        id: "7-1",
        title: "Планы и дальнейший путь",
        lecture: `<h3>📘 Лекция</h3><p>Вы изучили основы HTML, CSS, JavaScript, работы с API и публикации. Дальше: фреймворки (React, Vue), Git, доступность и производительность.</p>`,
        video: localVideo("7-1-chto-uchit-dalshe.mp4", "Что учить дальше"),
        practice: `<h3>🛠 Практическое задание</h3><p>Составьте личный план обучения на 3 месяца: какие темы хотите освоить и какие проекты сделать.</p>`
      }
    ]
  }
];

// ---------- ЭКРАНИРОВАНИЕ ----------
// Данные лекций и теста содержат текст вида "<div>", "&lt;div&gt;".
// Перед вставкой в innerHTML обязательно экранируем, иначе браузер
// превращает эти фрагменты в настоящие элементы и ломает вёрстку.
function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// ---------- СОСТОЯНИЕ ПРОГРАММЫ ----------
const moduleList = document.getElementById('moduleList');
const lessonContent = document.getElementById('lessonContent');

const ui = { open: 1, lessonId: "1-1", type: "lecture", read: new Set(), done: new Set(), quizPassed: false, quizScore: 0 };
const typeNames = { lecture: "Лекция", video: "Видео", practice: "Практическое задание" };

// ---------- ПРОГРЕСС МОДУЛЯ ----------
function lessonProgress(mod) {
  return {
    lect: mod.lessons.filter(l => ui.read.has(l.id)).length,
    pract: mod.lessons.filter(l => ui.done.has(l.id)).length
  };
}

// ---------- ЦВЕТА МОДУЛЕЙ ----------
const modColors = { 1: "#00d4ff", 2: "#3b82f6", 3: "#ff2d95", 4: "#ffb020", 5: "#12e0b4", 6: "#8bff2a", 7: "#ff2d95" };

// ---------- ОТРИСОВКА СПИСКА МОДУЛЕЙ ----------
function renderModuleList() {
  if (!moduleList) return;
  moduleList.innerHTML = modulesData.map(mod => {
    const p = lessonProgress(mod);
    const active = mod.id === ui.open;
    const pct = Math.round((p.lect + p.pract) / (mod.lessons.length * 2) * 100);
    return `
      <div class="mod-card${active ? " active" : ""}" style="--c:${modColors[mod.id] || "var(--trace)"}" data-module="${mod.id}">
        <div class="mod-header">
          <span class="mod-num">${String(mod.id).padStart(2, "0")}</span>
          <div class="mod-title-group">
            <h3>${mod.title}</h3>
            <p>${mod.desc} ·
              <span class="prog pro-lect"><i>▢</i> ${p.lect}/${mod.lessons.length}</span>
              <span class="prog pro-pract"><i>✓</i> ${p.pract}/${mod.lessons.length}</span>
            </p>
            <div class="mod-bar"><span style="width:${pct}%"></span></div>
          </div>
          <span class="mod-arrow">${active ? "⌄" : "›"}</span>
        </div>
        <div class="mod-content">
          ${mod.lessons.map((les, i) => `
            <div class="lesson${les.id === ui.lessonId ? " active" : ""}" data-lesson="${les.id}">
              <button class="lesson-title" type="button">Занятие ${i + 1} · ${les.title}</button>
              ${les.id === ui.lessonId ? `
                <div class="lesson-types">
                  <button class="type-item${ui.type === "lecture" ? " active" : ""}" data-type="lecture" type="button"><i>▢</i>Лекции</button>
                  <button class="type-item${ui.type === "video" ? " active" : ""}" data-type="video" type="button"><i>▶</i>Видео</button>
                  <button class="type-item${ui.type === "practice" ? " active" : ""}" data-type="practice" type="button"><i>✎</i>Практическое задание</button>
                </div>` : ""}
            </div>`).join("")}
        </div>
      </div>`;
  }).join('');
}

// ---------- ПОИСК УРОКА ----------
function findLesson(lessonId) {
  for (const mod of modulesData) {
    const les = mod.lessons.find(l => l.id === lessonId);
    if (les) return { module: mod, lesson: les };
  }
  return null;
}

// ---------- ПОДГОТОВКА КОНТЕНТА ПАНЕЛИ ----------
function prepareContent(lesson, type) {
  const tmp = document.createElement("div");
  if (type === "video") {
    tmp.innerHTML = lesson.video;
    return { sub: "", body: tmp.innerHTML };
  }
  tmp.innerHTML = lesson[type];
  const h3 = tmp.querySelector("h3");
  if (h3) h3.remove();
  let sub = lesson.sub || "";
  if (type === "lecture" && !sub) {
    const firstP = tmp.querySelector("p");
    if (firstP) { sub = firstP.textContent.trim(); firstP.remove(); }
  }
  return { sub, body: tmp.innerHTML };
}

function nextLessonRef() {
  const flat = modulesData.flatMap(m => m.lessons.map(l => ({ mod: m, les: l })));
  const idx = flat.findIndex(x => x.les.id === ui.lessonId);
  return flat[idx + 1] || null;
}

// ---------- ОТОБРАЖЕНИЕ ЗАНЯТИЯ ----------
function showLesson(lessonId, type) {
  const found = findLesson(lessonId);
  if (!found || !lessonContent) return;
  const { module, lesson } = found;
  ui.lessonId = lessonId;
  if (type) ui.type = type;

  const { sub, body } = prepareContent(lesson, ui.type);
  const isRead = ui.read.has(lesson.id);
  const isDone = ui.done.has(lesson.id);

  let actions = "";
  if (ui.type === "lecture") {
    actions = `
      <button class="btn btn-p mark-btn${isRead ? " is-done" : ""}" data-mark="read" type="button">${isRead ? "Прочитано ✓" : "Отметить как прочитанное"}</button>
      <button class="btn btn-g" data-mini-test type="button">Мини-тест по лекции →</button>`;
  } else if (ui.type === "practice") {
    actions = `<button class="btn btn-p mark-btn${isDone ? " is-done" : ""}" data-mark="done" type="button">${isDone ? "Выполнено ✓" : "Отметить как выполненное"}</button>`;
  }

  const next = nextLessonRef();

  lessonContent.innerHTML = `
    <div class="panel-badges">
      <span class="badge blue">МОДУЛЬ ${module.id}</span>
      <span class="badge amber">20 МИНУТ</span>
      <span class="badge mag">3 РАЗДЕЛА</span>
    </div>
    <h2 class="panel-title">${lesson.title}</h2>
    ${sub ? `<p class="panel-sub">${esc(sub)}</p>` : ""}
    <div class="panel-sec-row">
      <span class="sec-badge">РАЗДЕЛ ЗАНЯТИЯ</span>
      <b class="sec-name">${typeNames[ui.type]}</b>
    </div>
    <div class="panel-divider"></div>
    <div class="content-body">
      <h3 class="sec-head"><i class="sq"></i>${typeNames[ui.type]}</h3>
      ${body}
    </div>
    ${actions ? `
    <div class="panel-divider"></div>
    <div class="content-actions">${actions}</div>` : ""}
    <div class="panel-divider"></div>
    <div class="panel-foot">
      <span>Лекции, видео и практика открываются отдельно в меню занятий.</span>
      ${next ? `<button class="btn btn-g" data-next type="button">Следующее занятие →</button>` : ""}
    </div>`;

  lessonContent.classList.add('in-view');
}

// ---------- АККОРДЕОН + ВЫБОР ЗАНЯТИЯ ----------
moduleList?.addEventListener("click", (e) => {
  const typeBtn = e.target.closest(".type-item");
  if (typeBtn) {
    showLesson(typeBtn.closest(".lesson").dataset.lesson, typeBtn.dataset.type);
    renderModuleList();
    return;
  }
  const lessonTitle = e.target.closest(".lesson-title");
  if (lessonTitle) {
    showLesson(lessonTitle.closest(".lesson").dataset.lesson, "lecture");
    renderModuleList();
    return;
  }
  const header = e.target.closest(".mod-header");
  if (header) {
    const card = header.closest(".mod-card");
    ui.open = card.classList.contains("active") ? 0 : Number(card.dataset.module);
    renderModuleList();
  }
});

// ---------- КНОПКИ ПАНЕЛИ ----------
let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  const m = document.getElementById("toastMsg");
  if (!t) return;
  if (m) m.textContent = msg; else t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

lessonContent?.addEventListener("click", (e) => {
  const mark = e.target.closest("[data-mark]");
  if (mark) {
    if (mark.dataset.mark === "read") {
      ui.read.has(ui.lessonId) ? ui.read.delete(ui.lessonId) : ui.read.add(ui.lessonId);
      toast(ui.read.has(ui.lessonId) ? "Лекция отмечена как прочитанная" : "Отметка снята");
    } else {
      ui.done.has(ui.lessonId) ? ui.done.delete(ui.lessonId) : ui.done.add(ui.lessonId);
      toast(ui.done.has(ui.lessonId) ? "Практика выполнена" : "Отметка снята");
    }
    renderModuleList();
    renderProgress();
    showLesson(ui.lessonId, ui.type);
    return;
  }
  if (e.target.closest("[data-mini-test]")) {
    document.getElementById("quiz")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (e.target.closest("[data-next]")) {
    const nx = nextLessonRef();
    if (nx) {
      ui.open = nx.mod.id;
      showLesson(nx.les.id, "lecture");
      renderModuleList();
    }
  }
});

// ---------- ИНИЦИАЛИЗАЦИЯ ----------
renderModuleList();
showLesson("1-1", "lecture");
renderProgress();


// ---------- СОСТОЯНИЕ ОБУЧЕНИЯ ----------
// Кольцевой индикатор прогресса (SVG).
function ringSvg(pct, color, r) {
  const size = (r + 5) * 2;
  const C = 2 * Math.PI * r;
  const len = (pct / 100) * C;
  const cx = r + 5;
  return `<svg viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <circle class="ring-track" cx="${cx}" cy="${cx}" r="${r}"/>
    <circle class="ring-val" cx="${cx}" cy="${cx}" r="${r}"${color ? ` stroke="${color}"` : ""}
      stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}"
      transform="rotate(-90 ${cx} ${cx})"/>
  </svg>`;
}

function renderProgress() {
  const tilesEl = document.getElementById('progressRows');
  if (!tilesEl) return;
  const colors = ['#00d4ff', '#3b82f6', '#ffb020', '#ff2d95', '#8bff2a', '#12e0b4', '#ff4d5e'];
  const totalLessons = modulesData.reduce((s, m) => s + m.lessons.length, 0);
  let lectTotal = 0, practTotal = 0;
  modulesData.forEach(m => { const p = lessonProgress(m); lectTotal += p.lect; practTotal += p.pract; });
  const overall = Math.round(((lectTotal + practTotal) / (totalLessons * 2)) * 100);

  const overallEl = document.getElementById('overallPercent');
  if (overallEl) overallEl.textContent = overall + '%';
  const ringEl = document.getElementById('overallRing');
  if (ringEl) ringEl.innerHTML = ringSvg(overall, null, 44);

  const lectEl = document.getElementById('lectCount');
  const practEl = document.getElementById('practCount');
  if (lectEl) lectEl.textContent = `${lectTotal}/${totalLessons}`;
  if (practEl) practEl.textContent = `${practTotal}/${totalLessons}`;

  const capEl = document.getElementById('overallCaption');
  if (capEl) capEl.textContent = overall === 100
    ? 'Курс пройден полностью — отличная работа!'
    : `Выполнено ${lectTotal + practTotal} из ${totalLessons * 2} шагов обучения.`;

  const barEl = document.getElementById('overallBar');
  if (barEl) {
    barEl.style.width = overall + '%';
    const track = barEl.parentElement;                     // .progress-bar с role="progressbar"
    if (track) track.setAttribute('aria-valuenow', String(overall));
  }

  // Плитки модулей с кольцами прогресса
  tilesEl.innerHTML = modulesData.map((mod, i) => {
    const p = lessonProgress(mod);
    const pct = Math.round((p.lect + p.pract) / (mod.lessons.length * 2) * 100);
    const c = colors[i % colors.length];
    return `
      <div class="state-tile">
        <div class="tile-ring">${ringSvg(pct, c, 26)}<b class="tile-pct">${pct}%</b></div>
        <div class="tile-info">
          <b>${String(mod.id).padStart(2, "0")} · ${mod.title}</b>
          <span><i>▢</i> ${p.lect}/${mod.lessons.length} · <i>✓</i> ${p.pract}/${mod.lessons.length}</span>
        </div>
      </div>`;
  }).join('');
  renderChart();
  renderSummary();
}

// ---------- СТОЛБЧАТАЯ ДИАГРАММА (секция #flow) ----------
function renderChart() {
  const chartEl = document.getElementById('flowChart');
  const totalEl = document.getElementById('flowTotal');
  if (!chartEl) return;
  const counts = modulesData.map(mod => {
    const p = lessonProgress(mod);
    return p.lect + p.pract;
  });
  const totalPossible = modulesData.reduce((s, m) => s + m.lessons.length, 0) * 2;
  const total = counts.reduce((s, v) => s + v, 0);
  if (totalEl) totalEl.textContent = `${total} из ${totalPossible}`;

  const colors = ['#00d4ff', '#3b82f6', '#ffb020', '#ff2d95', '#8bff2a', '#12e0b4', '#ff4d5e'];
  const pct = Math.round((total / totalPossible) * 100);

  chartEl.innerHTML = `
    <div class="bars-chart">
      ${modulesData.map((mod, i) => {
        const p = lessonProgress(mod);
        const cap = mod.lessons.length * 2;
        const wL = cap ? (p.lect / cap) * 100 : 0;
        const wP = cap ? (p.pract / cap) * 100 : 0;
        const c = colors[i % colors.length];
        return `
        <div class="bar-item">
          <div class="bar-head">
            <i style="background:${c}"></i>
            <span class="bar-name">${String(mod.id).padStart(2, "0")} · ${mod.title}</span>
            <b class="bar-count">${counts[i]} из ${cap}</b>
          </div>
          <div class="bar-track" aria-hidden="true">
            <i class="bar-fill bar-lect" style="width:${wL.toFixed(2)}%;background:${c}"></i>
            <i class="bar-fill bar-pract" style="left:${wL.toFixed(2)}%;width:${wP.toFixed(2)}%;background:${c}"></i>
          </div>
        </div>`;
      }).join('')}
    </div>
    <div class="bars-total">
      <span>Общая активность</span>
      <b>${total} из ${totalPossible} · ${pct}%</b>
    </div>`;
}

// ---------- ИТОГИ (секция #summary) ----------
function renderSummary() {
  const totalLessons = modulesData.reduce((acc, m) => acc + m.lessons.length, 0);
  const practDone = modulesData.reduce((acc, m) => acc + lessonProgress(m).pract, 0);
  const practPct = totalLessons ? Math.round((practDone / totalLessons) * 100) : 0;
  const pctEl = document.getElementById('summaryPercent');
  const barEl = document.getElementById('summaryBar');
  if (pctEl) pctEl.textContent = practPct + '%';
  if (barEl) barEl.style.width = practPct + '%';

  const studied = modulesData.reduce((acc, m) =>
    acc + m.lessons.filter(l => ui.read.has(l.id) && ui.done.has(l.id)).length, 0);
  const lesEl = document.getElementById('summaryLessons');
  const lesNote = document.getElementById('summaryLessonsNote');
  if (lesEl) lesEl.textContent = `${studied} из ${totalLessons} занятий`;
  if (lesNote) lesNote.textContent = studied === 0
    ? 'Пока нет изученных занятий.'
    : `Занятие зачитывается, когда прочитана лекция и выполнена практика. Осталось: ${totalLessons - studied}.`;

  const qTitle = document.getElementById('summaryQuizTitle');
  const qNote = document.getElementById('summaryQuizNote');
  if (qTitle && qNote) {
    if (ui.quizPassed) {
      qTitle.textContent = 'Тест пройден ✓';
      qNote.textContent = `Результат: ${ui.quizScore} из ${quizData.length}. Так держать!`;
    } else {
      qTitle.textContent = 'Тест ещё не пройден';
      qNote.textContent = 'Ответь на вопросы по материалам лекций, чтобы увидеть результат.';
    }
  }
}

// Вызывайте из логики теста после финального экрана:
// setQuizResult(true, 4); — карточка «Тестирование» обновится сама.
function setQuizResult(passed, score) {
  ui.quizPassed = !!passed;
  ui.quizScore = score ?? 0;
  renderSummary();
}

document.getElementById('resetProgress')?.addEventListener('click', () => {
  ui.read.clear();
  ui.done.clear();
  setQuizResult(false, 0);
  renderModuleList();
  showLesson(ui.lessonId, ui.type);
  renderProgress();
  toast('Прогресс сброшен — начинаем заново');
});

// ---------- БУРГЕР ----------
document.getElementById('burger')?.addEventListener('click', function () {
  const open = this.getAttribute('aria-expanded') === 'true';
  this.setAttribute('aria-expanded', String(!open));
  document.getElementById('navLinks')?.classList.toggle('open');
});

document.getElementById('navLinks')?.addEventListener('click', (e) => {
  if (!e.target.closest('a')) return;
  document.getElementById('burger')?.setAttribute('aria-expanded', 'false');
  e.currentTarget.classList.remove('open');
});

// ---------- ПРОГРЕСС ПРОКРУТКИ ----------
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  const scrolled = max > 0 ? (h.scrollTop / max) * 100 : 0;
  const bar = document.getElementById('progress');
  if (bar) bar.style.width = scrolled + '%';
  document.getElementById('toTop')?.classList.toggle('show', window.scrollY > 400);
});

document.getElementById('toTop')?.addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

// ---------- REVEAL ----------
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---------- ДЕМО СЧЁТЧИКА (секция #activity — элементы отсутствуют) ----------
(function initCounter() {
  const val = document.getElementById('counterVal');
  if (!val) return;
  const stateEl = document.getElementById('counterState');
  const rendersEl = document.getElementById('cRenders');
  const logEl = document.getElementById('counterLog');
  let count = 0, renders = 0;

  function render() {
    renders++;
    val.textContent = count;
    val.classList.remove('pulse');
    void val.offsetWidth;
    val.classList.add('pulse');
    if (stateEl) stateEl.textContent = JSON.stringify({ counter: { value: count } }, null, 2);
    if (rendersEl) rendersEl.textContent = 'renders: ' + renders;
  }
  function log(action) {
    if (!logEl) return;
    const row = document.createElement('div');
    row.className = 'log-row';
    row.innerHTML = `<i></i><b>${action.type}</b> <span>${action.payload ?? ''}</span>`;
    logEl.prepend(row);
    while (logEl.children.length > 8) logEl.lastChild.remove();
  }

  document.getElementById('cPlus')?.addEventListener('click', () => { count++; render(); log({ type: 'INCREMENT', payload: 1 }); });
  document.getElementById('cMinus')?.addEventListener('click', () => { count--; render(); log({ type: 'DECREMENT', payload: -1 }); });
  document.getElementById('cPlus5')?.addEventListener('click', () => { count += 5; render(); log({ type: 'INCREMENT', payload: 5 }); });
  document.getElementById('cMinus5')?.addEventListener('click', () => { count -= 5; render(); log({ type: 'DECREMENT', payload: -5 }); });
  document.getElementById('cReset')?.addEventListener('click', () => { count = 0; render(); log({ type: 'RESET' }); });

  render();
})();

// ---------- ТЕСТ (секция #quiz) ----------
const quizData = [
  {
    q: "Что обязательно указывают в самом начале HTML-документа?",
    opts: ["<!DOCTYPE html>", "<head>", "<title>Мой сайт</title>", "<body>"],
    correct: 0,
    explain: "Декларация <!DOCTYPE html> сообщает браузеру, что страница построена по стандарту HTML5. Корневым элементом затем становится <html lang=\"ru\">."
  },
  {
    q: "Что содержит служебная часть страницы — <head>?",
    opts: ["Видимое содержимое страницы", "Кодировку, viewport, title и подключение стилей", "Только изображения", "Подвал сайта"],
    correct: 1,
    explain: "В <head> описывают служебную информацию: кодировку UTF-8, viewport, заголовок вкладки и стили. Всё видимое живёт в <body>."
  },
  {
    q: "Какой атрибут тега <img> описывает содержимое изображения?",
    opts: ["src", "href", "alt", "title"],
    correct: 2,
    explain: "alt описывает изображение текстом (важно для доступности), а src указывает путь к файлу."
  },
  {
    q: "Чем константа const отличается от let?",
    opts: ["Ничем, это синонимы", "const нельзя переприсвоить после объявления", "const работает только с числами", "let нельзя объявить внутри функции"],
    correct: 1,
    explain: "Правило: начинайте с const, а let — только когда значение действительно меняется."
  },
  {
    q: "Какой код состояния HTTP означает «страница не найдена»?",
    opts: ["200", "301", "403", "404"],
    correct: 3,
    explain: "404 — ресурс не найден. Для сравнения: 200 — OK, 301/302 — перенаправление, 403 — доступ запрещён, 500 — ошибка сервера."
  }
];

(function initQuiz() {
  const card = document.getElementById('quizCard');
  if (!card) return;
  const countEl = document.getElementById('quizCount');
  const progEl  = document.getElementById('quizProg');
  let idx = 0, score = 0, locked = false;

  function render() {
    const data = quizData[idx];
    if (countEl) countEl.textContent = `${idx + 1} / ${quizData.length}`;
    if (progEl)  progEl.style.width = `${(idx / quizData.length) * 100}%`;
    card.innerHTML = `
      <p class="quiz-q">${esc(data.q)}</p>
      <div class="quiz-opts">
        ${data.opts.map((o, i) => `<button class="quiz-opt" data-opt="${i}" type="button"><span class="key">${'ABCD'[i]}</span>${esc(o)}</button>`).join('')}
      </div>
      <p class="quiz-explain" id="quizExplain" hidden></p>
      <div class="quiz-actions" id="quizActions" hidden>
        <button class="btn btn-p" data-next-q type="button">${idx + 1 < quizData.length ? 'Следующий вопрос →' : 'Показать результат →'}</button>
      </div>`;
    locked = false;
  }

  function finish() {
    if (progEl)  progEl.style.width = '100%';
    if (countEl) countEl.textContent = `${quizData.length} / ${quizData.length}`;
    const passed = score >= Math.ceil(quizData.length * 0.8);
    setQuizResult(passed, score);
    card.innerHTML = `
      <p class="quiz-q">${passed ? '🎉 Тест пройден!' : 'Стоит повторить материал'}</p>
      <p class="quiz-explain show"><b>Результат: ${score} из ${quizData.length}.</b> ${passed
        ? 'Отличная работа — основы усвоены.'
        : 'Перечитайте лекции разделов, где были ошибки, и попробуйте ещё раз.'}</p>
      <div class="quiz-actions">
        <button class="btn btn-g" data-retry type="button">↺ Пройти тест заново</button>
      </div>`;
    toast(passed ? `Тест пройден: ${score} из ${quizData.length}` : `Результат теста: ${score} из ${quizData.length}`);
  }

  document.getElementById('resetProgress')?.addEventListener('click', () => {
    idx = 0; score = 0; locked = false; render();
  });

  card.addEventListener('click', (e) => {
    const opt = e.target.closest('.quiz-opt');
    if (opt && !locked) {
      locked = true;
      const data = quizData[idx];
      const pick = Number(opt.dataset.opt);
      const ok = pick === data.correct;
      if (ok) score++;
      card.querySelectorAll('.quiz-opt').forEach((b, i) => {
        b.disabled = true;
        if (i === data.correct) b.classList.add('correct');
        else if (i === pick)    b.classList.add('wrong');
      });
      const ex = document.getElementById('quizExplain');
      if (ex) { ex.hidden = false; ex.classList.add('show'); ex.innerHTML = `<b>${ok ? 'Верно!' : 'Не совсем.'}</b> ${esc(data.explain)}`; }
      const act = document.getElementById('quizActions');
      if (act) act.hidden = false;
      return;
    }
    if (e.target.closest('[data-next-q]')) {
      idx + 1 < quizData.length ? (idx++, render()) : finish();
      return;
    }
    if (e.target.closest('[data-retry]')) {
      idx = 0; score = 0; render();
    }
  });

  render();
})();