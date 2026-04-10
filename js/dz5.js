
const ch = prompt("Напишіть число від 1 до 3 включно")

switch (ch) {
    case "1":
        console.log("Кава");
        break;
    case "2":
        console.log("Чай");
        break;
    case "3":
        console.log("Сік");
        break;
    default:
        console.log("Ви ввели не правильне число");
}

console.log("---------------")
const ch2 = "Понеділок"

switch (ch2) {
    case "Понеділок":
        console.log("робочий день");
        break;
    case "Вівторок":
        console.log("робочий день");
        break;
    case "Середа":
        console.log("робочий день");
        break;
    case "Четверг":
        console.log("робочий день");
        break;
    case "П'ятниця":
        console.log("робочий день");
        break;
    case "Субота":
        console.log("вихідний день");
        break;
    case "Неділя":
        console.log("вихідний день");
        break;
    default:
        console.log("це не день тижня");
}

console.log("---------------")
const ch3 = 1
switch (ch3) {
    case 1:
        console.log("зима");
        break;
    case 2:
        console.log("зима");
        break;
    case 12:
        console.log("зима");
        break;
    case 3:
        console.log("весна");
        break;
    case 4:
        console.log("весна");
        break;
    case 5:
        console.log("весна");
        break;
    case 6:
        console.log("літо");
        break;
    case 7:
        console.log("літо");
        break;
    case 8:
        console.log("літо");
        break;
    case 9:
        console.log("оснісь");
        break;
    case 10:
        console.log("оснісь");
        break;
    case 11:
        console.log("оснісь");
        break;
    default:
        console.log("це не число місяця");
}
console.log("---------------")


const ch4 = "червоний"
switch (ch4) { 
    case "червоний":
        console.log("стоп")
        break;
    case "зелений":
        console.log("йти")
        break;
    case "жовтий":
        console.log("чекати")
        break;
}
//Створіть змінні для зберігання двох чисел та оператора (як у списку select). Виконайте відповідну операцію та виведіть результат. У випадку ділення на нуль — виведіть попередження.

console.log("---------------")
const num1 = 1;
const num2 = 0;
const sel = "/";

switch (sel) {
    case "+":
        console.log(num1 + num2)
        break;
    case "*":
        console.log(num1 * num2)
        break;
    case "-":
        console.log(num1 - num2)
        break;
    case "/":
        if (num2 === 0) {
            console.log("Ділення на нуль")
            break;
        }
        console.log(num1 / num2)
        break;
}