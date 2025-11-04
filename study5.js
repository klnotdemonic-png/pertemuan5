
function pencatatanPengeluaran(pengeluaranAwal = 0) {
  let total = pengeluaranAwal;

  return function(tambahPengeluaran = 0) {
    total += tambahPengeluaran;
    console.log(`Total pengeluaran saat ini: Rp${total}`);
    return total;
  };
}
pencatatanPengeluaran(10000)(5000); // Total pengeluaran saat ini: Rp15000
pencatatanPengeluaran(2000)(3000);  // Total pengeluaran saat ini: Rp5000
