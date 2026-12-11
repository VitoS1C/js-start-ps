/*
    Ваша часовая ставка 80$ и вы готовы работать не более 5 часов в день 5 дней в неделю (кроме выходных).
    К вам приходит заказчик и предлагает заказ на 40 часов работы. Сейчас понедельник.
    Вы должны уехать через 11 дней.Выведете в консоль:

    • Boolean переменную успеете ли вы взяться за работу
    • Сколько вы за неё попросите?
*/

const payRateUSD = 80;
const orderWorkHours = 40;
const daysBeforeVacation = 11;
const workHoursPerDay = 5;
const availableHours = (daysBeforeVacation - 2) * workHoursPerDay;
const willCanWork = availableHours > orderWorkHours;
const totalPayment = payRateUSD * orderWorkHours;

console.log('Смогу ли я работать? ' + willCanWork);
console.log('Стоимость работ = ' + totalPayment + '$');
