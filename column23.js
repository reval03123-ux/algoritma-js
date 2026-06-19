const prompt = require("prompt-sync")();

let angka = Number(prompt("masukkan angka: "));

if (angka % 4 === 0) {
    console.log("angka tersebut adalah kelipatan 4");
}
else {
    console.log("angka tersebut bukan kelipatan 4");
}