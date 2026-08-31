//Вивести result в консоль. Перевірити тип змінної result= 5+5+’5’.

console.log("1 завдання");

const result = 5 + 5 + '5';
console.log(typeof(result));

//Створіть змінну email з вашою електронною адресою. Напишіть скрипт, який перевіряє чи містить змінна email символ @ і рахує загальну кількість символів. Результат виведіть в консоль.

console.log("2 завдання");

const email = "07082011masha@gmail.com";

console.log(email.length);

console.log(email.includes("@"));

//Записати в окремих змінних кожне слово: My, name, is. Поєднати всі слова в змінну fullName. До змінної fullName додати ‘Viktor’. fullName вивести в консоль.

console.log("3 завдання");

const first = "My";

const second = "name";

const third = "is";

const fullName = first+ " "+ second+ " "+ third+ " "+ "Mariia";

console.log(fullName);

//Створіть змінну userName з ім’ям користувача і змінну payment з сумою до оплати. За допомогою шаблонного рядка виведіть на екран через alert повідомлення на прикладі цього: «Дякуємо, Олександро! До сплати 300 гривень»


console.log("4 завдання");

const userName = "Анонім";

const payment = 1000000;

const mix = alert(`Дякуємо, ${userName}! Оплатіть суму ${payment} гривень :)`);

