export interface AnalogiVisualDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar
  choices: string[];       // Array pilihan jawaban, minimal 3
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const analogiVisualData: AnalogiVisualDataItem[] = [
  // Level Mudah: Analogi Kategori (A adalah kategori B = X adalah kategori Y)
  { id: "analogi1", answer: "Bunga", choices: ["Bunga", "Buah", "Daun"], display: "Apel : Buah = Mawar : __", ttsText: "apel adalah buah mawar adalah", level: "mudah" },
  { id: "analogi2", answer: "Buah", choices: ["Hewan", "Buah", "Bunga"], display: "Kucing : Hewan = Mangga : __", ttsText: "kucing adalah hewan mangga adalah", level: "mudah" },
  { id: "analogi3", answer: "Hewan", choices: ["Hewan", "Tumbuhan", "Benda"], display: "Anjing : Hewan = Bunga : __", ttsText: "anjing adalah hewan bunga adalah", level: "mudah" },
  { id: "analogi4", answer: "Sayur", choices: ["Buah", "Sayur", "Bunga"], display: "Jeruk : Buah = Bayam : __", ttsText: "jeruk adalah buah bayam adalah", level: "mudah" },
  { id: "analogi5", answer: "Kendaraan", choices: ["Hewan", "Kendaraan", "Makanan"], display: "Mobil : Kendaraan = Apel : __", ttsText: "mobil adalah kendaraan apel adalah", level: "mudah" },
  { id: "analogi6", answer: "Buah", choices: ["Sayur", "Buah", "Bunga"], display: "Wortel : Sayur = Pisang : __", ttsText: "wortel adalah sayur pisang adalah", level: "mudah" },
  { id: "analogi7", answer: "Tumbuhan", choices: ["Hewan", "Tumbuhan", "Benda"], display: "Mawar : Tumbuhan = Kucing : __", ttsText: "mawar adalah tumbuhan kucing adalah", level: "mudah" },
  { id: "analogi8", answer: "Makanan", choices: ["Makanan", "Minuman", "Pakaian"], display: "Nasi : Makanan = Susu : __", ttsText: "nasi adalah makanan susu adalah", level: "mudah" },
  { id: "analogi9", answer: "Minuman", choices: ["Makanan", "Minuman", "Buah"], display: "Susu : Minuman = Apel : __", ttsText: "susu adalah minuman apel adalah", level: "mudah" },
  { id: "analogi10", answer: "Pakaian", choices: ["Makanan", "Pakaian", "Kendaraan"], display: "Baju : Pakaian = Mobil : __", ttsText: "baju adalah pakaian mobil adalah", level: "mudah" },
  
  // Level Mudah: Analogi Habitat (A hidup di B = X hidup di Y)
  { id: "analogi11", answer: "Udara", choices: ["Air", "Udara", "Tanah"], display: "Ikan : Air = Burung : __", ttsText: "ikan hidup di air burung hidup di", level: "mudah" },
  { id: "analogi12", answer: "Air", choices: ["Air", "Udara", "Tanah"], display: "Burung : Udara = Ikan : __", ttsText: "burung hidup di udara ikan hidup di", level: "mudah" },
  { id: "analogi13", answer: "Tanah", choices: ["Air", "Udara", "Tanah"], display: "Ikan : Air = Kelinci : __", ttsText: "ikan hidup di air kelinci hidup di", level: "mudah" },
  { id: "analogi14", answer: "Laut", choices: ["Laut", "Darat", "Udara"], display: "Ikan : Laut = Singa : __", ttsText: "ikan hidup di laut singa hidup di", level: "mudah" },
  { id: "analogi15", answer: "Darat", choices: ["Laut", "Darat", "Udara"], display: "Lumba-lumba : Laut = Kucing : __", ttsText: "lumba-lumba hidup di laut kucing hidup di", level: "mudah" },
  
  // Level Mudah: Analogi Warna (A berwarna B = X berwarna Y)
  { id: "analogi16", answer: "Kuning", choices: ["Merah", "Kuning", "Hijau"], display: "Apel : Merah = Pisang : __", ttsText: "apel berwarna merah pisang berwarna", level: "mudah" },
  { id: "analogi17", answer: "Hijau", choices: ["Merah", "Kuning", "Hijau"], display: "Apel : Merah = Bayam : __", ttsText: "apel berwarna merah bayam berwarna", level: "mudah" },
  { id: "analogi18", answer: "Putih", choices: ["Hitam", "Putih", "Coklat"], display: "Susu : Putih = Kopi : __", ttsText: "susu berwarna putih kopi berwarna", level: "mudah" },
  { id: "analogi19", answer: "Biru", choices: ["Merah", "Biru", "Kuning"], display: "Langit : Biru = Matahari : __", ttsText: "langit berwarna biru matahari berwarna", level: "mudah" },
  { id: "analogi20", answer: "Merah", choices: ["Merah", "Biru", "Hijau"], display: "Pisang : Kuning = Apel : __", ttsText: "pisang berwarna kuning apel berwarna", level: "mudah" },
  
  // Level Mudah: Analogi Ukuran (A kecil = X besar, atau sebaliknya)
  { id: "analogi21", answer: "Sangat besar", choices: ["Sangat besar", "Sangat kecil", "Sedang"], display: "Semut : Kecil = Gajah : __", ttsText: "semut itu kecil gajah itu", level: "mudah" },
  { id: "analogi22", answer: "Sangat kecil", choices: ["Sangat besar", "Sangat kecil", "Sedang"], display: "Gajah : Besar = Semut : __", ttsText: "gajah itu besar semut itu", level: "mudah" },
  { id: "analogi23", answer: "Tinggi", choices: ["Pendek", "Tinggi", "Sedang"], display: "Kelinci : Pendek = Jerapah : __", ttsText: "kelinci itu pendek jerapah itu", level: "mudah" },
  { id: "analogi24", answer: "Pendek", choices: ["Pendek", "Tinggi", "Sedang"], display: "Jerapah : Tinggi = Kelinci : __", ttsText: "jerapah itu tinggi kelinci itu", level: "mudah" },
  { id: "analogi25", answer: "Cepat", choices: ["Lambat", "Cepat", "Sedang"], display: "Kura-kura : Lambat = Kelinci : __", ttsText: "kura-kura itu lambat kelinci itu", level: "mudah" },
  
  // Level Sedang: Analogi Fungsi (A digunakan untuk B = X digunakan untuk Y)
  { id: "analogi26", answer: "Menulis", choices: ["Membaca", "Menulis", "Menggambar"], display: "Buku : Membaca = Pensil : __", ttsText: "buku digunakan untuk membaca pensil digunakan untuk", level: "sedang" },
  { id: "analogi27", answer: "Membaca", choices: ["Membaca", "Menulis", "Menggambar"], display: "Pensil : Menulis = Buku : __", ttsText: "pensil digunakan untuk menulis buku digunakan untuk", level: "sedang" },
  { id: "analogi28", answer: "Menggambar", choices: ["Membaca", "Menulis", "Menggambar"], display: "Buku : Membaca = Kuas : __", ttsText: "buku digunakan untuk membaca kuas digunakan untuk", level: "sedang" },
  { id: "analogi29", answer: "Masak", choices: ["Makan", "Masak", "Bersihkan"], display: "Piring : Makan = Kompor : __", ttsText: "piring digunakan untuk makan kompor digunakan untuk", level: "sedang" },
  { id: "analogi30", answer: "Mengemudi", choices: ["Mengemudi", "Membaca", "Masak"], display: "Mobil : Mengemudi = Buku : __", ttsText: "mobil digunakan untuk mengemudi buku digunakan untuk", level: "sedang" },
  
  // Level Sedang: Analogi Asal (A berasal dari B = X berasal dari Y)
  { id: "analogi31", answer: "Berasal dari hewan", choices: ["Berasal dari tumbuhan", "Berasal dari hewan", "Berasal dari tanah"], display: "Susu : Sapi = Telur : __", ttsText: "susu berasal dari sapi telur berasal dari", level: "sedang" },
  { id: "analogi32", answer: "Berasal dari pohon", choices: ["Berasal dari pohon", "Berasal dari hewan", "Berasal dari tanah"], display: "Apel : Pohon apel = Kelapa : __", ttsText: "apel berasal dari pohon apel kelapa berasal dari", level: "sedang" },
  { id: "analogi33", answer: "Berasal dari hewan", choices: ["Berasal dari tumbuhan", "Berasal dari hewan", "Berasal dari tanah"], display: "Madu : Lebah = Susu : __", ttsText: "madu berasal dari lebah susu berasal dari", level: "sedang" },
  { id: "analogi34", answer: "Berasal dari tanah", choices: ["Berasal dari pohon", "Berasal dari hewan", "Berasal dari tanah"], display: "Wortel : Tanah = Apel : __", ttsText: "wortel berasal dari tanah apel berasal dari", level: "sedang" },
  { id: "analogi35", answer: "Berasal dari ayam", choices: ["Berasal dari ayam", "Berasal dari sapi", "Berasal dari pohon"], display: "Susu : Sapi = Telur : __", ttsText: "susu berasal dari sapi telur berasal dari", level: "sedang" },
  
  // Level Sedang: Analogi Suara (A berbunyi B = X berbunyi Y)
  { id: "analogi36", answer: "Meong", choices: ["Guk", "Meong", "Kukuruyuk"], display: "Anjing : Guk = Kucing : __", ttsText: "anjing berbunyi guk kucing berbunyi", level: "sedang" },
  { id: "analogi37", answer: "Guk", choices: ["Guk", "Meong", "Kukuruyuk"], display: "Kucing : Meong = Anjing : __", ttsText: "kucing berbunyi meong anjing berbunyi", level: "sedang" },
  { id: "analogi38", answer: "Kukuruyuk", choices: ["Guk", "Meong", "Kukuruyuk"], display: "Anjing : Guk = Ayam : __", ttsText: "anjing berbunyi guk ayam berbunyi", level: "sedang" },
  { id: "analogi39", answer: "Embek", choices: ["Guk", "Meong", "Embek"], display: "Anjing : Guk = Kambing : __", ttsText: "anjing berbunyi guk kambing berbunyi", level: "sedang" },
  { id: "analogi40", answer: "Moo", choices: ["Guk", "Moo", "Meong"], display: "Anjing : Guk = Sapi : __", ttsText: "anjing berbunyi guk sapi berbunyi", level: "sedang" },
  
  // Level Sedang: Analogi Bentuk (A berbentuk B = X berbentuk Y)
  { id: "analogi41", answer: "Bulat", choices: ["Bulat", "Persegi", "Segitiga"], display: "Bola : Bulat = Kotak : __", ttsText: "bola berbentuk bulat kotak berbentuk", level: "sedang" },
  { id: "analogi42", answer: "Persegi", choices: ["Bulat", "Persegi", "Segitiga"], display: "Kotak : Persegi = Bola : __", ttsText: "kotak berbentuk persegi bola berbentuk", level: "sedang" },
  { id: "analogi43", answer: "Segitiga", choices: ["Bulat", "Persegi", "Segitiga"], display: "Bola : Bulat = Atap : __", ttsText: "bola berbentuk bulat atap berbentuk", level: "sedang" },
  { id: "analogi44", answer: "Panjang", choices: ["Bulat", "Panjang", "Segitiga"], display: "Bola : Bulat = Papan : __", ttsText: "bola berbentuk bulat papan berbentuk", level: "sedang" },
  
  // Level Sedang: Analogi Musim (A terjadi di musim B = X terjadi di musim Y)
  { id: "analogi45", answer: "Dingin", choices: ["Panas", "Dingin", "Hujan"], display: "Salju : Dingin = Api : __", ttsText: "salju terjadi di musim dingin api terjadi di musim", level: "sedang" },
  { id: "analogi46", answer: "Panas", choices: ["Panas", "Dingin", "Hujan"], display: "Api : Panas = Salju : __", ttsText: "api terjadi di musim panas salju terjadi di musim", level: "sedang" },
  { id: "analogi47", answer: "Hujan", choices: ["Panas", "Dingin", "Hujan"], display: "Hujan : Basah = Salju : __", ttsText: "hujan membuat basah salju membuat", level: "sedang" },
  
  // Level Sedang: Analogi Jumlah Kaki (A berkaki B = X berkaki Y)
  { id: "analogi48", answer: "Empat", choices: ["Dua", "Empat", "Enam"], display: "Kucing : Empat = Burung : __", ttsText: "kucing berkaki empat burung berkaki", level: "sedang" },
  { id: "analogi49", answer: "Dua", choices: ["Dua", "Empat", "Enam"], display: "Burung : Dua = Kucing : __", ttsText: "burung berkaki dua kucing berkaki", level: "sedang" },
  { id: "analogi50", answer: "Enam", choices: ["Dua", "Empat", "Enam"], display: "Kucing : Empat = Semut : __", ttsText: "kucing berkaki empat semut berkaki", level: "sedang" },
  
  // Level Sedang: Analogi Bagian Tubuh (A punya B = X punya Y)
  { id: "analogi51", answer: "Sisik", choices: ["Bulu", "Sisik", "Kulit"], display: "Kucing : Bulu = Ikan : __", ttsText: "kucing punya bulu ikan punya", level: "sedang" },
  { id: "analogi52", answer: "Bulu", choices: ["Bulu", "Sisik", "Kulit"], display: "Ikan : Sisik = Burung : __", ttsText: "ikan punya sisik burung punya", level: "sedang" },
  { id: "analogi53", answer: "Sayap", choices: ["Kaki", "Sayap", "Ekor"], display: "Burung : Sayap = Ikan : __", ttsText: "burung punya sayap ikan punya", level: "sedang" },
  { id: "analogi54", answer: "Sirip", choices: ["Kaki", "Sayap", "Sirip"], display: "Burung : Sayap = Ikan : __", ttsText: "burung punya sayap ikan punya", level: "sedang" },
  
  // Level Sedang: Analogi Makanan (A makan B = X makan Y)
  { id: "analogi55", answer: "Daging", choices: ["Rumput", "Daging", "Ikan"], display: "Sapi : Rumput = Singa : __", ttsText: "sapi makan rumput singa makan", level: "sedang" },
  { id: "analogi56", answer: "Rumput", choices: ["Rumput", "Daging", "Ikan"], display: "Singa : Daging = Sapi : __", ttsText: "singa makan daging sapi makan", level: "sedang" },
  { id: "analogi57", answer: "Ikan", choices: ["Rumput", "Daging", "Ikan"], display: "Kucing : Ikan = Sapi : __", ttsText: "kucing makan ikan sapi makan", level: "sedang" },
  
  // Level Sedang: Analogi Waktu (A terjadi di waktu B = X terjadi di waktu Y)
  { id: "analogi58", answer: "Malam", choices: ["Pagi", "Siang", "Malam"], display: "Matahari : Siang = Bulan : __", ttsText: "matahari terlihat di siang bulan terlihat di", level: "sedang" },
  { id: "analogi59", answer: "Siang", choices: ["Pagi", "Siang", "Malam"], display: "Bulan : Malam = Matahari : __", ttsText: "bulan terlihat di malam matahari terlihat di", level: "sedang" },
  { id: "analogi60", answer: "Pagi", choices: ["Pagi", "Siang", "Malam"], display: "Sarapan : Pagi = Makan malam : __", ttsText: "sarapan dilakukan di pagi makan malam dilakukan di", level: "sedang" },
  
  // Level Sulit: Analogi Hubungan (A adalah bagian dari B = X adalah bagian dari Y)
  { id: "analogi61", answer: "Bagian dari pohon", choices: ["Bagian dari pohon", "Bagian dari hewan", "Bagian dari rumah"], display: "Sayap : Burung = Daun : __", ttsText: "sayap adalah bagian dari burung daun adalah bagian dari", level: "sulit" },
  { id: "analogi62", answer: "Bagian dari hewan", choices: ["Bagian dari pohon", "Bagian dari hewan", "Bagian dari rumah"], display: "Daun : Pohon = Sayap : __", ttsText: "daun adalah bagian dari pohon sayap adalah bagian dari", level: "sulit" },
  { id: "analogi63", answer: "Bagian dari rumah", choices: ["Bagian dari pohon", "Bagian dari hewan", "Bagian dari rumah"], display: "Sayap : Burung = Atap : __", ttsText: "sayap adalah bagian dari burung atap adalah bagian dari", level: "sulit" },
  
  // Level Sulit: Analogi Aksi (A melakukan B = X melakukan Y)
  { id: "analogi64", answer: "Terbang", choices: ["Berlari", "Terbang", "Berenang"], display: "Kucing : Berlari = Burung : __", ttsText: "kucing bisa berlari burung bisa", level: "sulit" },
  { id: "analogi65", answer: "Berenang", choices: ["Berlari", "Terbang", "Berenang"], display: "Burung : Terbang = Ikan : __", ttsText: "burung bisa terbang ikan bisa", level: "sulit" },
  { id: "analogi66", answer: "Berlari", choices: ["Berlari", "Terbang", "Berenang"], display: "Ikan : Berenang = Kucing : __", ttsText: "ikan bisa berenang kucing bisa", level: "sulit" },
  
  // Level Sulit: Analogi Material (A terbuat dari B = X terbuat dari Y)
  { id: "analogi67", answer: "Terbuat dari kayu", choices: ["Terbuat dari kayu", "Terbuat dari besi", "Terbuat dari kaca"], display: "Kertas : Kayu = Sendok : __", ttsText: "kertas terbuat dari kayu sendok terbuat dari", level: "sulit" },
  { id: "analogi68", answer: "Terbuat dari besi", choices: ["Terbuat dari kayu", "Terbuat dari besi", "Terbuat dari kaca"], display: "Sendok : Besi = Kertas : __", ttsText: "sendok terbuat dari besi kertas terbuat dari", level: "sulit" },
  { id: "analogi69", answer: "Terbuat dari kaca", choices: ["Terbuat dari kayu", "Terbuat dari besi", "Terbuat dari kaca"], display: "Kertas : Kayu = Jendela : __", ttsText: "kertas terbuat dari kayu jendela terbuat dari", level: "sulit" },
  
  // Level Sulit: Analogi Suhu (A panas = X dingin, atau sebaliknya)
  { id: "analogi70", answer: "Dingin", choices: ["Panas", "Dingin", "Sedang"], display: "Api : Panas = Es : __", ttsText: "api itu panas es itu", level: "sulit" },
  { id: "analogi71", answer: "Panas", choices: ["Panas", "Dingin", "Sedang"], display: "Es : Dingin = Api : __", ttsText: "es itu dingin api itu", level: "sulit" },
  
  // Level Sulit: Analogi Kecepatan (A cepat = X lambat)
  { id: "analogi72", answer: "Lambat", choices: ["Cepat", "Lambat", "Sedang"], display: "Pesawat : Cepat = Kura-kura : __", ttsText: "pesawat itu cepat kura-kura itu", level: "sulit" },
  { id: "analogi73", answer: "Cepat", choices: ["Cepat", "Lambat", "Sedang"], display: "Kura-kura : Lambat = Pesawat : __", ttsText: "kura-kura itu lambat pesawat itu", level: "sulit" },
  
  // Level Sulit: Analogi Sifat (A lembut = X keras)
  { id: "analogi74", answer: "Keras", choices: ["Lembut", "Keras", "Sedang"], display: "Kapas : Lembut = Batu : __", ttsText: "kapas itu lembut batu itu", level: "sulit" },
  { id: "analogi75", answer: "Lembut", choices: ["Lembut", "Keras", "Sedang"], display: "Batu : Keras = Kapas : __", ttsText: "batu itu keras kapas itu", level: "sulit" },
  
  // Level Sulit: Analogi Ukuran relatif
  { id: "analogi76", answer: "Lebih besar", choices: ["Lebih kecil", "Lebih besar", "Sama besar"], display: "Semut : Lebih kecil dari gajah = Kucing : Lebih kecil dari __", ttsText: "semut lebih kecil dari gajah kucing lebih kecil dari", level: "sulit" },
  { id: "analogi77", answer: "Singa", choices: ["Kucing", "Singa", "Semut"], display: "Semut : Lebih kecil dari kucing = Kucing : Lebih kecil dari __", ttsText: "semut lebih kecil dari kucing kucing lebih kecil dari", level: "sulit" },
  
  // Level Sulit: Analogi Keluarga hewan (A adalah anak B = X adalah anak Y)
  { id: "analogi78", answer: "Anak sapi", choices: ["Anak kucing", "Anak sapi", "Anak ayam"], display: "Anak kucing : Kucing = Anak sapi : __", ttsText: "anak kucing adalah anak dari kucing anak sapi adalah anak dari", level: "sulit" },
  { id: "analogi79", answer: "Sapi", choices: ["Kucing", "Sapi", "Ayam"], display: "Anak kucing : Kucing = Anak sapi : __", ttsText: "anak kucing adalah anak dari kucing anak sapi adalah anak dari", level: "sulit" },
  
  // Level Sulit: Analogi Fase pertumbuhan
  { id: "analogi80", answer: "Kupu-kupu", choices: ["Ulat", "Kepompong", "Kupu-kupu"], display: "Telur : Ulat = Kepompong : __", ttsText: "telur menjadi ulat kepompong menjadi", level: "sulit" },
  { id: "analogi81", answer: "Pohon", choices: ["Biji", "Tunas", "Pohon"], display: "Telur : Ayam = Biji : __", ttsText: "telur menjadi ayam biji menjadi", level: "sulit" },
  
  // Level Sulit: Analogi Fungsi alternatif (A bisa B = X bisa Y)
  { id: "analogi82", answer: "Menulis", choices: ["Membaca", "Menulis", "Menggambar"], display: "Pensil : Menulis = Krayon : __", ttsText: "pensil bisa digunakan untuk menulis krayon bisa digunakan untuk", level: "sulit" },
  { id: "analogi83", answer: "Menggambar", choices: ["Membaca", "Menulis", "Menggambar"], display: "Pensil : Menulis = Kuas : __", ttsText: "pensil bisa digunakan untuk menulis kuas bisa digunakan untuk", level: "sulit" },
  
  // Level Sulit: Analogi Lokasi (A ada di B = X ada di Y)
  { id: "analogi84", answer: "Di rumah", choices: ["Di laut", "Di rumah", "Di langit"], display: "Ikan : Di laut = Kucing : __", ttsText: "ikan ada di laut kucing ada di", level: "sulit" },
  { id: "analogi85", answer: "Di langit", choices: ["Di laut", "Di rumah", "Di langit"], display: "Ikan : Di laut = Burung : __", ttsText: "ikan ada di laut burung ada di", level: "sulit" },
  
  // Level Sulit: Analogi Perasaan (A membuat B = X membuat Y)
  { id: "analogi86", answer: "Senang", choices: ["Sedih", "Senang", "Takut"], display: "Coklat : Senang = Hujan : __", ttsText: "coklat membuat senang hujan membuat", level: "sulit" },
  { id: "analogi87", answer: "Tidur", choices: ["Bangun", "Tidur", "Makan"], display: "Kopi : Bangun = Susu : __", ttsText: "kopi membuat bangun susu membuat", level: "sulit" },
  
  // Level Sulit: Analogi Jumlah
  { id: "analogi88", answer: "Empat", choices: ["Dua", "Empat", "Delapan"], display: "Sepeda : Dua roda = Mobil : __", ttsText: "sepeda punya dua roda mobil punya", level: "sulit" },
  { id: "analogi89", answer: "Dua", choices: ["Dua", "Empat", "Delapan"], display: "Mobil : Empat roda = Sepeda : __", ttsText: "mobil punya empat roda sepeda punya", level: "sulit" },
  
  // Level Sulit: Analogi Sifat fisik tambahan
  { id: "analogi90", answer: "Tinggi", choices: ["Pendek", "Tinggi", "Lebar"], display: "Sungai : Panjang = Bangunan : __", ttsText: "sungai itu panjang bangunan itu", level: "sulit" },
  { id: "analogi91", answer: "Dalam", choices: ["Dalam", "Dangkal", "Tinggi"], display: "Laut : Dalam = Sungai : __", ttsText: "laut itu dalam sungai itu", level: "sulit" },
  
  // Level Sulit: Analogi Kegunaan sehari-hari
  { id: "analogi92", answer: "Menutup kepala", choices: ["Menutup kepala", "Menutup kaki", "Menutup badan"], display: "Sandal : Menutup kaki = Topi : __", ttsText: "sandal untuk menutup kaki topi untuk", level: "sulit" },
  { id: "analogi93", answer: "Menutup badan", choices: ["Menutup kepala", "Menutup kaki", "Menutup badan"], display: "Topi : Menutup kepala = Baju : __", ttsText: "topi untuk menutup kepala baju untuk", level: "sulit" },
  
  // Level Sulit: Analogi Suhu benda
  { id: "analogi94", answer: "Panas", choices: ["Panas", "Dingin", "Hangat"], display: "Es : Dingin = Api : __", ttsText: "es itu dingin api itu", level: "sulit" },
  { id: "analogi95", answer: "Dingin", choices: ["Panas", "Dingin", "Hangat"], display: "Kompor : Panas = Kulkas : __", ttsText: "kompor itu panas kulkas itu", level: "sulit" },
  
  // Level Sulit: Analogi Cara bergerak
  { id: "analogi96", answer: "Melompat", choices: ["Berlari", "Melompat", "Terbang"], display: "Kelinci : Melompat = Burung : __", ttsText: "kelinci bergerak dengan melompat burung bergerak dengan", level: "sulit" },
  { id: "analogi97", answer: "Merenang", choices: ["Berlari", "Merenang", "Terbang"], display: "Burung : Terbang = Ikan : __", ttsText: "burung bergerak dengan terbang ikan bergerak dengan", level: "sulit" },
  
  // Level Sulit: Analogi Fase kehidupan
  { id: "analogi98", answer: "Dewasa", choices: ["Bayi", "Dewasa", "Lansia"], display: "Biji : Tunas = Bayi : __", ttsText: "biji menjadi tunas bayi menjadi", level: "sulit" },
  { id: "analogi99", answer: "Pohon besar", choices: ["Tunas", "Pohon besar", "Biji"], display: "Tunas : Pohon besar = Anak-anak : __", ttsText: "tunas menjadi pohon besar anak-anak menjadi", level: "sulit" },
  
  // Level Sulit: Analogi Waktu aktivitas
  { id: "analogi100", answer: "Malam", choices: ["Pagi", "Siang", "Malam"], display: "Sarapan : Pagi = Tidur : __", ttsText: "sarapan dilakukan di pagi tidur dilakukan di", level: "sulit" },
  { id: "analogi101", answer: "Siang", choices: ["Pagi", "Siang", "Malam"], display: "Tidur : Malam = Makan siang : __", ttsText: "tidur dilakukan di malam makan siang dilakukan di", level: "sulit" },
  
  // Bonus: Lebih dari 100
  { id: "analogi102", answer: "Hangat", choices: ["Panas", "Dingin", "Hangat"], display: "Es : Dingin = Air hangat : __", ttsText: "es itu dingin air hangat itu", level: "sulit" },
];
