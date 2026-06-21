/**
 * Fungsi untuk menghitung upah mingguan karyawan
 * @param {number} jumlahJamKerja
 * @returns {number}
  */
function hitungUpahMingguan(jumlahJamKerja) 
{

  const upahNormalPerJam = 2000;
  const upahLemburPerJam = 3000;
  const batasJamNormal = 48;
  
  let totalUpah = 0;

  if (jumlahJamKerja > batasJamNormal) {
    let jamLembur = jumlahJamKerja - batasJamNormal;
    
    let upahNormal = batasJamNormal * upahNormalPerJam;
    let upahLemburTotal = jamLembur * upahLemburPerJam;
    
    totalUpah = upahNormal + upahLemburTotal;
  } else {
    totalUpah = jumlahJamKerja * upahNormalPerJam;
  }

  return totalUpah;
}

let jamKerjaKaryawan1 = 40;
let gaji1 = hitungUpahMingguan(jamKerjaKaryawan1);
console.log(`Karyawan 1 (40 jam): Rp ${gaji1}`); 

let jamKerjaKaryawan2 = 48;
let gaji2 = hitungUpahMingguan(jamKerjaKaryawan2);
console.log(`Karyawan 2 (48 jam): Rp ${gaji2}`); 

let jamKerjaKaryawan3 = 50;
let gaji3 = hitungUpahMingguan(jamKerjaKaryawan3);
console.log(`Karyawan 3 (50 jam): Rp ${gaji3}`); 
