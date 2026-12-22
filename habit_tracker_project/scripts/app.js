'use strict'

const HABIT_KEY = 'HABBIT_KEY';
let habits = [];

/* utils */

function loadData() {
    const data = localStorage.getItem(HABIT_KEY);
    const parsedData = JSON.parse(data);
    if (Array.isArray(parsedData)) habits = parsedData;
}

function saveData(data) {
    localStorage.setItem(HABIT_KEY, JSON.stringify(data));
}

(() => loadData())();
