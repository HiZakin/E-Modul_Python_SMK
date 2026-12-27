// Data Materi E-Modul Interaktif Dasar Pemrograman Python (6 Bab, 30 Sub-Materi, 30 Lab Mini, Proyek Kasir PjBL, 39 Glosarium)
window.EMODUL_DATA = {
  "meta": {
    "judul": "E-Modul Interaktif Dasar Pemrograman Python",
    "subjudul": "Berbasis Project Based Learning (PjBL) untuk Siswa SMK",
    "sekolah": "SMK Negeri 4 Malang",
    "versi": "2.0 (Sesuai Proposal Skripsi PPKI UM 2026)",
    "googleFormUrl": "https://forms.gle/isi-tautan-angket-kepraktisan-anda"
  },
  "babList": [
    {
      "id": 1,
      "kode": "BAB 1",
      "judul": "Pengenalan Python, Algoritma, Flowchart, & Fungsi print()",
      "subjudul": "Memahami berpikir komputasional, algoritma, pseudocode, simbol flowchart standar ISO, cara kerja interpreter Python, hingga variasi fungsi print() ala Cisco Networking Academy.",
      "durasi": "1.5 JP (5 Sub-Materi + 5 Lab Mini)",
      "sumberReferensi": [
        "Cisco Networking Academy — Python Essentials 1 (Module 1 & Module 2.1)",
        "Buku Informatika SMK/MAK Kelas X — Kemendikbudristek",
        "Python 3 Official Tutorial — docs.python.org/3/tutorial/",
        "W3Schools Python Tutorial — Python Syntax, Comments & Output"
      ],
      "pjblTahap1": "Ketika kamu menyalakan komputer lab TKJ, mesin ATM, atau aplikasi kasir minimarket, layar langsung menampilkan sambutan, identitas toko, dan baris struk yang rapi. Bagaimana cara menyusun urutan instruksi (algoritma) agar komputer menampilkan teks, kolom tabulasi, dan format informasi secara presisi menggunakan Python?",
      "pjblTahap2": "Mempelajari 5 sub-materi fondasi Python sambil mempraktikkan langsung 5 Lab Mini interaktif (gaya Cisco NetAcad) pada setiap sub-materi, mulai dari urutan algoritma, fungsi print(), argumen sep & end, karakter escape, hingga perbaikan error sintaks.",
      "pjblTahap3": "Langkah Belajar: (1) Sub 1.1–1.2 Algoritma, Flowchart & Interpreter Python + Lab, (2) Sub 1.3–1.5 Variasi print(), sep/end, Escape & Komentar + Lab, (3) Evaluasi Penyelesaian Bab 1 di bagian bawah.",
      "subMateri": [
        {
          "kodeSub": "1.1",
          "judulSub": "Berpikir Komputasional, Algoritma, & Pseudocode",
          "sumberBadge": "Kemendikbudristek & Cisco NetAcad 1.1",
          "kontenHTML": "\n            <p>Sebelum menulis kode program, seorang teknisi jaringan (TKJ) maupun <em>programmer</em> wajib melatih cara <strong>Berpikir Komputasional (<em>Computational Thinking</em>)</strong>, yaitu cara memecahkan masalah kompleks secara runtut agar dapat dijalankan oleh manusia maupun komputer.</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>4 Pilar Computational Thinking</th><th>Pengertian Sederhana</th><th>Contoh pada Program Kasir Toko</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>1. Dekomposisi (<em>Decomposition</em>)</strong></td>\n                  <td>Memecah masalah besar menjadi bagian-bagian kecil yang mudah dikerjakan.</td>\n                  <td>Memecah program kasir menjadi 4 tahap: (1) Input barang, (2) Hitung total, (3) Cek diskon, (4) Cetak struk.</td>\n                </tr>\n                <tr>\n                  <td><strong>2. Pengenalan Pola (<em>Pattern Recognition</em>)</strong></td>\n                  <td>Mencari kesamaan pola yang berulang pada masalah.</td>\n                  <td>Setiap barang selalu dihitung dengan pola rumus yang sama: <code>harga_satuan × jumlah_beli</code>.</td>\n                </tr>\n                <tr>\n                  <td><strong>3. Abstraksi (<em>Abstraction</em>)</strong></td>\n                  <td>Fokus pada data yang penting saja dan mengabaikan detail yang tidak relevan.</td>\n                  <td>Kasir hanya butuh <em>nama barang, harga, dan jumlah</em> (warna baju pembeli tidak perlu dicatat).</td>\n                </tr>\n                <tr>\n                  <td><strong>4. Algoritma (<em>Algorithm</em>)</strong></td>\n                  <td>Menyusun langkah-langkah penyelesaian secara logis, jelas, dan berurutan dari awal sampai selesai.</td>\n                  <td>Urutan instruksi langkah demi langkah dari membaca harga hingga menampilkan uang kembalian.</td>\n                </tr>\n              </tbody>\n            </table>\n\n            <p style=\"margin-top:10px;\">Dalam dunia pemrograman, sebuah <strong>Algoritma</strong> biasanya ditulis terlebih dahulu dalam dua bentuk sebelum diubah menjadi kode Python:</p>\n            <div class=\"grid-2\" style=\"margin:10px 0;\">\n              <div class=\"pjbl-box green\" style=\"margin:0;\">\n                <h4>📝 1. Kalimat Deskriptif (Bahasa Manusia)</h4>\n                <ol style=\"margin-left:18px; font-size:13px;\">\n                  <li>Mulai program pemeriksaan jaringan.</li>\n                  <li>Nyalakan perangkat Router dan Switch Lab.</li>\n                  <li>Periksa lampu indikator kabel LAN.</li>\n                  <li>Tampilkan pesan <em>\"Jaringan Siap\"</em> ke layar.</li>\n                </ol>\n              </div>\n              <div class=\"pjbl-box purple\" style=\"margin:0;\">\n                <h4>💻 2. Pseudocode (Kode Semu Terstruktur)</h4>\n                <pre class=\"code-sample\" style=\"margin:6px 0 0; font-size:12px;\">PROGRAM Cek_Jaringan\nMULAI\n    TAMPILKAN \"Langkah 1: Cek Kabel\"\n    TAMPILKAN \"Langkah 2: Cek IP\"\n    TAMPILKAN \"Jaringan Siap\"\nSELESAI</pre>\n              </div>\n            </div>\n            <p>Komputer bekerja secara <strong>sekuensial (berurutan dari baris paling atas ke baris paling bawah)</strong>. Baris ke-1 akan dijalankan lebih dulu, disusul baris ke-2, baris ke-3, dan seterusnya.</p>\n          ",
          "labMini": {
            "id": "lab_1_1",
            "kodeLab": "LAB 1.1",
            "judul": "Menjalankan Urutan Langkah Algoritma Sekuensial",
            "estimasi": "3 Menit",
            "skenario": "Komputer mengeksekusi kode dari baris atas ke bawah. Lengkapilah baris ke-3 pada editor di bawah ini menggunakan perintah <code>print(\"Langkah 3: Jaringan Siap\")</code> agar urutan 3 langkah algoritma tampil lengkap di layar!",
            "petunjuk": "Tambahkan baris: print(\"Langkah 3: Jaringan Siap\") tepat di bawah Langkah 2. Pastikan huruf print kecil semua dan teks diapit tanda petik dua.",
            "starterCode": "print(\"Langkah 1: Nyalakan Router\")\nprint(\"Langkah 2: Pasang Kabel LAN\")\n# Lengkapi baris ke-3 di bawah ini untuk menampilkan: Langkah 3: Jaringan Siap\n",
            "solusiCode": "print(\"Langkah 1: Nyalakan Router\")\nprint(\"Langkah 2: Pasang Kabel LAN\")\nprint(\"Langkah 3: Jaringan Siap\")",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Mencetak 3 urutan langkah algoritma dengan lengkap",
                "input": "",
                "expected": "Langkah 1: Nyalakan Router\nLangkah 2: Pasang Kabel LAN\nLangkah 3: Jaringan Siap",
                "requiredTokens": [
                  "langkah 1",
                  "langkah 2",
                  "langkah 3",
                  "jaringan siap"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "1.2",
          "judulSub": "Diagram Alir (Flowchart ISO) & Mengenal Interpreter Python",
          "sumberBadge": "Cisco NetAcad 1.1 & Standar Flowchart ISO",
          "kontenHTML": "\n            <p>Menurut kurikulum <strong>Cisco Networking Academy (Python Essentials 1)</strong>, komputer hanya mengerti bahasa mesin (angka biner <code>0</code> dan <code>1</code>). Agar kode manusia bisa dijalankan oleh komputer, terdapat dua jenis penerjemah bahasa pemrograman:</p>\n            <ul style=\"margin-left:20px; font-size:13.5px; margin-bottom:12px;\">\n              <li><strong>Compilation (Kompilasi — contoh: C, C++, Go):</strong> Seluruh kode sumber diterjemahkan sekaligus menjadi berkas <code>.exe</code> sebelum dijalankan.</li>\n              <li><strong>Interpretation (Interpretasi — contoh: Python, JavaScript):</strong> Kode sumber dibaca dan dijalankan <strong>baris demi baris secara langsung</strong> oleh program penerjemah bernama <strong>Interpreter</strong>. Jika ada kesalahan di baris ke-4, baris ke-1 sampai ke-3 tetap tampil lalu Python memberi tahu letak kesalahannya di baris ke-4!</li>\n            </ul>\n\n            <div class=\"pjbl-box\" style=\"margin:10px 0;\">\n              <h4>🐍 Tahukah Kamu? Sejarah Singkat Python (Cisco NetAcad)</h4>\n              <p style=\"font-size:13px;\">\n                Bahasa <strong>Python</strong> diciptakan oleh <strong>Guido van Rossum</strong> di Belanda dan dirilis pertama kali pada tahun <strong>1991</strong>. Nama Python bukan berasal dari ular piton, melainkan dari acara komedi televisi BBC favoritnya yang berjudul <em>\"Monty Python's Flying Circus\"</em>! Di bidang TKJ, Python dipakai luas untuk <strong>otomasi jaringan (Cisco DevNet/Netmiko), administrasi server Linux, keamanan siber, web, hingga kecerdasan buatan (AI)</strong>.\n              </p>\n            </div>\n\n            <p style=\"margin-top:10px;\">Untuk merancang alur program secara visual, kita menggunakan <strong>Flowchart (Diagram Alir)</strong> dengan 6 simbol standar berikut:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Simbol</th><th>Nama Simbol</th><th>Fungsi Utama</th><th>Padanan di Python</th></tr>\n              </thead>\n              <tbody>\n                <tr><td><strong>⬭ Oval / Kapsul</strong></td><td><strong>Terminator</strong></td><td>Titik awal (<em>Start</em>) dan akhir (<em>End</em>) program.</td><td>Awal &amp; akhir file <code>.py</code></td></tr>\n                <tr><td><strong>▭ Persegi Enam</strong></td><td><strong>Preparation</strong></td><td>Pemberian nilai awal variabel / konstanta.</td><td><code>diskon = 0</code></td></tr>\n                <tr><td><strong>▱ Jajar Genjang</strong></td><td><strong>Input / Output</strong></td><td>Membaca masukan atau mencetak hasil ke layar.</td><td><code>input()</code> &amp; <code>print()</code></td></tr>\n                <tr><td><strong>▭ Persegi Panjang</strong></td><td><strong>Process</strong></td><td>Proses perhitungan rumus matematika.</td><td><code>total = harga * jml</code></td></tr>\n                <tr><td><strong>◇ Belah Ketupat</strong></td><td><strong>Decision</strong></td><td>Percabangan syarat kondisi (Ya/True atau Tidak/False).</td><td><code>if</code>, <code>elif</code>, <code>else</code>, <code>while</code></td></tr>\n                <tr><td><strong>➔ Anak Panah</strong></td><td><strong>Flowline</strong></td><td>Menunjukkan arah aliran eksekusi dari satu simbol ke simbol lain.</td><td>Urutan baris kode</td></tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_1_2",
            "kodeLab": "LAB 1.2",
            "judul": "Menampilkan Profil Python & Sekolah di Terminal",
            "estimasi": "3 Menit",
            "skenario": "Gunakan dua baris perintah <code>print()</code> untuk menampilkan tulisan <code>Bahasa: Python 3</code> pada baris pertama, dan <code>Sekolah: SMKN 4 Malang</code> pada baris kedua!",
            "petunjuk": "Baris pertama sudah tertulis. Tambahkan baris kedua: print(\"Sekolah: SMKN 4 Malang\")",
            "starterCode": "print(\"Bahasa: Python 3\")\n# Tambahkan perintah print() kedua untuk menampilkan: Sekolah: SMKN 4 Malang\n",
            "solusiCode": "print(\"Bahasa: Python 3\")\nprint(\"Sekolah: SMKN 4 Malang\")",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menampilkan profil Bahasa Python 3 dan SMKN 4 Malang",
                "input": "",
                "expected": "Bahasa: Python 3\nSekolah: SMKN 4 Malang",
                "requiredTokens": [
                  "python 3",
                  "smkn 4 malang"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "1.3",
          "judulSub": "Anatomi Fungsi print(), Teks vs Angka, & Multi-Argumen Koma (,)",
          "sumberBadge": "Cisco NetAcad 2.1 & W3Schools Output",
          "kontenHTML": "\n            <p>Di Python, <code>print()</code> adalah <strong>fungsi bawaan (<em>built-in function</em>)</strong>. Setiap pemanggilan fungsi selalu diikuti oleh sepasang tanda kurung bulat <code>( ... )</code>. Nilai yang kita masukkan di dalam kurung disebut <strong>argumen</strong>.</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Kaidah Penting <code>print()</code></th><th>Contoh BENAR ✅</th><th>Contoh SALAH ❌</th><th>Mengapa?</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>Case-Sensitive (Huruf Kecil)</strong></td>\n                  <td><code>print(\"Aktif\")</code></td>\n                  <td><code>Print(\"Aktif\")</code></td>\n                  <td>Python membedakan huruf besar dan kecil. <code>Print</code> akan memicu <code>NameError</code>.</td>\n                </tr>\n                <tr>\n                  <td><strong>Petik Dua <code>\"...\"</code> atau Petik Satu <code>'...'</code></strong></td>\n                  <td><code>print(\"Router\")</code><br><code>print('Switch')</code></td>\n                  <td><code>print(\"Router')</code></td>\n                  <td>Petik pembuka dan penutup harus sejenis. Boleh memakai petik dua di luar jika di dalam teks ada petik satu: <code>print(\"Jum'at\")</code>.</td>\n                </tr>\n                <tr>\n                  <td><strong>Baris Kosong</strong></td>\n                  <td><code>print()</code></td>\n                  <td><code>print</code></td>\n                  <td>Menulis <code>print()</code> tanpa isi akan menghasilkan 1 baris kosong (pindah baris).</td>\n                </tr>\n                <tr>\n                  <td><strong>Multi-Argumen dengan Koma (<code>,</code>)</strong></td>\n                  <td><code>print(\"Harga:\", 50000, \"Rupiah\")</code></td>\n                  <td><code>print(\"Harga:\" 50000)</code></td>\n                  <td>Tanda koma memisahkan beberapa data (teks dan angka sekaligus) dan otomatis menyisipkan <strong>1 spasi pemisah</strong>!</td>\n                </tr>\n              </tbody>\n            </table>\n            <pre class=\"code-sample\"># Contoh menggabungkan teks dan angka dalam satu print() menggunakan koma (,)\nprint(\"Nama Barang :\", \"Kabel UTP Cat6\")\nprint(\"Harga Meter :\", 6000, \"Rupiah\")\nprint(\"Jumlah Stok :\", 100, \"Meter\")</pre>\n          ",
          "labMini": {
            "id": "lab_1_3",
            "kodeLab": "LAB 1.3",
            "judul": "Menggabungkan Teks dan Angka di Dalam print() dengan Koma",
            "estimasi": "4 Menit",
            "skenario": "Gunakan satu perintah <code>print()</code> dengan tanda koma (<code>,</code>) untuk menampilkan teks <code>Harga Mouse:</code> diikuti angka <code>50000</code> sehingga di layar tercetak <code>Harga Mouse: 50000</code>.",
            "petunjuk": "Tulis: print(\"Harga Mouse:\", 50000)",
            "starterCode": "# Gunakan tanda koma (,) di dalam print untuk menggabungkan teks dan angka 50000\nprint(\"Harga Mouse:\", 50000)",
            "solusiCode": "print(\"Harga Mouse:\", 50000)",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Mencetak teks dan angka 50000 dengan print()",
                "input": "",
                "expected": "Harga Mouse: 50000",
                "requiredTokens": [
                  "harga mouse",
                  "50000"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "1.4",
          "judulSub": "Argumen Kata Kunci sep= & end= serta Karakter Escape (\\n dan \\t)",
          "sumberBadge": "Materi Khas Cisco NetAcad 2.1",
          "kontenHTML": "\n            <p>Pada modul resmi <strong>Cisco Networking Academy (Python Essentials 1 — Bagian 2.1.12)</strong>, fungsi <code>print()</code> memiliki fitur rahasia yang sangat ampuh untuk mengatur tampilan struk dan alamat jaringan, yaitu <strong>Karakter Escape (<code>\\</code>)</strong> serta <strong>Keyword Arguments (<code>sep=</code> dan <code>end=</code>)</strong>:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Fitur Khusus <code>print()</code></th><th>Contoh Kode Python</th><th>Hasil di Layar Terminal</th><th>Kegunaan Praktis</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong><code>\\n</code> (Newline / Baris Baru)</strong></td>\n                  <td><code>print(\"Baris 1\\nBaris 2\")</code></td>\n                  <td><code>Baris 1</code><br><code>Baris 2</code></td>\n                  <td>Memotong teks menjadi baris baru hanya dengan satu kali <code>print()</code>.</td>\n                </tr>\n                <tr>\n                  <td><strong><code>\\t</code> (Tabulasi Horizontal)</strong></td>\n                  <td><code>print(\"Mouse\\t50000\")</code></td>\n                  <td><code>Mouse   50000</code></td>\n                  <td>Merapikan posisi kolom nama barang dan harga pada struk kasir.</td>\n                </tr>\n                <tr>\n                  <td><strong><code>sep=\"...\"</code> (Separator / Pemisah)</strong></td>\n                  <td><code>print(192, 168, 1, 1, sep=\".\")</code></td>\n                  <td><code>192.168.1.1</code></td>\n                  <td>Mengubah pemisah antar-koma yang tadinya spasi menjadi tanda titik <code>.</code> atau tanda hubung <code>-</code>!</td>\n                </tr>\n                <tr>\n                  <td><strong><code>end=\"...\"</code> (Akhiran Baris)</strong></td>\n                  <td><code>print(\"SMKN 4\", end=\" \")</code><br><code>print(\"Malang\")</code></td>\n                  <td><code>SMKN 4 Malang</code></td>\n                  <td>Mencegah <code>print()</code> pindah ke baris baru sehingga <code>print()</code> berikutnya menyambung di kanan.</td>\n                </tr>\n              </tbody>\n            </table>\n\n            <pre class=\"code-sample\"># Contoh keren gaya Cisco NetAcad: mencetak IP Address dan Tanggal Transaksi Kasir\nprint(\"Alamat IP Router :\", end=\" \")\nprint(192, 168, 10, 1, sep=\".\")\n\nprint(\"Tanggal Struk    :\", end=\" \")\nprint(27, 10, 2026, sep=\"-\")</pre>\n          ",
          "labMini": {
            "id": "lab_1_4",
            "kodeLab": "LAB 1.4",
            "judul": "Lab Khas Cisco: Mencetak IP Address dengan Parameter sep=\".\"",
            "estimasi": "4 Menit",
            "skenario": "Lengkapilah parameter <code>sep=\".\"</code> pada perintah <code>print(192, 168, 10, 1, ...)</code> di bawah ini agar keempat angka tersebut tercetak menyatu menjadi alamat IP <code>192.168.10.1</code>!",
            "petunjuk": "Ubah sep=\"-\" pada kode di bawah menjadi sep=\".\" (tanda titik di dalam petik).",
            "starterCode": "# Ubah nilai sep agar keempat angka terpisah oleh tanda titik (.) menjadi 192.168.10.1\nprint(192, 168, 10, 1, sep=\".\")",
            "solusiCode": "print(192, 168, 10, 1, sep=\".\")",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menghasilkan format alamat IP 192.168.10.1 dengan sep",
                "input": "",
                "expected": "192.168.10.1",
                "strictMatch": true,
                "mustIncludeRegex": "sep\\s*="
              }
            ]
          }
        },
        {
          "kodeSub": "1.5",
          "judulSub": "Komentar (#) & Teknik Debugging Pesan Error Pemula",
          "sumberBadge": "Python Docs & Cisco NetAcad Debugging",
          "kontenHTML": "\n            <p>Seorang programmer yang baik selalu memberi catatan penjelas di dalam kodenya menggunakan <strong>tanda pagar (<code>#</code>)</strong> yang disebut <strong>Komentar (<em>Comment</em>)</strong>. Segala teks setelah tanda <code>#</code> hingga ujung baris akan diabaikan sepenuhnya oleh Python.</p>\n            <ul style=\"margin-left:20px; font-size:13.5px; margin-bottom:10px;\">\n              <li><strong>Fungsi Dokumentasi:</strong> Menjelaskan maksud rumus agar mudah dibaca oleh guru atau rekan satu tim proyek.</li>\n              <li><strong>Fungsi <em>Debugging</em> (Menonaktifkan Kode Sementara):</strong> Jika ada baris kode yang dicurigai bermasalah, kita bisa memberi tanda <code>#</code> di depannya agar baris tersebut tidak ikut dijalankan sementara waktu.</li>\n            </ul>\n\n            <div class=\"pjbl-box amber\">\n              <h4>🐞 Tiga Error Paling Sering Dialami Pemula di Bab 1:</h4>\n              <ol style=\"margin-left:18px; font-size:13px;\">\n                <li><strong><code>NameError: name 'Print' is not defined</code>:</strong> Huruf <code>P</code> tidak sengaja kapital. Perbaiki menjadi <code>print</code>.</li>\n                <li><strong><code>SyntaxError: EOL while scanning string literal</code>:</strong> Lupa menutup tanda petik di ujung teks, misal <code>print(\"Kasir Toko)</code>.</li>\n                <li><strong><code>SyntaxError: invalid syntax</code>:</strong> Lupa menulis tanda kurung tutup <code>)</code> atau lupa tanda koma <code>,</code> di antara dua argumen.</li>\n              </ol>\n            </div>\n          ",
          "labMini": {
            "id": "lab_1_5",
            "kodeLab": "LAB 1.5",
            "judul": "Lab Perbaikan Bug (Bug Fixing) & Komentar",
            "estimasi": "4 Menit",
            "skenario": "Pada kode di bawah ini terdapat kesalahan huruf besar <code>Print(...)</code> yang menyebabkan <code>NameError</code>. Perbaikilah menjadi huruf kecil <code>print(\"Sistem Kasir Aktif\")</code> dan biarkan baris komentar <code>#</code> tetap ada!",
            "petunjuk": "Ganti kata Print menjadi huruf kecil semua: print(\"Sistem Kasir Aktif\")",
            "starterCode": "# Program mengecek kesiapan mesin kasir\n# Perbaiki penulisan huruf P pada perintah di bawah ini agar tidak error!\nPrint(\"Sistem Kasir Aktif\")",
            "solusiCode": "# Program mengecek kesiapan mesin kasir\n# Perbaiki penulisan huruf P pada perintah di bawah ini agar tidak error!\nprint(\"Sistem Kasir Aktif\")",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Kode bebas error dan menampilkan Sistem Kasir Aktif",
                "input": "",
                "expected": "Sistem Kasir Aktif",
                "requiredTokens": [
                  "sistem kasir aktif"
                ]
              }
            ]
          }
        }
      ],
      "contohKode": "# Contoh Lengkap Bab 1: Header Struk & Konfigurasi Jaringan Lab\nprint(\"======================================\")\nprint(\"   KOPERASI & LAB TKJ SMKN 4 MALANG   \")\nprint(\"======================================\")\nprint(\"IP Server Kasir :\", end=\" \")\nprint(192, 168, 10, 1, sep=\".\")\nprint(\"Barang\t\t: Mouse Optik USB\")\nprint(\"Harga Satuan\t:\", 50000)\nprint(\"Status Sistem\t: Online & Siap\")",
      "rangkuman": "1) Berpikir Komputasional meliputi Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma. 2) Python adalah bahasa terinterpretasi (dijalankan baris demi baris dari atas ke bawah). 3) Fungsi print() wajib ditulis huruf kecil, teks diapit petik, dan multi-data dipisah koma (,). 4) Parameter sep= mengubah pemisah argumen, end= mengubah akhiran baris, sedangkan \\n dan \\t mengatur baris baru dan tabulasi. 5) Tanda pagar (#) digunakan untuk komentar."
    },
    {
      "id": 2,
      "kode": "BAB 2",
      "judul": "Variabel, Standar PEP 8, f-String, & Fungsi input()",
      "subjudul": "Menyimpan data di memori variabel, mematuhi aturan penamaan PEP 8 & kata kunci terlarang Python, memformat struk dengan f-String, mengolah teks, dan membaca input().",
      "durasi": "1.5 JP (5 Sub-Materi + 5 Lab Mini)",
      "sumberReferensi": [
        "Cisco Networking Academy — Python Essentials 1 (Module 2.4 & 2.6)",
        "Python Enhancement Proposal 8 (PEP 8) — Naming Conventions",
        "W3Schools Python Tutorial — Variables, User Input & Strings",
        "Buku Informatika SMK Kelas X — Kemendikbudristek"
      ],
      "pjblTahap1": "Saat petugas kasir melayani puluhan pembeli setiap hari, nama pembeli dan nama barang yang dibeli selalu berganti-ganti. Bagaimana program Python menyimpan data ke dalam wadah memori, menampilkannya dengan rapi menggunakan f-String, dan membaca ketikan pengguna dari keyboard?",
      "pjblTahap2": "Mempraktikkan pembuatan variabel sesuai standar industri PEP 8, memformat teks dengan f-String modern, menggandakan garis struk otomatis, serta membaca data dinamis melalui fungsi input() pada 5 Lab Mini.",
      "pjblTahap3": "Langkah Belajar: (1) Sub 2.1–2.2 Konsep Variabel & Aturan PEP 8 + Lab, (2) Sub 2.3–2.5 Reassignment, f-String, input(), & Operasi String + Lab, (3) Evaluasi Penyelesaian Bab 2.",
      "subMateri": [
        {
          "kodeSub": "2.1",
          "judulSub": "Konsep Variabel & Operator Penugasan (=) di Memori",
          "sumberBadge": "Cisco NetAcad 2.4 — Variables",
          "kontenHTML": "\n            <p>Menurut <strong>Cisco Networking Academy</strong>, sebuah <strong>Variabel</strong> adalah wadah atau kotak bernama di dalam memori komputer (RAM) yang digunakan untuk menyimpan suatu nilai data. Setiap variabel memiliki <strong>dua komponen utama</strong>: (1) <strong>Nama Variabel</strong> dan (2) <strong>Isi / Nilai Variabel</strong>.</p>\n            <p>Untuk memasukkan nilai ke dalam variabel, Python menggunakan simbol <strong>tanda sama dengan tunggal (<code>=</code>)</strong> yang disebut <em>Assignment Operator</em> (Operator Penugasan — dibaca: <em>\"diisi dengan\"</em>):</p>\n            <pre class=\"code-sample\"># variabel = nilai_yang_disimpan\nperangkat   = \"Router MikroTik\"\njumlah_port = 5\nlokasi_lab  = \"Lab Jaringan 1\"\n\n# Penting: Jangan gunakan tanda petik saat memanggil nama variabel!\nprint(\"Perangkat   :\", perangkat)\nprint(\"Jumlah Port :\", jumlah_port)\nprint(\"Lokasi      :\", lokasi_lab)</pre>\n            <div class=\"pjbl-box green\">\n              <h4>💡 Ingat Perbedaan <code>print(\"perangkat\")</code> vs <code>print(perangkat)</code>!</h4>\n              <p style=\"font-size:13px;\">\n                • <code>print(\"perangkat\")</code> ➔ Mencetak kata <code>perangkat</code> secara harfiah karena diapit tanda petik.<br>\n                • <code>print(perangkat)</code> ➔ Membuka kotak variabel dan mencetak isinya, yaitu <code>Router MikroTik</code>!\n              </p>\n            </div>\n          ",
          "labMini": {
            "id": "lab_2_1",
            "kodeLab": "LAB 2.1",
            "judul": "Membuat Variabel Perangkat Jaringan & Mencetak Isinya",
            "estimasi": "3 Menit",
            "skenario": "Buatlah variabel <code>perangkat = \"Switch\"</code> dan <code>port = 24</code>, lalu tampilkan isi keduanya menggunakan <code>print(perangkat, port)</code>!",
            "petunjuk": "Isi variabel port = 24 pada baris kedua, lalu jalankan.",
            "starterCode": "perangkat = \"Switch\"\nport = 24\n\n# Tampilkan isi variabel perangkat dan port\nprint(perangkat, port)",
            "solusiCode": "perangkat = \"Switch\"\nport = 24\nprint(perangkat, port)",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menampilkan isi variabel Switch dan 24",
                "input": "",
                "expected": "Switch 24",
                "requiredTokens": [
                  "switch",
                  "24"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "2.2",
          "judulSub": "Aturan Penamaan Variabel, Standar Snake Case (PEP 8), & Kata Kunci Terlarang",
          "sumberBadge": "Cisco NetAcad 2.4 & Standar PEP 8",
          "kontenHTML": "\n            <p>Kita bebas memberi nama variabel apa saja, asalkan mematuhi <strong>4 aturan wajib bahasa Python</strong> serta panduan gaya penulisan resmi Python (<strong>PEP 8</strong>):</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Aturan Penamaan</th><th>Contoh Valid ✅</th><th>Contoh Error ❌</th><th>Penjelasan</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>1. Tanpa Spasi (Gunakan <em>snake_case</em>)</strong></td>\n                  <td><code>harga_satuan</code><br><code>nama_pembeli</code></td>\n                  <td><code>harga satuan</code></td>\n                  <td>Standar PEP 8 Python menyarankan huruf kecil semua yang dihubungkan garis bawah <code>_</code> (disebut <em>snake_case</em>).</td>\n                </tr>\n                <tr>\n                  <td><strong>2. Hanya Huruf, Angka, &amp; Garis Bawah (<code>_</code>)</strong></td>\n                  <td><code>pc_lab_1</code><br><code>_kode</code></td>\n                  <td><code>harga-barang</code><br><code>total$</code></td>\n                  <td>Simbol seperti tanda kurang (<code>-</code>), titik, spasi, atau <code>@</code>/<code>$</code> dilarang di dalam nama variabel.</td>\n                </tr>\n                <tr>\n                  <td><strong>3. Tidak Diawali Angka</strong></td>\n                  <td><code>lantai2</code><br><code>router_1</code></td>\n                  <td><code>2lantai</code><br><code>1_router</code></td>\n                  <td>Huruf pertama wajib berupa alfabet atau <code>_</code>. Angka hanya boleh di tengah atau di belakang.</td>\n                </tr>\n                <tr>\n                  <td><strong>4. Bukan Kata Kunci Python (<em>Keywords</em>)</strong></td>\n                  <td><code>nilai_if</code><br><code>kelas_siswa</code></td>\n                  <td><code>if = 10</code><br><code>for = 5</code><br><code>class = \"TKJ\"</code></td>\n                  <td>Kata bawaan Python tidak boleh dipakai sebagai nama variabel!</td>\n                </tr>\n              </tbody>\n            </table>\n\n            <div class=\"pjbl-box amber\">\n              <h4>🚫 Daftar Kata Kunci Terlarang (<em>Python Reserved Keywords</em> — Cisco NetAcad):</h4>\n              <p style=\"font-size:12.5px; font-family:'JetBrains Mono', monospace;\">\n                False, None, True, and, as, break, class, continue, def, elif, else, except, for, from, global, if, import, in, is, lambda, not, or, pass, return, try, while, with\n              </p>\n            </div>\n          ",
          "labMini": {
            "id": "lab_2_2",
            "kodeLab": "LAB 2.2",
            "judul": "Memperbaiki Nama Variabel yang Salah Aturan (Snake Case)",
            "estimasi": "4 Menit",
            "skenario": "Kode di bawah ini menggunakan nama variabel yang benar bergaya <em>snake_case</em>. Ubah nilai <code>nama_barang</code> menjadi <code>\"Keyboard\"</code> dan pastikan tercetak ke layar!",
            "petunjuk": "Pastikan baris pertama tertulis: nama_barang = \"Keyboard\" lalu print(nama_barang).",
            "starterCode": "# Gunakan penulisan snake_case (garis bawah _) tanpa spasi\nnama_barang = \"Keyboard\"\nharga_barang = 120000\n\nprint(nama_barang, harga_barang)",
            "solusiCode": "nama_barang = \"Keyboard\"\nharga_barang = 120000\nprint(nama_barang, harga_barang)",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menampilkan nama_barang Keyboard dan harga_barang 120000",
                "input": "",
                "expected": "Keyboard 120000",
                "requiredTokens": [
                  "keyboard",
                  "120000"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "2.3",
          "judulSub": "Memperbarui Nilai Variabel, Multiple Assignment, & Format f-String Modern",
          "sumberBadge": "Python 3.6+ Docs & W3Schools f-Strings",
          "kontenHTML": "\n            <p>Nilai di dalam variabel bersifat dinamis: jika kita mengisi ulang variabel yang sama dengan nilai baru, maka nilai lama otomatis tertimpa. Selain itu, Python memiliki dua fitur super praktis yang tidak dimiliki banyak bahasa lain:</p>\n            <ol style=\"margin-left:20px; font-size:13.5px; margin-bottom:10px;\">\n              <li><strong>Multiple Assignment (Mengisi Banyak Variabel Sekaligus):</strong><br>\n                Kita bisa menulis <code>barang, stok = \"Mouse\", 15</code> dalam satu baris ringkas!</li>\n              <li><strong>Formatted String Literals (<em>f-String</em> — <code>f\"... {variabel} ...\"</code>):</strong><br>\n                Cukup tambahkan huruf <strong><code>f</code></strong> tepat di depan tanda petik pembuka, lalu sisipkan nama variabel di dalam kurung kurawal <strong><code>{...}</code></strong>! Ini adalah cara paling rapi di tahun 2026 untuk mencetak struk kasir.</li>\n            </ol>\n            <pre class=\"code-sample\">nama_barang = \"Flashdisk 64GB\"\nharga       = 85000\n\n# Memperbarui (mengubah) harga dengan harga promo baru\nharga = 75000\n\n# Mencetak struk rapi menggunakan f-String: perhatikan huruf f sebelum tanda petik!\nprint(f\"Barang Promo : {nama_barang}\")\nprint(f\"Harga Baru   : Rp {harga}\")</pre>\n          ",
          "labMini": {
            "id": "lab_2_3",
            "kodeLab": "LAB 2.3",
            "judul": "Mencetak Informasi Barang dengan f-String (f\"...\")",
            "estimasi": "4 Menit",
            "skenario": "Gunakan format <code>f\"Barang: {barang} - Harga: {harga}\"</code> untuk menampilkan variabel <code>barang = \"Modem\"</code> dan <code>harga = 250000</code>!",
            "petunjuk": "Perhatikan huruf f di depan tanda petik dan kurung kurawal {barang} serta {harga}.",
            "starterCode": "barang = \"Modem\"\nharga = 250000\n\n# Mencetak menggunakan f-string\nprint(f\"Barang: {barang} - Harga: {harga}\")",
            "solusiCode": "barang = \"Modem\"\nharga = 250000\nprint(f\"Barang: {barang} - Harga: {harga}\")",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Mencetak format f-string Barang: Modem - Harga: 250000",
                "input": "",
                "expected": "Barang: Modem - Harga: 250000",
                "requiredTokens": [
                  "modem",
                  "250000"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "2.4",
          "judulSub": "Membaca Masukan Pengguna secara Interaktif dengan input()",
          "sumberBadge": "Cisco NetAcad 2.6 — Fungsi input()",
          "kontenHTML": "\n            <p>Menurut <strong>Cisco NetAcad</strong>, program yang tidak menerima masukan dari pengguna disebut program <em>tuli</em> karena hasilnya selalu sama setiap kali dijalankan. Fungsi <strong><code>input()</code></strong> membuat program mampu membaca data yang diketik pengguna dari papan ketik (<em>keyboard</em>):</p>\n            <pre class=\"code-sample\"># Cara 1: input() standar tanpa teks ajakan (paling bersih untuk ujian koding otomatis)\nnama_pembeli = input()\nnama_barang  = input()\n\nprint(\"Pembeli :\", nama_pembeli)\nprint(\"Barang  :\", nama_barang)</pre>\n\n            <pre class=\"code-sample\"># Cara 2: input(\"teks prompt\") dengan pesan ajakan\nkota = input(\"Masukkan nama kota: \")\nprint(\"Pengiriman ke:\", kota)</pre>\n            <div class=\"pjbl-box\">\n              <h4>⚡ Keunggulan Smart Input Engine di E-Modul Ini:</h4>\n              <p style=\"font-size:13px;\">\n                Baik kamu menulis <code>nama = input()</code> maupun <code>nama = input(\"Masukkan nama: \")</code>, mesin penilai otomatis (<em>Auto-Grader</em>) di e-modul ini tetap menerimanya dengan benar! Untuk mencoba sendiri dengan tombol <strong>Jalankan</strong>, kamu bisa mengisi contoh masukan pada kotak <strong>Input Data (stdin)</strong> di bawah editor.\n              </p>\n            </div>\n          ",
          "labMini": {
            "id": "lab_2_4",
            "kodeLab": "LAB 2.4",
            "judul": "Membaca Dua Baris Data dari input() (Pembeli & Barang)",
            "estimasi": "4 Menit",
            "skenario": "Program di bawah membaca <code>pembeli = input()</code> pada baris pertama dan <code>barang = input()</code> pada baris kedua, lalu mencetak <code>{pembeli} membeli {barang}</code>. Klik <strong>Jalankan</strong> atau <strong>Periksa Lab</strong> untuk mengujinya!",
            "petunjuk": "Pastikan ada 2 panggilan input() untuk pembeli dan barang, lalu cetak keduanya.",
            "starterCode": "pembeli = input()\nbarang = input()\n\nprint(pembeli, \"membeli\", barang)",
            "solusiCode": "pembeli = input()\nbarang = input()\nprint(pembeli, \"membeli\", barang)",
            "defaultStdin": "Budi\nMouse",
            "testCases": [
              {
                "input": "Budi\nMouse",
                "expected": "Budi membeli Mouse"
              },
              {
                "input": "Siti\nKeyboard",
                "expected": "Siti membeli Keyboard"
              }
            ]
          }
        },
        {
          "kodeSub": "2.5",
          "judulSub": "Operasi String: Penggabungan (+), Penggandaan (*), len(), & .upper()",
          "sumberBadge": "Cisco NetAcad 2.6 & W3Schools Strings",
          "kontenHTML": "\n            <p>Pada <strong>Cisco Networking Academy (Modul 2.6)</strong> dan <strong>W3Schools</strong>, tanda <code>+</code> dan <code>*</code> ternyata tidak hanya milik angka, tetapi juga memiliki fungsi keren jika diterapkan pada teks (<code>str</code>)!</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Operasi / Fungsi String</th><th>Contoh Kode</th><th>Hasil Output</th><th>Manfaat pada Program Kasir / TKJ</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>Concatenation (<code>+</code>)</strong></td>\n                  <td><code>\"SMKN 4 \" + \"Malang\"</code></td>\n                  <td><code>SMKN 4 Malang</code></td>\n                  <td>Menyambung dua teks menjadi satu kalimat utuh.</td>\n                </tr>\n                <tr>\n                  <td><strong>Replication (<code>*</code>)</strong></td>\n                  <td><code>\"=\" * 20</code></td>\n                  <td><code>====================</code></td>\n                  <td>Membuat garis pembatas struk kasir sepanjang 20 karakter tanpa capek mengetik manual!</td>\n                </tr>\n                <tr>\n                  <td><strong>Panjang Teks <code>len(...)</code></strong></td>\n                  <td><code>len(\"Python\")</code></td>\n                  <td><code>6</code></td>\n                  <td>Menghitung jumlah karakter (misal: mengecek apakah sandi Wi-Fi minimal 8 karakter).</td>\n                </tr>\n                <tr>\n                  <td><strong>Huruf Besar <code>.upper()</code> &amp; Kecil <code>.lower()</code></strong></td>\n                  <td><code>\"kasir\".upper()</code></td>\n                  <td><code>KASIR</code></td>\n                  <td>Mengubah judul struk atau kode kupon promo menjadi huruf kapital semua secara otomatis.</td>\n                </tr>\n              </tbody>\n            </table>\n            <pre class=\"code-sample\">judul = \"struk koperasi tkj\"\nprint(\"=\" * 24)\nprint(judul.upper())\nprint(\"=\" * 24)\nprint(\"Jumlah huruf judul:\", len(judul))</pre>\n          ",
          "labMini": {
            "id": "lab_2_5",
            "kodeLab": "LAB 2.5",
            "judul": "Lab Khas Cisco: Menggandakan Garis Struk (\"=\" * 10) & .upper()",
            "estimasi": "4 Menit",
            "skenario": "Cetaklah garis <code>\"=\" * 10</code> pada baris pertama, lalu cetak variabel <code>toko</code> dalam huruf kapital semua menggunakan <code>toko.upper()</code> pada baris kedua!",
            "petunjuk": "Gunakan print(\"=\" * 10) lalu di bawahnya print(toko.upper()).",
            "starterCode": "toko = \"toko tkj\"\n\nprint(\"=\" * 10)\nprint(toko.upper())",
            "solusiCode": "toko = \"toko tkj\"\nprint(\"=\" * 10)\nprint(toko.upper())",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Mencetak 10 tanda = dan teks TOKO TKJ kapital",
                "input": "",
                "expected": "==========\nTOKO TKJ",
                "requiredTokens": [
                  "==========",
                  "toko tkj"
                ]
              }
            ]
          }
        }
      ],
      "contohKode": "# Contoh Lengkap Bab 2: Pembuatan Header Struk Dinamis dengan f-String & String *\nnama_toko    = \"koperasi tkj smkn 4 malang\"\nnama_pembeli = \"Andi Pratama\"\nnama_barang  = \"Konektor RJ45 (1 Pack)\"\n\nprint(\"=\" * 34)\nprint(nama_toko.upper())\nprint(\"=\" * 34)\nprint(f\"Nama Pembeli : {nama_pembeli}\")\nprint(f\"Nama Barang  : {nama_barang}\")\nprint(f\"Panjang Nama : {len(nama_pembeli)} karakter\")",
      "rangkuman": "1) Variabel menyimpan nilai di memori menggunakan operator penugasan (=). 2) Aturan PEP 8 menyarankan gaya snake_case (huruf_kecil_garis_bawah), tidak diawali angka, dan tidak memakai kata kunci Python. 3) f-String f\"...{var}...\" memudahkan penyisipan variabel ke dalam teks. 4) Fungsi input() membaca masukan ketikan pengguna. 5) Teks dapat digandakan dengan * (contoh: \"=\" * 20), dihitung panjangnya dengan len(), dan dikapitalkan dengan .upper()."
    },
    {
      "id": 3,
      "kode": "BAB 3",
      "judul": "Literal, Tipe Data Dasar (str, int, float, bool), & Konversi int()",
      "subjudul": "Memahami konsep literal angka dan teks dari Cisco NetAcad, memeriksa tipe data dengan type(), menghindari jebakan TypeError, serta konversi int(), float(), str(), dan round().",
      "durasi": "1.5 JP (5 Sub-Materi + 5 Lab Mini)",
      "sumberReferensi": [
        "Cisco Networking Academy — Python Essentials 1 (Module 2.2 & 2.6)",
        "Python 3 Official Documentation — Built-in Types & Functions",
        "W3Schools Python Tutorial — Data Types, Numbers & Casting",
        "Buku Informatika SMK Kelas X — Kemendikbudristek"
      ],
      "pjblTahap1": "Mengapa saat petugas kasir mengetik harga 50000 lewat input(), Python justru menganggapnya sebagai tulisan '50000' sehingga ketika dijumlahkan dengan '20000' malah menjadi '5000020000'? Bagaimana cara mengubah teks menjadi angka bulat atau desimal yang siap dihitung?",
      "pjblTahap2": "Mengenal 4 tipe data dasar Python, menginspeksi tipe variabel dengan fungsi type(), serta mempraktikkan konversi tipe data menggunakan int(), float(), str(), dan round() pada 5 Lab Mini.",
      "pjblTahap3": "Langkah Belajar: (1) Sub 3.1–3.2 Empat Tipe Data, Pemisah Ribuan _, & Fungsi type() + Lab, (2) Sub 3.3–3.5 Jebakan String, Konversi int(input()), & round() + Lab, (3) Evaluasi Penyelesaian Bab 3.",
      "subMateri": [
        {
          "kodeSub": "3.1",
          "judulSub": "Literal & Empat Tipe Data Fundamental Python (str, int, float, bool)",
          "sumberBadge": "Cisco NetAcad 2.2 — Python Literals",
          "kontenHTML": "\n            <p>Dalam materi <strong>Cisco Networking Academy (Modul 2.2)</strong>, nilai data yang tertulis langsung di dalam kode sumber (seperti <code>\"Mouse\"</code>, <code>50000</code>, <code>3.14</code>, atau <code>True</code>) disebut <strong>Literal</strong>. Setiap literal di Python memiliki <strong>Tipe Data</strong> yang menentukan operasi apa yang boleh dilakukan padanya:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Tipe Data</th><th>Kode Python</th><th>Contoh Penulisan</th><th>Aturan Penting (Cisco NetAcad)</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>String (Teks)</strong></td>\n                  <td><code>str</code></td>\n                  <td><code>\"Mouse\"</code>, <code>'50000'</code>, <code>\"\"</code></td>\n                  <td>Diapit tanda petik. Angka yang diapit tanda petik seperti <code>\"50000\"</code> berstatus sebagai <strong>teks</strong>, bukan angka!</td>\n                </tr>\n                <tr>\n                  <td><strong>Integer (Bilangan Bulat)</strong></td>\n                  <td><code>int</code></td>\n                  <td><code>50000</code>, <code>-15</code>, <code>100_000</code></td>\n                  <td>Tanpa petik &amp; tanpa titik desimal. <strong>Tips Python 3.6+:</strong> Kamu boleh menulis <code>100_000</code> dengan garis bawah agar jutaan/ribuan mudah dibaca (tetap bernilai <code>100000</code>)!</td>\n                </tr>\n                <tr>\n                  <td><strong>Float (Bilangan Desimal)</strong></td>\n                  <td><code>float</code></td>\n                  <td><code>3.14</code>, <code>0.15</code>, <code>4.0</code></td>\n                  <td>Wajib menggunakan <strong>tanda titik (<code>.</code>)</strong> sebagai pemisah desimal, bukan tanda koma (karena koma adalah pemisah argumen).</td>\n                </tr>\n                <tr>\n                  <td><strong>Boolean (Logika)</strong></td>\n                  <td><code>bool</code></td>\n                  <td><code>True</code>, <code>False</code></td>\n                  <td>Hanya bernilai Benar (<code>True</code>) atau Salah (<code>False</code>). Huruf awal <code>T</code> dan <code>F</code> <strong>wajib kapital</strong>!</td>\n                </tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_3_1",
            "kodeLab": "LAB 3.1",
            "judul": "Menulis Literal Integer Ribuan, Float, dan Boolean",
            "estimasi": "3 Menit",
            "skenario": "Perhatikan bagaimana Python mengizinkan penulisan ribuan <code>150_000</code> (integer), desimal <code>0.1</code> (float), dan <code>True</code> (boolean). Jalankan dan periksa keluarannya!",
            "petunjuk": "Pastikan harga = 150_000, diskon_persen = 0.1, dan member = True.",
            "starterCode": "harga = 150_000\ndiskon_persen = 0.1\nmember = True\n\nprint(\"Harga :\", harga)\nprint(\"Diskon:\", diskon_persen)\nprint(\"Member:\", member)",
            "solusiCode": "harga = 150_000\ndiskon_persen = 0.1\nmember = True\nprint(\"Harga :\", harga)\nprint(\"Diskon:\", diskon_persen)\nprint(\"Member:\", member)",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menampilkan nilai int 150000, float 0.1, dan bool True",
                "input": "",
                "expected": "Harga : 150000\nDiskon: 0.1\nMember: True",
                "requiredTokens": [
                  "150000",
                  "0.1",
                  "true"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "3.2",
          "judulSub": "Memeriksa Tipe Data dengan Fungsi type() & Dynamic Typing",
          "sumberBadge": "W3Schools & Python Official Docs",
          "kontenHTML": "\n            <p>Berbeda dengan bahasa C++ atau Java yang mewajibkan kita mendeklarasikan tipe variabel di awal, Python menganut sistem <strong><em>Dynamic Typing</em></strong>: Python otomatis mengenali tipe data dari nilai yang dimasukkan ke variabel tersebut.</p>\n            <p>Jika ragu apakah suatu variabel berisi teks atau angka, gunakan fungsi penyelidik <strong><code>type(variabel)</code></strong>!</p>\n            <pre class=\"code-sample\">data_a = \"50000\"   # Ada tanda petik -> str\ndata_b = 50000     # Tanpa petik & bulat -> int\ndata_c = 12.5      # Ada titik desimal -> float\ndata_d = True      # Logika -> bool\n\nprint(type(data_a))   # Output: <class 'str'>\nprint(type(data_b))   # Output: <class 'int'>\nprint(type(data_c))   # Output: <class 'float'>\nprint(type(data_d))   # Output: <class 'bool'></pre>\n          ",
          "labMini": {
            "id": "lab_3_2",
            "kodeLab": "LAB 3.2",
            "judul": "Menyelidiki Tipe Data Variabel dengan Fungsi type()",
            "estimasi": "3 Menit",
            "skenario": "Gunakan fungsi <code>print(type(harga_teks))</code> dan <code>print(type(harga_angka))</code> untuk membuktikan perbedaan tipe data antara <code>\"50000\"</code> dan <code>50000</code>!",
            "petunjuk": "Cetak print(type(harga_teks)) pada baris ke-4 dan print(type(harga_angka)) pada baris ke-5.",
            "starterCode": "harga_teks = \"50000\"\nharga_angka = 50000\n\nprint(type(harga_teks))\nprint(type(harga_angka))",
            "solusiCode": "harga_teks = \"50000\"\nharga_angka = 50000\nprint(type(harga_teks))\nprint(type(harga_angka))",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menampilkan <class 'str'> dan <class 'int'>",
                "input": "",
                "expected": "<class 'str'>\n<class 'int'>",
                "requiredTokens": [
                  "str",
                  "int"
                ]
              }
            ]
          }
        },
        {
          "kodeSub": "3.3",
          "judulSub": "Jebakan Penggabungan String vs Penjumlahan Angka & TypeError",
          "sumberBadge": "Cisco NetAcad 2.6 — Type Errors",
          "kontenHTML": "\n            <p>Salah satu kesalahan paling terkenal yang selalu muncul saat pemula membuat program kasir adalah <strong>menjumlahkan hasil <code>input()</code> secara langsung tanpa konversi</strong>:</p>\n            <div class=\"grid-2\" style=\"margin:10px 0;\">\n              <div class=\"pjbl-box amber\" style=\"margin:0;\">\n                <h4>❌ Tanpa Konversi (Masih <code>str</code>)</h4>\n                <pre class=\"code-sample\" style=\"margin:6px 0 0; font-size:12px;\">a = \"50\"\nb = \"20\"\nprint(a + b)\n# Hasilnya BUKAN 70, melainkan:\n# 5020 (ditempel seperti teks!)</pre>\n              </div>\n              <div class=\"pjbl-box green\" style=\"margin:0;\">\n                <h4>✅ Sudah Dikonversi (Bertipe <code>int</code>)</h4>\n                <pre class=\"code-sample\" style=\"margin:6px 0 0; font-size:12px;\">a = int(\"50\")\nb = int(\"20\")\nprint(a + b)\n# Hasilnya dihitung secara benar:\n# 70</pre>\n              </div>\n            </div>\n            <p>Selain itu, jika kamu mencoba menjumlahkan teks dengan angka menggunakan tanda <code>+</code>, misalnya <code>\"Harga: \" + 50000</code>, Python akan menolak dengan pesan <strong><code>TypeError: can only concatenate str (not \"int\") to str</code></strong>. Solusinya adalah memakai koma <code>print(\"Harga:\", 50000)</code>, memakai f-String <code>print(f\"Harga: {50000}\")</code>, atau mengubah angkanya dengan <code>str(50000)</code>.</p>\n          ",
          "labMini": {
            "id": "lab_3_3",
            "kodeLab": "LAB 3.3",
            "judul": "Mengubah Teks Angka Menjadi Integer agar Tidak Menjadi '5020'",
            "estimasi": "3 Menit",
            "skenario": "Bungkuslah variabel <code>a</code> dan <code>b</code> menggunakan fungsi <code>int(...)</code> agar hasil penjumlahannya menjadi <code>70</code> (bukan <code>5020</code>)!",
            "petunjuk": "Ubah baris print menjadi: print(int(a) + int(b))",
            "starterCode": "a = \"50\"\nb = \"20\"\n\n# Gunakan int(a) + int(b) agar hasilnya 70\nprint(int(a) + int(b))",
            "solusiCode": "a = \"50\"\nb = \"20\"\nprint(int(a) + int(b))",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Menghasilkan angka penjumlahan 70",
                "input": "",
                "expected": "70"
              }
            ]
          }
        },
        {
          "kodeSub": "3.4",
          "judulSub": "Konversi Tipe Data (Type Casting) pada input(): int(), float(), & str()",
          "sumberBadge": "Cisco NetAcad 2.6 & W3Schools Casting",
          "kontenHTML": "\n            <div class=\"pjbl-box amber\">\n              <h4>⚠️ Hukum Wajib fungsi <code>input()</code> di Python:</h4>\n              <p style=\"font-size:13.5px;\">\n                Apa pun yang diketik pengguna lewat <code>input()</code> <strong>100% selalu keluar sebagai teks (<code>str</code>)</strong>! Oleh sebab itu, hafalkan 3 pola pembacaan data berikut:\n              </p>\n            </div>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Jenis Data yang Diminta</th><th>Pola Kode Standar</th><th>Contoh Penggunaan</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>Teks / Nama / Kode</strong></td>\n                  <td><code>variabel = input()</code></td>\n                  <td><code>nama_barang = input()</code></td>\n                </tr>\n                <tr>\n                  <td><strong>Angka Bulat (Harga, Jumlah, Umur)</strong></td>\n                  <td><code>variabel = int(input())</code></td>\n                  <td><code>harga_satuan = int(input())</code><br><code>jumlah_beli = int(input())</code></td>\n                </tr>\n                <tr>\n                  <td><strong>Angka Desimal (Berat Kg, Suhu, Panjang)</strong></td>\n                  <td><code>variabel = float(input())</code></td>\n                  <td><code>berat_paket = float(input())</code></td>\n                </tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_3_4",
            "kodeLab": "LAB 3.4",
            "judul": "Membaca Harga Barang & Ongkos Kirim dengan int(input())",
            "estimasi": "4 Menit",
            "skenario": "Bacalah <code>harga = int(input())</code> dan <code>ongkir = int(input())</code>, kemudian tampilkan hasil penjumlahan keduanya!",
            "petunjuk": "Jumlahkan harga + ongkir lalu tampilkan dengan print(harga + ongkir).",
            "starterCode": "harga = int(input())\nongkir = int(input())\n\ntotal = harga + ongkir\nprint(total)",
            "solusiCode": "harga = int(input())\nongkir = int(input())\ntotal = harga + ongkir\nprint(total)",
            "defaultStdin": "50000\n12000",
            "testCases": [
              {
                "input": "50000\n12000",
                "expected": "62000"
              },
              {
                "input": "80000\n15000",
                "expected": "95000"
              }
            ]
          }
        },
        {
          "kodeSub": "3.5",
          "judulSub": "Fungsi Pembulatan round() & Studi Kasus Konversi Ukuran Data TKJ",
          "sumberBadge": "Cisco NetAcad LAB 2.6 & Aplikasi TKJ",
          "kontenHTML": "\n            <p>Saat mengolah angka desimal (<code>float</code>) seperti kecepatan unduh jaringan (<em>download speed</em>) atau pajak PPN, kadang muncul banyak angka di belakang titik desimal (misal <code>33.3333333</code>). Python menyediakan fungsi <strong><code>round(angka, jumlah_desimal)</code></strong> untuk membulatkannya dengan rapi:</p>\n            <pre class=\"code-sample\">kecepatan_mbps = 100 / 3\nprint(\"Sebelum dibulatkan :\", kecepatan_mbps)            # 33.333333333333336\nprint(\"Dibulatkan 2 digit :\", round(kecepatan_mbps, 2))  # 33.33\nprint(\"Dibulatkan utuh    :\", round(kecepatan_mbps))     # 33</pre>\n\n            <p style=\"margin-top:10px;\">Dalam bidang <strong>Teknik Komputer dan Jaringan (TKJ)</strong>, konversi tipe data juga sangat sering dipakai untuk menghitung kapasitas penyimpanan biner: <strong>1 Gigabyte (GB) = 1024 Megabyte (MB)</strong>.</p>\n          ",
          "labMini": {
            "id": "lab_3_5",
            "kodeLab": "LAB 3.5",
            "judul": "Konversi Kapasitas Flashdisk dari GB ke MB (1 GB = 1024 MB)",
            "estimasi": "4 Menit",
            "skenario": "Buatlah program yang membaca ukuran flashdisk dalam satuan GB menggunakan <code>gb = int(input())</code>, mengalikannya dengan <code>1024</code>, lalu mencetak hasilnya dalam MB!",
            "petunjuk": "Hitung mb = gb * 1024 lalu print(mb).",
            "starterCode": "gb = int(input())\nmb = gb * 1024\nprint(mb)",
            "solusiCode": "gb = int(input())\nmb = gb * 1024\nprint(mb)",
            "defaultStdin": "16",
            "testCases": [
              {
                "input": "16",
                "expected": "16384"
              },
              {
                "input": "32",
                "expected": "32768"
              }
            ]
          }
        }
      ],
      "contohKode": "# Contoh Lengkap Bab 3: Inspeksi Tipe Data, Casting, & Pembulatan\nnama_paket   = \"Internet Fiber 50 Mbps\"\nharga_bulanan = 250_000\npajak_ppn     = 0.11\naktif         = True\n\nnominal_pajak = round(harga_bulanan * pajak_ppn)\ntotal_tagihan = harga_bulanan + nominal_pajak\n\nprint(f\"Paket Layanan : {nama_paket} ({type(nama_paket)})\")\nprint(f\"Harga Pokok   : Rp {harga_bulanan}\")\nprint(f\"PPN 11%       : Rp {nominal_pajak}\")\nprint(f\"Total Tagihan : Rp {total_tagihan}\")",
      "rangkuman": "1) Empat tipe data dasar Python adalah str (teks), int (bulat, boleh diberi pemisah ribuan _), float (desimal dengan tanda titik .), dan bool (True/False). 2) Fungsi type() digunakan untuk memeriksa tipe data suatu nilai. 3) Hasil fungsi input() selalu bertipe str, sehingga wajib dibungkus int(input()) atau float(input()) sebelum dihitung secara matematika. 4) Fungsi round(nilai, digit) digunakan untuk membulatkan angka desimal."
    },
    {
      "id": 4,
      "kode": "BAB 4",
      "judul": "Operator Aritmatika, Prioritas, Shortcut Operators, & Rumus Kasir",
      "subjudul": "Menguasai 7 operator matematika Python, pembagian bulat & modulo, aturan prioritas kurung, shortcut operators (+=, -=, *=) ala Cisco NetAcad, serta rumus kasir lengkap.",
      "durasi": "1.5 JP (5 Sub-Materi + 5 Lab Mini)",
      "sumberReferensi": [
        "Cisco Networking Academy — Python Essentials 1 (Module 2.3 & 2.4)",
        "Python 3 Official Documentation — Numeric Types & Expressions",
        "W3Schools Python Tutorial — Arithmetic & Assignment Operators",
        "Buku Informatika SMK Kelas X — Kemendikbudristek"
      ],
      "pjblTahap1": "Bagaimana mesin kasir modern menghitung subtotal dari harga × jumlah barang, memotong saldo stok gudang secara otomatis dengan operator singkat (-=), membagikan jumlah barang ke dalam dus (// dan %), hingga menghitung uang kembalian pelanggan?",
      "pjblTahap2": "Mempraktikkan 7 operator matematika Python, menguji hierarki prioritas operasi dengan tanda kurung, menerapkan shortcut operators (+=, -=, *=), serta merakit rumus transaksi kasir toko pada 5 Lab Mini.",
      "pjblTahap3": "Langkah Belajar: (1) Sub 4.1–4.2 Tujuh Operator Aritmatika, //, %, & ** + Lab, (2) Sub 4.3–4.5 Prioritas Operasi, Shortcut Operators, & Rumus Kasir + Lab, (3) Evaluasi Penyelesaian Bab 4.",
      "subMateri": [
        {
          "kodeSub": "4.1",
          "judulSub": "Empat Operasi Dasar (+, -, *, /) & Ciri Khas Pembagian Python",
          "sumberBadge": "Cisco NetAcad 2.3 — Basic Operators",
          "kontenHTML": "\n            <p>Empat operator matematika paling dasar pada kalkulator maupun mesin kasir adalah penjumlahan (<code>+</code>), pengurangan (<code>-</code>), perkalian (<code>*</code>), dan pembagian (<code>/</code>):</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Operasi</th><th>Simbol Python</th><th>Contoh Ekspresi</th><th>Hasil Output</th><th>Catatan Penting Cisco NetAcad</th></tr>\n              </thead>\n              <tbody>\n                <tr><td><strong>Penjumlahan</strong></td><td><code>+</code></td><td><code>50000 + 25000</code></td><td><code>75000</code></td><td>Jika kedua angkanya <code>int</code>, hasilnya tetap <code>int</code>.</td></tr>\n                <tr><td><strong>Pengurangan</strong></td><td><code>-</code></td><td><code>100000 - 15000</code></td><td><code>85000</code></td><td>Dipakai untuk menghitung potongan diskon dan uang kembalian.</td></tr>\n                <tr><td><strong>Perkalian</strong></td><td><code>*</code></td><td><code>50000 * 3</code></td><td><code>150000</code></td><td><strong>Wajib tanda bintang <code>*</code></strong> (jangan pernah menulis huruf <code>x</code>!).</td></tr>\n                <tr><td><strong>Pembagian Standar</strong></td><td><code>/</code></td><td><code>10 / 2</code></td><td><code>5.0</code></td><td>Di Python 3, hasil pembagian satu garis miring <code>/</code> <strong>selalu menghasilkan <code>float</code></strong> walaupun habis dibagi!</td></tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_4_1",
            "kodeLab": "LAB 4.1",
            "judul": "Menghitung Subtotal Barang Kasir (Harga × Jumlah)",
            "estimasi": "3 Menit",
            "skenario": "Bacalah <code>harga = int(input())</code> dan <code>jumlah = int(input())</code>, lalu kalikan keduanya menggunakan simbol bintang <code>*</code> dan cetak hasilnya!",
            "petunjuk": "Gunakan subtotal = harga * jumlah lalu print(subtotal).",
            "starterCode": "harga = int(input())\njumlah = int(input())\n\nsubtotal = harga * jumlah\nprint(subtotal)",
            "solusiCode": "harga = int(input())\njumlah = int(input())\nsubtotal = harga * jumlah\nprint(subtotal)",
            "defaultStdin": "45000\n3",
            "testCases": [
              {
                "input": "45000\n3",
                "expected": "135000"
              },
              {
                "input": "20000\n4",
                "expected": "80000"
              }
            ]
          }
        },
        {
          "kodeSub": "4.2",
          "judulSub": "Pembagian Bulat (//), Sisa Bagi / Modulo (%), & Perpangkatan (**)",
          "sumberBadge": "Cisco NetAcad 2.3 — //, %, & **",
          "kontenHTML": "\n            <p>Selain 4 operator dasar, Python memiliki <strong>3 operator spesial</strong> yang sangat berguna di bidang pemrograman jaringan TKJ dan logika kasir:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Operator</th><th>Nama Resmi</th><th>Contoh</th><th>Hasil</th><th>Kegunaan Nyata di TKJ &amp; Toko</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong><code>//</code></strong></td>\n                  <td><em>Floor Division</em> (Pembagian Bulat)</td>\n                  <td><code>17 // 5</code></td>\n                  <td><code>3</code></td>\n                  <td>Menghitung berapa dus utuh jika ada 17 mouse dan 1 dus berisi 5 mouse (dapat <strong>3 dus penuh</strong>).</td>\n                </tr>\n                <tr>\n                  <td><strong><code>%</code></strong></td>\n                  <td><em>Modulo</em> (Sisa Pembagian)</td>\n                  <td><code>17 % 5</code></td>\n                  <td><code>2</code></td>\n                  <td>Menghitung sisa mouse yang tidak muat di dus (17 dibagi 5 dapat 3 dus, <strong>sisa 2 buah</strong>). Juga dipakai mengecek angka genap/ganjil (<code>n % 2 == 0</code>).</td>\n                </tr>\n                <tr>\n                  <td><strong><code>**</code></strong></td>\n                  <td><em>Exponentiation</em> (Perpangkatan)</td>\n                  <td><code>2 ** 8</code></td>\n                  <td><code>256</code></td>\n                  <td>Menghitung jumlah alamat IP pada jaringan subnet kelas C ($2^8 = 256$ alamat IP)!</td>\n                </tr>\n              </tbody>\n            </table>\n            <pre class=\"code-sample\">total_konektor = 27\nisi_per_pack   = 10\n\njumlah_pack = total_konektor // isi_per_pack   # 27 // 10 = 2 pack penuh\nsisa_eceran = total_konektor % isi_per_pack    # 27 % 10  = 7 buah sisa\n\nprint(\"Jumlah Pack Penuh :\", jumlah_pack)\nprint(\"Sisa Eceran       :\", sisa_eceran)</pre>\n          ",
          "labMini": {
            "id": "lab_4_2",
            "kodeLab": "LAB 4.2",
            "judul": "Menghitung Dus Penuh (//) dan Sisa Barang (%) di Gudang",
            "estimasi": "4 Menit",
            "skenario": "Terdapat sejumlah mouse yang dibaca melalui <code>jumlah_mouse = int(input())</code>. Setiap dus memuat <code>10</code> mouse. Cetaklah jumlah dus penuh (baris 1) dan sisa mouse eceran (baris 2)!",
            "petunjuk": "Gunakan dus = jumlah_mouse // 10 dan sisa = jumlah_mouse % 10.",
            "starterCode": "jumlah_mouse = int(input())\n\ndus = jumlah_mouse // 10\nsisa = jumlah_mouse % 10\n\nprint(dus)\nprint(sisa)",
            "solusiCode": "jumlah_mouse = int(input())\ndus = jumlah_mouse // 10\nsisa = jumlah_mouse % 10\nprint(dus)\nprint(sisa)",
            "defaultStdin": "27",
            "testCases": [
              {
                "input": "27",
                "expected": "2\n7"
              },
              {
                "input": "43",
                "expected": "4\n3"
              }
            ]
          }
        },
        {
          "kodeSub": "4.3",
          "judulSub": "Hierarki Prioritas Operasi (Operator Precedence) & Tanda Kurung ()",
          "sumberBadge": "Cisco NetAcad 2.3.3 — Hierarchy of Priorities",
          "kontenHTML": "\n            <p>Bagaimana jika dalam satu baris rumus terdapat penjumlahan dan perkalian sekaligus? Menurut <strong>Cisco Networking Academy</strong>, Python mematuhi tabel <strong>Hierarki Prioritas (PEMDAS)</strong> dari tertinggi ke terendah:</p>\n            <ol style=\"margin-left:20px; font-size:13.5px; margin-bottom:10px;\">\n              <li><strong>Prioritas 1 (Tertinggi): Tanda Kurung <code>( ... )</code></strong> — selalu dihitung paling duluan!</li>\n              <li><strong>Prioritas 2: Perpangkatan <code>**</code></strong>.</li>\n              <li><strong>Prioritas 3: Tanda Positif/Negatif Unary (<code>+x</code>, <code>-x</code>)</strong>.</li>\n              <li><strong>Prioritas 4: Kali &amp; Bagi (<code>*</code>, <code>/</code>, <code>//</code>, <code>%</code>)</strong> — dikerjakan dari kiri ke kanan.</li>\n              <li><strong>Prioritas 5 (Terendah): Tambah &amp; Kurang (<code>+</code>, <code>-</code>)</strong> — dikerjakan paling terakhir.</li>\n            </ol>\n            <div class=\"pjbl-box amber\">\n              <h4>⚠️ Contoh Kesalahan Fatal Tanpa Tanda Kurung Saat Menghitung Rata-Rata:</h4>\n              <p style=\"font-size:13px;\">\n                • <strong>SALAH:</strong> <code>rata = 80 + 90 + 70 / 3</code> ➔ Karena <code>/</code> lebih kuat dari <code>+</code>, hanya angka <code>70</code> yang dibagi 3!<br>\n                • <strong>BENAR:</strong> <code>rata = (80 + 90 + 70) / 3</code> ➔ Ketiga nilai dijumlahkan dulu menjadi <code>240</code>, baru dibagi <code>3</code> menghasilkan <code>80.0</code>!\n              </p>\n            </div>\n          ",
          "labMini": {
            "id": "lab_4_3",
            "kodeLab": "LAB 4.3",
            "judul": "Menghitung Rata-Rata 3 Nilai Ujian dengan Tanda Kurung ()",
            "estimasi": "4 Menit",
            "skenario": "Hitunglah rata-rata bulat dari tiga nilai ujian menggunakan rumus bertanda kurung <code>(n1 + n2 + n3) // 3</code> lalu tampilkan hasilnya!",
            "petunjuk": "Pastikan n1 + n2 + n3 dibungkus tanda kurung sebelum dibagi // 3.",
            "starterCode": "n1 = int(input())\nn2 = int(input())\nn3 = int(input())\n\nrata_rata = (n1 + n2 + n3) // 3\nprint(rata_rata)",
            "solusiCode": "n1 = int(input())\nn2 = int(input())\nn3 = int(input())\nrata_rata = (n1 + n2 + n3) // 3\nprint(rata_rata)",
            "defaultStdin": "80\n90\n70",
            "testCases": [
              {
                "input": "80\n90\n70",
                "expected": "80"
              },
              {
                "input": "90\n90\n90",
                "expected": "90"
              }
            ]
          }
        },
        {
          "kodeSub": "4.4",
          "judulSub": "Shortcut / Compound Assignment Operators (+=, -=, *=)",
          "sumberBadge": "Materi Khas Cisco NetAcad 2.4.9",
          "kontenHTML": "\n            <p>Dalam program kasir dan stok barang, kita sangat sering menulis perintah seperti <em>\"tambahkan harga baru ke total lama\"</em> atau <em>\"kurangi stok gudang dengan jumlah yang dibeli\"</em>. Python menyediakan <strong>Operator Penugasan Singkat (<em>Shortcut Operators</em>)</strong>:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Bentuk Panjang</th><th>Shortcut Operator Python</th><th>Arti Operasi</th></tr>\n              </thead>\n              <tbody>\n                <tr><td><code>total = total + harga</code></td><td><strong><code>total += harga</code></strong></td><td>Menambahkan <code>harga</code> ke dalam nilai <code>total</code> saat ini.</td></tr>\n                <tr><td><code>stok = stok - beli</code></td><td><strong><code>stok -= beli</code></strong></td><td>Mengurangi <code>stok</code> saat ini sebanyak nilai <code>beli</code>.</td></tr>\n                <tr><td><code>poin = poin * 2</code></td><td><strong><code>poin *= 2</code></strong></td><td>Mengalikan <code>poin</code> saat ini dengan angka <code>2</code>.</td></tr>\n                <tr><td><code>tagihan = tagihan / 2</code></td><td><strong><code>tagihan /= 2</code></strong></td><td>Membagi <code>tagihan</code> saat ini dengan angka <code>2</code>.</td></tr>\n              </tbody>\n            </table>\n            <pre class=\"code-sample\">stok_kabel = 100\nterjual    = 25\n\n# Mengurangi stok gudang secara ringkas dengan -=\nstok_kabel -= terjual\nprint(\"Sisa Stok Kabel:\", stok_kabel)   # Output: 75</pre>\n          ",
          "labMini": {
            "id": "lab_4_4",
            "kodeLab": "LAB 4.4",
            "judul": "Lab Khas Cisco: Memperbarui Sisa Stok Gudang dengan Operator -=",
            "estimasi": "3 Menit",
            "skenario": "Gudang awalnya memiliki <code>stok = 50</code> unit router. Bacalah jumlah router yang terjual dari <code>terjual = int(input())</code>, kurangi stok menggunakan <code>stok -= terjual</code>, lalu cetak sisa stoknya!",
            "petunjuk": "Gunakan stok -= terjual lalu print(stok).",
            "starterCode": "stok = 50\nterjual = int(input())\n\nstok -= terjual\nprint(stok)",
            "solusiCode": "stok = 50\nterjual = int(input())\nstok -= terjual\nprint(stok)",
            "defaultStdin": "12",
            "testCases": [
              {
                "input": "12",
                "expected": "38"
              },
              {
                "input": "20",
                "expected": "30"
              }
            ]
          }
        },
        {
          "kodeSub": "4.5",
          "judulSub": "Merakit Rumus Transaksi Kasir Lengkap (Subtotal, Diskon, & Kembalian)",
          "sumberBadge": "Persiapan Inti Proyek PjBL Kasir",
          "kontenHTML": "\n            <p>Mari kita rangkai seluruh keterampilan matematika Bab 4 menjadi alur perhitungan kasir toko yang utuh:</p>\n            <div class=\"pjbl-box purple\">\n              <h4>🛒 Empat Langkah Rumus Kasir Toko:</h4>\n              <ol style=\"margin-left:18px; font-size:13.5px;\">\n                <li><strong>Subtotal Kotor:</strong> <code>subtotal = harga_satuan * jumlah_beli</code></li>\n                <li><strong>Potongan Diskon Persen (misal 10%):</strong> <code>diskon = subtotal * 10 // 100</code> (atau nominal tetap seperti <code>10000</code>)</li>\n                <li><strong>Total Harus Dibayar:</strong> <code>total_bayar = subtotal - diskon</code></li>\n                <li><strong>Uang Kembalian:</strong> <code>kembalian = uang_tunai - total_bayar</code></li>\n              </ol>\n            </div>\n          ",
          "labMini": {
            "id": "lab_4_5",
            "kodeLab": "LAB 4.5",
            "judul": "Menghitung Total Bayar dan Kembalian Tunai Pelanggan",
            "estimasi": "4 Menit",
            "skenario": "Program membaca <code>harga</code>, <code>jumlah</code>, dan <code>uang_tunai</code>. Hitunglah <code>total = harga * jumlah</code> serta <code>kembalian = uang_tunai - total</code>, lalu cetak <code>kembalian</code>!",
            "petunjuk": "Hitung total = harga * jumlah, lalu kembalian = uang_tunai - total, dan print(kembalian).",
            "starterCode": "harga = int(input())\njumlah = int(input())\nuang_tunai = int(input())\n\ntotal = harga * jumlah\nkembalian = uang_tunai - total\nprint(kembalian)",
            "solusiCode": "harga = int(input())\njumlah = int(input())\nuang_tunai = int(input())\ntotal = harga * jumlah\nkembalian = uang_tunai - total\nprint(kembalian)",
            "defaultStdin": "30000\n2\n100000",
            "testCases": [
              {
                "input": "30000\n2\n100000",
                "expected": "40000"
              },
              {
                "input": "25000\n3\n100000",
                "expected": "25000"
              }
            ]
          }
        }
      ],
      "contohKode": "# Contoh Lengkap Bab 4: Simulasi Kasir + Update Stok Gudang Otomatis\nstok_flashdisk = 40\nharga_satuan   = 65000\njumlah_beli    = 2\npotongan_kupon = 10000\nuang_pembeli   = 150000\n\nsubtotal    = harga_satuan * jumlah_beli\ntotal_bayar = subtotal - potongan_kupon\nkembalian   = uang_pembeli - total_bayar\nstok_flashdisk -= jumlah_beli\n\nprint(\"Subtotal Belanja : Rp\", subtotal)\nprint(\"Potongan Kupon   : Rp\", potongan_kupon)\nprint(\"Total Bayar      : Rp\", total_bayar)\nprint(\"Uang Kembalian   : Rp\", kembalian)\nprint(\"Sisa Stok Gudang :\", stok_flashdisk, \"unit\")",
      "rangkuman": "1) Tujuh operator aritmatika Python adalah +, -, *, /, // (pembagian bulat), % (sisa bagi/modulo), dan ** (pangkat). 2) Pembagian / selalu menghasilkan float. 3) Urutan prioritas tertinggi adalah tanda kurung (), lalu **, lalu * / // %, dan terakhir + -. 4) Shortcut operators (+=, -=, *=) mempersingkat pengubahan nilai variabel. 5) Rumus inti kasir adalah total = harga * jumlah dan bayar = total - diskon."
    },
    {
      "id": 5,
      "kode": "BAB 5",
      "judul": "Operator Perbandingan, Percabangan (if, elif, else), & Logika Diskon",
      "subjudul": "Membuat program cerdas pengambil keputusan menggunakan operator perbandingan, struktur if-elif-else, operator logika (and, or, not), percabangan bersarang, dan aturan diskon kasir.",
      "durasi": "1.5 JP (5 Sub-Materi + 5 Lab Mini)",
      "sumberReferensi": [
        "Cisco Networking Academy — Python Essentials 1 (Module 3.1 & 3.3)",
        "Python 3 Official Tutorial — Control Flow Tools (if Statements)",
        "W3Schools Python Tutorial — Booleans, Conditions & If...Else",
        "Buku Informatika SMK Kelas X — Kemendikbudristek"
      ],
      "pjblTahap1": "Di sebuah toko komputer, pembeli hanya berhak mendapat potongan Rp10.000 JIKA total belanjanya mencapai Rp100.000 atau lebih; sedangkan jika kurang, diskonnya Rp0. Bagaimana cara mengajarkan logika pengambilan keputusan bersyarat tersebut kepada Python?",
      "pjblTahap2": "Mempelajari ekspresi perbandingan Boolean, mempraktikkan percabangan if, elif, else dengan indentasi yang tepat, menggabungkan syarat menggunakan and/or/not, hingga menyusun logika diskon kasir pada 5 Lab Mini.",
      "pjblTahap3": "Langkah Belajar: (1) Sub 5.1–5.2 Operator Perbandingan & Struktur if-else + Lab, (2) Sub 5.3–5.5 Percabangan elif, Logika and/or, & Diskon Kasir + Lab, (3) Evaluasi Penyelesaian Bab 5.",
      "subMateri": [
        {
          "kodeSub": "5.1",
          "judulSub": "Pertanyaan Benar/Salah (Boolean) & Enam Operator Perbandingan",
          "sumberBadge": "Cisco NetAcad 3.1.1 — Comparison Operators",
          "kontenHTML": "\n            <p>Menurut <strong>Cisco Networking Academy (Modul 3.1)</strong>, komputer mengambil keputusan dengan cara mengajukan pertanyaan perbandingan yang jawabannya hanya ada dua kemungkinan: <strong><code>True</code> (Benar)</strong> atau <strong><code>False</code> (Salah)</strong>.</p>\n            <div class=\"pjbl-box amber\">\n              <h4>🔑 Perbedaan Paling Krusial di Ujian Python: <code>=</code> vs <code>==</code></h4>\n              <p style=\"font-size:13.5px;\">\n                • <strong>Satu sama dengan (<code>=</code>):</strong> Mengisi nilai ke variabel (contoh: <code>diskon = 10000</code>).<br>\n                • <strong>Dua sama dengan (<code>==</code>):</strong> Membandingkan apakah nilai kiri dan kanan sama persis (contoh: <code>kode == \"HEMAT\"</code>).\n              </p>\n            </div>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Operator</th><th>Arti Perbandingan</th><th>Contoh Pertanyaan</th><th>Hasil Evaluasi</th></tr>\n              </thead>\n              <tbody>\n                <tr><td><code>==</code></td><td>Sama dengan</td><td><code>100 == 100</code></td><td><code>True</code></td></tr>\n                <tr><td><code>!=</code></td><td>Tidak sama dengan</td><td><code>80 != 75</code></td><td><code>True</code></td></tr>\n                <tr><td><code>&gt;</code></td><td>Lebih besar dari</td><td><code>100000 &gt; 100000</code></td><td><code>False</code> (karena nilainya sama, bukan lebih besar)</td></tr>\n                <tr><td><code>&gt;=</code></td><td><strong>Minimal</strong> (Lebih besar atau sama dengan)</td><td><code>100000 &gt;= 100000</code></td><td><code>True</code> (angka 100000 ikut dihitung memenuhi syarat!)</td></tr>\n                <tr><td><code>&lt;</code></td><td>Lebih kecil dari</td><td><code>60 &lt; 75</code></td><td><code>True</code></td></tr>\n                <tr><td><code>&lt;=</code></td><td><strong>Maksimal</strong> (Lebih kecil atau sama dengan)</td><td><code>50 &lt;= 50</code></td><td><code>True</code></td></tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_5_1",
            "kodeLab": "LAB 5.1",
            "judul": "Menguji Ekspresi Perbandingan Minimal Belanja (>= 100000)",
            "estimasi": "3 Menit",
            "skenario": "Bacalah <code>total = int(input())</code> lalu cetak hasil perbandingan <code>print(total >= 100000)</code> untuk melihat bagaimana Python menghasilkan nilai <code>True</code> atau <code>False</code>!",
            "petunjuk": "Gunakan print(total >= 100000).",
            "starterCode": "total = int(input())\n\n# Cetak hasil logika perbandingan apakah total minimal 100000\nprint(total >= 100000)",
            "solusiCode": "total = int(input())\nprint(total >= 100000)",
            "defaultStdin": "120000",
            "testCases": [
              {
                "input": "120000",
                "expected": "True"
              },
              {
                "input": "80000",
                "expected": "False"
              },
              {
                "input": "100000",
                "expected": "True"
              }
            ]
          }
        },
        {
          "kodeSub": "5.2",
          "judulSub": "Pernyataan Percabangan if - else, Tanda Titik Dua (:), & Aturan Indentasi",
          "sumberBadge": "Cisco NetAcad 3.1.7 — Conditional Execution",
          "kontenHTML": "\n            <p>Untuk memilih tindakan yang berbeda ketika syarat bernilai <code>True</code> maupun <code>False</code>, kita gunakan pasangan <strong><code>if</code> (Jika benar)</strong> dan <strong><code>else</code> (Selain itu / jika salah)</strong>:</p>\n            <pre class=\"code-sample\">ping_ms = 28\n\nif ping_ms <= 50:                   # <-- Wajib diakhiri titik dua (:)\n    print(\"Koneksi Jaringan Cepat\") # <-- Wajib menjorok 4 spasi (indentasi)\nelse:                               # <-- else: sejajar kembali dengan if\n    print(\"Koneksi Jaringan Lambat\")# <-- Wajib menjorok 4 spasi</pre>\n            <ul style=\"margin-left:20px; font-size:13.5px; margin-top:8px;\">\n              <li>Lupa menulis tanda <strong>titik dua (<code>:</code>)</strong> di ujung baris <code>if</code> atau <code>else</code> akan menyebabkan <strong><code>SyntaxError</code></strong>.</li>\n              <li>Lupa memberi <strong>spasi menjorok (4 spasi)</strong> di bawah <code>if</code> atau <code>else</code> akan menyebabkan <strong><code>IndentationError</code></strong>.</li>\n            </ul>\n          ",
          "labMini": {
            "id": "lab_5_2",
            "kodeLab": "LAB 5.2",
            "judul": "Mengecek Status Koneksi Ping Jaringan Lab (Cepat vs Lambat)",
            "estimasi": "4 Menit",
            "skenario": "Bacalah <code>ping = int(input())</code>. Jika <code>ping <= 50</code>, cetak <code>Cepat</code>; selain itu (<code>else:</code>), cetak <code>Lambat</code>!",
            "petunjuk": "Pastikan ada titik dua (:) di ujung if ping <= 50: dan else:, serta spasi menjorok pada print.",
            "starterCode": "ping = int(input())\n\nif ping <= 50:\n    print(\"Cepat\")\nelse:\n    print(\"Lambat\")",
            "solusiCode": "ping = int(input())\nif ping <= 50:\n    print(\"Cepat\")\nelse:\n    print(\"Lambat\")",
            "defaultStdin": "25",
            "testCases": [
              {
                "input": "25",
                "expected": "Cepat"
              },
              {
                "input": "50",
                "expected": "Cepat"
              },
              {
                "input": "120",
                "expected": "Lambat"
              }
            ]
          }
        },
        {
          "kodeSub": "5.3",
          "judulSub": "Percabangan Bertingkat Banyak Pilihan dengan if - elif - else",
          "sumberBadge": "Cisco NetAcad 3.1.8 — The elif Statement",
          "kontenHTML": "\n            <p>Bagaimana jika pilihannya lebih dari dua? Misalnya menentukan kategori diskon toko (<em>Gold, Silver, Tanpa Diskon</em>) atau predikat nilai rapor (<em>A, B, C</em>)? Kita gunakan kata kunci <strong><code>elif</code></strong> (singkatan dari <em>else if</em>):</p>\n            <pre class=\"code-sample\">belanja = 250000\n\nif belanja >= 200000:\n    print(\"Diskon VIP Rp 25.000\")\nelif belanja >= 100000:\n    print(\"Diskon Reguler Rp 10.000\")\nelse:\n    print(\"Belum Dapat Diskon\")</pre>\n            <p style=\"font-size:13px;\"><strong>Cara Kerja Penting:</strong> Python memeriksa syarat dari atas ke bawah. Begitu menemukan <strong>satu syarat pertama yang bernilai <code>True</code></strong>, Python langsung menjalankan blok tersebut dan melewati sisa <code>elif</code>/<code>else</code> di bawahnya!</p>\n          ",
          "labMini": {
            "id": "lab_5_3",
            "kodeLab": "LAB 5.3",
            "judul": "Menentukan Predikat Nilai Praktik (A, B, atau C) dengan elif",
            "estimasi": "4 Menit",
            "skenario": "Bacalah <code>nilai = int(input())</code>. Jika <code>nilai >= 90</code> cetak <code>Predikat A</code>, <code>elif nilai >= 75</code> cetak <code>Predikat B</code>, selain itu cetak <code>Predikat C</code>!",
            "petunjuk": "Susun berurutan dari nilai terbesar (>= 90), lalu elif nilai >= 75:, lalu else:.",
            "starterCode": "nilai = int(input())\n\nif nilai >= 90:\n    print(\"Predikat A\")\nelif nilai >= 75:\n    print(\"Predikat B\")\nelse:\n    print(\"Predikat C\")",
            "solusiCode": "nilai = int(input())\nif nilai >= 90:\n    print(\"Predikat A\")\nelif nilai >= 75:\n    print(\"Predikat B\")\nelse:\n    print(\"Predikat C\")",
            "defaultStdin": "85",
            "testCases": [
              {
                "input": "95",
                "expected": "Predikat A"
              },
              {
                "input": "85",
                "expected": "Predikat B"
              },
              {
                "input": "60",
                "expected": "Predikat C"
              }
            ]
          }
        },
        {
          "kodeSub": "5.4",
          "judulSub": "Menggabungkan Syarat dengan Operator Logika (and, or, not)",
          "sumberBadge": "Materi Khas Cisco NetAcad 3.3.1",
          "kontenHTML": "\n            <p>Dalam kasus dunia nyata, suatu keputusan sering kali bergantung pada <strong>dua syarat sekaligus</strong>. Python menyediakan tiga operator logika berbahasa Inggris yang sangat mudah dibaca:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Operator Logika</th><th>Aturan Kebenaran (<em>Truth Table</em>)</th><th>Contoh Penerapan</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong><code>and</code> (DAN)</strong></td>\n                  <td>Bernilai <code>True</code> <strong>HANYA JIKA KEDUA syarat sama-sama benar</strong>.</td>\n                  <td><code>if teori &gt;= 75 and praktik &gt;= 75:</code><br>(Lulus UKK jika nilai teori lulus DAN praktik juga lulus).</td>\n                </tr>\n                <tr>\n                  <td><strong><code>or</code> (ATAU)</strong></td>\n                  <td>Bernilai <code>True</code> <strong>jika SALAH SATU syarat saja benar</strong>.</td>\n                  <td><code>if belanja &gt;= 100000 or member == \"YA\":</code><br>(Dapat diskon jika belanja besar ATAU punya kartu member).</td>\n                </tr>\n                <tr>\n                  <td><strong><code>not</code> (BUKAN)</strong></td>\n                  <td>Membalikkan nilai logika (<code>not True</code> menjadi <code>False</code>).</td>\n                  <td><code>if not stok_habis:</code></td>\n                </tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_5_4",
            "kodeLab": "LAB 5.4",
            "judul": "Lab Khas Cisco: Cek Kelulusan UKK TKJ dengan Operator and",
            "estimasi": "4 Menit",
            "skenario": "Siswa dinyatakan <code>Lulus UKK</code> hanya jika <code>teori >= 75</code> <strong>DAN</strong> <code>praktik >= 75</code>. Jika salah satu di bawah 75, cetak <code>Belum Lulus</code>!",
            "petunjuk": "Gunakan operator logika and: if teori >= 75 and praktik >= 75:",
            "starterCode": "teori = int(input())\npraktik = int(input())\n\nif teori >= 75 and praktik >= 75:\n    print(\"Lulus UKK\")\nelse:\n    print(\"Belum Lulus\")",
            "solusiCode": "teori = int(input())\npraktik = int(input())\nif teori >= 75 and praktik >= 75:\n    print(\"Lulus UKK\")\nelse:\n    print(\"Belum Lulus\")",
            "defaultStdin": "80\n85",
            "testCases": [
              {
                "input": "80\n85",
                "expected": "Lulus UKK"
              },
              {
                "input": "80\n60",
                "expected": "Belum Lulus"
              },
              {
                "input": "65\n90",
                "expected": "Belum Lulus"
              }
            ]
          }
        },
        {
          "kodeSub": "5.5",
          "judulSub": "Percabangan Bersarang (Nested if) & Penerapan Diskon Kasir Toko",
          "sumberBadge": "W3Schools Nested If & Proyek Kasir PjBL",
          "kontenHTML": "\n            <p>Kita juga diperbolehkan menaruh pernyataan <code>if</code> di dalam blok <code>if</code> lainnya (disebut <strong><em>Nested if</em> / Percabangan Bersarang</strong>), misalnya mengecek apakah stok tersedia terlebih dahulu baru menghitung diskon:</p>\n            <pre class=\"code-sample\">stok = 5\ntotal_belanja = 150000\n\nif stok > 0:\n    if total_belanja >= 100000:\n        diskon = 10000\n    else:\n        diskon = 0\n    print(\"Total Bayar:\", total_belanja - diskon)\nelse:\n    print(\"Maaf, stok barang habis!\")</pre>\n            <p>Blok penentuan <code>if total >= 100000: diskon = 10000</code> inilah yang akan menjadi <strong>jantung logika Proyek Akhir Kasir PjBL</strong> milikmu!</p>\n          ",
          "labMini": {
            "id": "lab_5_5",
            "kodeLab": "LAB 5.5",
            "judul": "Menghitung Total Bayar Kasir Setelah Cek Syarat Diskon",
            "estimasi": "4 Menit",
            "skenario": "Bacalah <code>harga = int(input())</code> dan <code>jumlah = int(input())</code>. Hitung <code>total = harga * jumlah</code>. Jika <code>total >= 100000</code>, berikan <code>diskon = 10000</code>; selain itu <code>diskon = 0</code>. Terakhir cetak <code>total - diskon</code>!",
            "petunjuk": "Sudah tersusun rapi: jalankan dan amati bagaimana pembelian 50000 x 3 (150000) otomatis terpotong menjadi 140000!",
            "starterCode": "harga = int(input())\njumlah = int(input())\ntotal = harga * jumlah\n\nif total >= 100000:\n    diskon = 10000\nelse:\n    diskon = 0\n\nbayar = total - diskon\nprint(bayar)",
            "solusiCode": "harga = int(input())\njumlah = int(input())\ntotal = harga * jumlah\nif total >= 100000:\n    diskon = 10000\nelse:\n    diskon = 0\nbayar = total - diskon\nprint(bayar)",
            "defaultStdin": "50000\n3",
            "testCases": [
              {
                "input": "50000\n3",
                "expected": "140000"
              },
              {
                "input": "30000\n2",
                "expected": "60000"
              }
            ]
          }
        }
      ],
      "contohKode": "# Contoh Lengkap Bab 5: Evaluasi Diskon Bertingkat & Status Member\ntotal_belanja = 150000\npunya_member  = True\n\nif total_belanja >= 200000:\n    diskon = 25000\n    kategori = \"Diskon Spesial\"\nelif total_belanja >= 100000:\n    diskon = 10000\n    kategori = \"Diskon Reguler\"\nelse:\n    diskon = 0\n    kategori = \"Normal\"\n\nif punya_member and total_belanja >= 100000:\n    bonus_poin = 10\nelse:\n    bonus_poin = 0\n\nprint(\"Kategori    :\", kategori)\nprint(\"Total Bayar : Rp\", total_belanja - diskon)\nprint(\"Bonus Poin  :\", bonus_poin)",
      "rangkuman": "1) Enam operator perbandingan menghasilkan nilai bool (True/False): ==, !=, >, >=, <, <=. 2) Jangan tertukar antara = (mengisi variabel) dan == (membandingkan kesamaan). 3) Pernyataan if, elif, dan else wajib diakhiri tanda titik dua (:) dan blok di bawahnya menjorok 4 spasi. 4) Operator and bernilai True jika kedua syarat benar, sedangkan or bernilai True jika salah satu benar."
    },
    {
      "id": 6,
      "kode": "BAB 6",
      "judul": "Perulangan (for & while), break/continue, Akumulator, & Integrasi Kasir",
      "subjudul": "Mengotomasi tugas berulang dengan for in range() dan while, mengontrol alur perulangan dengan break & continue ala Cisco NetAcad, menjumlahkan banyak barang, dan merangkum Bab 1–6.",
      "durasi": "1.5 JP (5 Sub-Materi + 5 Lab Mini)",
      "sumberReferensi": [
        "Cisco Networking Academy — Python Essentials 1 (Module 3.2 Loops)",
        "Python 3 Official Documentation — for & while Statements",
        "W3Schools Python Tutorial — While Loops & For Loops",
        "Buku Informatika SMK Kelas X — Kemendikbudristek"
      ],
      "pjblTahap1": "Bagaimana jika seorang teknisi TKJ harus mengecek 30 alamat IP komputer di laboratorium atau kasir harus menjumlahkan harga beberapa barang belanjaan secara berurutan? Bagaimana cara menyuruh Python mengulang proses tersebut otomatis hanya dengan 3 baris kode?",
      "pjblTahap2": "Mempraktikkan perulangan for dengan 3 variasi range(), perulangan while dengan counter, instruksi kendali break dan continue, serta pola akumulator penjumlahan belanja pada 5 Lab Mini.",
      "pjblTahap3": "Langkah Belajar: (1) Sub 6.1–6.2 Perulangan for range() & while + Lab, (2) Sub 6.3–6.5 Kendali break/continue, Akumulator, & Integrasi Kasir + Lab, (3) Evaluasi Penyelesaian Bab 6.",
      "subMateri": [
        {
          "kodeSub": "6.1",
          "judulSub": "Perulangan for & Tiga Variasi Fungsi range()",
          "sumberBadge": "Cisco NetAcad 3.2.4 — Looping with for",
          "kontenHTML": "\n            <p>Perulangan <strong><code>for</code></strong> digunakan ketika kita sudah mengetahui berapa kali suatu blok perintah ingin diulang. Di Python, pasangan terbaik <code>for</code> adalah fungsi pembangkit angka <strong><code>range()</code></strong>:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Bentuk <code>range()</code></th><th>Contoh Kode</th><th>Angka yang Dihasilkan</th><th>Aturan Penting (Cisco NetAcad)</th></tr>\n              </thead>\n              <tbody>\n                <tr>\n                  <td><strong>1 Argumen: <code>range(stop)</code></strong></td>\n                  <td><code>range(4)</code></td>\n                  <td><code>0, 1, 2, 3</code></td>\n                  <td>Mulai dari <code>0</code> dan berhenti <strong>1 angka sebelum <code>stop</code></strong> (total 4 putaran).</td>\n                </tr>\n                <tr>\n                  <td><strong>2 Argumen: <code>range(start, stop)</code></strong></td>\n                  <td><code>range(1, 6)</code></td>\n                  <td><code>1, 2, 3, 4, 5</code></td>\n                  <td>Mulai dari <code>1</code> dan berhenti sebelum <code>6</code>. Untuk <code>1</code> s.d. <code>N</code>, tulis <strong><code>range(1, N + 1)</code></strong>!</td>\n                </tr>\n                <tr>\n                  <td><strong>3 Argumen: <code>range(start, stop, step)</code></strong></td>\n                  <td><code>range(2, 11, 2)</code></td>\n                  <td><code>2, 4, 6, 8, 10</code></td>\n                  <td>Argumen ke-3 adalah besar loncatan (misal loncat <code>+2</code> untuk angka genap).</td>\n                </tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_6_1",
            "kodeLab": "LAB 6.1",
            "judul": "Mencetak Label Komputer Lab PC-1 Sampai PC-N dengan for",
            "estimasi": "3 Menit",
            "skenario": "Bacalah jumlah komputer <code>n = int(input())</code>, lalu gunakan perulangan <code>for i in range(1, n + 1):</code> untuk mencetak <code>f\"PC-{i}\"</code> secara berurutan!",
            "petunjuk": "Di dalam blok for, tulis print(f\"PC-{i}\").",
            "starterCode": "n = int(input())\n\nfor i in range(1, n + 1):\n    print(f\"PC-{i}\")",
            "solusiCode": "n = int(input())\nfor i in range(1, n + 1):\n    print(f\"PC-{i}\")",
            "defaultStdin": "3",
            "testCases": [
              {
                "input": "3",
                "expected": "PC-1\nPC-2\nPC-3"
              },
              {
                "input": "4",
                "expected": "PC-1\nPC-2\nPC-3\nPC-4"
              }
            ]
          }
        },
        {
          "kodeSub": "6.2",
          "judulSub": "Perulangan while (Conditional Loop) & Pencegahan Infinite Loop",
          "sumberBadge": "Cisco NetAcad 3.2.1 — Looping with while",
          "kontenHTML": "\n            <p>Perulangan <strong><code>while</code></strong> (<em>\"selama\"</em>) akan terus menjalankan blok kode di dalamnya <strong>selama syarat kondisinya masih bernilai <code>True</code></strong>:</p>\n            <pre class=\"code-sample\">hitungan = 3\nwhile hitungan >= 1:\n    print(\"Hitung mundur:\", hitungan)\n    hitungan -= 1     # <-- WAJIB ADA pengubah nilai agar tidak Infinite Loop!\nprint(\"Mulai!\")</pre>\n            <div class=\"pjbl-box amber\">\n              <h4>⚠️ Waspada <em>Infinite Loop</em> (Perulangan Tak Berujung)!</h4>\n              <p style=\"font-size:13px;\">\n                Jika kamu lupa menulis pengubah nilai seperti <code>hitungan -= 1</code> atau <code>nomor += 1</code> di dalam <code>while</code>, kondisi akan bernilai <code>True</code> selamanya! Untungnya, <em>Python Test Engine</em> di e-modul ini memiliki pelindung otomatis yang akan menghentikan <em>Infinite Loop</em> agar browser HP/PC kamu tidak macet.\n              </p>\n            </div>\n          ",
          "labMini": {
            "id": "lab_6_2",
            "kodeLab": "LAB 6.2",
            "judul": "Membuat Hitung Mundur (Countdown) dengan Perulangan while",
            "estimasi": "4 Menit",
            "skenario": "Bacalah angka awal <code>n = int(input())</code>, lalu gunakan <code>while n >= 1:</code> untuk mencetak nilai <code>n</code> hingga turun ke angka <code>1</code>!",
            "petunjuk": "Pastikan di dalam blok while terdapat print(n) dan n -= 1.",
            "starterCode": "n = int(input())\n\nwhile n >= 1:\n    print(n)\n    n -= 1",
            "solusiCode": "n = int(input())\nwhile n >= 1:\n    print(n)\n    n -= 1",
            "defaultStdin": "3",
            "testCases": [
              {
                "input": "3",
                "expected": "3\n2\n1"
              },
              {
                "input": "4",
                "expected": "4\n3\n2\n1"
              }
            ]
          }
        },
        {
          "kodeSub": "6.3",
          "judulSub": "Mengendalikan Alur Perulangan dengan break dan continue",
          "sumberBadge": "Materi Khas Cisco NetAcad 3.2.8",
          "kontenHTML": "\n            <p>Pada <strong>Cisco Networking Academy (Modul 3.2.8)</strong>, terdapat dua kata kunci pengendali darurat di dalam perulangan:</p>\n            <div class=\"grid-2\" style=\"margin:10px 0;\">\n              <div class=\"pjbl-box amber\" style=\"margin:0;\">\n                <h4>🛑 1. <code>break</code> (Berhenti Total)</h4>\n                <p style=\"font-size:13px;\">Langsung menghentikan dan keluar dari seluruh perulangan seketika itu juga.</p>\n                <pre class=\"code-sample\" style=\"margin:6px 0 0; font-size:12px;\">for i in range(1, 6):\n    if i == 4:\n        break\n    print(i)  # Cetak: 1, 2, 3</pre>\n              </div>\n              <div class=\"pjbl-box green\" style=\"margin:0;\">\n                <h4>⏭️ 2. <code>continue</code> (Lewati Putaran Ini)</h4>\n                <p style=\"font-size:13px;\">Melewati sisa baris pada putaran saat ini saja, lalu lanjut ke angka berikutnya.</p>\n                <pre class=\"code-sample\" style=\"margin:6px 0 0; font-size:12px;\">for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)  # Cetak: 1, 2, 4, 5</pre>\n              </div>\n            </div>\n          ",
          "labMini": {
            "id": "lab_6_3",
            "kodeLab": "LAB 6.3",
            "judul": "Lab Khas Cisco: Melewati PC yang Sedang Rusak dengan continue",
            "estimasi": "4 Menit",
            "skenario": "Dari komputer nomor 1 sampai 5, komputer nomor <code>3</code> sedang diperbaiki sehingga harus dilewati. Gunakan <code>if i == 3: continue</code> agar hanya angka <code>1, 2, 4, 5</code> yang dicetak!",
            "petunjuk": "Jalankan kode di bawah dan perhatikan angka 3 otomatis dilewati oleh continue!",
            "starterCode": "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)",
            "solusiCode": "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)",
            "defaultStdin": "",
            "testCases": [
              {
                "nama": "Mencetak 1, 2, 4, 5 (melewati angka 3)",
                "input": "",
                "expected": "1\n2\n4\n5",
                "strictMatch": true
              }
            ]
          }
        },
        {
          "kodeSub": "6.4",
          "judulSub": "Pola Akumulator: Menjumlahkan Harga Banyak Barang di Dalam Loop",
          "sumberBadge": "Algoritma Kasir Multi-Item",
          "kontenHTML": "\n            <p>Bagaimana jika pembeli membeli 3 macam barang dan kasir ingin menjumlahkan semuanya menggunakan perulangan? Kita gunakan <strong>Pola Variabel Akumulator</strong>:</p>\n            <ol style=\"margin-left:20px; font-size:13.5px; margin-bottom:10px;\">\n              <li>Siapkan wadah <code>total = 0</code> <strong>sebelum</strong> perulangan dimulai.</li>\n              <li>Di dalam setiap putaran <code>for</code>, baca harga barang lalu tambahkan ke <code>total</code> dengan <code>total += harga</code>.</li>\n              <li>Setelah perulangan selesai (tidak menjorok lagi), cetak nilai akhir <code>total</code>!</li>\n            </ol>\n            <pre class=\"code-sample\">total = 0\nfor urutan in range(1, 4):\n    harga = int(input())\n    total += harga\n\nprint(\"Total 3 Barang:\", total)</pre>\n          ",
          "labMini": {
            "id": "lab_6_4",
            "kodeLab": "LAB 6.4",
            "judul": "Menjumlahkan Harga 3 Barang Belanjaan dengan Perulangan for",
            "estimasi": "4 Menit",
            "skenario": "Program di bawah menggunakan perulangan <code>for</code> sebanyak 3 kali untuk membaca 3 harga barang menggunakan <code>int(input())</code> dan menjumlahkannya ke variabel <code>total</code>. Uji dan periksa hasilnya!",
            "petunjuk": "Pastikan total = 0 di luar for, total += harga di dalam for, dan print(total) sejajar kembali di luar for.",
            "starterCode": "total = 0\n\nfor i in range(3):\n    harga = int(input())\n    total += harga\n\nprint(total)",
            "solusiCode": "total = 0\nfor i in range(3):\n    harga = int(input())\n    total += harga\nprint(total)",
            "defaultStdin": "20000\n30000\n50000",
            "testCases": [
              {
                "input": "20000\n30000\n50000",
                "expected": "100000"
              },
              {
                "input": "15000\n25000\n10000",
                "expected": "50000"
              }
            ]
          }
        },
        {
          "kodeSub": "6.5",
          "judulSub": "Integrasi Utuh Bab 1–6: Cetak Biru Proyek Akhir Kasir PjBL",
          "sumberBadge": "Jembatan Menuju Proyek Akhir PjBL",
          "kontenHTML": "\n            <p>Selamat! Kamu sudah mempelajari keseluruhan fondasi pemrograman Python setara modul <strong>Cisco Python Essentials 1</strong> dan <strong>Kurikulum Merdeka SMK TKJ</strong>. Perhatikan bagaimana keenam bab yang telah kamu pelajari bersatu di dalam <strong>Program Kasir Toko Sederhana</strong>:</p>\n            <table class=\"data-table\">\n              <thead>\n                <tr><th>Bagian Program Kasir</th><th>Materi Bab yang Dipakai</th><th>Potongan Kode Inti</th></tr>\n              </thead>\n              <tbody>\n                <tr><td><strong>1. Input Data Transaksi</strong></td><td>Bab 2 &amp; Bab 3</td><td><code>nama = input()</code>, <code>harga = int(input())</code>, <code>jml = int(input())</code></td></tr>\n                <tr><td><strong>2. Hitung Total Kotor</strong></td><td>Bab 4 (Operator <code>*</code>)</td><td><code>total = harga * jml</code></td></tr>\n                <tr><td><strong>3. Cek Potongan Diskon</strong></td><td>Bab 5 (<code>if - else</code>)</td><td><code>if total &gt;= 100000: diskon = 10000</code></td></tr>\n                <tr><td><strong>4. Cetak Struk Rapi</strong></td><td>Bab 1, 2, &amp; 6</td><td><code>print(\"=\" * 25)</code>, <code>print(\"Bayar:\", total - diskon)</code></td></tr>\n              </tbody>\n            </table>\n          ",
          "labMini": {
            "id": "lab_6_5",
            "kodeLab": "LAB 6.5",
            "judul": "Gladi Bersih Mini-Kasir Sebelum Masuk Ruang Proyek PjBL",
            "estimasi": "5 Menit",
            "skenario": "Sebagai pemanasan terakhir, jalankan dan periksa simulasi mini-kasir lengkap di bawah ini (input nama barang, harga, jumlah, cek diskon Rp10.000 jika total >= 100000, lalu cetak total bayar)!",
            "petunjuk": "Kode sudah lengkap: klik Jalankan atau Periksa Lab untuk melihat alur kasir bekerja sempurna!",
            "starterCode": "barang = input()\nharga = int(input())\njumlah = int(input())\n\ntotal = harga * jumlah\nif total >= 100000:\n    diskon = 10000\nelse:\n    diskon = 0\n\nbayar = total - diskon\nprint(\"Barang:\", barang)\nprint(\"Bayar :\", bayar)",
            "solusiCode": "barang = input()\nharga = int(input())\njumlah = int(input())\ntotal = harga * jumlah\nif total >= 100000:\n    diskon = 10000\nelse:\n    diskon = 0\nbayar = total - diskon\nprint(\"Barang:\", barang)\nprint(\"Bayar :\", bayar)",
            "defaultStdin": "Mouse\n50000\n3",
            "testCases": [
              {
                "input": "Mouse\n50000\n3",
                "expected": "Barang: Mouse\nBayar : 140000",
                "requiredTokens": [
                  "140000"
                ]
              },
              {
                "input": "Kabel\n20000\n2",
                "expected": "Barang: Kabel\nBayar : 40000",
                "requiredTokens": [
                  "40000"
                ]
              }
            ]
          }
        }
      ],
      "contohKode": "# Contoh Lengkap Bab 6: Mencetak Daftar Perangkat & Menjumlahkan Anggaran Lab\nprint(\"=\" * 34)\nprint(\"DAFTAR PENGECEKAN PC LAB TKJ\")\nprint(\"=\" * 34)\nfor nomor in range(1, 6):\n    if nomor == 4:\n        print(f\"PC-{nomor}: Sedang Maintenance (Dilewati)\")\n        continue\n    print(f\"PC-{nomor}: Online & Siap Praktik\")\n\ntotal_angka = 0\nfor i in range(1, 6):\n    total_angka += i\nprint(\"Akumulasi 1 s.d. 5 =\", total_angka)",
      "rangkuman": "1) for i in range(1, N + 1): mengulang angka berurutan dari 1 sampai N. 2) while mengulang blok kode selama syarat bernilai True (wajib ada pengubah variabel agar tidak Infinite Loop). 3) break menghentikan perulangan seketika, sedangkan continue melewati 1 putaran saat ini. 4) Pola akumulator (total = 0 lalu total += nilai di dalam loop) digunakan untuk menjumlahkan banyak data."
    }
  ],
  "proyekPjBL": {
    "judul": "Proyek PjBL: Program Kasir Toko Sederhana",
    "skenario": "Buatlah program kasir sederhana menggunakan Python! Program membaca 3 masukan: (1) Nama Barang, (2) Harga Satuan, dan (3) Jumlah Beli. Program kemudian menghitung Total Belanja (harga * jumlah). Jika Total Belanja >= 100000, pembeli mendapat potongan diskon Rp 10000. Terakhir, tampilkan struk belanja ke layar.",
    "templateKodeProyek": "# ==========================================================\n# PROYEK PjBL: PROGRAM KASIR TOKO SEDERHANA\n# ==========================================================\n\n# 1. Membaca Input Pembelian (Bab 2 & Bab 3)\nnama_barang  = input()\nharga_satuan = int(input())\njumlah_beli  = int(input())\n\n# 2. Menghitung Total Belanja (Bab 4: Perkalian)\ntotal = harga_satuan * jumlah_beli\n\n# 3. Mengecek Diskon Belanja (Bab 5: Percabangan if-else)\n# Jika total belanja minimal 100000, dapat potongan diskon 10000\nif total >= 100000:\n    diskon = 10000\n    status = \"Dapat Diskon\"\nelse:\n    diskon = 0\n    status = \"Tanpa Diskon\"\n\ntotal_bayar = total - diskon\n\n# 4. Menampilkan Struk Kasir ke Layar (Bab 1: print)\nprint(\"Barang :\", nama_barang)\nprint(\"Total  :\", total)\nprint(\"Status :\", status)\nprint(\"Bayar  :\", total_bayar)",
    "testCasesProyek": [
      {
        "nama": "Pembelian 1: Beli 3 Mouse @50000 (Total 150000 -> Dapat Diskon 10000)",
        "input": "Mouse\n50000\n3",
        "expected": "Barang : Mouse\nTotal  : 150000\nStatus : Dapat Diskon\nBayar  : 140000",
        "requiredTokens": [
          "140000"
        ]
      },
      {
        "nama": "Pembelian 2: Beli 2 Flashdisk @35000 (Total 70000 -> Tanpa Diskon)",
        "input": "Flashdisk\n35000\n2",
        "expected": "Barang : Flashdisk\nTotal  : 70000\nStatus : Tanpa Diskon\nBayar  : 70000",
        "requiredTokens": [
          "70000"
        ]
      },
      {
        "nama": "Pembelian 3: Beli 1 Keyboard @100000 (Total 100000 -> Dapat Diskon 10000)",
        "input": "Keyboard\n100000\n1",
        "expected": "Barang : Keyboard\nTotal  : 100000\nStatus : Dapat Diskon\nBayar  : 90000",
        "requiredTokens": [
          "90000"
        ]
      }
    ]
  },
  "glosarium": [
    {
      "istilah": "Accumulator (Akumulator)",
      "kategori": "Pola Algoritma",
      "definisi": "Variabel penampung (misal total = 0) yang nilainya ditambah secara bertahap di dalam perulangan."
    },
    {
      "istilah": "Algoritma",
      "kategori": "Dasar Pemrograman",
      "definisi": "Urutan langkah-langkah logis dan teratur untuk menyelesaikan suatu masalah."
    },
    {
      "istilah": "Auto-Grader",
      "kategori": "Test Engine",
      "definisi": "Fitur pemeriksa kode otomatis di dalam e-modul yang langsung menilai jawaban praktik koding siswa."
    },
    {
      "istilah": "Boolean (bool)",
      "kategori": "Tipe Data Python",
      "definisi": "Tipe data sederhana yang hanya memiliki dua nilai, yaitu True (Benar) atau False (Salah)."
    },
    {
      "istilah": "Break",
      "kategori": "Perulangan (Cisco)",
      "definisi": "Kata kunci untuk langsung menghentikan dan keluar dari seluruh perulangan seketika itu juga."
    },
    {
      "istilah": "Computational Thinking",
      "kategori": "Dasar Pemrograman",
      "definisi": "Pola berpikir pemecahan masalah melalui 4 pilar: Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma."
    },
    {
      "istilah": "Continue",
      "kategori": "Perulangan (Cisco)",
      "definisi": "Kata kunci untuk melewati sisa perintah pada putaran saat ini saja lalu melompat ke putaran berikutnya."
    },
    {
      "istilah": "Dynamic Typing",
      "kategori": "Konsep Python",
      "definisi": "Kemampuan Python mengenali tipe data variabel secara otomatis tanpa perlu deklarasi tipe di awal."
    },
    {
      "istilah": "Elif (Else If)",
      "kategori": "Percabangan",
      "definisi": "Pilihan kondisi tambahan di antara if dan else apabila terdapat lebih dari dua pilihan keputusan."
    },
    {
      "istilah": "Else",
      "kategori": "Percabangan",
      "definisi": "Bagian percabangan yang dijalankan jika seluruh kondisi if/elif di atasnya bernilai salah."
    },
    {
      "istilah": "Escape Character (\\n, \\t)",
      "kategori": "Sintaks Python",
      "definisi": "Karakter khusus diawali garis miring terbalik seperti \\n (baris baru) dan \\t (tabulasi kolom)."
    },
    {
      "istilah": "Float",
      "kategori": "Tipe Data Python",
      "definisi": "Tipe data untuk menyimpan angka desimal/pecahan dengan menggunakan tanda titik (contoh: 3.14 atau 10.5)."
    },
    {
      "istilah": "Flowchart (Diagram Alir)",
      "kategori": "Dasar Pemrograman",
      "definisi": "Gambar bagan berisi simbol standar ISO untuk menjelaskan urutan langkah algoritma."
    },
    {
      "istilah": "For Loop",
      "kategori": "Perulangan",
      "definisi": "Perintah perulangan di Python untuk menjalankan kode berulang kali sesuai rentang range() yang ditentukan."
    },
    {
      "istilah": "f-String (f\"...\")",
      "kategori": "Format Teks",
      "definisi": "Cara modern Python 3.6+ menyisipkan nilai variabel langsung ke dalam teks menggunakan kurung kurawal {variabel}."
    },
    {
      "istilah": "If",
      "kategori": "Percabangan",
      "definisi": "Kata kunci percabangan ('Jika') untuk mengecek apakah suatu syarat bernilai benar."
    },
    {
      "istilah": "Indentasi (Spasi Menjorok)",
      "kategori": "Sintaks Python",
      "definisi": "Jarak spasi menjorok ke dalam (4 spasi) di bawah baris if, else, for, atau while sebagai penanda blok kode."
    },
    {
      "istilah": "IndentationError",
      "kategori": "Pesan Error",
      "definisi": "Pesan kesalahan ketika baris di bawah if/for/while lupa diberi spasi menjorok ke dalam."
    },
    {
      "istilah": "Infinite Loop",
      "kategori": "Perulangan",
      "definisi": "Kondisi perulangan while yang tidak pernah berhenti karena syarat kondisinya selalu bernilai True."
    },
    {
      "istilah": "Input()",
      "kategori": "Fungsi Python",
      "definisi": "Perintah Python untuk membaca ketikan yang dimasukkan oleh pengguna melalui keyboard."
    },
    {
      "istilah": "Integer (int)",
      "kategori": "Tipe Data Python",
      "definisi": "Tipe data untuk menyimpan angka bulat utuh tanpa koma desimal (contoh: 10, 25, 100_000)."
    },
    {
      "istilah": "Interpreter",
      "kategori": "Konsep Python (Cisco)",
      "definisi": "Program penerjemah yang membaca dan mengeksekusi kode sumber Python baris demi baris secara langsung."
    },
    {
      "istilah": "Keyword Arguments (sep & end)",
      "kategori": "Fungsi print() (Cisco)",
      "definisi": "Argumen bernama pada print() untuk mengubah pemisah antar-data (sep=) atau akhiran baris (end=)."
    },
    {
      "istilah": "Komentar (#)",
      "kategori": "Sintaks Python",
      "definisi": "Catatan di dalam kode program yang diawali tanda pagar (#) dan diabaikan oleh komputer saat program dijalankan."
    },
    {
      "istilah": "Literal",
      "kategori": "Konsep Python (Cisco)",
      "definisi": "Notasi untuk menuliskan nilai tetap secara langsung di dalam kode sumber (seperti 100, 'TKJ', atau True)."
    },
    {
      "istilah": "Modulo (%)",
      "kategori": "Operator Matematika",
      "definisi": "Simbol persen (%) di Python untuk menghitung sisa hasil pembagian (contoh: 17 % 5 hasilnya 2)."
    },
    {
      "istilah": "NameError",
      "kategori": "Pesan Error",
      "definisi": "Pesan kesalahan saat memanggil nama variabel atau perintah yang salah ketik atau belum dibuat."
    },
    {
      "istilah": "N-Gain",
      "kategori": "Evaluasi",
      "definisi": "Nilai indeks peningkatan hasil belajar siswa dari perbandingan nilai Pre-Test dan Post-Test."
    },
    {
      "istilah": "PEP 8 & Snake Case",
      "kategori": "Standar Industri",
      "definisi": "Panduan resmi gaya penulisan Python yang menganjurkan nama variabel berhuruf kecil dengan garis bawah (nama_barang)."
    },
    {
      "istilah": "Print()",
      "kategori": "Fungsi Python",
      "definisi": "Perintah dasar Python untuk menampilkan tulisan atau angka ke layar terminal."
    },
    {
      "istilah": "Project Based Learning (PjBL)",
      "kategori": "Model Pembelajaran",
      "definisi": "Model belajar melalui tahapan pembuatan proyek nyata secara bertahap."
    },
    {
      "istilah": "Pseudocode",
      "kategori": "Dasar Pemrograman",
      "definisi": "Deskripsi langkah algoritma menggunakan kode semu terstruktur yang mudah diterjemahkan ke bahasa pemrograman."
    },
    {
      "istilah": "Range()",
      "kategori": "Perulangan",
      "definisi": "Fungsi pembuat deretan angka berurutan pada perulangan for, contohnya range(1, 6) menghasilkan angka 1 sampai 5."
    },
    {
      "istilah": "Shortcut Operators (+=, -=)",
      "kategori": "Operator (Cisco)",
      "definisi": "Operator penugasan singkat seperti total += harga yang setara dengan total = total + harga."
    },
    {
      "istilah": "String (str)",
      "kategori": "Tipe Data Python",
      "definisi": "Tipe data berupa teks/tulisan yang selalu diapit oleh tanda petik (contoh: \"SMKN 4 Malang\")."
    },
    {
      "istilah": "SyntaxError",
      "kategori": "Pesan Error",
      "definisi": "Pesan kesalahan karena penulisan kode melanggar aturan Python, seperti lupa tanda titik dua (:) atau tanda kurung."
    },
    {
      "istilah": "Type()",
      "kategori": "Fungsi Python",
      "definisi": "Fungsi bawaan Python untuk memeriksa jenis tipe data suatu nilai atau variabel."
    },
    {
      "istilah": "Variabel",
      "kategori": "Dasar Pemrograman",
      "definisi": "Wadah atau tempat menyimpan nilai data di dalam memori program (contoh: nama = \"Budi\")."
    },
    {
      "istilah": "While Loop",
      "kategori": "Perulangan",
      "definisi": "Perintah perulangan yang terus mengulang blok kode selama syarat kondisinya masih bernilai benar (True)."
    }
  ]
};
