// Лабораторная работа №8: объект developer и вывод данных на главную.
// Исходные блоки страницы: .hero, #about, #statistics и #contact.
// Свойства объекта: name, position, age, projectCount, monthsLearning, isAvailable.

const developer = {
    name: "Карим",
    position: "Фронтенд-разработчик",
    age: 19,
    projectCount: 2,
    monthsLearning: 5,
    isAvailable: true,
    contacts:  {
        email: "karim.student@example.com",
        phone: "+996-700-123456",
        city: "Бишкек"
    },
    // Данные для лабораторной №9: навыки и услуги портфолио.
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
};



console.log("Имя разработчика:", developer.name);
console.log("Начальная профессия:", developer.position);
console.log("Тип name:", typeof developer.name); // string — текстовое значение
console.log("Тип age:", typeof developer.age); // number — числовое значение
console.log("Тип projectCount:", typeof developer.projectCount); // number — числовое значение
console.log("Тип isAvailable:", typeof developer.isAvailable); // boolean — true или false


console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);
console.log("Имя через квадратные скобки:", developer["name"]);
console.log("Город через квадратные скобки:", developer["contacts"]["city"]);
// developer["name"] ищет ключ с буквальным именем name; developer[name] ищет ключ из значения переменной name.

developer.services=[
        { icon: "◈",
             title: "Лендинги",
              description: "Современные одностраничные сайты с понятной структурой." },
        { icon: "▦",
             title: "Адаптивная вёрстка",
              description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
        { icon: "⌘",
             title: "Интерактивность",
              description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
]


console.log("Профессия до изменения:", developer.position);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;
console.log("Новая профессия:", developer.position);
console.log("Проектов:", developer.projectCount);
console.log("Месяцев обучения:", developer.monthsLearning);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@karim_student";
console.log("Статус:", developer.status);
console.log("Telegram:", developer.contacts.telegram);
console.log("'name' в developer:", "name" in developer);
console.log("'portfolioUrl' в developer:", "portfolioUrl" in developer);
console.log("'contacts' в developer:", "contacts" in developer);
console.log("'email' в contacts:", "email" in developer.contacts);
// email хранится внутри contacts, поэтому проверяется в developer.contacts.

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("Ключ middleName существует:", "middleName" in developer, developer.middleName === undefined);
console.log("Ключ telegram существует:", "telegram" in developer.contacts, developer.contacts.telegram === null);
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log("tempNote после delete:", "tempNote" in developer, developer.tempNote);
// delete удаляет ключ; null оставляет ключ со значением null.

document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;  

if (developer.isAvailable === true) {  
    document.querySelector("#developer-availability").textContent = "● Открыт к новым проектам";
} else {
    document.querySelector("#developer-availability").textContent = "○ Сейчас не принимаю проекты";
}


// Лабораторная работа №9: массивы, циклы и создание элементов страницы.

// 1. Индексы: у массива отсчёт начинается с нуля.
console.log("Все навыки:", developer.skills);
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

// 2. Меняем третий навык и сохраняем его прежнее значение.
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill);
console.log("Стало:", developer.skills[2]);
developer.skills[2] = "JavaScript"; // Возвращаем исходный навык для списка на странице.

// 3. push добавляет элемент и возвращает новую длину массива.
const skillsLength = developer.skills.push("React");
console.log("Длина после push:", skillsLength);

// pop удаляет последний элемент и возвращает его.
const removedSkill = developer.skills.pop();
console.log("Удалённый навык:", removedSkill);

// Обновляем счётчик после удаления React.
const skillsCountLabel = document.querySelector("#skills-count");
if (skillsCountLabel) {
    skillsCountLabel.textContent = developer.skills.length;
}

// 4. Три способа перебрать навыки.
for (let i = 0; i < developer.skills.length; i++) {
    console.log("for, индекс " + i + ":", developer.skills[i]);
}

let index = 0;
while (index < developer.skills.length) {
    console.log("while:", developer.skills[index]);
    index++;
}

for (const skill of developer.skills) {
    console.log("for...of:", skill);
}

// 5. Добавляем услугу в массив до создания карточек.
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});
console.log("Первая услуга:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);

/* Лабораторная №9: старое создание бейджей и карточек.
   Оставлено в комментарии, потому что в лабораторной №10 рендеринг вынесен в функции.
// 6. Создаём бейджи навыков из массива и показываем их количество.
const skillsCount = document.querySelector("#stat-skills");
const skillsList = document.querySelector("#skills-list");

if (skillsCount) {
    skillsCount.textContent = developer.skills.length;
}

if (skillsList) {
    for (let i = 0; i < developer.skills.length; i++) {
        const badge = document.createElement("span");
        badge.classList.add("skill-badge");
        badge.textContent = developer.skills[i];
        skillsList.appendChild(badge);
    }
}

// 7. Создаём карточки услуг: каждый объект массива становится одной карточкой.
const servicesList = document.querySelector("#services-list");

if (servicesList) {
    for (let i = 0; i < developer.services.length; i++) {
        const service = developer.services[i];
        const card = document.createElement("article");
        card.classList.add("service-card");

        const icon = document.createElement("spasn");
        icon.classList.add("service-icon");
        icon.textContent = service.icon;

        const number = document.createElement("spsan");
        number.classList.add("card-number");
        number.textContent = String(i + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.textContent = service.title;

        const description = document.createElement("h");
        description.textContent = service.description;

        const arrow = document.createElement("span");
        arrow.classList.add("card-arrow");
        arrow.textContent = "↗";

        card.appendChild(icon);
        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(arrow);
        servicesList.appendChild(card);
    }
}
*/

// Лабораторная работа №10: функции 

// ЛАБА 10 — ЗАДАНИЕ 1. Функция sayHello без параметров.
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// ЛАБА 10 — ЗАДАНИЕ 2. Параметр name и аргументы при вызове.
function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

// ЛАБА 10 — ЗАДАНИЕ 3. Функция calculateTotal возвращает сумму.
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log("Сумма:", total); // 1500

// ЛАБА 10 — ЗАДАНИЕ 4. Вычисление цены после скидки.
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log("Цена со скидкой:", finalPrice); // 850

// ЛАБА 10 — ЗАДАНИЕ 5. Разница между console.log и return.
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const printedValue = printNumber();
const returnedValue = returnNumber();
console.log("Результат printNumber:", printedValue); // undefined
console.log("Результат returnNumber:", returnedValue); // 10

// ЛАБА 10 — ЗАДАНИЕ 6. Локальная область видимости переменной info.
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info находится в локальной области видимости.

// ЛАБА 10 — ЗАДАНИЕ 7. Function Expression getProjectCount.
const getProjectCount = function () {
    return developer.projectCount;
};
console.log("Проектов:", getProjectCount());

// ЛАБА 10 — ЗАДАНИЕ 8. Arrow Function getExperience.
const getExperience = () => developer.monthsLearning;
console.log("Месяцев обучения:", getExperience());

// ЛАБА 10 — ЗАДАНИЕ 9. Сравнение трёх способов объявления функций.
function firstFunction() {
    return "JavaScript";
}
const secondFunction = function () {
    return "JavaScript";
};
const thirdFunction = () => "JavaScript";
console.log(firstFunction(), secondFunction(), thirdFunction());
// Function Declaration поднимается в своей области видимости; const-функции доступны после инициализации.

// ЛАБА 10 — ЗАДАНИЕ 10. Передача массива навыков в функцию.
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log("Навык:", skills[i]);
    }
}
showSkills(developer.skills);

// ЛАБА 10 — ЗАДАНИЕ 11. Функция createSkillTag создаёт и возвращает бейдж.
function createSkillTag(skill) {
    const badge = document.createElement("span");
    badge.classList.add("skill-badge");
    badge.textContent = skill;
    return badge;
}

// ЛАБА 10 — ЗАДАНИЕ 12. Функция renderSkills отображает навыки.
function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    if (!skillsList) return;

    skillsList.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        skillsList.appendChild(createSkillTag(skills[i]));
    }

    const skillsCount = document.querySelector("#stat-skills");
    const skillsCountLabel = document.querySelector("#skills-count");
    if (skillsCount) skillsCount.textContent = skills.length;
    if (skillsCountLabel) skillsCountLabel.textContent = skills.length;
}

// ЛАБА 10 — ЗАДАНИЕ 13. Функция createServiceCard создаёт карточку услуги.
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

    const description = document.createElement("p");
    description.textContent = service.description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("button", "button-outline", "service-order");
    orderButton.textContent = "Заказать";
    orderButton.dataset.service = service.title;
    card.appendChild(orderButton);
    return card;
}

// ЛАБА 10 — ЗАДАНИЕ 14. Функция renderServices отображает карточки.
function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    if (!servicesList) return;

    servicesList.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        servicesList.appendChild(createServiceCard(services[i], i));
    }
}

// ЛАБА 10 — ЗАДАНИЕ 15. Четвёртая услуга и повторная отрисовка.
const hasWebApplications = developer.services.some(function (service) {
    return service.title === "Веб-приложения";
});
if (!hasWebApplications) {
    developer.services.push({
        icon: "⚙",
        title: "Веб-приложения",
        description: "Разработка интерактивных веб-приложений."
    });
}

renderSkills(developer.skills);
renderServices(developer.services);










// ==================== ЛАБОРАТОРНАЯ РАБОТА №11 ====================
// ЛАБА 11 — ЗАДАНИЕ 1. Проверка подключения JavaScript.
// ЛАБА 11 — ЗАДАНИЕ 2. Находим кнопку темы.
// ЛАБА 14 — ЗАДАНИЕ 3. Тема подключена в js/theme.js.

// ЛАБА 11 — ЗАДАНИЕ 6. Находим все вопросы FAQ.
const faqButtons = document.querySelectorAll(".faq-question");
console.log("Вопросов FAQ:", faqButtons.length);
for (const button of faqButtons) console.log("Вопрос:", button.textContent.trim());
// ЛАБА 11 — ЗАДАНИЕ 7. В index.html каждому вопросу назначены id и aria-controls.

// ЛАБА 11 — ЗАДАНИЕ 8. Добавляем обработчик нажатия каждому вопросу.
for (const button of faqButtons) {
    button.addEventListener("click", () => {
        const faqItem = button.closest(".faq-item");
        const answer = faqItem.querySelector(".faq-answer");
        const icon = button.querySelector("span");
        const shouldOpen = !faqItem.classList.contains("active");
        // ЛАБА 11 — ЗАДАНИЕ 9. Закрываем остальные ответы.
        for (const otherButton of faqButtons) {
            const otherItem = otherButton.closest(".faq-item");
            otherItem.classList.remove("active");
            otherItem.querySelector(".faq-answer").hidden = true;
            otherButton.setAttribute("aria-expanded", "false");
            otherButton.querySelector("span").textContent = "＋";
        }
        // ЛАБА 11 — ЗАДАНИЕ 10. Показываем плюс или минус и обновляем aria-expanded.
        if (shouldOpen) {
            faqItem.classList.add("active");
            answer.hidden = false;
            button.setAttribute("aria-expanded", "true");
            icon.textContent = "−";
        }
    });
}

// ЛАБА 11 — ЗАДАНИЕ 11. Список из трёх учебных отзывов.
const reviews = [
    { text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»", author: "Алина М.", rating: 5 },
    { text: "«Страница удобно выглядит на телефоне, а разделы легко найти.»", author: "Данияр К.", rating: 4 },
    { text: "«Портфолио постепенно становится интерактивным и интересным.»", author: "Айжан Т.", rating: 5 }
];
let currentIndex = 0;
console.log("Первый отзыв:", reviews[currentIndex]);

// ЛАБА 11 — ЗАДАНИЕ 12. Показываем выбранный отзыв на странице.
function renderSlide() {
    const review = reviews[currentIndex];
    document.querySelector("#review-text").textContent = review.text;
    document.querySelector("#review-author").textContent = review.author;
    document.querySelector("#review-avatar").textContent = review.author.slice(0, 2).toUpperCase();

    const stars = document.querySelector("#review-stars");
    stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    stars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");

    document.querySelector("#review-counter").textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// ЛАБА 11 — ЗАДАНИЕ 13. Кнопка переключает отзыв вперёд.
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// ЛАБА 11 — ЗАДАНИЕ 14. Кнопка переключает отзыв назад.
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// ЛАБА 11 — ЗАДАНИЕ 15. Подключаем кнопки и показываем первый отзыв.
const previousReviewButton = document.querySelector(".slider-prev");
const nextReviewButton = document.querySelector(".slider-next");
if (previousReviewButton) previousReviewButton.addEventListener("click", prevSlide);
if (nextReviewButton) nextReviewButton.addEventListener("click", nextSlide);
renderSlide();

// ЛАБА 14 — ЗАДАНИЯ 9, 10. Один таймер с остановкой при наведении.
let intervalId = null;
function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}
function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}
const slider = document.querySelector(".reviews-slider");
slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);
startSlider();

// ==================== ЛАБОРАТОРНАЯ РАБОТА №12 ====================
// ЛАБА 12 — ЗАДАНИЕ 1. 12 проектов: четыре лендинга, четыре магазина, четыре приложения.
const projects = [
    { id: "p01",
         title: "Green Landing",
          description: "Лендинг экологичного бренда с простым и чистым дизайном.",
           category: "landing",
            technologies: ["HTML", "CSS"],
             rating: 5,
              year: 2026,
               image: "images/projects/project-01.svg" },
    { id: "p02",
         title: "Travel Guide",
          description: "Страница туристического маршрута с яркими акцентами.",
           category: "landing",
            technologies: ["HTML", "CSS", "JavaScript"],
             rating: 4,
              year: 2025, 
              image: "images/projects/project-02.svg" },
    { id: "p03",
         title: "Design Studio",
          description: "Сайт небольшой студии с портфолио и услугами.",
           category: "landing",
            technologies: ["HTML", "CSS", "JavaScript"],
             rating: 5,
              year: 2026,
               image: "images/projects/project-03.svg" },
    { id: "p04",
         title: "Fitness Club",
          description: "Лендинг спортивного клуба с расписанием занятий.",
           category: "landing",
            technologies: ["HTML", "CSS", "JavaScript"],
             rating: 4,
              year: 2024,
               image: "images/projects/project-04.svg" },
    { id: "p05", 
        title: "Book Market",
         description: "Витрина книжного магазина с подборками книг.",
          category: "shop",
           technologies: ["HTML", "CSS", "JavaScript"],
            rating: 5, 
            year: 2026,
             image: "images/projects/project-05.svg" },
    { id: "p06", 
        title: "Coffee Store",
         description: "Магазин кофе с каталогом сортов и яркими карточками.",
          category: "shop",
           technologies: ["HTML", "CSS"],
            rating: 4,
             year: 2025,
              image: "images/projects/project-06.svg" },
    { id: "p07",
         title: "Plant Shop",
          description: "Каталог комнатных растений для уютного дома.",
           category: "shop",
            technologies: ["HTML", "CSS", "React"],
             rating: 5,
              year: 2026,
               image: "images/projects/project-07.svg" },
    { id: "p08",
         title: "Sneaker Shop",
          description: "Магазин кроссовок с подбором моделей по стилю.",
           category: "shop",
            technologies: ["HTML", "CSS", "JavaScript"],
             rating: 3,
              year: 2024,
               image: "images/projects/project-08.svg" },
    { id: "p09",
         title: "Task Manager",
          description: "Приложение для списка задач и отметки прогресса.",
           category: "app",
            technologies: ["HTML", "CSS", "JavaScript", "React"],
             rating: 5,
              year: 2026,
               image: "images/projects/project-09.svg" },
    { id: "p10",
         title: "Weather Dashboard",
          description: "Панель погоды с понятной сводкой на день.",
           category: "app",
            technologies: ["HTML", "CSS", "JavaScript"],
             rating: 4,
              year: 2025,
               image: "images/projects/project-10.svg" },
    { id: "p11",
         title: "Budget Tracker",
          description: "Приложение для учёта расходов и планирования бюджета.",
           category: "app",
            technologies: ["HTML", "CSS", "React"],
             rating: 5,
              year: 2026,
               image: "images/projects/project-11.svg" },
    { id: "p12",
         title: "Study Planner",
          description: "Планировщик занятий и небольших учебных целей.",
           category: "app",
            technologies: ["HTML", "CSS", "JavaScript"],
             rating: 4,
              year: 2024,
               image: "images/projects/project-12.svg" }
];

// ЛАБА 12 — ЗАДАНИЕ 4. map() создаёт и выводит отдельный список названий.
const projectTitles = projects.map(function (project) {
    return project.title;
});
console.log("Названия проектов:", projectTitles);

// ЛАБА 12 — ЗАДАНИЕ 5. find() находит проект или возвращает undefined.
const foundProject = projects.find(function (project) {
    return project.id === "p03";
});
const missingProject = projects.find(function (project) {
    return project.id === "p99";
});
console.log("Найденный проект:", foundProject);
console.log("Несуществующий проект:", missingProject);

// ЛАБА 12 — ЗАДАНИЕ 6. some() и includes() проверяют технологии.
const hasReactProject = projects.some(function (project) {
    return project.technologies.includes("React");
});
const hasVueProject = projects.some(function (project) {
    return project.technologies.includes("Vue");
});
console.log("Есть проект на React:", hasReactProject);
console.log("Есть проект на Vue:", hasVueProject);

// ЛАБА 12 — ЗАДАНИЕ 7. Создаём одну карточку DOM-элементами, без HTML-строк.
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = "Иллюстрация проекта «" + project.title + "»";

    const content = document.createElement("div");
    content.classList.add("project-content");

    const category = document.createElement("span");
    category.classList.add("project-category");
    category.textContent = project.category;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const technologies = document.createElement("div");
    technologies.classList.add("project-technologies");
    project.technologies.forEach(function (technology) {
        const tag = document.createElement("span");
        tag.classList.add("technology-tag");
        tag.textContent = technology;
        technologies.appendChild(tag);
    });

    const details = document.createElement("p");
    details.classList.add("project-details");
    details.textContent = "★ " + project.rating + " · " + project.year;

    content.appendChild(category);
    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(technologies);
    content.appendChild(details);
    card.appendChild(image);
    card.appendChild(content);
    // ЛАБА 14 — ЗАДАНИЕ 7. Кнопка избранного.
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-button");
    const selected = favorites.includes(project.id);
    heart.textContent = selected ? "♥" : "♡";
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.setAttribute("aria-pressed", String(selected));
    heart.addEventListener("click", function () { toggleFavorite(project.id); });
    card.appendChild(heart);
    return card;
}

// ЛАБА 12 — ЗАДАНИЕ 8. Показываем первые карточки; повторный вызов очищает старые.
function renderProjects(projectList, limit = 4) {
    const projectsContainer = document.querySelector("#projects-list");
    projectsContainer.textContent = "";
    projectList.slice(0, limit).forEach(function (project) {
        projectsContainer.appendChild(createProjectCard(project));
    });
}

// ЛАБА 13 — ЗАДАНИЯ 3–4. Поиск без учёта регистра по названию, описанию и технологиям.
function searchProjects(projectList, query = "") {
    const normalizedQuery = query.trim().toLowerCase();
    if (normalizedQuery === "") return projectList;

    return projectList.filter(function (project) {
        return project.title.toLowerCase().includes(normalizedQuery)
            || project.description.toLowerCase().includes(normalizedQuery)
            || project.technologies.some(function (technology) {
                return technology.toLowerCase().includes(normalizedQuery);
            });
    });
}
// ЛАБА 12 — ЗАДАНИЕ 9. Возвращаем все проекты или выбранную категорию.
function filterProjects(projectList, category = "all") {
    if (category === "all") return projectList;
    return projectList.filter(function (project) {
        return project.category === category;
    });
}

// ЛАБА 12 — ЗАДАНИЕ 10. Оставляем проекты с выбранной технологией.
function filterByTechnology(projectList, technology = "all") {
    if (technology === "all") return projectList;
    return projectList.filter(function (project) {
        return project.technologies.includes(technology);
    });
}

// ЛАБА 12 — ЗАДАНИЕ 11. Сортируем копию, исходный порядок не меняется.
function sortProjects(projectList, sortBy = "default") {
    const sortedProjects = [...projectList];
    if (sortBy === "title-asc") {
        sortedProjects.sort(function (a, b) { return a.title.localeCompare(b.title, "ru"); });
    } else if (sortBy === "title-desc") {
        sortedProjects.sort(function (a, b) { return b.title.localeCompare(a.title, "ru"); });
    } else if (sortBy === "rating") {
        sortedProjects.sort(function (a, b) { return b.rating - a.rating; });
    } else if (sortBy === "year") {
        sortedProjects.sort(function (a, b) { return b.year - a.year; });
    }
    return sortedProjects;
}

// ЛАБА 12 — ЗАДАНИЕ 12. Счётчик показывает найденные и видимые проекты.
function updateCounter(count) {
    const countElement = document.querySelector("#projects-count");
    const visibleCount = Math.min(count, state.limit);
    countElement.textContent = "Найдено: " + count + " · Показано: " + visibleCount;
}

// ЛАБА 12 — ЗАДАНИЕ 13. Кнопка «Показать ещё» увеличивает лимит на четыре.
function showMore() {
    state.limit += 4;
    updateProjects();
}

// ЛАБА 12 — ЗАДАНИЕ 14. Показываем пустое состояние и прячем ненужную кнопку.
function updateEmptyState(projectList) {
    const emptyState = document.querySelector("#empty-state");
    const showMoreButton = document.querySelector("#show-more");
    emptyState.hidden = projectList.length !== 0;
    showMoreButton.hidden = state.limit >= projectList.length;
}

// ЛАБА 14 — ЗАДАНИЕ 1. Превращаем массив в JSON и обратно.
const jsonProjects = JSON.stringify(projects);
const restoredProjects = JSON.parse(jsonProjects);
console.log("Тип JSON:", typeof jsonProjects, "Проектов:", restoredProjects.length);

// ЛАБА 14 — ЗАДАНИЯ 4, 7, 8. Читаем сохранённые настройки.
function readSaved(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
    } catch (error) {
        return fallback;
    }
}
let favorites = readSaved("favorites", []);
if (!Array.isArray(favorites)) favorites = [];
let onlyFavorites = false;
function toggleFavorite(id) {
    if (favorites.includes(id)) favorites = favorites.filter(item => item !== id);
    else favorites.push(id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();
}
function filterFavorites(items) {
    return onlyFavorites ? items.filter(item => favorites.includes(item.id)) : items;
}

// ЛАБА 12 — ЗАДАНИЕ 15. Общее состояние фильтров и единое обновление интерфейса.
const state = {
    category: "all",
    technology: "all",
    query: "",
    sortBy: "default",
    limit: 4
};

function updateProjects() {
    // ЛАБА 13 — ЗАДАНИЕ 5. Сначала ищем, затем применяем остальные фильтры.
    let result = searchProjects(projects, state.query);
    result = filterProjects(result, state.category);
    result = filterByTechnology(result, state.technology);
    // ЛАБА 14 — ЗАДАНИЕ 8. Учитываем режим избранного.
    result = filterFavorites(result);
    result = sortProjects(result, state.sortBy);
    document.querySelector("#favorite-count").textContent = favorites.length;
    document.querySelector("#favorites-toggle").setAttribute("aria-pressed", String(onlyFavorites));
    renderProjects(result, state.limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// ЛАБА 14 — ЗАДАНИЕ 4. Сохраняем и восстанавливаем фильтры.
function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({
        category: state.category, technology: state.technology, sortBy: state.sortBy
    }));
}
const savedFilters = readSaved("filters", {});
const validCategories = ["all", "landing", "shop", "app"];
const validTechnologies = ["all", "HTML", "CSS", "JavaScript", "React"];
const validSorts = ["default", "title-asc", "title-desc", "rating", "year"];
if (validCategories.includes(savedFilters?.category)) state.category = savedFilters.category;
if (validTechnologies.includes(savedFilters?.technology)) state.technology = savedFilters.technology;
if (validSorts.includes(savedFilters?.sortBy)) state.sortBy = savedFilters.sortBy;

// ЛАБА 14 — ЗАДАНИЕ 11. Rest собирает аргументы, Spread передаёт их дальше.
function debounce(fn, delay = 300) {
    let timerId;
    function delayed(...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    }
    delayed.cancel = function () { clearTimeout(timerId); };
    return delayed;
}
const delayedUpdate = debounce(updateProjects);

// ЛАБА 13 — ЗАДАНИЕ 2. Обновляем поиск при вводе и очищаем запрос кнопкой.
const projectSearchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");
function updateSearchClearButton() {
    clearSearchButton.hidden = projectSearchInput.value.trim() === "";
}
projectSearchInput.addEventListener("input", function () {
    state.query = projectSearchInput.value;
    state.limit = 4;
    updateSearchClearButton();
    if (state.query.trim() === "") {
        delayedUpdate.cancel();
        updateProjects();
    } else delayedUpdate();
});
projectSearchInput.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && projectSearchInput.value !== "") {
        projectSearchInput.value = "";
        state.query = "";
        delayedUpdate.cancel();
        state.limit = 4;
        updateSearchClearButton();
        updateProjects();
    }
});
clearSearchButton.addEventListener("click", function () {
    projectSearchInput.value = "";
    state.query = "";
    delayedUpdate.cancel();
    state.limit = 4;
    updateSearchClearButton();
    updateProjects();
    projectSearchInput.focus();
});
const categoryButtons = document.querySelectorAll(".category");
const technologySelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const showMoreButton = document.querySelector("#show-more");

categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        state.category = button.dataset.category;
        saveFilters();
        state.limit = 4;
        categoryButtons.forEach(function (categoryButton) {
            const isSelected = categoryButton === button;
            categoryButton.classList.toggle("is-selected", isSelected);
            categoryButton.classList.toggle("active", isSelected);
        });
        updateProjects();
    });
});

technologySelect.addEventListener("change", function () {
    state.technology = technologySelect.value;
    saveFilters();
    state.limit = 4;
    updateProjects();
});

sortSelect.addEventListener("change", function () {
    state.sortBy = sortSelect.value;
    saveFilters();
    state.limit = 4;
    updateProjects();
});

// ЛАБА 14 — ЗАДАНИЯ 4, 8. Обновляем элементы управления.
categoryButtons.forEach(function (button) {
    const active = button.dataset.category === state.category;
    button.classList.toggle("is-selected", active);
    button.classList.toggle("active", active);
});
technologySelect.value = state.technology;
sortSelect.value = state.sortBy;
document.querySelector("#favorites-toggle").addEventListener("click", function () {
    onlyFavorites = !onlyFavorites;
    state.limit = 4;
    updateProjects();
});
showMoreButton.addEventListener("click", showMore);
updateProjects();


// ЛАБА 13 — ЗАДАНИЯ 7–10. Получаем поля и проверяем введённые значения.
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceInput = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");
const messageCount = document.querySelector("#message-count");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

// ЛАБА 13 — ЗАДАНИЕ 8. Показываем сообщение и стиль для одного поля.
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function validateName() {
    const value = nameInput.value.trim();
    const valid = value.length >= 2 && value.length <= 50 && nameRe.test(value);
    return showResult(nameInput, document.querySelector("#name-error"), valid ? "" : "Введите имя: 2–50 букв, пробел или дефис.");
}

// ЛАБА 13 — ЗАДАНИЕ 9. Проверяем email по простому учебному шаблону.
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, document.querySelector("#email-error"), valid ? "" : "Введите email в формате name@example.com.");
}

// ЛАБА 13 — ЗАДАНИЕ 10. Убираем разделители и проверяем код +996 и девять цифр.
function validatePhone() {
    const normalizedPhone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(normalizedPhone);
    return showResult(phoneInput, document.querySelector("#phone-error"), valid ? "" : "Введите номер Кыргызстана: +996 и 9 цифр.");
}

// ЛАБА 13 — ЗАДАНИЕ 11. Форматируем номер по мере ввода.
phoneInput.addEventListener("input", function () {
    let digits = phoneInput.value.replace(/\D/g, "");
    if (digits.startsWith("00996")) digits = digits.slice(5);
    else if (digits.startsWith("996")) digits = digits.slice(3);
    else if (digits.startsWith("0")) digits = digits.slice(1);
    digits = digits.slice(0, 9);

    if (digits.length === 0) {
        phoneInput.value = "";
    } else if (digits.length <= 3) {
        phoneInput.value = "+996 (" + digits;
    } else if (digits.length <= 6) {
        phoneInput.value = "+996 (" + digits.slice(0, 3) + ") " + digits.slice(3);
    } else {
        phoneInput.value = "+996 (" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6, 9);
    }
    validatePhone();
});

// ЛАБА 13 — ЗАДАНИЕ 12. Проверяем услугу, сообщение и согласие; обновляем счётчик.
function validateService() {
    const valid = serviceInput.value !== "";
    return showResult(serviceInput, document.querySelector("#service-error"), valid ? "" : "Выберите услугу.");
}
function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(messageInput, document.querySelector("#message-error"), valid ? "" : "Сообщение должно содержать от 10 до 500 символов.");
}
function validateAgreement() {
    const valid = agreementInput.checked;
    return showResult(agreementInput, document.querySelector("#agreement-error"), valid ? "" : "Нужно согласиться на обработку данных.");
}
messageInput.addEventListener("input", function () {
    messageCount.textContent = String(messageInput.value.length);
    if (messageInput.value.length > 0) validateMessage();
});
serviceInput.addEventListener("change", validateService);
agreementInput.addEventListener("change", validateAgreement);
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);

// После первой проверки исправляем сообщение сразу во время ввода.
function revalidateAfterFirstCheck(input, validator) {
    if (input.hasAttribute("aria-invalid")) validator();
}
nameInput.addEventListener("input", function () { revalidateAfterFirstCheck(nameInput, validateName); });
emailInput.addEventListener("input", function () { revalidateAfterFirstCheck(emailInput, validateEmail); });
serviceInput.addEventListener("input", function () { revalidateAfterFirstCheck(serviceInput, validateService); });
agreementInput.addEventListener("input", function () { revalidateAfterFirstCheck(agreementInput, validateAgreement); });

// ЛАБА 14 — ЗАДАНИЕ 5. Сохраняем только текст сообщения.
function updateMessageCounter() {
    messageCount.textContent = String(messageInput.value.length);
}
messageInput.value = localStorage.getItem("draft") ?? "";
updateMessageCounter();
messageInput.addEventListener("input", function () {
    localStorage.setItem("draft", messageInput.value);
});

// ЛАБА 14 — ЗАДАНИЕ 12. Учебная отправка через Promise.
function sendForm(success = true) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (success) resolve("Заявка принята!");
            else reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
        }, 2000);
    });
}
// ЛАБА 14 — ЗАДАНИЕ 14. Показываем состояние формы.
const formStatus = document.querySelector("#form-status");
const spinner = formStatus.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendButton = document.querySelector("#send-btn");
function setState(type, message = "") {
    formStatus.classList.remove("loading", "success", "error");
    formStatus.classList.add(type);
    formStatus.hidden = false;
    spinner.hidden = type !== "loading";
    statusText.textContent = message;
    sendButton.disabled = type === "loading";
}
function clearValidation() {
    document.querySelectorAll(".contact-form .valid, .contact-form .invalid").forEach(function (field) {
        field.classList.remove("valid", "invalid");
        field.removeAttribute("aria-invalid");
    });
    document.querySelectorAll(".contact-form .field-error").forEach(function (error) {
        error.textContent = "";
    });
}

// ЛАБА 14 — ЗАДАНИЕ 13. Проверяем форму и ждём результат.
let sending = false;
contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (sending) return;
    const checks = [validateName(), validateEmail(), validatePhone(),
        validateService(), validateMessage(), validateAgreement()];
    if (!checks.every(Boolean)) {
        setState("error", "Проверьте поля с ошибками.");
        return;
    }
    const data = Object.fromEntries(new FormData(contactForm));
    const simulateError = document.querySelector("#simulate-error").checked;
    sending = true;
    setState("loading", "Отправляем...");
    try {
        await sendForm(!simulateError);
        contactForm.reset();
        clearValidation();
        updateMessageCounter();
        localStorage.removeItem("draft");
        setState("success", "Спасибо, " + data.name + "! Заявка принята (учебная отправка).");
    } catch (error) {
        setState("error", error.message);
    } finally {
        sending = false;
        sendButton.disabled = false;
    }
});

// ЛАБА 14 — ЗАДАНИЕ 12. Отдельная демонстрация then/catch/finally.
document.querySelectorAll("[data-promise]").forEach(function (button) {
    button.addEventListener("click", function () {
        const output = document.querySelector("#promise-result");
        output.textContent = "Ожидание...";
        sendForm(button.dataset.promise === "success")
            .then(function (result) { output.textContent = result; })
            .catch(function (error) { output.textContent = error.message; })
            .finally(function () { console.log("Проверка Promise завершена"); });
    });
});

// ЛАБА 13 — ЗАДАНИЕ 14. Карточка выбирает услугу и переносит фокус к форме.
document.querySelector("#services-list").addEventListener("click", function (event) {
    const orderButton = event.target.closest(".service-order");
    if (!orderButton) return;
    const requestedService = orderButton.dataset.service;
    const serviceOption = Array.from(serviceInput.options).find(function (option) {
        return option.value === requestedService;
    });
    if (!serviceOption) return;
    serviceInput.value = serviceOption.value;
    validateService();
    document.querySelector("#form-feedback").textContent = "Услуга выбрана: " + serviceInput.value;
    contactForm.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInput.focus({ preventScroll: true });
});
// ЛАБА 14 — ЗАДАНИЕ 6. Число загрузок в этой вкладке.
const visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(visits));
document.querySelector("#visit-count").textContent = String(visits);
