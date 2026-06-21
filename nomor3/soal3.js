let totalDetik = 100000;

let hari = Math.floor(totalDetik / 86400);
let sisa = totalDetik % 86400;

let jam = Math.floor(sisa / 3600);
sisa %= 3600;

let menit = Math.floor(sisa / 60);
let detik = sisa % 60;

console.log(`${hari} hari, ${jam} jam, ${menit} menit, ${detik} detik`);