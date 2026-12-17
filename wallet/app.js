const wallet = {
    balance: 0,
    operations: [],
    increaseBalance: function (sum, reason) {
        this.balance += sum;
        this.operations.push({ reason: reason, sum: sum });
    },
    decreaseBalance: function (sum, reason) {
        if (this.balance < sum) {
            console.log('Недостаточно средств на балансе');
            return false;
        }
        this.balance -= sum;
        this.operations.push({ reason: reason, sum: sum })
        return true;
    },
    getOperationsCount: function () {
        this.operations.length
    }
};

console.log(wallet.balance);
wallet.increaseBalance(1000, 'Подарок');
console.log(wallet.balance);
wallet.decreaseBalance(1001, 'Покупка бензина');
console.log(wallet.balance);
wallet.decreaseBalance(500, 'Покупка бензина');
console.log(wallet.balance);

console.log(wallet);