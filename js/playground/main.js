import { initCommon } from '/js/common/init.js';

initCommon();

document.getElementById('f-indeterminate').indeterminate = true;

for (const button of document.querySelectorAll('[data-open]')) {
    button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
}

for (const button of document.querySelectorAll('[data-close]')) {
    button.addEventListener('click', () => button.closest('dialog').close());
}

for (const range of document.querySelectorAll('.slider-wrap input[type="range"]')) {
    range.addEventListener('input', () => {
        range.nextElementSibling.value = range.value;
    });
}

const cmpRange = document.getElementById('cmpRange');
const cmpStage = document.getElementById('cmpStage');
cmpRange.addEventListener('input', () => cmpStage.style.setProperty('--pos', `${cmpRange.value}%`));

const canvas = document.getElementById('pgCanvas');
const context = canvas.getContext('2d');
const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
gradient.addColorStop(0, '#5fb1ff');
gradient.addColorStop(1, '#0a66d6');
context.fillStyle = gradient;
context.beginPath();
context.roundRect(0, 0, canvas.width, canvas.height, 12);
context.fill();
