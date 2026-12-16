const operations = [1000, -700, 300, -500, 10000];
const currentBalanceUSD = 100;

function getTotalBalance(currentBalance, operations) {

    for (const operation of operations) {
        currentBalance += operation;
    }

    return currentBalance;
}

function negativeBalanceIsExist(currentBalance, operations) {
    for (const operation of operations) {
        currentBalance += operation;
        if (currentBalance < 0) return true;
    }

    return false;
}

function getFinalAverageSum(sum, operationsCount, result) {
    if (operationsCount === 0) {
        result.push(sum)
    } else {
        result.push(sum / operationsCount);
    }
}

function getAverageExpensesAndIncome(operations) {
    let negativeOperations = 0;
    let incomeOperations = 0;
    let expensesSum = 0;
    let incomeSum = 0;
    let expensesAndIncome = [];

    for (const operation of operations) {
        if (operation < 0) {
            negativeOperations++;
            expensesSum -= operation;
        } else {
            incomeOperations++;
            incomeSum += operation;
        }
    }

    getFinalAverageSum(expensesSum, negativeOperations, expensesAndIncome);
    getFinalAverageSum(incomeSum, incomeOperations, expensesAndIncome)

    return expensesAndIncome;
}

const totalBalanceUSD = getTotalBalance(currentBalanceUSD, operations);
const averageExpensesAndIncome = getAverageExpensesAndIncome(operations);

console.log(`Итоговый баланс: ${totalBalanceUSD}`);
console.log(`Отрицательный баланс${negativeBalanceIsExist(currentBalanceUSD, operations) ? ' ' : ' не '}cуществует!`);
console.log(`Средний размер расходов: ${averageExpensesAndIncome[0]}`);
console.log(`Средний размер доходов: ${averageExpensesAndIncome[1]}`);
