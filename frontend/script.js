// 1. Hubungkan ke elemen HTML
const form = document.getElementById('form-dompet');
const tabel = document.getElementById('isi-tabel');
const teksSaldo = document.getElementById('total-saldo');

// 2. Fungsi untuk mengambil data dari Backend
async function ambilData() {
    // Alamat backend kamu
    let respon = await fetch('http://localhost:3000/api/transaksi');
    let hasil = await respon.json();

    tampilkanKeLayar(hasil);
}

// 3. Fungsi untuk menghitung dan menampilkan ke tabel
function tampilkanKeLayar(daftarData) {
    tabel.innerHTML = ""; // Bersihkan tabel dulu
    let hitungSaldo = 0;

    daftarData.forEach(function(item) {
        // Hitung Saldo
        let nominal = parseInt(item.nominal);
        if (item.tipe === 'masuk') {
            hitungSaldo = hitungSaldo + nominal;
        } else {
            hitungSaldo = hitungSaldo - nominal;
        }

        // Tentukan warna & simbol
        let warnaKls = (item.tipe === 'masuk') ? 'hijau' : 'merah';
        let simbol = (item.tipe === 'masuk') ? '+' : '-';

        // Masukkan ke baris tabel
        tabel.innerHTML += `
            <tr>
                <td>${item.keterangan}</td>
                <td class="${warnaKls}">${simbol} ${nominal.toLocaleString('id-ID')}</td>
                <td>${item.tipe}</td>
            </tr>
        `;
    });

    // Update angka saldo di kotak hijau
    teksSaldo.innerText = "Rp " + hitungSaldo.toLocaleString('id-ID');
}

// 4. Fungsi saat tombol catat diklik
form.addEventListener('submit', async function(event) {
    event.preventDefault(); // Stop reload halaman

    let dataBaru = {
        keterangan: document.getElementById('ket').value,
        nominal: document.getElementById('nom').value,
        tipe: document.getElementById('tipe').value
    };

    // Kirim ke backend
    await fetch('http://localhost:3000/api/transaksi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataBaru)
    });

    form.reset(); // Kosongkan input
    ambilData();  // Refresh tampilan
});

// Jalankan fungsi saat web dibuka
ambilData();