const readline = require("readline/promises");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function hesaplama(){
    let devamEt = true;
    while(devamEt){
        console.log("İşlemi Yapacağınız Sayıları Giriniz");
        let birinciSayi = await rl.question("1. Sayı= ");
        let ikinciSayi = await rl.question("2. Sayı= ");
        const islem = await rl.question("Yapmak İstediğiniz İşlem? (+ - * /) =");
        const bosluk = "-----------------------------------";

        const sayi1 = Number(birinciSayi);
        const sayi2 = Number(ikinciSayi);
        
        let sonuc;

        switch(islem){
            case "+":
                sonuc = sayi1 + sayi2;
                break;
            case "-":
                sonuc = sayi1 - sayi2;
                break;
            case "*":
                sonuc = sayi1 * sayi2;
                break;
            case "/":
                sonuc = sayi1 / sayi2;
                break;
        }
        console.log(`İşlem Sonucunuz: ${sonuc}`);
        console.log(bosluk);
}};

hesaplama();