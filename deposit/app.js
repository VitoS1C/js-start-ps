const deposit = 12000;
const depositRate = 0.07;
const depositMonthsLength = 24;
const houseCost = 13500;
const result = deposit * (1 + depositRate / 12) ** 24;

if (result > houseCost) {
    console.log(`Можем купить. Мы накопили ${result}. Остаток после покупки = ${result - houseCost}`)
} else {
    console.log(`Недостаточно средств для покупки дома. На балансе - ${result}$`)
}