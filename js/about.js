// Лабораторная работа №7. Условия и логические операторы в JavaScript
// Страница: about.html. Пользовательские функции, циклы и события не используются.

// ======================================================
// Данные профиля
// ======================================================
let developerName = "Дамира";

// ======================================================
// Задание 1. Статус разработчика и проверка возраста
// ======================================================
let projectsCount = 5;   // количество проектов
let experience = 8;      // опыт (в месяцах)
let age = 20;            // возраст

let level = "";          // уровень разработчика
let ageStatus = "";      // возрастной статус
let levelError = "";     // текст ошибки (если данные неверные)
let juniorYes = "";      // сообщение, если Junior доступен
let juniorNo = "";       // сообщение, если Junior недоступен
let juniorShort = "";    // краткий вариант для итоговой карточки

// Уровень разработчика по количеству проектов
if (projectsCount < 0) {
    level = "Ошибка данных";
    levelError = "Некорректное количество проектов!";
} else if (projectsCount === 0) {
    level = "Нет проектов";
} else if (projectsCount <= 2) {
    level = "Новичок";
} else if (projectsCount <= 5) {
    level = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    level = "Продвинутый разработчик";
} else {
    level = "Опытный разработчик";
}

// Проверка совершеннолетия
if (age >= 18) {
    ageStatus = "Совершеннолетний";
} else {
    ageStatus = "Несовершеннолетний";
}

// Проверка статуса Junior: возраст >= 18, опыт >= 6 месяцев, проектов >= 3
if (projectsCount < 0) {
    juniorNo = "Невозможно определить из-за ошибки в данных";
    juniorShort = "Нельзя определить";
} else if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorYes = "Может претендовать на Junior";
    juniorShort = "Можно получить";
} else {
    juniorNo = "Пока не может претендовать на Junior";
    juniorShort = "Пока нельзя";
}

// Вывод задания 1
document.querySelector("#dev-name").textContent = developerName;
document.querySelector("#v-projects").textContent = projectsCount;
document.querySelector("#v-experience").textContent = experience;
document.querySelector("#v-age").textContent = age;
document.querySelector("#level-name").textContent = level;
document.querySelector("#level-adult").textContent = ageStatus;
document.querySelector("#level-error").textContent = levelError;
document.querySelector("#junior-yes").textContent = juniorYes;
document.querySelector("#junior-no").textContent = juniorNo;

// ======================================================
// Задание 2. Проверка доступа и расчёт стоимости
// (переменная age уже объявлена в задании 1)
// ======================================================
let userRole = "student";   // student / teacher / guest
let isRegistered = true;    // зарегистрирован ли пользователь
let basePrice = 10000;      // базовая стоимость, сом

let accessOk = "";          // сообщение при разрешённом доступе
let accessDenied = "";      // сообщение при запрете доступа
let accessNote = "";        // пояснение к доступу
let accessStatus = "";      // краткий статус для итоговой карточки
let priceError = "";        // ошибка стоимости

let discountPercent = 0;
let discountAmount = 0;
let finalPrice = 0;

let roleName = "";
let hasRole = userRole === "student" || userRole === "teacher";

// Доступ: только зарегистрированные совершеннолетние student или teacher
if (!isRegistered) {
    accessDenied = "Доступ запрещён";
    accessNote = "Сначала зарегистрируйтесь!";
    accessStatus = "Запрещён";
} else if (age < 18) {
    accessDenied = "Доступ запрещён";
    accessNote = "Только с 18 лет!";
    accessStatus = "Запрещён";
} else if (isRegistered && age >= 18 && hasRole) {
    accessOk = "Доступ к проектам разрешён";
    accessNote = "Совершеннолетний пользователь";
    accessStatus = "Разрешён";
} else {
    accessDenied = "Доступ запрещён";
    accessNote = "Доступ только для статусов student и teacher";
    accessStatus = "Запрещён";
}

// Скидка по статусу
if (userRole === "student") {
    discountPercent = 30;
    roleName = "Студент";
} else if (userRole === "teacher") {
    discountPercent = 20;
    roleName = "Преподаватель";
} else {
    discountPercent = 0;
    roleName = "Гость";
}

// Расчёт стоимости (с защитой от отрицательной цены)
let basePriceText = "";
let discountAmountText = "";
let finalPriceText = "";
let discountText = "";

if (basePrice < 0) {
    priceError = "Некорректная стоимость!";
    basePriceText = basePrice + " сом";
    discountAmountText = "—";
    finalPriceText = "—";
    discountText = "—";
} else {
    discountAmount = basePrice * discountPercent / 100;
    finalPrice = basePrice - discountAmount;
    basePriceText = basePrice.toLocaleString("ru-RU") + " сом";
    discountAmountText = discountAmount.toLocaleString("ru-RU") + " сом";
    finalPriceText = finalPrice.toLocaleString("ru-RU") + " сом";
    discountText = discountPercent + "% (" + discountAmountText + ")";
}

// Вывод задания 2
document.querySelector("#v-role").textContent = roleName;
document.querySelector("#v-registered").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#v-age2").textContent = age;
document.querySelector("#v-price").textContent = basePriceText;
document.querySelector("#access-ok").textContent = accessOk;
document.querySelector("#access-denied").textContent = accessDenied;
document.querySelector("#access-note").textContent = accessNote;
document.querySelector("#price-error").textContent = priceError;
document.querySelector("#d-percent").textContent = discountPercent + "%";
document.querySelector("#d-amount").textContent = discountAmountText;
document.querySelector("#d-final").textContent = finalPriceText;

// ======================================================
// Задание 3. Категория проекта через switch
// ======================================================
let projectType = document.querySelector("#projectType").value;

let categoryName = "";
let categoryDescription = "";
let categoryExample = "";

switch (projectType) {
    case "web":
        categoryName = "Веб-сайт";
        categoryDescription = "Создание сайтов и веб-приложений";
        categoryExample = "Интернет-магазин";
        break;
    case "mobile":
        categoryName = "Мобильное приложение";
        categoryDescription = "Приложения для смартфонов";
        categoryExample = "Приложение доставки";
        break;
    case "game":
        categoryName = "Игра";
        categoryDescription = "Разработка компьютерных игр";
        categoryExample = "2D-платформер";
        break;
    case "design":
        categoryName = "UX/UI дизайн";
        categoryDescription = "Дизайн интерфейсов";
        categoryExample = "Макет в Figma";
        break;
    case "other":
        categoryName = "Другое";
        categoryDescription = "Другие цифровые проекты";
        categoryExample = "Собственный проект";
        break;
    default:
        categoryName = "Категория не найдена";
        categoryDescription = "Описание отсутствует";
        categoryExample = "—";
}

// Вывод задания 3
document.querySelector("#cat-name").textContent = categoryName;
document.querySelector("#cat-desc").textContent = categoryDescription;
document.querySelector("#cat-example").textContent = categoryExample;


// если у разработчика не менее 5 проектов (опыт достаточный).
let projectStatus = projectsCount >= 5 ? "Завершён" : "В разработке";

document.querySelector("#s-name").textContent = developerName;
document.querySelector("#s-age").textContent = age + " лет (" + ageStatus.toLowerCase() + ")";
document.querySelector("#s-projects").textContent = projectsCount;
document.querySelector("#s-experience").textContent = experience + " месяцев";
document.querySelector("#s-level").textContent = level;
document.querySelector("#s-junior").textContent = juniorShort;
document.querySelector("#s-category").textContent = categoryName;
document.querySelector("#s-desc").textContent = categoryDescription;
document.querySelector("#s-example").textContent = categoryExample;
document.querySelector("#s-access").textContent = accessStatus;
document.querySelector("#s-base").textContent = basePriceText;
document.querySelector("#s-discount").textContent = discountText;
document.querySelector("#s-final").textContent = finalPriceText;
document.querySelector("#s-status").textContent = projectStatus;
