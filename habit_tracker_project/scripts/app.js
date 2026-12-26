'use strict'

const HABIT_KEY = 'HABIT_KEY';
const MENU_LIST_CLASS = 'menu__list';
const MENU_ITEM_CLASS = 'menu__item';
const MENU_ITEM_ACTIVE_CLASS = 'menu__item_active';
const MENU_HABIT_ID_ATTRIBUTE = 'menu-habit-id';

let habits = [];

/* page */
const page = {
    menu: document.querySelector(`.${MENU_LIST_CLASS}`),
    header: {
        h1: document.querySelector('.h1'),
        progressPercent: document.querySelector('.progress__percent'),
        progressCoverBar: document.querySelector('.progress__cover-bar')
    }
};

/* utils */
function loadData() {
    const data = localStorage.getItem(HABIT_KEY);
    const parsedData = JSON.parse(data);
    if (Array.isArray(parsedData)) habits = parsedData;
}

function saveData(data) {
    localStorage.setItem(HABIT_KEY, JSON.stringify(data));
}

function getMenuButtonImage(habit) {
    const menuImage = document.createElement('img');
    menuImage.setAttribute('src', `./images/${habit.icon}.svg`);
    menuImage.setAttribute('alt', habit.name);
    return menuImage;
}

function createNewMenuItem(activeHabitId, habit) {
    const buttonImage = getMenuButtonImage(habit);
    const element = document.createElement('button');
    element.setAttribute(MENU_HABIT_ID_ATTRIBUTE, habit.id);
    element.addEventListener('click', () => rerender(habit.id));
    element.classList.add(MENU_ITEM_CLASS);
    element.appendChild(buttonImage);

    if (activeHabitId === habit.id)
        element.classList.add(MENU_ITEM_ACTIVE_CLASS);

    page.menu.appendChild(element);
}

function rerenderMenu(activeHabit) {
    if (!activeHabit) return;

    for (const habit of habits) {
        const existed = document.querySelector(`[${MENU_HABIT_ID_ATTRIBUTE}="${habit.id}"]`);
        if (!existed) {
            createNewMenuItem(activeHabit.id, habit);
            continue;
        }

        if (activeHabit.id === habit.id) {
            existed.classList.add(MENU_ITEM_ACTIVE_CLASS)
        } else {
            existed.classList.remove(MENU_ITEM_ACTIVE_CLASS)
        }
    }
}

function rerenderHead(activeHabit) {
    if (!activeHabit) return;
    const progress = activeHabit.days.length / activeHabit.target > 1
        ? 100 : activeHabit.days.length / activeHabit.target * 100;
    page.header.h1.innerText = activeHabit.name;
    page.header.progressPercent.innerText = `${progress.toFixed(0)}%`;
    page.header.progressCoverBar.setAttribute('style', `width: ${progress.toFixed(0)}%`)
}

function rerender(activeHabitId) {
    const activeHabit = habits.find(habit => habit.id === activeHabitId);
    rerenderMenu(activeHabit);
    rerenderHead(activeHabit);
}

(() => {
    loadData();
    if (habits.length) rerender(habits[0].id);
})();
