/*
    Задача:
        • Определить, может ли пользователь купить игру в интернет-магазине (например, Steam) на основании четырех условий.
    Условия:
        1. Баланс пользователя более 1000 рублей или более 100 бонусов.
        2. Пользователь не забанен в магазине.
        3. Игра не куплена ранее пользователем.
        4. Игра доступна в продаже.
*/

const gamePriceUSD = 1000;
const gamePriceForBonus = 100;
const balanceUSD = 1200;
const bonusBalance = 100;
const isBanned = false;
const gameIsExistInUserLibrary = false;
const isSelling = true;
const canBuy = (balanceUSD >= gamePriceUSD || bonusBalance >= gamePriceForBonus)
    && !isBanned && !gameIsExistInUserLibrary && isSelling;
const result = canBuy ? 'Игра доступна к покупке!' : 'Игра недоступна к покупке!';

console.log(result)