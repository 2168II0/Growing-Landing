// Growing Landing: лекции №6–8
console.log("Growing Landing: JavaScript подключен");

// ===== Задание 1. Данные о себе =====
const name = "Дамира";
const profession = "Веб-разработчик";
const city = "Бишкек";
const age = 18;
const isStudent = true;

console.log("Имя: " + name);
console.log("Профессия: " + profession);
console.log("Город: " + city);
console.log("Возраст: " + age);
console.log("Студент: " + isStudent);
console.log("------------------------------");

// ===== Задание 2. Вычисления и статистика =====
const completedProjects = 5;
const newProjects = 2;
const totalProjects = completedProjects + newProjects;
const studyMonths = 6;
const averagePerMonth = Number((totalProjects / completedProjects).toFixed(1)); // 7 / 5 = 1.4
const groupRemainder = totalProjects % 3;

console.log("Завершено проектов: " + completedProjects);
console.log("Добавлено новых: " + newProjects);
console.log("Всего проектов: " + totalProjects);
console.log("Среднее в месяц: " + averagePerMonth);
console.log("Остаток при делении на группы: " + groupRemainder);
console.log("------------------------------");

let counter = 5;
counter += 2;
console.log("После += 2: " + counter);
counter -= 1;
console.log("После -= 1: " + counter);
counter++;
console.log("После ++: " + counter);
counter--;
console.log("После --: " + counter);
console.log("------------------------------");

console.log('Строка "5" в число: ' + Number("5"));
console.log('Число 10 в строку: "' + String(10) + '"');
console.log("------------------------------");

// ===== Задание 3. Работа со строками =====
const description = `Привет! Меня зовут ${name}. Я изучаю веб-разработку и создаю современные сайты.`;

console.log("Длина имени: " + name.length);
console.log("Имя (верхний регистр): " + name.toUpperCase());
console.log("Профессия (нижний регистр): " + profession.toLowerCase());
console.log("Шаблонная строка: " + description);
console.log("------------------------------");

// ===== Задание 4. Проверка типов данных и преобразование =====
console.log("Тип имени: " + typeof name);
console.log("Тип возраста: " + typeof age);
console.log("Тип студента: " + typeof isStudent);
console.log('Number("Привет"): ' + Number("Привет"));

// ===== Вывод на страницу about.html =====
function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

// Задание 1: данные о себе
setText("profile-name", name);
setText("profile-role", profession);
setText("profile-city", city);
setText("profile-age", age + " лет");
setText("profile-status", isStudent ? "Студент" : "Не студент");

// Задание 2: статистика
setText("stat-total", totalProjects);
setText("stat-done", completedProjects);
setText("stat-avg", averagePerMonth);
setText("stat-months", studyMonths);

// Задание 3: информация обо мне
setText("info-name", name);
setText("info-profession", profession.toLowerCase());
setText("info-city", city);
setText("info-age", age + " лет");
setText("info-student", isStudent ? "Да" : "Нет");
setText("info-description", description);


// Лабораторная №8. Объекты и типы данных JavaScript

// ===== Задание 2. Создание объекта developer =====
const developer = {
    name: "Damira",
    position: "Frontend Developer",
    age: 18,
    projectCount: 3,
    monthsLearning: 4,
    isAvailable: true
};

console.log("Имя: " + developer.name);
console.log("Профессия: " + developer.position);
console.log("------------------------------");

// ===== Задание 3. Проверка типов =====
console.log(typeof developer.name);         // "string": текст записан в кавычках
console.log(typeof developer.age);          // "number": число записано без кавычек
console.log(typeof developer.projectCount); // "number": количество тоже число
console.log(typeof developer.isAvailable);  // "boolean": значение только true или false
console.log("------------------------------");

// Вложенный объект contacts
developer.contacts = {
    email: "student@example.com",
    phone: "+996700123456",
    city: "Бишкек"
};

const fff = "position";
developer[fff] = "front";

console.log("Email: " + developer.contacts.email);
console.log("Телефон: " + developer.contacts.phone);
console.log("Город: " + developer.contacts.city);
console.log("------------------------------");

// ===== Задание 5. Квадратные скобки =====
console.log(developer["name"]);
console.log(developer["contacts"]["city"]);
console.log("------------------------------");

// ===== Задание 6. Изменение свойств =====
console.log("Прежняя профессия: " + developer["position"]);
developer["position"] = "JavaScript Developer";
developer["projectCount"] += 1;
developer["monthsLearning"] += 2;
console.log("Новая профессия: " + developer["position"]);
console.log("Проектов: " + developer["projectCount"]);
console.log("Месяцев обучения: " + developer["monthsLearning"]);
console.log("------------------------------");

// ===== Задание 7. Добавление свойств =====
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log("Статус: " + developer.status);
console.log("Telegram: " + developer.contacts["telegram"]);
console.log("------------------------------");

// ===== Задание 8. Проверка через in =====
console.log(fff in developer);           // true: ключ есть
console.log("portfolioUrl" in developer);   // false: ключа нет
console.log("contacts" in developer);       // true: ключ есть
console.log("email" in developer.contacts); // true: email лежит внутри contacts
console.log("------------------------------");

// ===== Задание 9. undefined и null =====
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("middleName" in developer);             // true: ключ есть, значение undefined
console.log(developer.middleName === undefined);       // true
console.log("telegram" in developer.contacts);         // true: ключ есть, значение null
console.log(developer.contacts.telegram === null);     // true
console.log("------------------------------");

// ===== Задание 10. Удаление временного свойства =====
developer.tempNote = "Временная заметка";
console.log("tempNote" in developer);   // true
delete developer.tempNote;
console.log("tempNote" in developer);   // false: ключа больше нет
console.log(developer.tempNote);        // undefined
console.log("------------------------------");

// ===== Вывод на страницу (задания 11–15) =====

// Задание 11. Имя в .hero
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";

// Задание 12. Профессия в .hero
document.querySelector("#developer-position").textContent = developer.position;

// Задание 13. Город и email в #about
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;

// Задание 14. Статистика в #statistics
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;

// Задание 15. Статус через if/else
if (developer.isAvailable === true) {
    document.querySelector("#developer-availability").textContent = "Открыт к новым проектам";
} else {
    document.querySelector("#developer-availability").textContent = "Сейчас не принимаю проекты";
}


// Лабораторная №9. Массивы и циклы

// ===== Задание 2. Массив developer.skills =====
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);
console.log(typeof developer.skills);

console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);
console.log(developer.skills[5]);

// ===== Задание 4. Изменение элемента =====
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было: " + oldSkill);
console.log("Стало: " + developer.skills[2]);
console.log(developer.skills);
developer.skills[2] = oldSkill;
// const не мешает менять элементы: меняется содержимое массива, а не сама переменная.

// ===== Задание 5. length =====
console.log("Навыков: " + developer.skills.length);

// ===== Задание 6. push() =====
developer.skills.push("React");
console.log("Новая длина: " + developer.skills.length);
console.log("Добавлен: " + developer.skills[developer.skills.length - 1]);   // "React"
console.log(developer.skills);

// ===== Задание 7. pop() =====
const removedSkill = developer.skills.pop();
console.log("Удалён: " + removedSkill);       // "React"
console.log("Длина после удаления: " + developer.skills.length);

// ===== Задание 8. Цикл for =====
for (let i = 0; i < developer.skills.length; i++) {
    console.log("for, индекс " + i + ": " + developer.skills[i]);
}

// ===== Задание 9. while и for...of =====
let k = 0;
while (k < developer.skills.length) {
    console.log("while: " + developer.skills[k]);
    k++;
}
for (const skill of developer.skills) {
    console.log("for..of: " + skill);
}

// ===== Задание 11. Массив объектов developer.services =====
developer.services = [
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
console.log(developer.services[0].title);
console.log(developer.services.length);

// ===== Задание 14. Четвёртая карточка через push() =====
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

// Задание 5 (вывод): счётчик навыков на странице
document.querySelector("#skills-count").textContent = developer.skills.length;
document.querySelector("#stat-skills").textContent = developer.skills.length;


// ===== Лабораторная №10. Функции =====

//1
function sayhello() {
    console.log("Hello, Growing Landing!");
}
sayhello();
sayhello();

//2
function greet(name) {
    console.log("Hello, " + name + "!");
}
greet("Aibek");
greet("Alina");

//3
function calculatetotal(price, quantity) {
    const total = price * quantity;
    return total;
}
console.log(calculatetotal(500, 3));

//4
function calculatediscount(price, percent) {
    const finalprice = price - (price * percent / 100);
    return finalprice;
}
console.log(calculatediscount(1000, 15));

//5
function printnumber() {
    console.log("10");
}
const a = printnumber();

function returnnumber() {
    return 10;
}
const b = returnnumber();

console.log(a);
console.log(b);

//6
function getDeveloperInfo() {
    const info = developer.name;
    return info;
}
console.log(getDeveloperInfo());

//7
const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

//8
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

//9
console.log(first());
function first() {
    return developer.skills[2];
}

const second = function () {
    return developer.skills[2];
};
console.log(second());

const third = () => developer.skills[2];
console.log(third());

//10
function showSkills(skills) {
    for (let i = 0; i < developer.skills.length; i++)
        console.log(skills[i]);
}
showSkills(developer.skills);

//11
function createSkillTag(skill) {
    const badge = document.createElement("span");
    badge.textContent = skill;
    return badge;
}

//12
function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    container.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}

//13
function createServiceCard(service, index) {

    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(arrow);

    // ДОБАВЛЕНО (лаба 13): кнопка «Заказать» с названием услуги
    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.classList.add("order-btn");
    orderBtn.dataset.service = service.title.trim();
    orderBtn.textContent = "Заказать";
    card.appendChild(orderBtn);

    return card;
}

//14
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    servicesList.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        servicesList.appendChild(createServiceCard(services[i], i));
    }
}

//15
renderSkills(developer.skills);
renderServices(developer.services);

developer.services[3].title = " Веб-приложения под ключ";
renderServices(developer.services);


// Лабораторная №11. События и интерактивность

// 2. Находим кнопку темы
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

// 3–5. Тема: click, classList.toggle, иконка и aria-атрибуты
function updateThemeButton() {
    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));
}

themeBtn.addEventListener("click", (event) => {
    console.log("Тип события:", event.type, "Элемент:", event.target);
    document.body.classList.toggle("dark");
    updateThemeButton();
});
updateThemeButton();

// 6–10. FAQ-аккордеон
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Вопросов в FAQ:", faqQuestions.length); // 3

function setFaqState(item, isOpen) {
    const button = item.querySelector(".faq-question");
    const icon = button.querySelector("span");
    item.classList.toggle("active", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    icon.textContent = isOpen ? "−" : "+";
}

// Стартовое состояние: все ответы закрыты
for (const button of faqQuestions) {
    setFaqState(button.closest(".faq-item"), false);
}

for (const button of faqQuestions) {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const wasOpen = item.classList.contains("active");

        // Сначала закрываем все вопросы
        for (const other of document.querySelectorAll(".faq-item")) {
            setFaqState(other, false);
        }
        // Открываем текущий, только если он был закрыт (повторный клик закрывает)
        if (!wasOpen) {
            setFaqState(item, true);
        }
    });
}

// 11–15. Слайдер отзывов
const reviews = [
    { text: "Отличный ресурс для обучения веб-разработке. Всё понятно и по шагам!", author: "Азамат И.", rating: 5 },
    { text: "Нравится практичный подход. Сразу применяю знания на проекте Growing Landing.", author: "Айгерим Т.", rating: 5 },
    { text: "Удобные уроки и реальные примеры. Рекомендую всем начинающим!", author: "Эмир Д.", rating: 4 }
];
let currentIndex = 0;

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

function renderSlide() {
    const review = reviews[currentIndex];
    reviewText.textContent = "«" + review.text + "»";
    reviewAuthor.textContent = review.author;
    reviewStars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewStars.setAttribute("aria-label", "Рейтинг: " + review.rating + " из 5");
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

prevReviewBtn.addEventListener("click", prevSlide);
nextReviewBtn.addEventListener("click", nextSlide);

// Первый отзыв при загрузке
renderSlide();


// ===== Лабораторная №12. Методы массивов и динамическое портфолио =====

// Задание 01. Массив проектов (минимум 12, по 4 в каждой категории)
const projects = [
    { id: 1, title: "Growing Landing", description: "Учебный лендинг с интерактивными блоками.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2024, image: "images/project-01.jpg" },
    { id: 2, title: "Travel Landing", description: "Лендинг туристического сервиса.", category: "landing", technologies: ["HTML", "CSS"], rating: 4, year: 2025, image: "images/project-02.jpg" },
    { id: 3, title: "Coffee House", description: "Лендинг кофейни с меню и адресами.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "images/project-03.jpg" },
    { id: 4, title: "Creative Studio", description: "Лендинг студии дизайна.", category: "landing", technologies: ["HTML", "CSS"], rating: 4, year: 2026, image: "images/project-04.jpg" },
    { id: 5, title: "Shop Mart", description: "Интернет-магазин с корзиной и оплатой.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/project-05.jpg" },
    { id: 6, title: "Fashion Store", description: "Магазин одежды с фильтрами товаров.", category: "shop", technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "images/project-06.jpg" },
    { id: 7, title: "Pet Shop", description: "Магазин товаров для животных.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2024, image: "images/project-07.jpg" },
    { id: 8, title: "Book Shop", description: "Книжный магазин с каталогом.", category: "shop", technologies: ["HTML", "JavaScript"], rating: 4, year: 2025, image: "images/project-08.jpg" },
    { id: 9, title: "Task Manager", description: "Приложение для списка задач.", category: "app", technologies: ["JavaScript", "React"], rating: 5, year: 2026, image: "images/project-09.jpg" },
    { id: 10, title: "Fitness Tracker", description: "Приложение для учёта тренировок.", category: "app", technologies: ["JavaScript"], rating: 4, year: 2025, image: "images/project-10.jpg" },
    { id: 11, title: "Notes App", description: "Приложение для заметок.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2024, image: "images/project-11.jpg" },
    { id: 12, title: "Weather App", description: "Приложение с прогнозом погоды.", category: "app", technologies: ["JavaScript", "React"], rating: 4, year: 2026, image: "images/project-12.jpg" }
];

// Состояние приложения (задание 15)
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

// Задание 04. map() — новый массив названий, оригинал не меняется
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);
console.log("Длина совпадает:", projectTitles.length === projects.length); // true

// Задание 05. find() — поиск объекта по id
const projectById = projects.find(project => project.id === 3);
console.log("Найден проект:", projectById);
const missingProject = projects.find(project => project.id === 99);
console.log("Отсутствующий ID:", missingProject); // undefined
// missingProject.title вызовет TypeError: у undefined нет свойств, поэтому сначала проверяем результат.

// Задание 06. some() и includes()
const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log("React есть:", hasReact, "Vue есть:", hasVue, "тип:", typeof hasReact); // true false boolean

// Задание 07. Создание карточки через DOM (без innerHTML)
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("portfolio-card");

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;

    const body = document.createElement("div");
    body.classList.add("portfolio-card__body");

    const title = document.createElement("h3");
    title.classList.add("portfolio-card__title");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.classList.add("portfolio-card__desc");
    desc.textContent = project.description;

    const meta = document.createElement("div");
    meta.classList.add("portfolio-card__meta");
    const rating = document.createElement("span");
    rating.textContent = "★ " + project.rating;
    const year = document.createElement("span");
    year.textContent = project.year;
    meta.appendChild(rating);
    meta.appendChild(year);

    const tags = document.createElement("div");
    tags.classList.add("portfolio-card__tags");
    project.technologies.forEach(tech => {
        const tag = document.createElement("span");
        tag.classList.add("tech-tag");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);
    body.appendChild(tags);

    card.appendChild(img);
    card.appendChild(body);
    return card;
}

// Задание 08. Динамический вывод с лимитом
function renderProjects(list, limit = 4) {
    const container = document.getElementById("projects-list");
    container.textContent = ""; // очищаем перед повторным выводом
    list.slice(0, limit).forEach(project => {
        container.appendChild(createProjectCard(project));
    });
}

// Задание 09. Фильтр по категории
function filterProjects(list, category = "all") {
    if (category === "all") return list;
    return list.filter(project => project.category === category);
}

// Задание 10. Фильтр по технологии
function filterByTechnology(list, technology = "all") {
    if (technology === "all") return list;
    return list.filter(project => project.technologies.includes(technology));
}

// Задание 11. Сортировка (работаем с копией через Spread)
function sortProjects(list, sortBy = "default") {
    const result = [...list];
    switch (sortBy) {
        case "name-asc":
            result.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case "name-desc":
            result.sort((a, b) => b.title.localeCompare(a.title));
            break;
        case "rating-desc":
            result.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            result.sort((a, b) => b.year - a.year);
            break;
        default:
            break; // исходный порядок
    }
    return result;
}

// Задание 12. Счётчик: найдено, из общего числа, показано
function updateCounter(count) {
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = projects.length;
    document.getElementById("shown").textContent = Math.min(count, limit);
}

// Задание 14. Empty State и скрытие кнопки «Показать ещё»
function updateEmptyState(list) {
    const emptyState = document.getElementById("empty-state");
    const showMoreBtn = document.getElementById("show-more");
    emptyState.classList.toggle("hidden", list.length > 0);
    showMoreBtn.classList.toggle("hidden", limit >= list.length);
}

// Задание 13. Показать ещё: лимит +4
// ИЗМЕНЕНО: старый updateProjects() и закомментированный блок обработчиков лабы 12 удалены,
// их заменяют updateProjects() и обработчики в блоке лабы 13 ниже.
function showMore() {
    limit += 4;
    updateProjects();
}



// ===== Лабораторная №13. Поиск, форма и валидация =====

// Состояние поиска (задания 02–05)
let query = "";
const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");


// Задание 03–04. Поиск по title, description и technologies
function searchProjects(list, text = "") {
    const q = text.trim().toLowerCase();
    if (q === "") return list;
    return list.filter(project =>
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some(tech => tech.toLowerCase().includes(q))
    );
}

// Задание 05. Единое обновление: поиск → категория → технология → сортировка → вывод
// ИЗМЕНЕНО: это единственная версия updateProjects() в файле
function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// Обработчики поиска
searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
});

// Обработчики категорий, технологий, сортировки и «Показать ещё»
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        category = btn.dataset.category;
        categoryButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        limit = 4;
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

// ===== Форма обратной связи (задания 06–13) =====
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const serviceSelect = document.getElementById("service");
const messageInput = document.getElementById("message");
const agreeCheckbox = document.getElementById("agree");
const messageCount = document.getElementById("message-count");
const formStatus = document.getElementById("form-status");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const serviceError = document.getElementById("service-error");
const messageError = document.getElementById("message-error");
const agreeError = document.getElementById("agree-error");

// Регулярные выражения (из теории лекции №13)
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// Общая функция показа результата проверки
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// Задание 08. Имя: trim, длина 2–50, RegExp
function validateName() {
    const value = nameInput.value.trim();
    let message = "";
    if (value.length < 2 || value.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов";
    } else if (!nameRe.test(value)) {
        message = "Разрешены только буквы, пробел и дефис";
    }
    return showResult(nameInput, nameError, message);
}

// Задание 09. Email
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

// Задание 10. Телефон: убираем пробелы, скобки и дефисы, проверяем +996 и 9 цифр
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456");
}

// Задание 12. Услуга, сообщение и согласие
function validateService() {
    const message = serviceSelect.value === "" ? "Выберите услугу" : "";
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = "";
    if (length < 10) {
        message = "Сообщение должно содержать минимум 10 символов";
    } else if (length > 500) {
        message = "Сообщение не должно превышать 500 символов";
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    const message = agreeCheckbox.checked ? "" : "Необходимо согласие с условиями";
    return showResult(agreeCheckbox, agreeError, message);
}

// Задание 11. Маска телефона: +996 (700) 123-456
phoneInput.addEventListener("input", () => {
    const raw = phoneInput.value.trim();
    // Другой код страны не форматируем: валидация его отклонит
    if (raw.startsWith("+") && !raw.startsWith("+996")) return;

    let digits = raw.replace(/\D/g, "");
    if (digits.startsWith("996")) {
        digits = digits.slice(3); // код страны не дублируем
    }
    digits = digits.slice(0, 9);

    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    phoneInput.value = result;
});

// Задание 12. Счётчик символов сообщения
messageInput.addEventListener("input", () => {
    messageCount.textContent = messageInput.value.length;
});

// Сброс визуального состояния формы после успешной отправки
function clearFormState() {
    [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreeCheckbox].forEach(el => {
        el.classList.remove("valid", "invalid");
        el.setAttribute("aria-invalid", "false");
    });
    [nameError, emailError, phoneError, serviceError, messageError, agreeError].forEach(el => {
        el.textContent = "";
    });
    messageCount.textContent = "0";
}

// Задания 07 и 13. Отправка: preventDefault, все проверки, FormData, reset
contactForm.addEventListener("submit", event => {
    event.preventDefault();

    // Все проверки вызываются отдельно, чтобы показать все ошибки сразу
    const a = validateName();
    const b = validateEmail();
    const c = validatePhone();
    const e = validateService();
    const f = validateMessage();
    const g = validateAgreement();

    if (!(a && b && c && e && f && g)) {
        formStatus.textContent = "Исправьте ошибки в форме.";
        return;
    }

    const data = Object.fromEntries(new FormData(contactForm));
    console.log("Данные формы:", data);
    formStatus.textContent = "Спасибо! Заявка принята локально (без сервера).";

    contactForm.reset();
    clearFormState();
});

// Задание 14. Кнопки «Заказать» в карточках услуг (делегирование событий)
document.getElementById("services-list").addEventListener("click", event => {
    const btn = event.target.closest(".order-btn");
    if (!btn) return;

    serviceSelect.value = btn.dataset.service;
    contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput.focus({ preventScroll: true });
});

// Первый вывод проектов при загрузке
updateProjects();