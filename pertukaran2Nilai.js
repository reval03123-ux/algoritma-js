const prompt = require('prompt-sync')();

function tanggalKeHari(hari, bulan, tahun) {
    return hari + (bulan *30) + (tahun * 365);
}

function konversiHari(totalHari) {
    const hariPertahun = 365;
    const hariPerbulan = 30;

    const tahun = Math.floor(totalHari / hariPertahun);
    let sisaHari = totalHari % hariPertahun;

    const bulan = Math.floor(sisaHari / hariPerbulan);
    const hari = sisaHari % hariPerbulan;

    return {
        tahun,
        bulan,
        hari,
    }
}

    console.log("=== TANGGAL PERTAMA ===");
    const d1 = Number(prompt("masukkan hari (dd): "));
    const m1 = Number(prompt("masukkan bulan (mm): "));
    const y1 = Number(prompt("masukkan tahun (yyyy): "));

    console.log("\n=== TANGGAL KEDUA ===");
    const d2 = Number(prompt("masukkan hari (dd): "));
    const m2 = Number(prompt("masukkan bulan (mm): "));
    const y2 = Number(prompt("masukkan tahun (yyyy): "));

    const totalHari1 = tanggalKeHari(d1, m1, y1,)
    const totalHari2 = tanggalKeHari(d2, m2, y2,)

    const selisihHari = Math.abs(totalHari1 - totalHari2);
    const hasil = konversiHari(selisihHari);

    console.log("\n===================");
    console.log(`Jarak kedua tanggal tersebut adalah: `);
    console.log(hasil.tahun +"Tahun," + hasil.bulan + "Bulan," + hasil.hari + "Hari");
    console.log("total selisih" + selisihHari + "hari");
    console.log("\n===================");
