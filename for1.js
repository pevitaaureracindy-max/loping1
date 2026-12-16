const prompt = require('prompt-sync')({sigint: true});
let nilaiawal = Number(prompt('masukan nilai awal:'));
let nilaiakhir = Number(prompt('masukan nilai akhir:'));
let teks = ''
for (let i = nilaiawal; i >= nilaiakhir; i--){
    teks += i + ''
}
console.log(teks)