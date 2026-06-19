const prompt = require("prompt-sync")();

let nama = prompt("masukkan nama karyawan: ");
let jamKerja = Number(prompt("masukkan jam kerja: "));
let golongan = prompt("Golongan A/B/C/D: ").toUpperCase();
let gaji;
const upahLembur = 3000;
let jamLembur = 0;
const golonganA = 4000;
const golonganB = 5000;
const golonganC = 6000;
const golonganD = 7500;

if (jamKerja > 48) {
    jamLembur = jamKerja - 48;
    switch (golongan) {
        case "A":
            gaji = (48 * golonganA) + (jamLembur * upahLembur);
            break;
        case "B":
            gaji = (48 * golonganB) + (jamLembur * upahLembur);
            break;
        case "C":
            gaji = (48 * golonganC) + (jamLembur * upahLembur);
            break;
        case "D":
            gaji = (48 * golonganD) + (jamLembur * upahLembur);
            break;
        default:
            console.log("Golongan tidak valid");
    }
} else if (jamKerja <= 48) {
    switch (golongan) {
        case "A":
            gaji = (jamKerja * golonganA);
            break;
        case "B":
            gaji = (jamKerja * golonganB);
            break;
        case "C":
            gaji = (jamKerja * golonganC);
            break;
        case "D":
            gaji = (jamKerja * golonganD);
            break;
        default:
            console.log("Golongan tidak valid");
    }
}
console.log(`Nama Karyawan\t\t: ${nama}`);
console.log(`Jumlah Jam Kerja\t: ${jamKerja} jam`);
console.log(`Golongan\t\t: ${golongan}`);
console.log(`Gaji yang diterima adalah Rp ${gaji}`);