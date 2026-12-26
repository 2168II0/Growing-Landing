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
// ===== Лабораторная №11. События и интерактивность =====

// Задания 06–10. FAQ-аккордеон
const faqQuestions = document.querySelectorAll(".faq-question");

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

        for (const other of document.querySelectorAll(".faq-item")) {
            setFaqState(other, false);
        }
        if (!wasOpen) {
            setFaqState(item, true);
        }
    });
}

// Задания 11–15. Слайдер отзывов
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
renderSlide();




// Задания 09–10 (лаб. 14). Автопрокрутка отзывов каждые 5 секунд
const reviewsSlider = document.querySelector(".reviews-slider");
let intervalId = null;

function startSlider() {
    if (intervalId !== null) return; // не создаём второй таймер
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

reviewsSlider.addEventListener("mouseenter", stopSlider);
reviewsSlider.addEventListener("mouseleave", startSlider);
startSlider();

// Задание 03 (лаб. 14). Тема сохраняется в localStorage
const themeBtn = document.querySelector(".theme-toggle");

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
}

applyTheme(localStorage.getItem("theme") === "dark");

themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
});


// ===== Лабораторная №12–14. Портфолио =====

// Задание 01 (лаб. 14). JSON: преобразование массива в строку и обратно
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

const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("JSON:", typeof jsonProjects, restoredProjects.length); // string 12

// Безопасное чтение из localStorage: повреждённые данные не ломают страницу
function readStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch (err) {
        return fallback;
    }
}

// Состояние приложения
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";
let onlyFavorites = false;

let favorites = readStorage("favorites", []);
if (!Array.isArray(favorites)) favorites = [];

// Задание 04 (лаб. 14). Восстанавливаем фильтры, только допустимые значения
const savedFilters = readStorage("filters", {});
if (["all", "landing", "shop", "app"].includes(savedFilters.category)) category = savedFilters.category;
if (["all", "HTML", "CSS", "JavaScript", "React"].includes(savedFilters.technology)) technology = savedFilters.technology;
if (["default", "name-asc", "name-desc", "rating-desc", "year-desc"].includes(savedFilters.sortBy)) sortBy = savedFilters.sortBy;

// DOM-элементы
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const showMoreBtn = document.getElementById("show-more");
const favoritesToggle = document.getElementById("favorites-toggle");
const favoritesCount = document.getElementById("favorites-count");

// Синхронизируем интерфейс с состоянием
categoryButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.category === category));
techSelect.value = technology;
sortSelect.value = sortBy;

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}

function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

// Задания 04–06 (лаб. 12). map, find, some
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);

const projectById = projects.find(project => project.id === 3);
console.log("Найден проект:", projectById);
const missingProject = projects.find(project => project.id === 99);
console.log("Отсутствующий ID:", missingProject); // undefined

const hasReact = projects.some(project => project.technologies.includes("React"));
console.log("React есть:", hasReact);

// Карточка проекта (без innerHTML)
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

    // Задание 07 (лаб. 14). Кнопка «избранное»
    const isFav = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFav ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFav));
    heart.setAttribute("aria-label", "Избранное");
    heart.addEventListener("click", () => toggleFavorite(project.id));

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);
    body.appendChild(tags);

    card.appendChild(img);
    card.appendChild(heart);
    card.appendChild(body);
    return card;
}

// Задание 08 (лаб. 12). Вывод с лимитом
function renderProjects(list, limit = 4) {
    const container = document.getElementById("projects-list");
    container.textContent = "";
    list.slice(0, limit).forEach(project => {
        container.appendChild(createProjectCard(project));
    });
}

function filterProjects(list, category = "all") {
    if (category === "all") return list;
    return list.filter(project => project.category === category);
}

function filterByTechnology(list, technology = "all") {
    if (technology === "all") return list;
    return list.filter(project => project.technologies.includes(technology));
}

// Задание 08 (лаб. 14). Фильтр избранного
function filterFavorites(list) {
    return onlyFavorites ? list.filter(project => favorites.includes(project.id)) : list;
}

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
            break;
    }
    return result;
}

function updateCounter(count) {
    document.getElementById("count").textContent = count;
    document.getElementById("total").textContent = projects.length;
    document.getElementById("shown").textContent = Math.min(count, limit);
}

function updateEmptyState(list) {
    const emptyState = document.getElementById("empty-state");
    const showMoreBtnEl = document.getElementById("show-more");
    emptyState.classList.toggle("hidden", list.length > 0);
    showMoreBtnEl.classList.toggle("hidden", limit >= list.length);
}

// Задание 07 (лаб. 14). Добавить или убрать из избранного
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites();
    updateProjects();
}

// Единая функция обновления: поиск → категория → технология → избранное → сортировка → вывод
function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = filterFavorites(result);
    result = sortProjects(result, sortBy);

    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
    favoritesCount.textContent = favorites.length;
}

function showMore() {
    limit += 4;
    updateProjects();
}


// ===== Лабораторная №13–14. Поиск и debounce =====

const searchInput = document.getElementById("project-search");
const clearSearchBtn = document.getElementById("clear-search");

function searchProjects(list, text = "") {
    const q = text.trim().toLowerCase();
    if (q === "") return list;
    return list.filter(project =>
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some(tech => tech.toLowerCase().includes(q))
    );
}

// Задание 11 (лаб. 14). Debounce: рендер откладывается на 300 мс
function debounce(fn, delay = 300) {
    let timerId;
    return (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
}

const delayedUpdate = debounce(updateProjects, 300);

searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    delayedUpdate();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
});

categoryButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        category = btn.dataset.category;
        categoryButtons.forEach(b => b.classList.toggle("active", b === btn));
        limit = 4;
        saveFilters();
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

favoritesToggle.addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    favoritesToggle.classList.toggle("active", onlyFavorites);
    favoritesToggle.setAttribute("aria-pressed", String(onlyFavorites));
    limit = 4;
    updateProjects();
});

showMoreBtn.addEventListener("click", showMore);


// ===== Лабораторная №13–14. Форма, Promise и состояния =====

const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const serviceSelect = document.getElementById("service");
const messageInput = document.getElementById("message");
const agreeCheckbox = document.getElementById("agree");
const messageCount = document.getElementById("message-count");
const sendBtn = document.getElementById("send-btn");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const serviceError = document.getElementById("service-error");
const messageError = document.getElementById("message-error");
const agreeError = document.getElementById("agree-error");

const statusBox = document.getElementById("form-status");
const statusText = document.getElementById("status-text");
const spinner = statusBox.querySelector(".spinner");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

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

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456");
}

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

// Маска телефона
phoneInput.addEventListener("input", () => {
    const raw = phoneInput.value.trim();
    if (raw.startsWith("+") && !raw.startsWith("+996")) return;

    let digits = raw.replace(/\D/g, "");
    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);

    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    phoneInput.value = result;
});

// Счётчик и черновик (задание 05 лаб. 14)
function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", () => {
    updateMessageCounter();
    localStorage.setItem("draft", messageInput.value);
});

messageInput.value = localStorage.getItem("draft") ?? "";
updateMessageCounter();

// Очистка подсветки и ошибок (без очистки данных)
function clearValidation() {
    [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreeCheckbox].forEach(el => {
        el.classList.remove("valid", "invalid");
        el.setAttribute("aria-invalid", "false");
    });
    [nameError, emailError, phoneError, serviceError, messageError, agreeError].forEach(el => {
        el.textContent = "";
    });
}

// Задание 14 (лаб. 14). Состояния: loading, success, error
function setState(type, message = "") {
    statusBox.classList.remove("loading", "success", "error");
    statusBox.classList.add(type);
    statusBox.hidden = false;
    spinner.hidden = type !== "loading";
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";
}

// Задание 12 (лаб. 14). Имитация отправки через Promise
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки. Данные сохранены, попробуйте ещё раз."));
        }, 2000);
    });
}

// Задание 13 (лаб. 14). Асинхронная отправка с флагом и try/catch/finally
let sending = false;

contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;

    const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateService(),
        validateMessage(),
        validateAgreement()
    ];
    if (!checks.every(Boolean)) {
        setState("error", "Исправьте ошибки в форме.");
        return;
    }

    // Собираем данные до блокировки полей
    const data = Object.fromEntries(new FormData(contactForm));
    sending = true;
    setState("loading", "Отправляем...");

    try {
        // Для проверки замените на true или false
        const success = Math.random() > 0.3;
        const result = await sendForm(success);
        console.log("Данные формы:", data);

        contactForm.reset();
        clearValidation();
        updateMessageCounter();
        localStorage.removeItem("draft");
        setState("success", result);
    } catch (err) {
        setState("error", err.message);
    } finally {
        sending = false;
        sendBtn.disabled = false;
    }
});

// Кнопки «Заказать» в карточках услуг
document.getElementById("services-list").addEventListener("click", event => {
    const btn = event.target.closest(".order-btn");
    if (!btn) return;

    serviceSelect.value = btn.dataset.service;
    contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput.focus({ preventScroll: true });
});


// ===== Задание 06 (лаб. 14). sessionStorage: счётчик загрузок вкладки =====
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
document.getElementById("visit-count").textContent = visits;


// Первый вывод проектов при загрузке
updateProjects();