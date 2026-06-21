/**
 * Fungsi untuk menentukan jenis bilangan (positif, negatif, atau nol)
 * @param {number} bilangan
 * @returns {string}
 */
function cekJenisBilangan(bilangan) 
{
  if (bilangan > 0) {
    return bilangan + " adalah bilangan POSITIF.";
  } else if (bilangan < 0) {
    return bilangan + " adalah bilangan NEGATIF.";
  } else {
    return bilangan + " adalah NOL.";
  }
}

console.log(cekJenisBilangan(25));

console.log(cekJenisBilangan(-10));

console.log(cekJenisBilangan(0));