// Latihan A
function sayHai() {
  console.log(`Hai Eka!`);
}


// Latihan B
function kaliDua(number) {
  return number * 2;
}

console.log(kaliDua(5));

// Latihan C
function hitungDiscount(harga, discount) {
  const jumlahDiscount = (harga * discount) / 100;
  const afterDiscount = harga - jumlahDiscount
  return afterDiscount;
}

console.log(hitungDiscount(10000, 20));
