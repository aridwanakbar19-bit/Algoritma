function keTotalHari(dd, mm, yy) {
    return yy * 365 + (mm - 1) * 30 + dd;
}

let tgl1 = "10:02:23";
let tgl2 = "25:05:24";

let [d1, m1, y1] = tgl1.split(":").map(Number);
let [d2, m2, y2] = tgl2.split(":").map(Number);

let total1 = keTotalHari(d1, m1, y1);
let total2 = keTotalHari(d2, m2, y2);

let selisih = Math.abs(total2 - total1);

let tahun = Math.floor(selisih / 365);
selisih %= 365;

let bulan = Math.floor(selisih / 30);
let hari = selisih % 30;

console.log(`${tahun} tahun, ${bulan} bulan, ${hari} hari`);