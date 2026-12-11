"use strict";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

// Лабораторная работа №8: объект developer и вывод данных на главную.
// Исходные блоки страницы: .hero, #about, #statistics и #contact.
// Свойства объекта: name, position, age, projectCount, monthsLearning, isAvailable.
var developer = {
  name: "Карим",
  position: "Фронтенд-разработчик",
  age: 19,
  projectCount: 2,
  monthsLearning: 5,
  isAvailable: true,
  contacts: {
    email: "karim.student@example.com",
    phone: "+996-700-123456",
    city: "Бишкек"
  }
};
console.log("Имя разработчика:", developer.name);
console.log("Начальная профессия:", developer.position);
console.log("Тип name:", _typeof(developer.name)); // string — текстовое значение

console.log("Тип age:", _typeof(developer.age)); // number — числовое значение

console.log("Тип projectCount:", _typeof(developer.projectCount)); // number — числовое значение

console.log("Тип isAvailable:", _typeof(developer.isAvailable)); // boolean — true или false

console.log("Email:", developer.contacts.email);
console.log("Телефон:", developer.contacts.phone);
console.log("Город:", developer.contacts.city);
console.log("Имя через квадратные скобки:", developer["name"]);
console.log("Город через квадратные скобки:", developer["contacts"]["city"]); // developer["name"] ищет ключ с буквальным именем name; developer[name] ищет ключ из значения переменной name.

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
console.log("'email' в contacts:", "email" in developer.contacts); // email хранится внутри contacts, поэтому проверяется в developer.contacts.

developer.middleName = undefined;
developer.contacts.telegram = null;
console.log("Ключ middleName существует:", "middleName" in developer, developer.middleName === undefined);
console.log("Ключ telegram существует:", "telegram" in developer.contacts, developer.contacts.telegram === null);
developer.tempNote = "Временная заметка";
delete developer.tempNote;
console.log("tempNote после delete:", "tempNote" in developer, developer.tempNote); // delete удаляет ключ; null оставляет ключ со значением null.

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