let uang = 2775;

let p1000 = Math.floor(uang / 1000);
uang %= 1000;

let p500 = Math.floor(uang / 500);
uang %= 500;

let p100 = Math.floor(uang / 100);
uang %= 100;

let p50 = Math.floor(uang / 50);
uang %= 50;

let p25 = Math.floor(uang / 25);

console.log("Rp1000 =", p1000);
console.log("Rp500 =", p500);
console.log("Rp100 =", p100);
console.log("Rp50 =", p50);
console.log("Rp25 =", p25);