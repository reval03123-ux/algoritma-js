const prompt = require('prompt-sync')();

let x = parseInt(prompt("masukkan x: "));
let y = parseInt(prompt("masukkan y: "));
let z = parseInt(prompt("masukkan z: "));

console.log("\nSebelum ditukar: x =" + x +", y =" + y + ", z =" + z );
let temp = x;
x = y;
y = z;
z = temp;
console.log("Setelah ditukar: x =" + x + ", y =" + y + ", z =" + z);