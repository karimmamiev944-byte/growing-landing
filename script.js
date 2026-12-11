// Growing Landing — лабораторная работа №6, данные страницы about.html.

console.log('Growing Landing: JavaScript подключён');

// Код ниже нужен только странице about.html (на главной нет #student-name)
const isAboutPage = document.querySelector('#student-name') !== null;

if (isAboutPage) {

    // ============================================================
    // ЗАДАНИЕ 1. Динамический профиль
    // ============================================================

    // const — значения не меняются
    const studentName = 'Карим';                     // string
    const profession = 'Фронтенд-разработчик';       // string
    const city = 'Бишкек';                           // string
    const description = 'Верстаю адаптивные сайты и учусь делать их интерактивными с помощью JavaScript.';
    const isStudent = true;                          // boolean

    // let — значение может меняться (возраст растёт)
    let age = 19;                                    // number

    console.log('Имя: ' + studentName);
    console.log('Профессия: ' + profession);
    console.log('Город: ' + city);
    console.log('Возраст: ' + age);
    console.log('Студент: ' + isStudent);

    // Находим элементы по id и заполняем их через textContent
    document.querySelector('#student-name').textContent = studentName;
    document.querySelector('#student-city').textContent = '📍 ' + city;
    document.querySelector('#student-desc').textContent = description;
    document.querySelector('#student-age').textContent = age + ' лет';

    // boolean превращаем в понятный текст
    let statusText = '';
    if (isStudent) {
        statusText = 'Студент';
    } else {
        statusText = 'Не студент';
    }
    document.querySelector('#student-status').textContent = statusText;

    // ============================================================
    // ЗАДАНИЕ 3. Строки (часть до профессии: сначала читаем текст)
    // ============================================================

    // Читаем текущий текст элемента ДО изменения и выводим в консоль
    const roleElement = document.querySelector('#student-role');
    const textBefore = roleElement.textContent;
    console.log('Текст до изменения: ' + textBefore);

    // Теперь заменяем его
    roleElement.textContent = profession;

    // ============================================================
    // ЗАДАНИЕ 2. Статистика и вычисления
    // ============================================================

    const completedProjects = 7;   // завершённые проекты
    const newProjects = 2;         // новые проекты
    const learningMonths = 5;      // месяцев обучения
    const hoursPerProject = 12;    // сколько часов уходит на один проект
    const goalProjects = 10;       // цель по количеству проектов
    const learningDays = 152;      // дней обучения

    console.log('Завершено проектов: ' + completedProjects);
    console.log('Добавлено новых: ' + newProjects);

    // + : складываем завершённые и новые проекты
    const totalProjects = completedProjects + newProjects;               // 7
    console.log('Всего проектов: ' + totalProjects);

    // - : сколько проектов осталось до цели
    const projectsLeft = goalProjects - totalProjects;                   // 3
    console.log('До цели осталось: ' + projectsLeft);

    // * : сколько часов потрачено на все проекты
    const totalHours = totalProjects * hoursPerProject;                  // 84
    console.log('Всего часов на проекты: ' + totalHours);

    // / : среднее число проектов за месяц (результат дробный)
    const averagePerMonth = totalProjects / learningMonths;              // 1.4
    console.log('Среднее за ' + learningMonths + ' месяцев: ' + averagePerMonth);

    // % : сколько дней остаётся сверх полных недель
    const extraDays = learningDays % 7;                                  // 5
    console.log('Остаток от деления ' + learningDays + ' на 7: ' + extraDays);

    // ---- Операторы присваивания на изменяемой переменной (let) ----
    let counter = 5;                                    // =  -> 5
    console.log('Начальное значение: ' + counter);      // 5

    counter += 2;                                       // += -> 7
    console.log('После += 2: ' + counter);              // 7

    counter -= 1;                                       // -= -> 6
    console.log('После -= 1: ' + counter);              // 6

    counter++;                                          // ++ -> 7
    console.log('После ++: ' + counter);                // 7

    counter--;                                          // -- -> 6
    console.log('После --: ' + counter);                // 6

    // ---- Преобразование типов ----
    const numberAsText = '5';                           // строка
    const convertedNumber = Number(numberAsText);       // число 5
    console.log("Number('5') + 2: " + (convertedNumber + 2));   // 7

    const monthsAsText = String(learningMonths);        // число 5 -> строка "5"
    console.log('String(learningMonths): ' + monthsAsText + ' (тип: ' + typeof monthsAsText + ')');

    // Выводим показатели на страницу
    document.querySelector('#stat-total').textContent = totalProjects;
    document.querySelector('#stat-average').textContent = averagePerMonth;
    document.querySelector('#stat-hours').textContent = totalHours;
    document.querySelector('#stat-left').textContent = projectsLeft;
    document.querySelector('#stat-weeks').textContent = extraDays;
    document.querySelector('#stat-converted').textContent = convertedNumber + 2;

    // ============================================================
    // ЗАДАНИЕ 3. Строки (продолжение)
    // ============================================================

    const projectName = 'Growing Landing';

    // .length — свойство, без скобок
    const nameLength = studentName.length;
    console.log('Длина имени: ' + nameLength);

    // toUpperCase() / toLowerCase() — методы, возвращают НОВУЮ строку
    const projectUpper = projectName.toUpperCase();
    const professionLower = profession.toLowerCase();
    console.log('Название проекта: ' + projectUpper);
    console.log('Профессия: ' + professionLower);

    // Предложение 1 — конкатенация через + (следим за пробелами)
    const sentenceConcat = 'Меня зовут ' + studentName + ', я ' + professionLower + ' из города ' + city + '.';
    console.log('Конкатенация: ' + sentenceConcat);

    // Предложение 2 — шаблонная строка с ${}
    const sentenceTemplate = `Я ${studentName}, работаю над проектом ${projectName} и мне ${age} лет.`;
    console.log('Шаблонная строка: ' + sentenceTemplate);

    document.querySelector('#project-title').textContent = projectUpper;
    document.querySelector('#name-length').textContent = nameLength;
    document.querySelector('#sentence-concat').textContent = sentenceConcat;
    document.querySelector('#sentence-template').textContent = sentenceTemplate;

    // ============================================================
    // ЗАДАНИЕ 4. Проверка типов и диагностика
    // ============================================================

    // typeof возвращает строку с названием типа значения
    console.log('typeof имени: ' + typeof studentName);      // string
    console.log('typeof возраста: ' + typeof age);           // number
    console.log('typeof статуса: ' + typeof isStudent);      // boolean

    // "5" + 2: один операнд — строка, поэтому + склеивает строки,
    // а не складывает числа: "5" и "2" превращаются в "52".
    console.log("'5' + 2: " + ("5" + 2));                    // 52

    // Number("5") сначала делает из строки настоящее число 5,
    // и только потом + складывает числа: 5 + 2 = 7.
    console.log("Number('5') + 2: " + (Number("5") + 2));    // 7

    // Из слова «Привет» число получить нельзя. NaN (Not a Number) —
    // результат неудачного преобразования: «это не число».
    console.log("Number('Привет'): " + Number("Привет"));    // NaN
}

