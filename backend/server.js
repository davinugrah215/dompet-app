const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// KONEKSI DB
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'dompet_db' 
});

db.connect(err => {
    if (err) console.error("DATABASE GAGAL KONEK: ", err.message);
    else console.log("DATABASE TERHUBUNG ✅");
});

// AMBIL DATA
app.get('/api/transaksi', (req, res) => {
    db.query("SELECT * FROM transaksi", (err, hasil) => {
        if (err) return res.status(500).send(err.message);
        res.json(hasil);
    });
});

// SIMPAN DATA (Perhatikan Logika Ini)
app.post('/api/transaksi', (req, res) => {
    console.log("--> Ada data masuk:", req.body); // PESAN INI HARUSNYA MUNCUL DI TERMINAL

    const { keterangan, nominal, tipe } = req.body;
    const sql = "INSERT INTO transaksi (keterangan, nominal, tipe) VALUES (?, ?, ?)";

    db.query(sql, [keterangan, nominal, tipe], (err, hasil) => {
        if (err) {
            console.error("!! ERROR DATABASE:", err.message);
            return res.status(500).json({ error: err.message });
        }
        console.log("--> Data tersimpan ke MySQL! ✅");
        res.json({ pesan: "Berhasil!" });
    });
});

app.listen(3000, () => console.log("SERVER JALAN DI PORT 3000 🚀"));