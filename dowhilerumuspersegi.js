const prompt = require('prompt-sync')({})
let statuslanjut = 'y'
do{
    let s = Number(prompt('sisi: '))
    let luas = s * s
    let keliling = 4 * s
    console.log(`
        luas : ${luas} cm2
        keliling : ${keliling} cm`)
        statuslanjut = prompt('diulang (y/n) ?')
} while (statuslanjut == 'y' || statuslanjut == 'y')