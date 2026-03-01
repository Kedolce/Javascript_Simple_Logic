// day 2

// coercion
/*
let a = 10;
let b = "10";
let c = 5;

console.log(a == b);
console.log(a === b);

console.log(a != b);
console.log(a !== b);

console.log(a > c);
console.log(a < c);
console.log(a >= 10);

console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean(" "));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(NaN));

let umur = 22;
let punyaKTP = true;

console.log(umur > 17 && punyaKTP);
console.log(umur < 17 || punyaKTP);
console.log(!(umur > 20));

let nilai = 75;
console.log(nilai >= 75 && nilai <= 100);
console.log(nilai < 60 || nilai > 90);*/

// IF ELSE IF ELSE
/*
let umur = 16;

if(umur <= 0){
    console.log("invalid");
}
else if(umur > 0 && umur < 13){
    console.log("anak anak");
}
else if(umur >= 13 && umur < 18){
    console.log("remaja");
}
else if(umur >= 18){
    console.log("dewasa");
}

let nilaiUser = 82;

if (nilaiUser < 0){
    console.log ("invalid");
}
else if(nilaiUser < 60){
    console.log("tidak lulus");
}
else if(nilaiUser >= 60 && nilaiUser < 75){
    console.log("C");
}
else if(nilaiUser >= 75 && nilaiUser < 85){
    console.log("B");
}
else if(nilaiUser >= 85 && nilaiUser <= 100){
    console.log("A");
}
else{
    console.log("mana ada nilai lebih dari 100");
}

let a = 10;

if(a < 0){
    console.log("angka tidak boleh negatif");
}
else if(a % 2 === 0){
    console.log ("genap");
}
else{
    console.log("ganjil");
}*/


/*
let username = "admin";
let password = "12345";
let isBlocked = false;

if(isBlocked === true){
    console.log ("akun diblokir");
}
else if(username === "" || password === ""){
    console.log("semua wajib diisi");
}
else if(username !== "admin" || password !== "12345"){
    console.log("login gagal");
    }
else{
    console.log("berhasil login");
}


let totalBelanja = 120000;
let member = true;
let punyaVoucher = false;
let persenDiskon = 0;
let totalBayar = 0;

if(totalBelanja < 0){
    console.log("Nominal tidak valid");
}
else {
    if (totalBelanja >= 100000) {
        if (member === true) {
            persenDiskon = 0.2;
        } else {
            persenDiskon = 0.1;
        }
    }

    if (punyaVoucher) {
        persenDiskon += 0.05;
    }

    if (persenDiskon > 0) {
        totalBayar = totalBelanja - (totalBelanja * persenDiskon);
        console.log(`Anda mendapat diskon sebesar ${persenDiskon * 100}%`);
        console.log(`Anda hanya harus membayar ${totalBayar}`);
    } else {
        console.log(`Anda tidak mendapat diskon`);
        console.log(`Anda membayar ${totalBelanja}`);
    }
}*/
/*
function hitungTotal (totalBelanja, member, punyaVoucher){
    if(totalBelanja < 0) return "Nominal tidak valid";

    let persenDiskon = 0;

    if(totalBelanja <  100000) return "Tidak ada diskon kecuali anda punya voucher.";
    if(totalBelanja >= 100000){
        persenDiskon += member ? 0.2 : 0.1; //Ternary Operator
    }
    if(punyaVoucher){persenDiskon += 0.05;}
    if(persenDiskon === 0){return `Anda tidak mendapatkan diskon. Total bayar : ${totalBelanja}`;}
    let totalBayar = totalBelanja - (totalBelanja * persenDiskon);

    return `Diskon ${persenDiskon * 100}%. Total Bayar : ${totalBayar}.`;
}*/
/*
function prosesTransaksi(username, password, totalBelanja, member, punyaVoucher){

    if(!username || !password) return "semua field login wajib diisi";
    if (username !== "admin" || password !== "12345") return "Login gagal";

        if(totalBelanja < 0) return "Nominal tidak valid";

        let diskon = 0;

        if(totalBelanja >= 100000){
            diskon += member ? 0.2 : 0.1;//Ternary Operator
        }
        if(punyaVoucher){
            diskon += 0.05;
        }
        let totalBelanja = totalBelanja - (totalBelanja * diskon);

        return `Anda mendapat diskon ${diskon * 100}%. Total bayar : ${totalBelanja}.`;
    }*/


// closure
/*
function luar() {
    let x = 10;

    function dalam() {
        console.log(x);
    }

    dalam();
}

function makeCounter() {
    let count = 0; // variabel di "rak luar"
    return function() { // closure
        count++;
        return count;
    };
}

let counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
*/