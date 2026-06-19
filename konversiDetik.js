const prompt = require('prompt-sync')();

function konversiDetik(totalDetik) {
    const detikPerhari = 86400;
    const detikPerjam = 3600;
    const detikPerMenit = 60;


const hari = Math.floor(totalDetik / detikPerhari);
let sisaDetik = totalDetik % detikPerhari;

const jam = Math.floor(sisaDetik / detikPerjam);
sisaDetik = sisaDetik % detikPerjam;

const menit = Math.floor(sisaDetik / detikPerMenit);
const detik = sisaDetik % detikPerMenit;

return {
    hari: hari,
    jam: jam,
    menit: menit,
    detik: detik,
}
}
const inputDetik = Number(prompt("Masukkan jumlah detik: "));
const hasil = konversiDetik(inputDetik);

console.log(inputDetik + "detik sama deengan: ");
console.log(hasil.hari + "Hari," + hasil.jam + "Jam," + hasil.menit + "Menit," + hasil.detik + "Detik");