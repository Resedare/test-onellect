"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.randomInt = randomInt;
exports.randomArray = randomArray;
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function randomArray() {
    const length = randomInt(20, 100);
    return Array.from({ length }, () => randomInt(-100, 100));
}
