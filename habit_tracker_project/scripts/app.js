'use strict'

const HABIT_KEY = 'HABIT_KEY';
const MENU_LIST_CLASS = 'menu__list';
const MENU_ITEM_CLASS = 'menu__item';
const MENU_ITEM_ACTIVE_CLASS = 'menu__item_active';
const MENU_HABIT_ID_ATTRIBUTE = 'menu-habit-id';
const HABIT_BODY_CLASS = 'habit-body';
const HABIT_CLASS = 'habit';
const HABIT_DAY_CLASS = 'habit__day';
const COMMENT = 'Комментарий';
const COVER_HIDDEN_CLASS = 'cover_hidden';
const ICON_CLASS = 'icon';
const ICON_ACTIVE_CLASS = 'icon_active';

let habits = [];

/* page */
const page = {
    menu: document.querySelector(`.${MENU_LIST_CLASS}`),
    menuAdd: document.querySelector('.menu__add'),
    header: {
        h1: document.querySelector('.h1'),
        progressPercent: document.querySelector('.progress__percent'),
        progressCoverBar: document.querySelector('.progress__cover-bar')
    },
    content: {
        daysContainer: document.querySelector('.days')
    },
    popup: {
        cover: document.querySelector('.cover'),
        closeButton: document.querySelector('.popup__close'),
        form: {
            iconText: document.getElementById('popup_icon_text')
        }
    }
};

/* utils */
function loadData() {
    const data = localStorage.getItem(HABIT_KEY);
    const parsedData = JSON.parse(data);
    if (Array.isArray(parsedData)) habits = parsedData;
}

function saveData() {
    localStorage.setItem(HABIT_KEY, JSON.stringify(habits));
}

function getMenuButtonImage(habit) {
    const menuImage = document.createElement('img');
    menuImage.src = `./images/${habit.icon}.svg`;
    menuImage.alt = habit.name;
    return menuImage;
}

function createMenuItem(activeHabitId, habit) {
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
            createMenuItem(activeHabit.id, habit);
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
    const progress = activeHabit.days.length / activeHabit.target > 1
        ? 100 : activeHabit.days.length / activeHabit.target * 100;
    page.header.h1.innerText = activeHabit.name;
    page.header.progressPercent.innerText = `${progress.toFixed(0)}%`;
    page.header.progressCoverBar.setAttribute('style', `width: ${progress.toFixed(0)}%`)
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.classList.add(className);
    if (text !== undefined) element.innerText = text;
    return element;
}

function renderDays(activeHabit, content) {
    const fragment = document.createDocumentFragment();
    activeHabit.days.forEach((day, index) => {
        const habit = createElement('div', HABIT_CLASS);
        const habitDay = createElement('div', HABIT_DAY_CLASS, `День ${index + 1}`);
        const habitComment = createElement('div', 'habit__comment', day.comment);
        const button = createElement('button', 'habit__delete');
        button.addEventListener('click', () => deleteDay(activeHabit, index))

        const img = createElement('img');
        img.src = 'images/delete.svg';
        img.alt = `Удалить день ${index + 1}`;

        button.append(img);
        habit.append(habitDay, habitComment, button);
        fragment.appendChild(habit);
    });

    content.appendChild(fragment);
}

function renderAddDayElement(activeHabit, content) {
    const habit = createElement('div', HABIT_CLASS);
    const habitDay = createElement('div', HABIT_DAY_CLASS, `День ${activeHabit.days.length + 1}`);
    const habitForm = createElement('div', 'habit__form');

    const input = createElement('input', 'input_icon');
    input.id = 'next_day_input';
    input.placeholder = COMMENT;

    const img = createElement('img', 'input__icon');
    img.src = 'images/comment.svg';
    img.alt = COMMENT;

    const button = createElement('button', 'button-done', 'Готово');
    button.addEventListener('click', () => addDay(activeHabit))
    habitForm.append(input, img, button);
    habit.append(habitDay, habitForm);
    content.appendChild(habit);
}

function rerenderContent(activeHabit) {
    const fragment = document.createDocumentFragment();

    renderDays(activeHabit, fragment);
    renderAddDayElement(activeHabit, fragment);
    page.content.daysContainer.replaceChildren(fragment);
}

function addDay(activeHabit) {
    const input = document.getElementById('next_day_input');
    const inputValue = input.value;

    if (!inputValue) {
        input.classList.add('input_error');
        return;
    }

    const comment = {
        comment: input.value
    }

    activeHabit.days.push(comment);
    saveData();
    rerender(activeHabit.id);
}

function deleteDay(activeHabit, index) {
    activeHabit.days.splice(index, 1);
    saveData();
    rerenderHead(activeHabit);
    rerenderContent(activeHabit);
}

function rerender(activeHabitId) {
    const activeHabit = habits.find(habit => habit.id === activeHabitId);
    if (!activeHabit) return;
    rerenderMenu(activeHabit);
    rerenderHead(activeHabit);
    rerenderContent(activeHabit);
}

function displayOrHidePopupWindow() {
    const hiddenCoverExists = page.popup.cover.classList.contains(COVER_HIDDEN_CLASS);
    if (hiddenCoverExists) page.popup.cover.classList.remove(COVER_HIDDEN_CLASS);
    else page.popup.cover.classList.add(COVER_HIDDEN_CLASS);
}

function setIcon(context, iconText) {
    const activeIcon = document.querySelector(`.${ICON_CLASS}.${ICON_ACTIVE_CLASS}`)
    page.popup.form.iconText.value = iconText;
    activeIcon.classList.remove(ICON_ACTIVE_CLASS);
    context.classList.add(ICON_ACTIVE_CLASS);
}

function resetForm(title, goal) {
    title.value = '';
    goal.value = '';
}

function addHabit() {
    const title = document.getElementById('popup_title_input');
    const goal = document.getElementById('popup_goal_input');
    const habitId = habits.reduce((acc, habit) => acc > habit.id ? acc : habit.id, 0) + 1;
    const habit = {
        days: [],
        icon: page.popup.form.iconText.value,
        id: habitId,
        name: title.value,
        target: goal.value
    };

    habits.push(habit);
    saveData();
    displayOrHidePopupWindow();
    resetForm(title, goal);
    rerender(habitId);
}

(() => {
    loadData();
    page.menuAdd.addEventListener('click', () => displayOrHidePopupWindow());
    page.popup.closeButton.addEventListener('click', () => displayOrHidePopupWindow());
    document.getElementById('popup_apply_button').addEventListener('click', () => addHabit())
    if (habits.length) rerender(habits[0].id);
})();
