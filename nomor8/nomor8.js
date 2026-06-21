let x = 261341; // cm

let km = Math.floor(x / 100000);
let sisa = x % 100000;

let m = Math.floor(sisa / 100);
let cm = sisa % 100;

console.log(`${km} km ${m} m ${cm} cm`);