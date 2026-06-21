const prompt = require("prompt-sync")({ sigint: true });
let hari = Number(prompt("Masukkan berapa hari yang ingin dikonversi: "));

console.log("===========================");
console.log("         H A S I L         ");
console.log("===========================");

console.log(`
${hari} hari =
Minggu : ${(hari / 7).toFixed(2)} minggu
Bulan  : ${(hari / 30).toFixed(2)} bulan
Tahun  : ${(hari / 365).toFixed(2)} tahun
`);