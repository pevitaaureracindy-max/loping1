let teks = ''
let jumlah = 0 
for (let i = 5; i >= 1; i--){
    teks += i
    teks += i == 1? ' = ' : ' + '
    jumlah += i
}
console.log(teks + jumlah)