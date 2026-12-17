/*
    Сделать объект склад с методами добавления на склад, поиска
    по складу товара и расчёт веса
*/

const warehouse = {
    goods: [],
    findGoodById: function (id) {
        return this.goods.find(good => good.id === id);
    },
    addGood: function (good) {
        this.goods.push(good);
    },
    getWeight: function () {
        return this.goods.reduce((acc, good) => acc += good?.weight?.kg ?? 0, 0);
    }
};

const car = {
    id: 1,
    weight: {
        kg: 1000
    },
    brand: 'Ford'
};

const chair = {
    id: 2,
    weight: {
        kg: 2
    }
};

const paper = {
    id: 3,
    color: 'red'
};

warehouse.addGood(car);
warehouse.addGood(chair);
warehouse.addGood(paper);

console.log(warehouse.findGoodById(1));
console.log(warehouse.getWeight());