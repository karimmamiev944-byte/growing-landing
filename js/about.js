// Лабораторная работа №7: условия, логические операторы и switch.
// Меняйте значения этих переменных, чтобы проверить другие сценарии.
const projectsCount = 5;
const age = 18;
const experience = 8;

// Задание 1. Уровень разработчика и статус Junior.
let developerLevel;
if (projectsCount < 0) {
    developerLevel = "Ошибка: количество проектов не может быть отрицательным";
} else if (projectsCount === 0) {
    developerLevel = "Нет проектов";
} else if (projectsCount <= 2) {
    developerLevel = "Новичок";
} else if (projectsCount <= 5) {
    developerLevel = "Начинающий разработчик";
} else if (projectsCount <= 10) {
    developerLevel = "Продвинутый разработчик";
} else {
    developerLevel = "Опытный разработчик";
}

const ageStatus = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
const canBeJunior = projectsCount >= 0 && age >= 18 && experience >= 6 && projectsCount >= 3;
const juniorStatus = canBeJunior ? "Может претендовать на Junior" : "Не может претендовать на Junior";
document.querySelector("#dev-level").textContent = "Уровень: " + developerLevel;
document.querySelector("#dev-age-status").textContent = "Возрастной статус: " + ageStatus;
document.querySelector("#dev-junior-status").textContent = "Статус Junior: " + juniorStatus;

// Задание 2. Проверка доступа и расчёт скидки.
const userRole = "student"; // Допустимые примеры: student, teacher, guest
const isRegistered = true;
const basePrice = 10000;
let accessMessage;
if (!isRegistered) {
    accessMessage = "Доступ запрещён: пользователь не зарегистрирован";
} else if (age < 18) {
    accessMessage = "Доступ запрещён: пользователь несовершеннолетний";
} else if (userRole === "student" || userRole === "teacher") {
    accessMessage = "Доступ разрешён";
} else {
    accessMessage = "Доступ запрещён: у роли нет прав";
}

let discountPercent = 0;
if (userRole === "student") {
    discountPercent = 30;
} else if (userRole === "teacher") {
    discountPercent = 20;
}

let discountAmount = 0;
let finalPrice = 0;
let priceMessage;
if (basePrice < 0) {
    priceMessage = "Ошибка: исходная цена не может быть отрицательной";
} else {
    discountAmount = basePrice * discountPercent / 100;
    finalPrice = basePrice - discountAmount;
    priceMessage = `Цена: ${basePrice} сом | Скидка: ${discountPercent}% (${discountAmount} сом) | Итого: ${finalPrice} сом`;
}
document.querySelector("#access-status-text").textContent = "Статус доступа: " + accessMessage;
document.querySelector("#price-calculation").textContent = priceMessage;

// Задание 3. Описание выбранной категории проекта.
const selectedTypeValue = document.querySelector("#projectType").value;
let categoryName;
let categoryDesc;
let categoryExample;
switch (selectedTypeValue) {
    case "web":
        categoryName = "Веб-сайт";
        categoryDesc = "Создание интерфейсов и веб-страниц.";
        categoryExample = "Интернет-магазин";
        break;
    case "mobile":
        categoryName = "Мобильное приложение";
        categoryDesc = "Разработка приложений для iOS и Android.";
        categoryExample = "Приложение доставки";
        break;
    case "game":
        categoryName = "Игра";
        categoryDesc = "Программирование игровой логики.";
        categoryExample = "2D-платформер";
        break;
    case "design":
        categoryName = "UX/UI дизайн";
        categoryDesc = "Проектирование удобных интерфейсов.";
        categoryExample = "Макет в Figma";
        break;
    case "other":
        categoryName = "Другое";
        categoryDesc = "Проект в выбранном направлении.";
        categoryExample = "Собственный проект";
        break;
    default:
        categoryName = "Категория не найдена";
        categoryDesc = "Выберите одну из доступных категорий.";
        categoryExample = "Нет примера";
}
document.querySelector("#select-category-name").textContent = "Категория: " + categoryName;
document.querySelector("#select-category-desc").textContent = "Описание: " + categoryDesc;
document.querySelector("#select-category-example").textContent = "Пример: " + categoryExample;

// Задание 4. Условие завершённости: работа над проектом закончена.
const isProjectFinished = true;
const projectStatus = isProjectFinished ? "Завершён" : "В разработке";
const finalCard = `Разработчик: Карим. ${age} лет (${ageStatus}). Проектов: ${projectsCount}; уровень: ${developerLevel}; опыт: ${experience} мес. ${juniorStatus}. Категория: ${categoryName}. ${categoryDesc} Пример: ${categoryExample}. Доступ: ${accessMessage}. ${priceMessage}. Статус проекта: ${projectStatus}.`;
document.querySelector("#final-developer-card").textContent = finalCard;

