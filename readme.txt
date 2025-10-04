Untuk menjalankan aplikasi ini

1. membuka vs code dan pilih folder yang berisi file ini
2. buka xampp dan aktifkan service apache dan mysql
3. buka terminal di vs code
4. kemudian ketikan node servise.js
5. pastikan ada hasil

	Server berjalan di http://localhost:3000
	OK Terhubung ke database MySQL!

6. kemudian bisa test dari postman
untuk tes POST
- url http://localhost:3000/karyawan
- pilih body -> raw -> pilih JSON
- kemudian isi 

{
  "nama": "Budi",
  "jabatan": "Admin",
  "gaji": 5000000
}

-pastikan result pass
