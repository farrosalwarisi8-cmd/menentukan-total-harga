function total_belanja(hargaBarang, jumlahPembelian, ongkir) {
    const total = hargaBarang * jumlahPembelian + ongkir;
    return `total harga: ${total}`
}

console.log(total_belanja(200000, 3, 4000))


function total_kulak(harga_jual, jumlah_stock, ongkir) {
    const total = harga_jual * jumlah_stock + ongkir;
    return total
}

let total_semuanya = total_kulak(2000, 10, 20000)
console.log(total_semuanya)