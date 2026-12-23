/* ------------------------------------------------------------------
   ISI WEB PORTO
   Semua teks dan gambar karya diatur dari file ini.

   Menambah karya: salin satu blok { ... } di KARYA, ganti isinya,
   lalu taruh gambarnya di folder "gambar".

   utama : true  = tampil besar di bagian "Karya pilihan"
   pembuka       = gambar besar di halaman proyek. Kosongkan kalau sama
                   dengan sampul, atau isi false kalau tidak perlu
   sampul.jenis  = hp | jendela | poster | penuh
   bagian.tata   = hp | satu | dua | tiga | rata | lima | video
------------------------------------------------------------------- */

const PROFIL = {
  nama: "Delon Villarel Agnanta",
  email: "delonagnanta8@gmail.com",
  instagram: "delonagnanta",
  cv: "cv-delon-villarel-agnanta.pdf",
  /* [tahun, peran, tempat atau acara], dari yang paling lama */
  pengalaman: [
    ["2023", "Perancang pementasan", "Sloud Bash 3, SMAK St. Louis 2 Surabaya"],
    ["2024", "Koordinator Divisi Supporter", "Ubaya Games, Fakultas Teknik"],
    ["2024", "Divisi Perlengkapan", "Industrial Games Ubaya"],
    ["2024", "Official dan dokumentasi tim futsal Ubaya", "UNEJ Cup"],
    ["2024, 2025", "Koordinator cabang olahraga futsal", "Rector Cup Ubaya"],
    ["2024–2026", "Koordinator publikasi, dekorasi, dan dokumentasi", "UKM Sepak Bola dan Futsal Ubaya"],
    ["2026", "Desainer e-book, kerja praktik", "CV Mitra Usaha Sejati"],
    ["2026", "Koordinator lapangan", "2026 Women’s and U23 Men’s Futsal Championship Indonesia, Bay Arena"],
    ["2026", "Tim konten dan koordinator lapangan", "Bay Arena League"]
  ],
  pendidikan: [
    ["2020–2023", "SMAK St. Louis 2 Surabaya", "MIPA"],
    ["2023–sekarang", "Universitas Surabaya", "Teknik Informatika"]
  ]
};

const KARYA = [
  {
    id: "mytelkomsel",
    judul: "Redesign MyTelkomsel",
    jenis: "UI/UX dan aplikasi Android",
    tahun: "2026",
    utama: true,
    peran: "Riset, desain UI/UX, pengembangan aplikasi",
    alat: "Figma, Kotlin, Android Studio",
    latar: "#d9001f", tinta: "#ffffff",
    sampul: { jenis: "hp", gambar: ["tsel-app-b1", "tsel-app-a1", "tsel-app-c3"] },
    ringkas: "Merancang ulang empat hal yang paling sering dicari di MyTelkomsel: cek kuota, beli paket, minta bantuan, dan lihat riwayat.",
    catatan: "Tugas akhir, masih berjalan. Ini konsep mandiri dan bukan proyek resmi Telkomsel.",
    bagian: [
      {
        judul: "Masalahnya",
        teks: "Ulasan pengguna, survei, wawancara, dan usability testing dikelompokkan dengan affinity diagram. Empat masalah ini muncul paling jelas.",
        poin: [
          "Beranda penuh promosi, jadi kuota dan fitur utama tidak menonjol.",
          "Paket terbagi ke terlalu banyak kelompok, sulit dicari dan dibandingkan.",
          "Bantuan sulit ditemukan dan tidak ada saluran pengaduan yang jelas.",
          "Riwayat pembelian tersembunyi di dalam menu."
        ]
      },
      {
        judul: "Dari alur ke wireframe",
        teks: "Setiap alur disederhanakan dulu, baru digambar layarnya. Di halaman paket, semua pilihan digabung menjadi satu daftar dengan filter kuota, masa aktif, dan urutan harga.",
        tata: "tiga",
        gambar: [["tsel-flow", "User flow pembelian paket"], ["tsel-wf1", "Wireframe beranda"], ["tsel-wf2", "Wireframe beli paket"]]
      },
      {
        judul: "Kuota terlihat sejak layar pertama",
        teks: "Sisa kuota, pulsa, dan masa aktif ada di kartu paling atas. Banner dibatasi satu, dan pembayaran selesai dalam satu jalur.",
        tata: "hp",
        gambar: [["tsel-app-a1", "Beranda"], ["tsel-app-a2", "Detail kuota"], ["tsel-app-b1", "Beli paket"], ["tsel-app-b2", "Pembayaran"], ["tsel-app-b4", "Transaksi berhasil"]]
      },
      {
        judul: "Bantuan dan riwayat tidak lagi tersembunyi",
        teks: "Pengaduan punya formulir dan status yang bisa dipantau. Riwayat dibuka lewat menu Akun dan langsung menampilkan transaksi terbaru.",
        tata: "hp",
        gambar: [["tsel-app-c1", "Bantuan"], ["tsel-app-c2", "Formulir pengaduan"], ["tsel-app-c4", "Status laporan"], ["tsel-app-d2", "Riwayat transaksi"], ["tsel-app-d3", "Rincian transaksi"]]
      }
    ]
  },
  {
    id: "ugly-duck",
    judul: "Ugly Duck",
    jenis: "Buku cerita anak",
    tahun: "2026",
    utama: true,
    peran: "Ilustrasi dan tata letak",
    alat: "Affinity",
    latar: "#57c3f1", tinta: "#0c2a3a",
    sampul: { jenis: "poster", gambar: ["bebek-sampul"] },
    ringkas: "Buku cerita bergambar tentang bebek kecil yang berbeda dari saudaranya, disiapkan sebagai booklet A5 siap cetak.",
    catatan: "Adaptasi dongeng klasik Itik Buruk Rupa.",
    bagian: [
      {
        judul: "Satu danau, satu gaya gambar",
        teks: "Garis tebal, warna cerah, dan kotak teks berbingkai bunga dipakai dari halaman pertama sampai terakhir supaya anak mudah mengikuti ceritanya.",
        tata: "satu",
        gambar: [["bebek-01", "Telur terakhir belum juga menetas"]]
      },
      {
        judul: "Suasana ikut berubah",
        teks: "Langit cerah saat bermain, jingga saat Ugly Duck pergi sendirian, lalu cerah lagi ketika ia bertemu kawanan angsa.",
        tata: "dua",
        gambar: [["bebek-05", "Tidak diajak bermain"], ["bebek-15", "Pergi dari rumah"], ["bebek-19", "Bersembunyi di danau"], ["bebek-25", "Melihat angsa mendarat"], ["bebek-29", "Bertemu kawanan angsa"], ["bebek-31", "Akhir cerita"]]
      }
    ]
  },
  {
    id: "titik-koma",
    judul: "Titik Koma",
    jenis: "Branding kafe",
    tahun: "2025",
    utama: true,
    peran: "Logo, ilustrasi, poster",
    alat: "Adobe Illustrator",
    latar: "#8dbb6c", tinta: "#22300f",
    sampul: { jenis: "penuh", gambar: ["koma-poster"] },
    pembuka: { jenis: "poster", gambar: ["koma-poster"] },
    ringkas: "Konsep rebranding kedai kopi bergaya Art Nouveau: kopi sebagai jeda, bukan sesuatu yang diburu-buru.",
    catatan: "Tugas kuliah, bukan proyek resmi Titik Koma.",
    bagian: [
      {
        judul: "Poster pembukaan",
        teks: "Dua penari menggambarkan kegembiraan yang sederhana. Tekstur kasar memberi kesan poster cetak lama."
      },
      {
        judul: "Tangan, cangkir, dan jeda",
        teks: "Tangan yang mengangkat cangkir menjadi tanda berhenti sejenak. Hurufnya digambar melengkung mengikuti uap kopi, dengan hijau zaitun dan kuning hangat sebagai warna utama.",
        tata: "satu",
        gambar: [["koma-logo", "Logo"]]
      }
    ]
  },
  {
    id: "bullet-mania",
    judul: "Bullet Mania",
    jenis: "Game PC",
    tahun: "2026",
    utama: true,
    peran: "Desain game dan pengembangan",
    alat: "GameMaker, Affinity",
    latar: "#060818", tinta: "#d8fbff",
    sampul: { jenis: "penuh", gambar: ["mania-main34"] },
    ringkas: "Game bullet hell bertema neon. Pemain membaca pola peluru, menjaga inti kapal, dan mengalahkan lima bos.",
    catatan: "Proyek tim berdua.",
    bagian: [
      {
        judul: "Semua digambar dengan kode",
        teks: "Kapal, musuh, peluru, dan bos dibuat dari bentuk dasar yang digambar langsung oleh game, tanpa gambar dari luar. Setiap musuh punya warna sendiri supaya ancamannya cepat terbaca.",
        tata: "satu",
        gambar: [["mania-karakter", "Kapal pemain, musuh, dan bos"]]
      },
      {
        judul: "Dua puluh tahap, lima bos",
        teks: "Di antara sektor ada toko untuk meningkatkan senjata dan pelindung. Setelah tamat, mode tanpa akhir mengacak formasi musuh. Kontrol bisa diatur ulang dan skor tersimpan di papan peringkat lokal.",
        tata: "dua",
        gambar: [["mania-main6", "Gelombang awal"], ["mania-main48", "Melawan bos Echo Sentinel"]]
      },
      {
        judul: "Poster",
        teks: "Kelima bos mengelilingi satu kapal kecil di atas grid neon.",
        tata: "satu",
        sempit: true,
        gambar: [["mania-poster", "Poster Bullet Mania"]]
      }
    ]
  },
  {
    id: "vitaguard",
    judul: "VitaGuard",
    jenis: "Web konsultasi kesehatan",
    tahun: "2026",
    utama: true,
    peran: "Desain dan pengembangan web",
    alat: "Laravel, PHP, MySQL, Bootstrap",
    latar: "#0d5fe0", tinta: "#ffffff",
    sampul: { jenis: "jendela", gambar: ["vita-m-menu"] },
    ringkas: "Web untuk memilih dokter, membuat janji, dan berkonsultasi lewat chat, dengan halaman berbeda untuk member, dokter, dan admin.",
    catatan: "Dibangun di atas template Medilab dan AdminLTE. Nama dan percakapan pada gambar adalah data contoh.",
    bagian: [
      {
        judul: "Dari memilih dokter sampai konsultasi",
        teks: "Member melihat daftar dokter beserta biayanya, memesan jadwal, lalu mengobrol langsung setelah dokter menerima.",
        tata: "dua",
        jendela: true,
        gambar: [["vita-m-doc", "Daftar dokter"], ["vita-m-chat", "Chat dari sisi member"]]
      },
      {
        judul: "Dokter punya ruang kerjanya sendiri",
        teks: "Permintaan baru, konsultasi yang berjalan, dan riwayat pasien ada di satu dashboard.",
        tata: "dua",
        jendela: true,
        gambar: [["vita-d-dash", "Dashboard dokter"], ["vita-d-chat", "Chat dari sisi dokter"]]
      },
      {
        judul: "Admin mengelola semua data",
        teks: "Layanan, kategori, dokter, artikel, transaksi, dan member dikelola dari satu tempat. Setiap peran hanya bisa membuka halamannya sendiri.",
        tata: "dua",
        jendela: true,
        gambar: [["vita-a-dash", "Dashboard admin"], ["vita-a-serv", "Kelola layanan"]]
      }
    ]
  },
  {
    id: "jastipgo",
    judul: "JasTipGo",
    jenis: "Aplikasi jasa titip",
    tahun: "2026",
    utama: true,
    peran: "Pengembangan aplikasi",
    alat: "Flutter, PHP, MySQL",
    latar: "#e9dcfa", tinta: "#2c1a4d",
    sampul: { jenis: "jendela", gambar: ["jastip-katalog"] },
    ringkas: "Aplikasi titip beli barang dari luar negeri. Satu akun bisa menjadi penitip atau jastiper.",
    catatan: "Proyek tim berdua. Peta dari OpenStreetMap.",
    bagian: [
      {
        judul: "Penitip mencari dan memesan",
        teks: "Barang bisa dicari menurut nama, negara, kategori, dan rentang harga. Kalau barangnya belum ada, penitip bisa mengirim request ke trip yang sedang dibuka.",
        tata: "dua",
        jendela: true,
        gambar: [["jastip-filter", "Filter dan urutan harga"], ["jastip-request", "Status request barang"]]
      },
      {
        judul: "Perjalanan jastiper bisa dipantau",
        teks: "Jastiper membuka trip dan melakukan check-in GPS dengan foto. Penitip melihat posisinya di peta.",
        tata: "dua",
        jendela: true,
        gambar: [["jastip-trip", "Daftar trip jastiper"], ["jastip-peta", "Pelacakan trip"]]
      }
    ]
  },
  {
    id: "unej-cup",
    judul: "UNEJ Cup 2024",
    jenis: "Fotografi dokumentasi",
    tahun: "2024",
    peran: "Fotografer dokumentasi",
    alat: "Canon EOS 200D",
    latar: "#3a2420", tinta: "#f6e9dc",
    sampul: { jenis: "penuh", gambar: ["foto-gawang"] },
    ringkas: "Tim futsal Ubaya di Jember, dari pemanasan dan briefing sampai duel di lapangan.",
    catatan: "Dokumentasi UKM SB Ubaya.",
    bagian: [
      {
        judul: "Pemanasan di luar",
        teks: "Di tempat parkir stadion, malam hari. Lampu jalan dan lampu gedung menjadi latarnya.",
        tata: "rata",
        gambar: [["foto-lampu-jalan", "Lari kecil"], ["foto-pemanasan", "Peregangan"], ["foto-angkat-kaki", "Angkat lutut"]]
      },
      {
        judul: "Pemanasan di dalam",
        teks: "Beberapa menit terakhir di lapangan untuk kiper dan pemain.",
        tata: "dua",
        gambar: [["foto-kiper-pemanasan", "Kiper bersiap"], ["foto-dua-pemain", "Dua cara bersiap"], ["foto-ayunan", "Setelah menendang"], ["foto-latihan-tembak", "Latihan tembakan"]]
      },
      {
        judul: "Briefing",
        teks: "Kamera masuk ke dalam lingkaran, jadi bahu dan punggung yang kabur ikut membingkai wajah.",
        tata: "dua",
        gambar: [["foto-papan-taktik", "Papan taktik"], ["foto-rangkulan", "Merapat"], ["foto-arahan-putri", "Arahan untuk tim putri"], ["foto-lingkaran", "Di dalam lingkaran"], ["foto-pelatih", "Memberi arahan"], ["foto-mendengar", "Mendengarkan"], ["foto-sebelum-main", "Briefing di tempat parkir"], ["foto-briefing-malam", "Di bawah lampu jalan"]]
      },
      {
        judul: "Satu lawan satu",
        teks: "Momen ketika pemain berhadapan langsung.",
        tata: "dua",
        gambar: [["foto-bawa-bola", "Membawa bola"], ["foto-hadapan", "Berhadapan"], ["foto-rebutan", "Berebut bola"], ["foto-lepas-kawalan", "Menjauh dari kawalan"], ["foto-nomor-sembilan", "Nomor sembilan"], ["foto-bola-keluar", "Bola di garis"]]
      },
      {
        judul: "Di depan gawang",
        teks: "Dari samping dan dari balik jaring, tempat pemain paling banyak bereaksi.",
        tata: "dua",
        gambar: [["foto-kemelut", "Ramai di depan gawang"], ["foto-jaga-gawang", "Kiper merentangkan tangan"], ["foto-tunjuk", "Mengatur pertahanan"], ["foto-bola-datang", "Menunggu bola datang"]]
      },
      {
        judul: "Bola bergerak",
        teks: "Operan, tendangan dari sudut, dan jeda untuk mengambil napas.",
        tata: "dua",
        gambar: [["foto-gocek", "Menggiring bola"], ["foto-tendangan-sudut", "Dari sudut lapangan"], ["foto-siap", "Bersiap menerima bola"], ["foto-operan", "Melepas operan"], ["foto-sepak-pojok", "Tendangan dari sudut"], ["foto-selesai", "Mengambil napas"]]
      }
    ]
  },
  {
    id: "daily-dose-coffee",
    judul: "Your Daily Dose Coffee",
    jenis: "Konten media sosial",
    tahun: "2025",
    peran: "Ilustrasi dan desain",
    alat: "Adobe Illustrator",
    latar: "#f8f1e3", tinta: "#2b2420",
    sampul: { jenis: "poster", gambar: ["kopi-2"] },
    ringkas: "Lima desain story untuk kedai kopi, dengan ilustrasi garis yang digambar sendiri.",
    catatan: "Tugas kuliah.",
    bagian: [
      {
        judul: "Lima story, satu suara",
        teks: "Huruf tebal untuk pesan utama, garis tipis untuk karakternya, dan warna yang diambil dari kopi.",
        tata: "lima",
        gambar: [["kopi-1", "Sapaan pembuka"], ["kopi-2", "Menu hari ini"], ["kopi-3", "Di balik dapur"], ["kopi-4", "Menu favorit"], ["kopi-5", "Kata pelanggan"]]
      },
      {
        judul: "Set ilustrasinya",
        teks: "Karakter dan objek dibuat terpisah supaya bisa dipakai ulang di desain lain.",
        tata: "satu",
        sempit: true,
        gambar: [["kopi-vektor", "Set ilustrasi vektor"]]
      }
    ]
  },
  {
    id: "zine-ulang-tahun",
    judul: "Zine Ulang Tahun",
    jenis: "Zine",
    tahun: "2026",
    peran: "Konsep, tulisan, tata letak",
    alat: "Canva",
    latar: "#f3b6d1", tinta: "#3a0a18",
    sampul: { jenis: "poster", gambar: ["zine-cover"] },
    ringkas: "Zine kecil sepuluh halaman, dibuat sebagai hadiah ulang tahun untuk satu orang.",
    catatan: "Proyek pribadi.",
    bagian: [
      {
        judul: "Foto jadi bahan utama",
        teks: "Potongan photobox berdiri tegak di tepi halaman, lalu tulisannya mengisi ruang di sebelahnya. Foto pertama berdua dibingkai sendiri di halaman lain.",
        tata: "rata",
        gambar: [["zine-koleksi", "Our collection of love"], ["zine-photobox", "Photobox pertama"], ["zine-foto-pertama", "Foto pertama berdua"]]
      },
      {
        judul: "Halaman untuk dibaca dan ditulisi",
        teks: "Ada surat, daftar sepuluh hal, dan satu halaman yang sengaja dikosongkan supaya bisa ditulisi penerimanya.",
        tata: "rata",
        gambar: [["zine-surat", "Surat ulang tahun"], ["zine-sepuluh", "Sepuluh hal"], ["zine-catatan", "Halaman untuk ditulisi"]]
      },
      {
        judul: "Tiap halaman beda suasana",
        teks: "Warna, huruf, dan tekstur berganti di setiap halaman, seperti kumpulan kenangan yang ditempel satu per satu.",
        tata: "rata",
        gambar: [["zine-kalender", "Kalender hari lahir"], ["zine-dua-tahun", "Dua tahun bersama"], ["zine-penutup", "Halaman penutup"]]
      }
    ]
  },
  {
    id: "ebook-mitra-usaha-sejati",
    judul: "E-book Mitra Usaha Sejati",
    jenis: "E-book interaktif",
    tahun: "2026",
    peran: "Desain visual dan prototipe interaktif",
    alat: "Figma, fotografi produk",
    latar: "#0d3b8e", tinta: "#ffffff",
    sampul: { jenis: "poster", gambar: ["ebook-cover"] },
    pembuka: { jenis: "jendela", gambar: ["ebook-cover"] },
    ringkas: "Company profile interaktif untuk pemasok tinta dan jasa percetakan di Sidoarjo, supaya klien bisa menelusuri produknya sendiri.",
    catatan: "Proyek kerja praktik, dikerjakan tim berdua. Merek di halaman katalog masih contoh.",
    bagian: [
      {
        judul: "Lima belas halaman, satu pusat navigasi",
        teks: "Daftar isi menjadi titik pulang. Setiap bab tinggal diklik, dan tautan untuk kembali selalu ada di sudut halaman.",
        tata: "satu",
        gambar: [["ebook-daftar-isi", "Daftar isi"]]
      },
      {
        judul: "Foto gelap membuka bab",
        teks: "Foto mesin dan bahan cetak diberi lapisan biru tua supaya judul putihnya tetap terbaca.",
        tata: "dua",
        gambar: [["ebook-tentang", "Bab 01, tentang kami"], ["ebook-produk", "Bab 02, produk"]]
      },
      {
        judul: "Isinya dibuat lapang",
        teks: "Latar krem, huruf tipis, dan garis halus menjaga halaman tetap tenang. Merah dipakai sebagai aksen.",
        tata: "dua",
        gambar: [["ebook-layanan", "Layanan"], ["ebook-arah", "Visi dan misi"], ["ebook-pengetahuan", "Pengetahuan produk"], ["ebook-alur-pesan", "Alur kerja sama"]]
      },
      {
        judul: "Produk mudah dibandingkan",
        teks: "Setiap lini memakai tabel yang sama: merek, seri, kemasan, dan ketersediaan. Harga diminta lewat satu tombol.",
        tata: "satu",
        gambar: [["ebook-katalog", "Katalog tinta offset"]]
      },
      {
        judul: "Yang dikerjakan",
        poin: [
          "Menggali kebutuhan lewat observasi dan wawancara.",
          "Memotret produk untuk katalog.",
          "Menyusun isi, alur navigasi, dan tampilan setiap halaman.",
          "Membuat pop-up detail merek dan tautan kontak di Figma."
        ]
      }
    ]
  },
  {
    id: "animasi-3d",
    judul: "Halte dan Cinta yang Mengutuk",
    jenis: "Animasi dan diorama 3D",
    tahun: "2025",
    peran: "Animasi, penataan adegan, render",
    alat: "Blender",
    latar: "#e3d6c2", tinta: "#2a2119",
    sampul: { jenis: "penuh", gambar: ["halte"] },
    pembuka: false,
    ringkas: "Dua adegan 3D: seorang pekerja menunggu bus bersama seekor kucing, dan diorama dari legenda Roro Jonggrang.",
    catatan: "Tugas kuliah. Sebagian model dan tekstur memakai aset siap pakai, termasuk tekstur dari Poly Haven.",
    bagian: [
      {
        judul: "Halte",
        teks: "Animasi 71 detik tentang menunggu. Ceritanya disampaikan hanya lewat gerak tubuh, tanpa dialog.",
        tata: "video",
        video: "halte", poster: "halte2"
      },
      {
        judul: "Cinta yang Mengutuk",
        teks: "Diorama berdurasi 17 detik. Kamera mengitari paviliun batu di tengah perbukitan.",
        tata: "video",
        video: "diorama", poster: "diorama"
      }
    ]
  }
];
