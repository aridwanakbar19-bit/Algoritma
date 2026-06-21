/**
 * Fungsi untuk mengecek apakah suatu tahun adalah tahun kabisat
 * @param {number} tahun
 * @returns {string}
 */
function cekTahunKabisat(tahun) 
{

  if ((tahun % 4 === 0 && tahun % 100 !== 0) || (tahun % 400 === 0)) {
    return tahun + " adalah tahun kabisat.";
  } else {
    return tahun + " bukan tahun kabisat.";
  }
}

console.log(cekTahunKabisat(1996)); 


console.log(cekTahunKabisat(1900)); 

console.log(cekTahunKabisat(2000)); 

console.log(cekTahunKabisat(2002)); 