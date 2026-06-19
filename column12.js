const prompt = require('prompt-sync')();

let hurufVokal = ['a', 'i', 'u', 'e', 'o'];
let huruf = prompt("Masukkan huruf: ").toLowerCase();
if (hurufVokal.includes(huruf)) {
    console.log(`Huruf ${huruf} adalah huruf vokal.`);
} else {
    console.log(`Huruf ${huruf} adalah huruf konsonan.`);
}   