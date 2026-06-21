function dapatkanNamaBulan(nomorBulan) 
{
    const daftarBulan = [
        "", "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    if (nomorBulan >= 1 && nomorBulan <= 12) {
        console.log(`Bulan ke-${nomorBulan} adalah: ${daftarBulan[nomorBulan]}`);
    } else {
        console.log("Nomor bulan tidak valid! Masukkan angka antara 1 sampai 12.");
    }
}

dapatkanNamaBulan(8);
dapatkanNamaBulan(1);
dapatkanNamaBulan(13);