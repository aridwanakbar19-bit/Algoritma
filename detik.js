const prompt = require("prompt-sync")({ sigint: true });
let detik = Number(prompt("Masukkan waktu dalam satuan detik: "));

console.log("===========================");
console.log("         H A S I L         ");
console.log("===========================");

console.log(
`${detik} detik =
Menit : ${(detik / 60).toFixed(2)} menit
Jam   : ${(detik / 3600).toFixed(3)} jam
Hari  : ${(detik / 86400).toFixed(3)} hari`
);