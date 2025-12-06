"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bubbleSort = bubbleSort;
exports.quickSort = quickSort;
function bubbleSort(arr) {
    const a = [...arr];
    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < a.length - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
            }
        }
    }
    return a;
}
function quickSort(arr) {
    if (arr.length < 2)
        return arr;
    const pivot = arr[Math.floor(arr.length / 2)];
    const left = arr.filter(n => n < pivot);
    const equal = arr.filter(n => n === pivot);
    const right = arr.filter(n => n > pivot);
    return [...quickSort(left), ...equal, ...quickSort(right)];
}
