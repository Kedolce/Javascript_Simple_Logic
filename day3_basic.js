// day 3

// Looping
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

let total = 0;
let a = 1;
while (a <= 5) {
  total += a;
  a++;
}
console.log(`Total 1-5: ${total}`);

let b = 10;
do {
  console.log(b);
  b--;
} while (b >= 1);


// Array
let angka = [1, 2, 3, 4, 5];
let buah = ["apel", "pisang", "mangga"];

// Push
angka.push(6);
console.log(angka);

// Pop
angka.pop();
console.log(angka);

// Length
console.log(angka.length);

// Array
let warna = ["merah", "biru", "hijau"];

warna.push("kuning");
console.log(warna);

warna.pop();
console.log(warna);

console.log(warna[0]);
console.log(warna[2]);

console.log(warna.length);


// Function
function haloNama(nama){
    return `Halo ${nama}`;
}
console.log(haloNama("kadek"));

function perkalian(a, b){
    return a * b;
}
console.log(perkalian(2, 4));

function luasSegitiga(alas, tinggi){
    return alas * tinggi;
}
console.log(`Luas Segitiga : `, luasSegitiga(4, 6));

function cekBilangan(n){
    if(n % 2 === 0){
        return "genap";
    }
    else{
        return "ganjil";
    }
}
console.log(cekBilangan(3));

// Quest 1
let Buah = ["apel", "pisang", "mangga", "jeruk", "kiwi"];

for (let i = 0; i < Buah.length; i++) {
    console.log(Buah[i]);
}

let j = 0;
while (j < Buah.length) {
    console.log(Buah[j]);
    j++;
}

// Quest 2
function tampilkanArray(arr){
    for(let i = 0; i < arr.length; i++){
        console.log(arr[i]);
    }
}
tampilkanArray([1,2,3]);

function jumlahArray(arr){
    let total = 0;
    let i = 0;
    while(i < arr.length){
        total += arr[i];
        i++;
    }
    return total;
}
console.log(jumlahArray([1,2,3]));

// Quest 3
let arrayAngka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
function tampilkanGenap(arr){
    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 === 0){
            console.log(arr[i]);
        }
    }
}
tampilkanGenap(arrayAngka);