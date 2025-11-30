// Latihan 1
const testMurid = (nilai) => {
  const grade =
    nilai >= 90
      ? "Nilai A"
      : nilai >= 80
        ? "Nilai B"
        : nilai >= 70
          ? "Nilai C"
          : "Nilai D";

  return grade;
};

console.log(testMurid(20));

// Latihan 2
const ageCheck = (age) => {
  const checkAge =
    age >= 21
      ? "Boleh Masuk"
      : age < 21
        ? "Gaboleh! Titit Masih Kecil!"
        : "Input Umur?";
  return checkAge
};

console.log(ageCheck(20));


// Latihan 3
const checkModulus = (angka) => {
  const check = angka % 2 === 0 ? "Genap" : angka % 2 !== 0 ? "Ganjil" : "Input number?";

  return check
}

console.log(checkModulus(20));
