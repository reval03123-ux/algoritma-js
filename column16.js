const prompt = require("prompt-sync")();

let angka = Number(prompt("masukkan angka: "));

if (angka > 0) {
    console.log("angka positif");
} else if (angka < 0) {
    console.log("angka negatif");
} else if (angka === 0) {
    console.log("angka nol");
}
else {
    console.log("input tidak valid");
}