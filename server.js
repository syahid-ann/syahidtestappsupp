const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 3000;

app.use(express.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root", 
  password: "",
  database: "db_karyawan",
});

db.connect((err) => {
  if (err) throw err;
  console.log("OK Terhubung ke database MySQL!");
});


app.get("/karyawan", (req, res) => {
  const sql = "SELECT * FROM karyawan";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.post("/karyawan", (req, res) => {
  const { nama, jabatan, gaji } = req.body;
  const sql = "INSERT INTO karyawan (nama, jabatan, gaji) VALUES (?, ?, ?)";
  db.query(sql, [nama, jabatan, gaji], (err, result) => {
    if (err) throw err;
    res.json({ message: "Karyawan berhasil ditambahkan!", id: result.insertId });
  });
});


app.put("/karyawan/:id", (req, res) => {
  const { id } = req.params;
  const { nama, jabatan, gaji } = req.body;
  const sql = "UPDATE karyawan SET nama=?, jabatan=?, gaji=? WHERE id=?";
  db.query(sql, [nama, jabatan, gaji, id], (err) => {
    if (err) throw err;
    res.json({ message: "Data karyawan berhasil diupdate!" });
  });
});


app.delete("/karyawan/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM karyawan WHERE id=?";
  db.query(sql, [id], (err) => {
    if (err) throw err;
    res.json({ message: "Karyawan berhasil dihapus!" });
  });
});


app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
