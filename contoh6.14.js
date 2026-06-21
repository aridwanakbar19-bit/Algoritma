/**
 * Fungsi untuk mengubah angka bulat menjadi teks tulisan kata
 * @param {number} angka
 * @returns {string}
 */
function konversiAngkaKeTeks(angka) 
{
  switch (angka) {
    case 1:
      return "satu";
    case 2:
      return "dua";
    case 3:
      return "tiga";
    case 4:
      return "empat";
    default:
      return "Angka yang dimasukkan salah (harus antara 1 sampai 4)";
  }
}

// ==========================================
// Contoh Penggunaan (Testing)
// ==========================================

console.log(konversiAngkaKeTeks(1)); // Hasil: satu
console.log(konversiAngkaKeTeks(3)); // Hasil: tiga
console.log(konversiAngkaKeTeks(4)); // Hasil: empat

// Menguji input di luar jangkauan 1-4
console.log(konversiAngkaKeTeks(5)); // Hasil: Angka yang dimasukkan salah (harus antara 1 sampai 4)
console.log(konversiAngkaKeTeks(0)); // Hasil: Angka yang dimasukkan salah (harus antara 1 sampai 4)