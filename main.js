(() => {
    const groups = [
        { title: "ПЕРСОНАЖ", items: [
            ["profile","◉","Профиль"],["appearance","◈","Внешний вид"],
            ["achievements","✧","Достижения"],["badges","◇","Мои значки"],
            ["licenses","▣","Лицензии"],["factions","⚑","Фракции"]
        ]},
        { title: "ИГРОВОЙ ПРОЦЕСС", items: [
            ["game","⌘","Игра и звук"],["speedometer","◴","Спидометр"],
            ["punishments","▤","История наказаний"],["quests","⚑","Квесты"],
            ["cases","▣","Кейсы"],["ratings","▥","Рейтинг"]
        ]},
        { title: "ИНТЕРФЕЙС", items: [
            ["settings","⚙","Настройки"],["controls","⌨","Управление"],
            ["notifications","◉","Уведомления"],["chat","▤","Чат"],
            ["playerlabels","♙","Над игроками"],["vehiclenames","▰","Названия машин"]
        ]},
        { title: "МАГАЗИН И НАГРАДЫ", items: [
            ["topup","＋","Пополнить счёт"],["promocodes","％","Промокоды"],
            ["rewards","✦","Награды"],["warehouse","▣","Склад призов"],
            ["starter","▧","Стартовые наборы"],["dpitems","◆","Товары за DP"]
        ]},
        { title: "ИНФОРМАЦИЯ", items: [
            ["updates","◷","Обновления сервера"],["support","✉","Поддержка"],
            ["help","?","Помощь"],["faq","≡","Частые вопросы"]
        ]}
    ];

    const pages = {
        profile: ["Профиль","Информация о персонаже и игровом аккаунте","АККАУНТ",[
            ["♙","Персонаж","Ваш игровой профиль и основная информация","Аккаунт"],
            ["＄","Денежные средства","Наличные и банковский счёт","Баланс"],
            ["▰","Транспорт","Ваш личный и служебный транспорт","Гараж"],
            ["⌂","Недвижимость","Приобретённая недвижимость и имущество","Имущество"]
        ]],
        appearance: ["Внешний вид","Персонализация отображения игрового интерфейса","ПЕРСОНАЛИЗАЦИЯ",[
            ["◉","Персонаж","Настройки отображения персонажа","Настроить"],
            ["▣","Окружение","Визуальные элементы игрового мира","Настроить"],
            ["◇","Индикаторы","Внешний вид игровых индикаторов","Настроить"]
        ]],
        achievements: ["Достижения","Ваш прогресс и полученные достижения","ПРОГРЕСС",[
            ["✧","Общие достижения","Достижения за игровую активность","0 / 100"],
            ["⚑","Работа","Достижения за выполнение работ","0 / 25"],
            ["♜","Активность","Награды за проведённое в игре время","0 / 20"]
        ]],
        badges: ["Мои значки","Коллекция значков вашего персонажа","КОЛЛЕКЦИЯ",[
            ["◇","Значки персонажа","Здесь будут отображаться ваши значки","0 значков"]
        ]],
        licenses: ["Лицензии","Документы и разрешения персонажа","ДОКУМЕНТЫ",[
            ["▰","Водительские права","Категории водительских удостоверений","Проверить"],
            ["▣","Лицензия на оружие","Разрешение на владение оружием","Проверить"],
            ["✈","Пилотная лицензия","Разрешение на управление воздушным транспортом","Проверить"]
        ]],
        factions: ["Фракции","Информация о вашей организации","ОРГАНИЗАЦИИ",[
            ["⚑","Государственные","Государственные организации","Подробнее"],
            ["♜","Криминальные","Криминальные организации","Подробнее"],
            ["◇","Другие организации","Остальные объединения игроков","Подробнее"]
        ]],
        game: ["Игра и звук","Параметры игрового процесса и аудио","НАСТРОЙКИ ИГРЫ",[
            ["♫","Звук","Громкость и аудиопараметры","Настроить"],
            ["◉","Игровой процесс","Параметры взаимодействия с миром","Настроить"],
            ["▣","Интерфейс","Настройки отображения элементов игры","Настроить"]
        ]],
        speedometer: ["Спидометр","Варианты отображения автомобильного интерфейса","ВИД СПИДОМЕТРА",[
            ["◴","Стандартный","Компактный вариант спидометра","Выбрать"],
            ["◉","Современный","Расширенный вариант отображения","Выбрать"],
            ["▰","Минималистичный","Минимум элементов на экране","Выбрать"]
        ]],
        punishments: ["История наказаний","Информация о применённых к вам наказаниях","ИСТОРИЯ",[
            ["▤","Наказания","Здесь отображается история наказаний аккаунта","История"]
        ]],
        quests: ["Квесты","Задания и испытания Plitkoklad RP","ЗАДАНИЯ",[
            ["⚑","Ежедневные задания","Выполняйте задания и получайте награды","Открыть"],
            ["✧","Еженедельные задания","Особые испытания на неделю","Открыть"],
            ["◇","Цепочка заданий","Продвигайтесь по этапам заданий","Открыть"]
        ]],
        cases: ["Кейсы","Коллекция игровых кейсов","КОЛЛЕКЦИЯ",[
            ["▣","Обычный кейс","Содержимое кейса и возможные награды","Открыть"],
            ["◆","Редкий кейс","Особые предметы и награды","Открыть"]
        ]],
        ratings: ["Рейтинг","Игровые рейтинги и таблицы лидеров","ЛИДЕРЫ",[
            ["♛","Игроки","Рейтинг игроков сервера","Открыть"],
            ["⚑","Организации","Рейтинг организаций","Открыть"],
            ["＄","Состояние","Рейтинг по игровому капиталу","Открыть"]
        ]],
        settings: ["Настройки","Персональные настройки интерфейса","ПАРАМЕТРЫ",[
            ["◉","HUD","Настройки игрового HUD","Настроить"],
            ["▣","Радар","Отображение мини-карты","Настроить"],
            ["⌘","Интерфейс","Общие настройки меню и интерфейса","Настроить"]
        ]],
        controls: ["Управление","Настройка клавиш и игровых действий","КЛАВИШИ",[
            ["⌨","Управление персонажем","Назначение игровых клавиш","Настроить"],
            ["🎙","Голосовой чат","Клавиша активации микрофона","Настроить"],
            ["▣","Меню и интерфейс","Горячие клавиши интерфейса","Настроить"]
        ]],
        notifications: ["Уведомления","Настройки игровых уведомлений","ОПОВЕЩЕНИЯ",[
            ["◉","Системные уведомления","Уведомления сервера и системы","Настроить"],
            ["✉","Сообщения","Уведомления о сообщениях","Настроить"]
        ]],
        chat: ["Чат","Настройки отображения игрового чата","ОФОРМЛЕНИЕ ЧАТА",[
            ["▤","Внешний вид","Настройки оформления чата","Настроить"],
            ["◷","История","Параметры истории сообщений","Настроить"]
        ]],
        playerlabels: ["Над игроками","Отображение информации над персонажами","ИНДИКАТОРЫ",[
            ["♙","Имена игроков","Отображение имён над персонажами","Настроить"],
            ["▣","Дополнительная информация","Дополнительные игровые индикаторы","Настроить"]
        ]],
        vehiclenames: ["Названия машин","Отображение названий транспорта","ТРАНСПОРТ",[
            ["▰","Названия моделей","Настройки названий автомобилей","Настроить"]
        ]],
        topup: ["Пополнить счёт","Раздел пополнения игрового счёта","ПЛАТЕЖИ",[
            ["＋","Пополнение","Информация о пополнении счёта","Открыть"]
        ]],
        promocodes: ["Промокоды","Активация специальных кодов","БОНУСЫ",[
            ["％","Ввести промокод","Введите код, чтобы получить бонус","Ввести код"]
        ]],
        rewards: ["Награды","Полученные и доступные награды","НАГРАДЫ",[
            ["✦","Игровые награды","Награды за активность на сервере","Посмотреть"]
        ]],
        warehouse: ["Склад призов","Ваши доступные призы и предметы","СКЛАД",[
            ["▣","Мои призы","Предметы, ожидающие получения","Открыть"]
        ]],
        starter: ["Стартовые наборы","Специальные предложения для игроков","НАБОРЫ",[
            ["▧","Стартовый набор","Состав и содержимое набора","Подробнее"]
        ]],
        dpitems: ["Товары за DP","Каталог товаров за донат-поинты","МАГАЗИН",[
            ["◆","Каталог товаров","Предметы и специальные предложения","Открыть"]
        ]],
        updates: ["Обновления сервера","Новости и изменения Plitkoklad RP","НОВОСТИ",[
            ["◷","Последние обновления","История обновлений проекта","Читать"]
        ]],
        support: ["Поддержка","Связь с администрацией проекта","ОБРАТНАЯ СВЯЗЬ",[
            ["✉","Обращение","Отправка обращения администрации","Открыть"],
            ["?","Помощь","Ответы на основные вопросы","Открыть"]
        ]],
        help: ["Помощь","Полезная информация для игроков","ИНФОРМАЦИЯ",[
            ["?","Руководство игрока","Основные возможности сервера","Открыть"]
        ]],
        faq: ["Частые вопросы","Ответы на популярные вопросы игроков","FAQ",[
            ["≡","Общие вопросы","Ответы на вопросы о сервере","Открыть"],
            ["⌘","Игровые вопросы","Ответы по игровым системам","Открыть"]
        ]]
    };

    let currentPage = "profile";
let selectedQuestIndex = 0;
    let menuData = {};
    let keybinds = {};

    const app = document.getElementById("app");

    function esc(value) {
        return String(value ?? "").replace(/[&<>"']/g, c => ({
            "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
        }[c]));
    }

    let expandedGroup = "character";

    function render() {
    const sections = [
        {id:"notifications", icon:"◉", title:"Уведомления", items:[
            ["notifications","Уведомления"]
        ]},
        {id:"character", icon:"♙", title:"Персонаж", items:[
            ["profile","Обзор"],
            ["property","Имущество"],
            ["workskills","Работы и навыки"],
            ["history","История операций"],
            ["questline","Квестовая линия"],
        ]},
        {id:"progress", icon:"◈", title:"Прогресс", items:[
            ["quests","Задания"],
            ["achievements","Достижения"],
            ["ratings","Рейтинг"],
            ["punishments","История наказаний"]
        ]},
        {id:"store", icon:"▣", title:"Магазин", items:[
            ["topup","Пополнить счёт"],
            ["starter","Стартовые наборы"],
            ["dpitems","Товары за DP"],
            ["cases","Кейсы"],
            ["warehouse","Склад призов"],
            ["rewards","Награды"],
            ["promocodes","Промокоды"]
        ]},
        {id:"settings", icon:"⚙", title:"Настройки", items:[
            ["settings","Интерфейс"],
            ["game","Игра и звук"],
            ["controls","Управление"],
            ["speedometer","Спидометр"],
            ["appearance","Внешний вид"],
            ["chat","Чат"],
            ["playerlabels","Над игроками"],
            ["vehiclenames","Названия машин"]
        ]},
        {id:"support", icon:"✉", title:"Поддержка", items:[
            ["updates","Обновления сервера"],
            ["support","Обращение"],
            ["help","Помощь"],
            ["faq","Частые вопросы"]
        ]},
        {id:"account", icon:"▣", title:"Аккаунт", items:[
            ["account","Мой аккаунт"]
        ]}
    ];

    const data = menuData || {};
    const pageInfo = pages[currentPage] || [
        currentPage === "account" ? "Аккаунт" : "Раздел",
        "Информация и настройки персонажа",
        "PLITKOKLAD RP", []
    ];

    const section = sections.find(s => s.items.some(i => i[0] === currentPage));
    // Категория остаётся закрытой после повторного нажатия.

    const escHtml = value => esc(String(value ?? ""));
    const money = value => Number(value || 0).toLocaleString("ru-RU");

    const panel = (title, body, extra = "") => `
        <section class="rf-panel ${extra}">
            <div class="rf-panel-title">${title}</div>
            ${body}
        </section>`;

    const empty = (message) => `<div class="rf-empty">${message}</div>`;

    const toggle = (title, description, key, value = false) => `
        <div class="rf-setting-row">
            <div class="rf-setting-info">
                <b>${title}</b><small>${description}</small>
            </div>
            <button class="rf-switch ${value ? "on" : ""}" data-toggle="${key}">
                <span></span>
            </button>
        </div>`;

    const rows = (items) => items.map(item => `
        <div class="rf-data-row">
            <span>${escHtml(item.label)}</span>
            <b>${escHtml(item.value ?? "—")}</b>
        </div>`).join("");

    const action = (label, key, cls = "") =>
        `<button class="rf-button ${cls}" data-action="${key}">${label}</button>`;

    const list = (items, emptyText) => {
        if (!Array.isArray(items) || !items.length) return empty(emptyText);
        return items.map((item, index) => `
            <button class="rf-list-item" data-index="${index}" data-list-select>
                <span class="rf-list-number">${String(index + 1).padStart(2,"0")}</span>
                <span class="rf-list-info">
                    <b>${escHtml(item.title || item.name || "Элемент")}</b>
                    <small>${escHtml(item.description || item.status || "")}</small>
                </span>
                <span class="rf-list-value">${escHtml(item.reward || item.progress || "")}</span>
            </button>`).join("");
    };

    const speedNames = ["Минимал","Спорт","Цифровой","Спорт · Стрелка","Спорт · Полукруг","Спорт · Двойной"];

    const speedPreview = (style, compact = false) => {
        const s = Math.max(1, Math.min(6, Number(style) || 1));
        let face = "";

        if (s === 1) {
            face = `<div class="pk-speed-minimal"><b>097</b><small>КМ/Ч</small><i></i></div>`;
        } else if (s === 2) {
            face = `<div class="pk-speed-sport"><div class="pk-arc"></div><b>108</b><small>КМ/Ч</small><em>4</em><span>×1000 ОБ/МИН</span></div>`;
        } else if (s === 3) {
            face = `<div class="pk-speed-digital"><div class="pk-digital-bars">${Array.from({length:15},(_,i)=>`<i class="${i<9?"on":""}"></i>`).join("")}</div><b>139</b><small>КМ/Ч</small><em>ПЕРЕДАЧА <strong>5</strong></em><span>ТОПЛИВО ▰▰▰▰▰</span></div>`;
        } else if (s === 4) {
            face = `<div class="pk-speed-needle"><div class="pk-dial"><i class="pk-needle"></i><b>127</b><small>КМ/Ч</small><span>×1000 ОБ/МИН</span></div></div>`;
        } else if (s === 5) {
            face = `<div class="pk-speed-half"><div class="pk-half-arc"></div><b>108</b><small>КМ/Ч</small><em>4</em><span>×1000 ОБ/МИН</span></div>`;
        } else {
            face = `<div class="pk-speed-double"><div class="pk-double-arc"><b>5</b><small>ПЕРЕДАЧА</small></div><strong>149 <small>КМ/Ч</small></strong></div>`;
        }

        return `<div class="pk-speed-preview ${compact ? "compact" : ""} pk-style-${s}">
            ${face}
            <div class="pk-speed-bottom"><span>▣</span><i></i><b>65%</b><span>←　♟　◉　♧　→</span></div>
        </div>`;
    };
    let content = "";

    switch (currentPage) {
        case "profile":
            content = `
                <div class="rf-metric-strip">
                    <div class="rf-metric"><small>ИГРОВОЙ ID</small><b>${escHtml(data.staticId ?? data.id ?? "—")}</b></div>
                    <div class="rf-metric"><small>НАЛИЧНЫЕ</small><b>${money(data.money)} $</b></div>
                    <div class="rf-metric"><small>БАНК</small><b>${money(data.bank)} $</b></div>
                    <div class="rf-metric"><small>ОРГАНИЗАЦИЯ</small><b>${escHtml(data.faction || "Нет")}</b></div>
                </div>
                <div class="rf-columns">
                    ${panel("ДАННЫЕ ПЕРСОНАЖА", rows([
                        {label:"Имя",value:data.name},
                        {label:"Игровой ID",value:data.id},
                        {label:"Ранг",value:data.rank}
                    ]))}
                    ${panel("ЛИЦЕНЗИИ", list(data.licenses,"Информация о лицензиях пока недоступна"))}
                    ${panel("РАБОТА И НАВЫКИ", list(data.skills,"Данные о навыках пока недоступны"))}
                    ${panel("ОРГАНИЗАЦИЯ", rows([
                        {label:"Фракция",value:data.faction},
                        {label:"Ранг",value:data.rank}
                    ]))}
                    ${panel("ТРАНСПОРТ", list(data.vehicles,"Транспорт не найден"))}
                    ${panel("ИМУЩЕСТВО", list(data.properties,"Имущество не найдено"))}
                </div>`;
            break;

        case "property":
            content = panel("МОЁ ИМУЩЕСТВО", list(data.properties,"У вас пока нет доступного имущества"));
            break;

        case "workskills":
            content = panel("РАБОТЫ И НАВЫКИ", list(data.skills,"Информация о работах и навыках пока недоступна"));
            break;

        case "history":
            content = panel("ИСТОРИЯ ОПЕРАЦИЙ", list(data.transactions,"История операций пока недоступна"));
            break;

        case "questline": {
    const questItems = [
        {title:"Давай знакомиться!",description:"Нажмите на M, чтобы открыть меню игрока.",tasks:["Нажмите на M, чтобы открыть меню игрока."],reward:"4 500 $",image:1},
        {title:"Ехать подано!",description:"Взять в аренду автомобиль.",tasks:["Взять в аренду автомобиль."],reward:"4 500 $",image:2},
        {title:"Деньги-деньги дребеденьги!",description:"Откройте банковский счёт в здании правительства.",tasks:["Откройте банковский счёт в здании правительства."],reward:"4 500 $",image:3},
        {title:"Пора перекусить!",description:"Купите и съешьте любую еду из магазина 24/7.",tasks:["Купите еду","Съешьте еду"],reward:"4 500 $",image:4},
        {title:"Чё там по колёсам?",description:"Пришло время присмотреть себе новую машинку, но перед этим необходимо получить права.",tasks:["Получите водительскую категорию B в правительстве","Возьмите автомобиль в тест-драйв"],reward:"4 500 $",image:5},
        {title:"Опять на мели",description:"Устройтесь на первую подработку и заработайте 6 000 $. Список работ с метками на карте: меню M → Персонаж → Работы и навыки.",tasks:["Устройтесь на первую подработку и заработайте 6 000 $"],reward:"18 000 $",image:6},
        {title:"Своя машина",description:"Пришло время купить свой первый автомобиль в автосалоне.",tasks:["Купите свой первый автомобиль в автосалоне."],reward:"6 000 $",image:7},
        {title:"Тачка на прокачку!",description:"Купите один из тюнингов для своей машины.",tasks:["Купите один из тюнингов для своей машины."],reward:"4 500 $",image:8},
        {title:"Хочу быть на стиле",description:"Загляните в магазин одежды и купите любую вещь для своего персонажа.",tasks:["Купите любую вещь в магазине одежды."],reward:"50 DP",image:9},
        {title:"Машины тоже любят кушать!",description:"Заправьте своё авто на АЗС — для начала хватит и пробной заправки.",tasks:["Заправьте своё авто на АЗС."],reward:"3 600 $",image:10},
        {title:"Чисто - и точка!",description:"Помойте свой транспорт на автомойке.",tasks:["Помойте свой транспорт на автомойке."],reward:"4 500 $",image:11},
        {title:"А в штатах то и умереть дорого",description:"Купите мед. карту любой категории в здании EMS.",tasks:["Купите медицинскую карту любой категории в здании EMS."],reward:"6 600 $",image:12},
        {title:"Век высоких технологий",description:"Купите планшет в магазине электроники.",tasks:["Купите планшет в магазине электроники."],reward:"Golden VIP на 1 день",image:13},
        {title:"Большие дяди катаются на больших тачках",description:"Получите права категории C и выполните 5 рейсов на работе дальнобойщика.",tasks:["Получите права категории C","Выполните 5 рейсов"],reward:"30 000 $",image:14},
        {title:"Казино Рояль",description:"Сыграйте в игровых автоматах 3 раза.",tasks:["Сыграйте в игровых автоматах 3 раза."],reward:"6 900 $",image:15},
        {title:"У нас тоже есть Авито!",description:"Выложите объявление через Weazel News с помощью приложения News.",tasks:["Выложите объявление через Weazel News с помощью приложения News."],reward:"6 600 $",image:16},
        {title:"Мама, я трейдер!",description:"Продайте авто другому игроку.",tasks:["Продайте авто другому игроку."],reward:"4 500 $",image:17},
        {title:"Машина как и девушка, любит уход...",description:"Почините машину на СТО и купите 1 ремкомплект, загляните на автомойку и купите ведро с водой, заедьте на АЗС заправить авто.",tasks:["Почините транспорт","Купите ремкомплект","Помойте авто","Купите ведро с водой","Заправьте авто","Купите канистру с бензином"],reward:"11 400 $",image:18},
        {title:"Честным путём не проживешь | часть 1",description:"Соберите 100 травы на Сборщике травки.",tasks:["Соберите 100 травы на Сборщике травки."],reward:"9 000 $",image:19},
        {title:"Честным путём не проживешь | часть 2",description:"Переработайте траву в косяки (на карте «Переработка наркотиков»).",tasks:["Переработайте траву в косяки — 25 штук."],reward:"Golden VIP на 1 день",image:20},
        {title:"Честным путём не проживешь | часть 3",description:"Сделайте 5 закладок из полученных косяков (работа «Закладчик»).",tasks:["Сделайте 5 закладок из полученных косяков."],reward:"Platinum VIP на 3 дня",image:21}
    ];

    selectedQuestIndex = Math.max(0, Math.min(questItems.length - 1, selectedQuestIndex));
    const selectedQuest = questItems[selectedQuestIndex];

    content = `
        <div class="rf-questline">
            <div class="rf-questline-head">
                <div>
                    <div class="rf-questline-subtitle">ПЕРСОНАЖ · КВЕСТЫ</div>
                    <h2>Квестовая линия</h2>
                </div>
                <div class="rf-questline-count">${questItems.length} квестов</div>
            </div>

            <div class="rf-questline-layout">
                <div class="rf-quest-sidebar">
                    <div class="rf-quest-list">
                        ${questItems.map((quest,index) => `
                            <button type="button"
                                class="rf-quest-entry ${index === selectedQuestIndex ? "active" : ""}"
                                data-quest-select="${index}">
                                <span class="rf-quest-entry-number">${String(index+1).padStart(2,"0")}</span>
                                <span class="rf-quest-entry-text">
                                    <b>${escHtml(quest.title)}</b>
                                    <small>Квест ${index+1} из 21</small>
                                </span>
                                <span class="rf-quest-entry-arrow">›</span>
                            </button>
                        `).join("")}
                    </div>
                </div>

                <div class="rf-quest-detail">
                    <div class="rf-quest-detail-top">
                        <span>Квест ${selectedQuestIndex+1} из 21</span>
                        <span class="rf-quest-detail-number">${String(selectedQuestIndex+1).padStart(2,"0")}</span>
                    </div>

                    <h2>${escHtml(selectedQuest.title)}</h2>
                    <p class="rf-quest-description">${escHtml(selectedQuest.description)}</p>

                    <div class="rf-quest-objectives">
                        ${selectedQuest.tasks.map((task,index) => `
                            <div class="rf-quest-objective">
                                <span class="rf-quest-objective-icon">${index+1}</span>
                                <span>${escHtml(task)}</span>
                            </div>
                        `).join("")}
                    </div>

                    <div class="rf-quest-reward">
                        <span>Награда</span>
                        <b>${escHtml(selectedQuest.reward)}</b>
                    </div>

                    <div class="rf-quest-actions">
                        <button type="button" class="rf-quest-map-button" disabled>Показать на карте</button>
                        <button type="button" class="rf-quest-track-button" disabled>Отслеживать на экране</button>
                    </div>
                    <div class="rf-quest-server-note">Статус выполнения и игровые действия подключаются через серверные данные.</div>
                </div>
            </div>
        </div>`;
    break;
}
case "quests": {
    content = panel(
        "ЗАДАНИЯ",
        list(data.tasks || data.quests, "Список заданий пока не загружен сервером")
    );
    break;
}
case "achievements":
            content = `
                <div class="rf-filter-row">
                    ${["Все","Общие","Работа","Активность","Коллекция"].map((x,i) =>
                        `<button class="rf-filter ${i===0?"active":""}" data-filter="${x}">${x}</button>`).join("")}
                </div>
                <div class="rf-grid">
                    ${(Array.isArray(data.achievements) ? data.achievements : []).map(a => `
                        ${panel(escHtml(a.title || "Достижение"), `
                            <p>${escHtml(a.description || "")}</p>
                            <div class="rf-progress"><span style="width:${Math.max(0,Math.min(100,Number(a.percent)||0))}%"></span></div>
                            <small>${escHtml(a.progress || "")}</small>
                            <b class="rf-purple">${escHtml(a.reward || "")}</b>`)}`).join("")}
                </div>
                ${!data.achievements?.length ? empty("Данные достижений пока не загружены") : ""}`;
            break;
case "notifications":
            content = `
                <div class="rf-columns">
                    ${panel("УВЕДОМЛЕНИЯ", `
                        ${toggle("Игровые события","Системные сообщения","notifyEvents",true)}
                        ${toggle("Денежные операции","Пополнения и списания","notifyMoney",true)}
                        ${toggle("Имущество","Транспорт и недвижимость","notifyProperty",true)}
                        ${toggle("Награды","Получение наград","notifyRewards",true)}
                        ${toggle("Прогресс","Задания и достижения","notifyProgress",true)}`)}
                    ${panel("ОБРАЩЕНИЯ И СИСТЕМА", `
                        ${toggle("Ответы поддержки","Изменения обращений","notifySupport",true)}
                        ${toggle("Объявления сервера","Важные сообщения","notifyServer",true)}
                        ${toggle("Звуковые уведомления","Звуки интерфейса","notifySound",true)}`)}
                </div>`;
            break;

        case "settings": {
            const selectedSpeed = Math.max(1, Math.min(6, Number(data.speedometerStyle) || 1));
            const tab = data.interfaceTab || "screen";
            const tabs = [
                ["screen", "Экран"],
                ["hud", "HUD"],
                ["chat", "Чат"],
                ["labels", "Над игроками"],
                ["reticles", "Мои знаки"]
            ];

            let tabContent = "";
            if (tab === "screen") {
                tabContent = `
                    <small>ЭКРАН</small>
                    <div class="pk-interface-row"><b>Масштаб интерфейса</b><strong>100 %</strong></div>
                    ${toggle("Меньше анимаций", "Плавность интерфейса", "uiAnimations", false)}
                    ${toggle("Компактный режим", "Уменьшенное отображение элементов", "compactMode", false)}
                `;
            } else if (tab === "hud") {
                tabContent = `
                    <small>НАСТРОЙКИ HUD</small>
                    ${toggle("Отображать HUD", "Основные элементы игрового интерфейса", "hudEnabled", true)}
                    ${toggle("Деньги и банк", "Отображение баланса", "hudMoney", true)}
                    ${toggle("Мини-карта", "Отображение радара", "hudRadar", true)}
                    ${toggle("Боеприпасы", "Отображение патронов", "hudAmmo", true)}
                    ${toggle("Микрофон", "Индикатор голосового чата", "hudMicrophone", true)}
                    ${toggle("Спидометр", "Отображение скорости автомобиля", "hudSpeedometer", true)}
                `;
            } else if (tab === "chat") {
                tabContent = `
                    <small>НАСТРОЙКИ ЧАТА</small>
                    ${toggle("Отображать чат", "Показывать сообщения игроков", "chatEnabled", true)}
                    ${toggle("Время сообщений", "Показывать время отправки", "chatTimestamp", true)}
                    ${toggle("Фон чата", "Подложка сообщений", "chatBackground", true)}
                    ${toggle("Звуковые уведомления", "Звук новых сообщений", "chatSound", false)}
                `;
            } else if (tab === "labels") {
                tabContent = `
                    <small>ОТОБРАЖЕНИЕ НАД ИГРОКАМИ</small>
                    ${toggle("Имена игроков", "Отображение никнеймов", "playerNames", true)}
                    ${toggle("ID игроков", "Отображение ID рядом с именем", "playerIds", true)}
                    ${toggle("Здоровье", "Полоска здоровья над игроком", "playerHealth", false)}
                    ${toggle("Организация", "Отображение организации игрока", "playerFaction", false)}
                    ${toggle("Дистанция", "Расстояние до игрока", "playerDistance", false)}
                `;
            } else {
                const reticles = [
                    ["cross", "Классический", "＋"],
                    ["dot", "Точка", "•"],
                    ["circle", "Круг", "○"],
                    ["crosshair", "Перекрестие", "╋"],
                    ["diamond", "Ромб", "◇"],
                    ["none", "Без знака", "—"]
                ];
                const selected = data.selectedReticle || "cross";
                tabContent = `
                    <small>ВЫБОР ПРИЦЕЛА</small>
                    <div class="pk-reticle-grid">
                        ${reticles.map(r => `
                            <button type="button"
                                class="pk-reticle-option ${selected === r[0] ? "selected" : ""}"
                                data-reticle="${r[0]}">
                                <span>${r[2]}</span>
                                <b>${r[1]}</b>
                            </button>
                        `).join("")}
                    </div>
                `;
            }

            content = `
                <div class="pk-interface-page">
                    <div class="pk-interface-left">
                        <div class="pk-interface-tabs">
                            ${tabs.map(t => `
                                <button type="button"
                                    data-interface-tab="${t[0]}"
                                    class="${tab === t[0] ? "active" : ""}">
                                    ${t[1]}
                                </button>
                            `).join("")}
                        </div>
                        <div class="pk-interface-settings">
                            ${tabContent}
                        </div>
                        <div class="pk-interface-bottom">
                            Настройки отображения интерфейса
                        </div>
                    </div>
                    <section class="pk-interface-speed">
                        <div class="pk-speed-caption">СПИДОМЕТР</div>
                        ${speedPreview(selectedSpeed, true)}
                        <div class="pk-speed-choices compact">
                            ${speedNames.map((name,index) => `
                                <button type="button"
                                    class="pk-speed-choice ${selectedSpeed === index + 1 ? "selected" : ""}"
                                    data-speed="${index + 1}">
                                    ${name}
                                </button>
                            `).join("")}
                        </div>
                    </section>
                </div>`;
            break;
        }        case "appearance":
            content = `
                <div class="rf-columns">
                    ${panel("ВНЕШНИЙ ВИД ИНТЕРФЕЙСА", `
                        ${toggle("Анимации интерфейса","Плавные переходы между элементами","uiAnimations",true)}
                        ${toggle("Компактный режим","Плотность отображения элементов","compactMode",false)}
                        ${toggle("Визуальные эффекты","Эффекты интерфейса","uiEffects",true)}
                    `)}
                </div>`;
            break;
        case "game":
            content = `
                <div class="rf-columns">
                    ${panel("ИГРОВОЙ ПРОЦЕСС", `
                        ${toggle("Автоматический запуск двигателя","При посадке в транспорт","autoEngine",false)}
                        ${toggle("Автоматическое закрытие дверей","Для личного транспорта","autoDoors",false)}
                        ${toggle("Игровые подсказки","Показывать подсказки","gameHints",true)}`)}
                    ${panel("ЗВУК", `
                        ${toggle("Игровой звук","Основная громкость","gameSound",true)}
                        ${toggle("Голосовой чат","Входящий голос","voiceEnabled",true)}
                        ${toggle("Звуки интерфейса","Клики и уведомления","interfaceSound",true)}`)}
                </div>`;
            break;

        case "speedometer": {
            const selectedSpeed = Math.max(1, Math.min(6, Number(data.speedometerStyle) || 1));
            content = `
                <div class="pk-speed-page">
                    <section class="pk-speed-card">
                        <div class="pk-speed-caption">СПИДОМЕТР</div>
                        ${speedPreview(selectedSpeed)}
                        <div class="pk-speed-choices">
                            ${speedNames.map((name,index) => `
                                <button type="button" class="pk-speed-choice ${selectedSpeed===index+1?"selected":""}" data-speed="${index+1}">
                                    ${name}
                                </button>`).join("")}
                        </div>
                    </section>
                </div>`;
            break;
        }
        case "controls":
            content = panel("НАЗНАЧЕНИЕ КЛАВИШ", `
                ${Object.entries(keybinds || {}).map(([key,value]) => `
                    <div class="rf-data-row">
                        <span>${escHtml(key)}</span>
                        <b>${escHtml(value)}</b>
                    </div>`).join("") || empty("Назначения клавиш будут доступны через текущую систему управления")}
            `);
            break;

        case "chat":
            content = panel("НАСТРОЙКИ ЧАТА", `
                ${toggle("Показывать чат","Отображение сообщений","chatVisible",true)}
                ${toggle("Временные метки","Время отправки сообщений","chatTime",true)}
                ${toggle("История чата","Сохранять историю","chatHistory",true)}
            `);
            break;

        case "playerlabels":
            content = panel("ОТОБРАЖЕНИЕ ИГРОКОВ", `
                ${toggle("Имена игроков","Отображать над персонажами","playerNames",true)}
                ${toggle("ID игроков","Отображать игровые ID","playerIds",true)}
                ${toggle("Дистанция","Показывать расстояние","playerDistance",false)}
                ${toggle("Организации","Показывать фракции","playerFactions",false)}
            `);
            break;

        case "vehiclenames":
            content = panel("НАЗВАНИЯ ТРАНСПОРТА", `
                ${toggle("Название модели","Показывать название машины","vehicleModel",true)}
                ${toggle("Номер транспорта","Показывать номер","vehiclePlate",true)}
                ${toggle("Дистанция","Показывать расстояние","vehicleDistance",false)}
            `);
            break;

        case "punishments":
            content = panel("ИСТОРИЯ НАКАЗАНИЙ", list(data.punishments,"История наказаний не загружена"));
            break;

        case "ratings":
            content = `
                <div class="rf-filter-row">
                    ${["Общий","Игровой","Работы"].map((x,i)=>`<button class="rf-filter ${i===0?"active":""}" data-filter="${x}">${x}</button>`).join("")}
                </div>
                ${panel("РЕЙТИНГ ИГРОКОВ",list(data.ratings,"Данные рейтинга пока недоступны"))}`;
            break;

        case "cases":
            content = panel("КЕЙСЫ", list(data.cases,"Доступные кейсы пока не загружены"));
            break;

        case "topup":
            content = panel("ПОПОЛНЕНИЕ СЧЁТА", `
                <p>Выберите доступный вариант пополнения.</p>
                <div class="rf-grid">
                    ${[100,250,500,1000].map(v=>`<button class="rf-package" data-package="${v}"><b>${v} DP</b><small>Выбрать пакет</small></button>`).join("")}
                </div>`);
            break;

        case "promocodes": {
            const activated = Array.isArray(data.activatedCodes) ? data.activatedCodes : [];
            const referrals = Array.isArray(data.promoReferrals) ? data.promoReferrals : [];
            const top = Array.isArray(data.promoTop) ? data.promoTop : [];
            content = `
                <div class="pk-promo-page">
                    <div class="pk-promo-entry">
                        <input class="rf-input" id="promoInput" placeholder="ПРОМОКОД">
                        ${action("Активировать","promo-activate","primary")}
                    </div>
                    <div class="pk-promo-layout">
                        <div class="pk-promo-left">
                            <section class="pk-promo-card">
                                <div class="pk-promo-card-title"><span>▣</span><b>Ваш промокод</b></div>
                                <div class="pk-promo-code">
                                    <strong>${escHtml(data.promoCode || "Не создан")}</strong>
                                    ${data.promoCode ? `<button type="button" data-action="promo-copy">Скопировать</button>` : ""}
                                </div>
                                <div class="pk-promo-info"><small>Пришли по коду</small><b>${escHtml(data.promoInvited ?? "—")} игрока</b></div>
                                <div class="pk-promo-info"><small>Друг получает</small><b>${escHtml(data.promoFriendReward || "—")}</b></div>
                                <div class="pk-promo-info"><small>Вы получаете</small><b>${escHtml(data.promoOwnerReward || "—")}</b></div>
                                <small class="pk-promo-footnote">Данные промокода загружаются с сервера</small>
                            </section>
                            <section class="pk-promo-card pk-promo-top">
                                <div class="pk-promo-card-title"><b>Топ</b><small>${top.length ? `1–${top.length} из ${top.length}` : "—"}</small></div>
                                ${top.length ? top.map((p,i)=>`
                                    <div class="pk-promo-top-row">
                                        <span>${i+1}</span><b>${escHtml(p.name || p.player || "Игрок")}</b>
                                        <strong>${escHtml(p.activations ?? p.count ?? "—")} активаций</strong>
                                    </div>`).join("") : empty("Рейтинг промокодов пока не загружен")}
                            </section>
                        </div>
                        <div class="pk-promo-right">
                            <section class="pk-promo-card pk-promo-table">
                                <div class="pk-promo-card-title"><b>Активированные коды</b></div>
                                ${activated.length ? activated.map(p=>`
                                    <div class="pk-promo-table-row">
                                        <b>${escHtml(p.code || "—")}</b>
                                        <span>${escHtml(p.reward || "—")}</span>
                                        <span>${escHtml(p.date || "—")}</span>
                                        <strong>${escHtml(p.status || "Получено")}</strong>
                                    </div>`).join("") : empty("У вас пока нет активированных промокодов")}
                            </section>
                            <section class="pk-promo-card pk-promo-table pk-promo-referrals">
                                <div class="pk-promo-card-title"><b>Пришли по вашему коду</b><small>${referrals.length ? `1–${referrals.length} из ${referrals.length}` : "—"}</small></div>
                                ${referrals.length ? referrals.map(p=>`
                                    <div class="pk-promo-table-row">
                                        <b>${escHtml(p.name || "Игрок")}</b>
                                        <span></span><span>${escHtml(p.date || "—")}</span>
                                        <strong>${escHtml(p.status || "—")}</strong>
                                    </div>`).join("") : empty("Приглашённые игроки пока не отображаются")}
                            </section>
                        </div>
                    </div>
                    <div id="promoResult"></div>
                </div>`;
            break;
        }
        case "starter":
            content = panel("СТАРТОВЫЕ НАБОРЫ", list(data.starterPacks,"Наборы пока не загружены"));
            break;

        case "dpitems":
            content = panel("ТОВАРЫ ЗА DP", list(data.dpItems,"Товары пока не загружены"));
            break;

        case "warehouse":
            content = panel("СКЛАД ПРИЗОВ", list(data.warehouse,"На складе пока нет призов"));
            break;

        case "rewards":
            content = panel("НАГРАДЫ", list(data.rewards,"Доступные награды пока не загружены"));
            break;

        case "updates":
            content = panel("ОБНОВЛЕНИЯ СЕРВЕРА", list(data.updates,"Список обновлений пока не загружен"));
            break;

        case "support":
            content = panel("НОВОЕ ОБРАЩЕНИЕ", `
                <input class="rf-input" id="supportSubject" placeholder="Тема обращения">
                <textarea class="rf-textarea" id="supportMessage" placeholder="Опишите проблему"></textarea>
                ${action("Отправить обращение","support-send","primary")}
                <div id="supportResult"></div>`);
            break;

        case "help":
            content = `
                <div class="rf-filter-row">
                    ${["Работы","Фракции","Лицензии","Вопросы"].map((x,i)=>`<button class="rf-filter ${i===0?"active":""}" data-filter="${x}">${x}</button>`).join("")}
                </div>
                ${panel("СПРАВОЧНИК",list(data.help,"Справочная информация пока не загружена"))}`;
            break;

        case "faq":
            content = panel("ЧАСТЫЕ ВОПРОСЫ", list(data.faq,"Часто задаваемые вопросы пока не загружены"));
            break;

        case "account": {
            const devices = Array.isArray(data.trustedDevices) ? data.trustedDevices : [];
            const logins = Array.isArray(data.loginHistory) ? data.loginHistory : [];
            content = `
                <div class="pk-account-page">
                    <section class="pk-security-hero">
                        <div class="pk-security-icon">♧</div>
                        <div class="pk-security-main">
                            <small>ЗАЩИТА АККАУНТА · ${data.twoFactorEnabled ? "ВКЛЮЧЕНА" : "ВЫКЛЮЧЕНА"}</small>
                            <h2>${data.twoFactorEnabled ? "Ваш аккаунт защищён" : "Сейчас хватает одного пароля"}</h2>
                            <p>Включите вход по коду с устройства или приложения для дополнительной защиты аккаунта.</p>
                            <button type="button" class="rf-button primary" data-action="account-2fa">${data.twoFactorEnabled ? "Настроить вход по коду" : "Включить вход по коду"}</button>
                        </div>
                        <div class="pk-security-stats">
                            <div><span>♙</span><b>${escHtml(data.backupCodesCount ?? "—")}</b><small>резервных<br>кодов</small></div>
                            <div><span>▣</span><b>${devices.length}</b><small>доверенные<br>устройства</small></div>
                            <div class="warning"><span>⚠</span><b>${escHtml(data.failedLogins30d ?? "—")}</b><small>неудачных входов<br>за 30 дней</small></div>
                        </div>
                    </section>
                    <div class="pk-account-columns">
                        <div class="pk-account-left">
                            <section class="pk-account-panel pk-devices">
                                <div class="pk-account-heading"><b>Устройства, которым вы доверяете</b><small>С них код не запрашивается</small></div>
                                <div class="pk-device-grid">
                                    ${devices.length ? devices.map(d=>`
                                        <div class="pk-device-card">
                                            <span class="pk-device-icon">▣</span>
                                            <b>${escHtml(d.name || d.device || "Устройство")}</b>
                                            <small>${escHtml(d.browser || d.platform || "—")}</small>
                                            <small>${escHtml(d.ip || "IP не указан")}</small>
                                            <em>${d.current ? "ЭТО УСТРОЙСТВО" : "Доверенное устройство"}</em>
                                        </div>`).join("") : empty("Доверенные устройства пока не добавлены")}
                                </div>
                                <div class="pk-security-notes">
                                    <div><b>♧ Код никому не сообщайте</b><p>Администрация никогда не спрашивает код и пароль.</p></div>
                                    <div><b>♙ Потеряли телефон</b><p>Используйте резервные коды для восстановления доступа.</p></div>
                                    <div><b>⚠ Чужой вход в истории</b><p>Смените пароль и завершите подозрительные сеансы.</p></div>
                                </div>
                                <small class="pk-account-muted">Управление доверенными устройствами требует серверной поддержки</small>
                            </section>
                            <section class="pk-forum-panel">
                                <div class="pk-forum-icon">▣</div>
                                <div><small>ФОРУМ</small><b>${escHtml(data.forumName || data.name || "Не привязан")}</b><small>${data.forumUrl ? escHtml(data.forumUrl) : "Аккаунт форума не привязан"}</small></div>
                                <span class="pk-forum-status">${data.forumLinked ? "Привязан" : "Не привязан"}</span>
                                <button type="button" class="rf-button" data-action="forum-link">${data.forumLinked ? "Сменить пароль" : "Привязать форум"}</button>
                            </section>
                        </div>
                        <section class="pk-account-panel pk-login-history">
                            <div class="pk-account-heading"><b>Входы в аккаунт</b><small>${logins.length ? `1–${logins.length} из ${logins.length}` : "История"}</small></div>
                            ${logins.length ? logins.map(entry=>`
                                <div class="pk-login-row">
                                    <i class="${entry.success === false ? "failed" : ""}"></i>
                                    <div><b>${escHtml(entry.time || entry.date || "—")}</b><small>${escHtml(entry.device || entry.browser || "Устройство")}</small><small>${escHtml(entry.ip || "IP скрыт")}</small></div>
                                    <strong class="${entry.success === false ? "failed" : ""}">${escHtml(entry.status || (entry.success === false ? "Вход не удался" : "Вошли"))}</strong>
                                </div>`).join("") : empty("История входов пока не загружена")}
                        </section>
                    </div>
                </div>`;
            break;
        }
        default:
            content = panel(escHtml(pageInfo[2] || pageInfo[0]), empty("Раздел готовится к подключению данных"));
            break;
    }

    const nav = sections.map(s => {
        const expanded = expandedGroup === s.id;
        const active = s.items.some(i => i[0] === currentPage);
        return `
            <div class="rf-nav-section ${expanded?"expanded":""}">
                <button class="rf-nav-parent ${active?"active":""}" data-group="${s.id}">
                    <span class="rf-nav-icon">${s.icon}</span>
                    <span>${s.title}</span>
                    ${s.items.length>1?`<span class="rf-chevron">${expanded?"⌄":"›"}</span>`:""}
                </button>
                ${expanded?`
                    <div class="rf-nav-children">
                        ${s.items.map(i=>`
                            <button class="rf-nav-child ${currentPage===i[0]?"active":""}" data-page="${i[0]}">${i[1]}</button>
                        `).join("")}
                    </div>`:""}
            </div>`;
    }).join("");

    app.innerHTML = `
        <div class="menu-shell">
            <aside class="sidebar">
                <div class="profile">
                    <div class="avatar" id="avatarLetter">P</div>
                    <div class="profile-info">
                        <div class="profile-name" id="sideName">PLITKOKLAD PLAYER</div>
                        <div class="profile-meta">PLITKOKLAD ROLEPLAY<br>PLAYER ID: <span id="sideId">—</span></div>
                    </div>
                </div>
                <nav class="nav-scroll">${nav}</nav>
                <div class="nav-footer">
                    <div class="footer-money-row"><span>▣ Банк</span><strong id="sideBank">$ 0</strong></div>
                    <div class="footer-money-row"><span>＄ Наличные</span><strong id="sideCash">$ 0</strong></div>
                    <div class="footer-money-row"><span>◆ Донат</span><strong><span id="sideDp">0</span> DP</strong></div>
                </div>
            </aside>
            <main class="main">
                <header class="topbar">
                    <div>
                        <div class="top-title">${escHtml(pageInfo[0])}</div>
                        <div class="top-subtitle">${escHtml(section?.title || "PLITKOKLAD RP")}</div>
                    </div>
                    <button class="close-btn" id="closeMenu">✕</button>
                </header>
                <section class="page-body">
                    <div class="page-head">
                        <div>
                            <div class="page-title">${escHtml(pageInfo[0])}</div>
                            <div class="page-desc">${escHtml(pageInfo[1])}</div>
                        </div>
                        <div class="page-tag">PLITKOKLAD RP</div>
                    </div>
                    <div class="rf-content">${content}</div>
                </section>
            </main>
        </div>`;

    app.querySelectorAll("[data-group]").forEach(button => {
        button.addEventListener("click", () => {
            const id = button.dataset.group;
            const selected = sections.find(s => s.id === id);
            if (!selected) return;

            if (expandedGroup === id) {
                expandedGroup = "";
            } else {
                expandedGroup = id;
                if (!selected.items.some(i => i[0] === currentPage)) {
                    currentPage = selected.items[0][0];
                }
            }
            render();
        });
    });
    app.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", () => {
            currentPage = button.dataset.page;
            render();
        });
    });
    app.querySelectorAll("[data-interface-tab]").forEach(button => {
        button.addEventListener("click", () => {
            data.interfaceTab = button.dataset.interfaceTab;
            render();
        });
    });

    app.querySelectorAll("[data-reticle]").forEach(button => {
        button.addEventListener("click", () => {
            data.selectedReticle = button.dataset.reticle;
            data.uiSettings = data.uiSettings || {};
            data.uiSettings.selectedReticle = data.selectedReticle;
            render();
        });
    });
    app.querySelectorAll("[data-quest-select]").forEach(button => {
        button.addEventListener("click", () => {
            selectedQuestIndex = Number(button.dataset.questSelect) || 0;
            render();
        });
    });

    app.querySelectorAll("[data-toggle]").forEach(button => {
        button.addEventListener("click", event => {
            event.preventDefault();
            event.stopPropagation();

            const key = button.dataset.toggle;
            data.uiSettings = data.uiSettings || {};

            const nextValue = !button.classList.contains("on");
            data.uiSettings[key] = nextValue;

            button.classList.toggle("on", nextValue);
            button.setAttribute("aria-pressed", String(nextValue));
        });
    });
    app.querySelectorAll("[data-speed]").forEach(button => {
        button.addEventListener("click", () => {
            data.speedometerStyle = Number(button.dataset.speed);
            render();
        });
    });

    app.querySelectorAll("[data-filter]").forEach(button => {
        button.addEventListener("click", () => {
            button.parentElement.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));
            button.classList.add("active");
        });
    });

    app.querySelectorAll("[data-package]").forEach(button => {
        button.addEventListener("click", () => {
            if (window.showNotify) window.showNotify("info","Выбран пакет "+button.dataset.package+" DP");
        });
    });

    app.querySelectorAll("[data-action]").forEach(button => {
        button.addEventListener("click", () => {
            const key = button.dataset.action;
            if (key==="promo-copy") {
                const code = document.querySelector(".pk-promo-code strong")?.textContent?.trim();
                if (code && navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(code).then(() => {
                        if (window.showNotify) window.showNotify("success", "Промокод скопирован");
                    }).catch(() => {
                        if (window.showNotify) window.showNotify("error", "Не удалось скопировать промокод");
                    });
                } else if (code) {
                    const field = document.createElement("textarea");
                    field.value = code;
                    document.body.appendChild(field);
                    field.select();
                    try {
                        document.execCommand("copy");
                        if (window.showNotify) window.showNotify("success", "Промокод скопирован");
                    } catch (e) {
                        if (window.showNotify) window.showNotify("error", "Не удалось скопировать промокод");
                    }
                    field.remove();
                }
            }
            if (key==="promo-activate") {
                const value = document.getElementById("promoInput")?.value?.trim();
                const result = document.getElementById("promoResult");
                if (result) result.textContent = value ? "Проверка промокода требует серверного обработчика." : "Введите промокод.";
            }
            if (key==="support-send") {
                const subject = document.getElementById("supportSubject")?.value?.trim();
                const message = document.getElementById("supportMessage")?.value?.trim();
                const result = document.getElementById("supportResult");
                if (result) result.textContent = subject && message
                    ? "Форма заполнена. Для отправки необходимо подключить серверный обработчик."
                    : "Заполните тему и описание обращения.";
            }
            if (key==="quest-map" || key==="quest-track") {
                if (window.showNotify) window.showNotify("info","Для этой функции требуется подключение к серверу.");
            }
        });
    });

    const close = document.getElementById("closeMenu");
    if (close) close.addEventListener("click", () => {
        if (window.mp && mp.trigger) mp.trigger("cef:closeMenu");
    });

    applyMenuData();
}
    function applyMenuData() {
        const d = menuData || {};
        const name = d.name || "PLITKOKLAD PLAYER";
        const cash = Number(d.money || 0).toLocaleString("ru-RU");
        const bank = Number(d.bank || 0).toLocaleString("ru-RU");
        const id = d.staticId ?? d.id ?? "—";

        const set = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        set("sideName", name);
        set("avatarLetter", name.charAt(0).toUpperCase() || "P");
        set("sideId", id);
        set("sideDp", money(d.dp));
        set("topMoney", "$ " + cash);
        set("topBank", "$ " + bank);
        set("statId", id);
        set("statAdmin", d.adminLevel || 0);
        set("statCash", "$ " + cash);
        set("statBank", "$ " + bank);
    }

    window.setMenuData = data => {
        try {
            menuData = typeof data === "string" ? JSON.parse(data) : (data || {});
            applyMenuData();
        } catch (e) {
            console.error("setMenuData:", e);
        }
    };

    // Совместимость с существующими вызовами клиента.
    window.setKeybinds = data => { keybinds = data || {}; };
    window.finishKeybindCapture = () => {};

    window.showNotify = (type, message) => console.log("[M MENU]", type, message);

    window.addEventListener("keydown", e => {
        if (e.key === "Escape" && window.mp && mp.trigger) {
            mp.trigger("cef:closeMenu");
        }
    });

    render();
})();


