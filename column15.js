const prompt = require('prompt-sync')();

let tahun = parseInt(prompt("Masukkan tahun: "));

if (isNaN(tahun) || tahun < 0) {
    console.log("Input tahun tidak valid .");
}

else if ((tahun % 4 === 0 && tahun % 100 !== 0) || (tahun % 400 === 0)) {
    console.log(`Tahun ${tahun} adalah tahun kabisat.`);
} 

else {
    console.log(`Tahun ${tahun} bukanlah tahun kabisat.`);
}