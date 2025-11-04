
var nama = "Farel";
let umur = 20;
const negara = "Indonesia";

console.log("=== Akses Variabel Global di Dalam Fungsi ===");
function tampilData() {
  console.log("Nama:", nama);     // Akses var global
  console.log("Umur:", umur);     // Akses let global
  console.log("Negara:", negara); // Akses const global
}
tampilData();



console.log("\n=== Uji Coba Hoisting ===");
console.log(a); // undefined (var di-hoist, tapi belum diinisialisasi)
// console.log(b); //  Error (ReferenceError)
// console.log(c); //  Error (ReferenceError)

var a = 10;
let b = 20;
const c = 30;

console.log(a, b, c);


// Fungsi Closure (Menyimpan dan Menambah Saldo)
console.log("\n=== Contoh Closure: Menyimpan Saldo ===");
function buatAkunSaldo() {
  let saldo = 0; // Variabel privat dalam closure

  return {
    lihatSaldo: function() {
      console.log("Saldo saat ini:", saldo);
    },
    tambahSaldo: function(jumlah) {
      if (jumlah > 0) {
        saldo += jumlah;
        console.log(`Saldo bertambah Rp${jumlah}. Total: Rp${saldo}`);
      } else {
        console.log("Jumlah harus lebih dari 0!");
      }
    }
  };
}

// Membuat akun baru
const akunSaya = buatAkunSaldo();
akunSaya.lihatSaldo();    // Saldo saat ini: 0
akunSaya.tambahSaldo(5000); // Saldo bertambah Rp5000. Total: Rp5000
akunSaya.tambahSaldo(2000); // Saldo bertambah Rp2000. Total: Rp7000
akunSaya.lihatSaldo();    // Saldo saat ini: 7000
