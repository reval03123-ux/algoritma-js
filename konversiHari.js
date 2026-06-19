const prompt = require("prompt-sync")();

function konversiHari(totalHari) {
    const hariPertahun = 365;
    const hariPerbulan = 30;

    const tahun = Math.floor(totalHari / hariPertahun);
    let sisaHari = totalHari % hariPertahun;

    const bulan = Math.floor(sisaHari / hariPerbulan);
    const hari = sisaHari % hariPerbulan;

    return {
        tahun: tahun,
        bulan: bulan,
        hari: hari,
    }
}

const inputHari = Number(prompt("masukkan jumlah hari: "));
const hasil = konversiHari(inputHari);

console.log("\nProyek dikerjakan selama: ");
console.log(hasil.tahun + "Tahun," + hasil.bulan + "Bulan," + hasil.hari + "Hari");