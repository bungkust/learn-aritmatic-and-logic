export interface UrutanLogisDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar
  choices: string[];       // Array pilihan jawaban
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const urutanLogisData: UrutanLogisDataItem[] = [
  // Level Mudah: Urutan waktu harian
  { id: "urut1", answer: "Sore", choices: ["Pagi", "Sore", "Malam"], display: "Pagi → Siang → __", ttsText: "pagi siang lanjutkan", level: "mudah" },
  { id: "urut2", answer: "Malam", choices: ["Sore", "Malam", "Pagi"], display: "Pagi → Siang → Sore → __", ttsText: "pagi siang sore lanjutkan", level: "mudah" },
  { id: "urut3", answer: "Pagi", choices: ["Pagi", "Siang", "Sore"], display: "Malam → __ → Siang", ttsText: "malam lanjutkan siang", level: "mudah" },
  { id: "urut4", answer: "Siang", choices: ["Siang", "Sore", "Malam"], display: "Pagi → __ → Sore", ttsText: "pagi lanjutkan sore", level: "mudah" },
  { id: "urut5", answer: "Sore", choices: ["Sore", "Malam", "Pagi"], display: "Siang → __ → Malam", ttsText: "siang lanjutkan malam", level: "mudah" },
  
  // Level Mudah: Urutan hari dalam seminggu
  { id: "urut6", answer: "Senin", choices: ["Senin", "Selasa", "Rabu"], display: "Minggu → __ → Selasa", ttsText: "minggu lanjutkan selasa", level: "mudah" },
  { id: "urut7", answer: "Rabu", choices: ["Selasa", "Rabu", "Kamis"], display: "Senin → Selasa → __", ttsText: "senin selasa lanjutkan", level: "mudah" },
  { id: "urut8", answer: "Kamis", choices: ["Rabu", "Kamis", "Jumat"], display: "Selasa → Rabu → __", ttsText: "selasa rabu lanjutkan", level: "mudah" },
  { id: "urut9", answer: "Jumat", choices: ["Kamis", "Jumat", "Sabtu"], display: "Rabu → Kamis → __", ttsText: "rabu kamis lanjutkan", level: "mudah" },
  { id: "urut10", answer: "Sabtu", choices: ["Jumat", "Sabtu", "Minggu"], display: "Kamis → Jumat → __", ttsText: "kamis jumat lanjutkan", level: "mudah" },
  { id: "urut11", answer: "Minggu", choices: ["Sabtu", "Minggu", "Senin"], display: "Jumat → Sabtu → __", ttsText: "jumat sabtu lanjutkan", level: "mudah" },
  { id: "urut12", answer: "Selasa", choices: ["Senin", "Selasa", "Rabu"], display: "Minggu → Senin → __", ttsText: "minggu senin lanjutkan", level: "mudah" },
  
  // Level Mudah: Urutan pertumbuhan
  { id: "urut13", answer: "Pohon", choices: ["Biji", "Tunas", "Pohon"], display: "Biji → Tunas → __", ttsText: "biji tunas lanjutkan", level: "mudah" },
  { id: "urut14", answer: "Kupu-kupu", choices: ["Ulat", "Kepompong", "Kupu-kupu"], display: "Telur → Ulat → Kepompong → __", ttsText: "telur ulat kepompong lanjutkan", level: "mudah" },
  { id: "urut15", answer: "Ayam", choices: ["Telur", "Anak ayam", "Ayam"], display: "Telur → Anak ayam → __", ttsText: "telur anak ayam lanjutkan", level: "mudah" },
  { id: "urut16", answer: "Dewasa", choices: ["Bayi", "Anak-anak", "Dewasa"], display: "Bayi → Anak-anak → __", ttsText: "bayi anak-anak lanjutkan", level: "mudah" },
  { id: "urut17", answer: "Tunas", choices: ["Tunas", "Daun", "Pohon"], display: "Biji → __ → Daun", ttsText: "biji lanjutkan daun", level: "mudah" },
  { id: "urut18", answer: "Daun", choices: ["Tunas", "Daun", "Bunga"], display: "Tunas → __ → Bunga", ttsText: "tunas lanjutkan bunga", level: "mudah" },
  { id: "urut19", answer: "Bunga", choices: ["Daun", "Bunga", "Buah"], display: "Daun → __ → Buah", ttsText: "daun lanjutkan buah", level: "mudah" },
  { id: "urut20", answer: "Kepompong", choices: ["Ulat", "Kepompong", "Kupu-kupu"], display: "Ulat → __ → Kupu-kupu", ttsText: "ulat lanjutkan kupu-kupu", level: "mudah" },
  { id: "urut21", answer: "Anak ayam", choices: ["Telur", "Anak ayam", "Ayam"], display: "Telur → __ → Ayam", ttsText: "telur lanjutkan ayam", level: "mudah" },
  { id: "urut22", answer: "Anak-anak", choices: ["Bayi", "Anak-anak", "Dewasa"], display: "Bayi → __ → Dewasa", ttsText: "bayi lanjutkan dewasa", level: "mudah" },
  
  // Level Mudah: Urutan angka sederhana
  { id: "urut23", answer: "2", choices: ["1", "2", "3"], display: "1 → __ → 3", ttsText: "satu lanjutkan tiga", level: "mudah" },
  { id: "urut24", answer: "4", choices: ["3", "4", "5"], display: "3 → __ → 5", ttsText: "tiga lanjutkan lima", level: "mudah" },
  { id: "urut25", answer: "6", choices: ["5", "6", "7"], display: "5 → __ → 7", ttsText: "lima lanjutkan tujuh", level: "mudah" },
  { id: "urut26", answer: "8", choices: ["7", "8", "9"], display: "7 → __ → 9", ttsText: "tujuh lanjutkan sembilan", level: "mudah" },
  { id: "urut27", answer: "10", choices: ["9", "10", "11"], display: "9 → __ → 11", ttsText: "sembilan lanjutkan sebelas", level: "mudah" },
  
  // Level Mudah: Urutan musim
  { id: "urut28", answer: "Musim panas", choices: ["Musim semi", "Musim panas", "Musim gugur"], display: "Musim semi → __ → Musim gugur", ttsText: "musim semi lanjutkan musim gugur", level: "mudah" },
  { id: "urut29", answer: "Musim gugur", choices: ["Musim panas", "Musim gugur", "Musim dingin"], display: "Musim panas → __ → Musim dingin", ttsText: "musim panas lanjutkan musim dingin", level: "mudah" },
  { id: "urut30", answer: "Musim dingin", choices: ["Musim gugur", "Musim dingin", "Musim semi"], display: "Musim gugur → __ → Musim semi", ttsText: "musim gugur lanjutkan musim semi", level: "mudah" },
  { id: "urut31", answer: "Musim semi", choices: ["Musim dingin", "Musim semi", "Musim panas"], display: "Musim dingin → __ → Musim panas", ttsText: "musim dingin lanjutkan musim panas", level: "mudah" },
  
  // Level Sedang: Urutan kegiatan harian
  { id: "urut32", answer: "Berangkat sekolah", choices: ["Mandi", "Pakai baju", "Berangkat sekolah"], display: "Mandi → Pakai baju → __", ttsText: "mandi pakai baju lanjutkan", level: "sedang" },
  { id: "urut33", answer: "Makan siang", choices: ["Sarapan", "Makan siang", "Makan malam"], display: "Sarapan → __ → Makan malam", ttsText: "sarapan lanjutkan makan malam", level: "sedang" },
  { id: "urut34", answer: "Bangun", choices: ["Bangun", "Mandi", "Sarapan"], display: "__ → Mandi → Sarapan", ttsText: "lanjutkan mandi sarapan", level: "sedang" },
  { id: "urut35", answer: "Tidur", choices: ["Makan malam", "Tidur", "Bangun"], display: "Makan malam → Cuci piring → __", ttsText: "makan malam cuci piring lanjutkan", level: "sedang" },
  { id: "urut36", answer: "Sarapan", choices: ["Mandi", "Sarapan", "Berangkat"], display: "Bangun → Mandi → __", ttsText: "bangun mandi lanjutkan", level: "sedang" },
  { id: "urut37", answer: "Berangkat", choices: ["Sarapan", "Berangkat", "Sekolah"], display: "Mandi → Sarapan → __", ttsText: "mandi sarapan lanjutkan", level: "sedang" },
  { id: "urut38", answer: "Sekolah", choices: ["Berangkat", "Sekolah", "Pulang"], display: "Sarapan → Berangkat → __", ttsText: "sarapan berangkat lanjutkan", level: "sedang" },
  { id: "urut39", answer: "Pulang", choices: ["Sekolah", "Pulang", "Istirahat"], display: "Berangkat → Sekolah → __", ttsText: "berangkat sekolah lanjutkan", level: "sedang" },
  { id: "urut40", answer: "Makan malam", choices: ["Pulang", "Makan malam", "Tidur"], display: "Sekolah → Pulang → __", ttsText: "sekolah pulang lanjutkan", level: "sedang" },
  { id: "urut41", answer: "Mandi", choices: ["Bangun", "Mandi", "Pakai baju"], display: "__ → Pakai baju → Sarapan", ttsText: "lanjutkan pakai baju sarapan", level: "sedang" },
  
  // Level Sedang: Urutan proses
  { id: "urut42", answer: "Memasak", choices: ["Beli bahan", "Memasak", "Makan"], display: "Beli bahan → Cuci bahan → __", ttsText: "beli bahan cuci bahan lanjutkan", level: "sedang" },
  { id: "urut43", answer: "Menanam", choices: ["Siapkan tanah", "Menanam", "Menyiram"], display: "Siapkan tanah → __ → Menyiram", ttsText: "siapkan tanah lanjutkan menyiram", level: "sedang" },
  { id: "urut44", answer: "Membaca", choices: ["Buka buku", "Membaca", "Tutup buku"], display: "Buka buku → __ → Tutup buku", ttsText: "buka buku lanjutkan tutup buku", level: "sedang" },
  { id: "urut45", answer: "Makan", choices: ["Memasak", "Makan", "Cuci piring"], display: "Memasak → __ → Cuci piring", ttsText: "memasak lanjutkan cuci piring", level: "sedang" },
  { id: "urut46", answer: "Menyiram", choices: ["Menanam", "Menyiram", "Panen"], display: "Menanam → __ → Panen", ttsText: "menanam lanjutkan panen", level: "sedang" },
  { id: "urut47", answer: "Tutup buku", choices: ["Membaca", "Tutup buku", "Simpan"], display: "Membaca → __ → Simpan", ttsText: "membaca lanjutkan simpan", level: "sedang" },
  { id: "urut48", answer: "Cuci bahan", choices: ["Beli bahan", "Cuci bahan", "Memasak"], display: "Beli bahan → __ → Memasak", ttsText: "beli bahan lanjutkan memasak", level: "sedang" },
  { id: "urut49", answer: "Siapkan tanah", choices: ["Beli benih", "Siapkan tanah", "Menanam"], display: "Beli benih → __ → Menanam", ttsText: "beli benih lanjutkan menanam", level: "sedang" },
  { id: "urut50", answer: "Buka buku", choices: ["Ambil buku", "Buka buku", "Membaca"], display: "Ambil buku → __ → Membaca", ttsText: "ambil buku lanjutkan membaca", level: "sedang" },
  
  // Level Sedang: Urutan angka loncat
  { id: "urut51", answer: "4", choices: ["2", "4", "6"], display: "2 → __ → 6", ttsText: "dua lanjutkan enam", level: "sedang" },
  { id: "urut52", answer: "6", choices: ["4", "6", "8"], display: "4 → __ → 8", ttsText: "empat lanjutkan delapan", level: "sedang" },
  { id: "urut53", answer: "8", choices: ["6", "8", "10"], display: "6 → __ → 10", ttsText: "enam lanjutkan sepuluh", level: "sedang" },
  { id: "urut54", answer: "3", choices: ["1", "3", "5"], display: "1 → __ → 5", ttsText: "satu lanjutkan lima", level: "sedang" },
  { id: "urut55", answer: "5", choices: ["3", "5", "7"], display: "3 → __ → 7", ttsText: "tiga lanjutkan tujuh", level: "sedang" },
  { id: "urut56", answer: "7", choices: ["5", "7", "9"], display: "5 → __ → 9", ttsText: "lima lanjutkan sembilan", level: "sedang" },
  
  // Level Sedang: Urutan ukuran
  { id: "urut57", answer: "Sedang", choices: ["Kecil", "Sedang", "Besar"], display: "Kecil → __ → Besar", ttsText: "kecil lanjutkan besar", level: "sedang" },
  { id: "urut58", answer: "Besar", choices: ["Sedang", "Besar", "Sangat besar"], display: "Sedang → __ → Sangat besar", ttsText: "sedang lanjutkan sangat besar", level: "sedang" },
  { id: "urut59", answer: "Pendek", choices: ["Sangat pendek", "Pendek", "Tinggi"], display: "Sangat pendek → __ → Tinggi", ttsText: "sangat pendek lanjutkan tinggi", level: "sedang" },
  { id: "urut60", answer: "Tinggi", choices: ["Pendek", "Tinggi", "Sangat tinggi"], display: "Pendek → __ → Sangat tinggi", ttsText: "pendek lanjutkan sangat tinggi", level: "sedang" },
  
  // Level Sedang: Urutan suhu
  { id: "urut61", answer: "Hangat", choices: ["Dingin", "Hangat", "Panas"], display: "Dingin → __ → Panas", ttsText: "dingin lanjutkan panas", level: "sedang" },
  { id: "urut62", answer: "Panas", choices: ["Hangat", "Panas", "Sangat panas"], display: "Hangat → __ → Sangat panas", ttsText: "hangat lanjutkan sangat panas", level: "sedang" },
  
  // Level Sedang: Urutan bulan (beberapa)
  { id: "urut63", answer: "Januari", choices: ["Desember", "Januari", "Februari"], display: "Desember → __ → Februari", ttsText: "desember lanjutkan februari", level: "sedang" },
  { id: "urut64", answer: "Februari", choices: ["Januari", "Februari", "Maret"], display: "Januari → __ → Maret", ttsText: "januari lanjutkan maret", level: "sedang" },
  { id: "urut65", answer: "Maret", choices: ["Februari", "Maret", "April"], display: "Februari → __ → April", ttsText: "februari lanjutkan april", level: "sedang" },
  
  // Level Sulit: Urutan yang lebih kompleks
  { id: "urut66", answer: "Bunga", choices: ["Bunga", "Buah", "Biji"], display: "Tunas → Daun → __ → Buah", ttsText: "tunas daun lanjutkan buah", level: "sulit" },
  { id: "urut67", answer: "Musim semi", choices: ["Musim dingin", "Musim semi", "Musim panas"], display: "Musim dingin → __ → Musim panas", ttsText: "musim dingin lanjutkan musim panas", level: "sulit" },
  { id: "urut68", answer: "Buah", choices: ["Bunga", "Buah", "Biji"], display: "Bunga → __ → Biji", ttsText: "bunga lanjutkan biji", level: "sulit" },
  { id: "urut69", answer: "Musim gugur", choices: ["Musim panas", "Musim gugur", "Musim dingin"], display: "Musim panas → __ → Musim dingin", ttsText: "musim panas lanjutkan musim dingin", level: "sulit" },
  
  // Level Sulit: Urutan proses kompleks
  { id: "urut70", answer: "Menulis", choices: ["Siapkan alat", "Menulis", "Selesai"], display: "Siapkan alat → __ → Selesai", ttsText: "siapkan alat lanjutkan selesai", level: "sulit" },
  { id: "urut71", answer: "Menggambar", choices: ["Pensil", "Menggambar", "Mewarnai"], display: "Pensil → __ → Mewarnai", ttsText: "pensil lanjutkan mewarnai", level: "sulit" },
  { id: "urut72", answer: "Mewarnai", choices: ["Menggambar", "Mewarnai", "Selesai"], display: "Menggambar → __ → Selesai", ttsText: "menggambar lanjutkan selesai", level: "sulit" },
  { id: "urut73", answer: "Memotong", choices: ["Ambil kertas", "Memotong", "Menempel"], display: "Ambil kertas → __ → Menempel", ttsText: "ambil kertas lanjutkan menempel", level: "sulit" },
  { id: "urut74", answer: "Menempel", choices: ["Memotong", "Menempel", "Selesai"], display: "Memotong → __ → Selesai", ttsText: "memotong lanjutkan selesai", level: "sulit" },
  
  // Level Sulit: Urutan tahap pembelajaran
  { id: "urut75", answer: "Latihan", choices: ["Belajar", "Latihan", "Ujian"], display: "Belajar → __ → Ujian", ttsText: "belajar lanjutkan ujian", level: "sulit" },
  { id: "urut76", answer: "Ujian", choices: ["Latihan", "Ujian", "Hasil"], display: "Latihan → __ → Hasil", ttsText: "latihan lanjutkan hasil", level: "sulit" },
  { id: "urut77", answer: "Memahami", choices: ["Membaca", "Memahami", "Mengerjakan"], display: "Membaca → __ → Mengerjakan", ttsText: "membaca lanjutkan mengerjakan", level: "sulit" },
  { id: "urut78", answer: "Mengerjakan", choices: ["Memahami", "Mengerjakan", "Menilai"], display: "Memahami → __ → Menilai", ttsText: "memahami lanjutkan menilai", level: "sulit" },
  
  // Level Sulit: Urutan angka kompleks
  { id: "urut79", answer: "12", choices: ["10", "12", "14"], display: "10 → __ → 14", ttsText: "sepuluh lanjutkan empat belas", level: "sulit" },
  { id: "urut80", answer: "14", choices: ["12", "14", "16"], display: "12 → __ → 16", ttsText: "dua belas lanjutkan enam belas", level: "sulit" },
  { id: "urut81", answer: "16", choices: ["14", "16", "18"], display: "14 → __ → 18", ttsText: "empat belas lanjutkan delapan belas", level: "sulit" },
  { id: "urut82", answer: "18", choices: ["16", "18", "20"], display: "16 → __ → 20", ttsText: "enam belas lanjutkan dua puluh", level: "sulit" },
  { id: "urut83", answer: "15", choices: ["10", "15", "20"], display: "10 → __ → 20", ttsText: "sepuluh lanjutkan dua puluh", level: "sulit" },
  { id: "urut84", answer: "25", choices: ["20", "25", "30"], display: "20 → __ → 30", ttsText: "dua puluh lanjutkan tiga puluh", level: "sulit" },
  
  // Level Sulit: Urutan siklus air
  { id: "urut85", answer: "Uap", choices: ["Air", "Uap", "Awan"], display: "Air → __ → Awan", ttsText: "air lanjutkan awan", level: "sulit" },
  { id: "urut86", answer: "Awan", choices: ["Uap", "Awan", "Hujan"], display: "Uap → __ → Hujan", ttsText: "uap lanjutkan hujan", level: "sulit" },
  { id: "urut87", answer: "Hujan", choices: ["Awan", "Hujan", "Air"], display: "Awan → __ → Air", ttsText: "awan lanjutkan air", level: "sulit" },
  
  // Level Sulit: Urutan makanan
  { id: "urut88", answer: "Mengunyah", choices: ["Memasukkan", "Mengunyah", "Menelan"], display: "Memasukkan → __ → Menelan", ttsText: "memasukkan lanjutkan menelan", level: "sulit" },
  { id: "urut89", answer: "Menelan", choices: ["Mengunyah", "Menelan", "Mencerna"], display: "Mengunyah → __ → Mencerna", ttsText: "mengunyah lanjutkan mencerna", level: "sulit" },
  { id: "urut90", answer: "Memasukkan", choices: ["Mengambil", "Memasukkan", "Mengunyah"], display: "Mengambil → __ → Mengunyah", ttsText: "mengambil lanjutkan mengunyah", level: "sulit" },
  
  // Level Sulit: Urutan bermain
  { id: "urut91", answer: "Bermain", choices: ["Berpakaian", "Bermain", "Beristirahat"], display: "Berpakaian → __ → Beristirahat", ttsText: "berpakaian lanjutkan beristirahat", level: "sulit" },
  { id: "urut92", answer: "Beristirahat", choices: ["Bermain", "Beristirahat", "Pulang"], display: "Bermain → __ → Pulang", ttsText: "bermain lanjutkan pulang", level: "sulit" },
  { id: "urut93", answer: "Berpakaian", choices: ["Bangun", "Berpakaian", "Bermain"], display: "Bangun → __ → Bermain", ttsText: "bangun lanjutkan bermain", level: "sulit" },
  
  // Level Sulit: Urutan usia
  { id: "urut94", answer: "Remaja", choices: ["Anak-anak", "Remaja", "Dewasa"], display: "Anak-anak → __ → Dewasa", ttsText: "anak-anak lanjutkan dewasa", level: "sulit" },
  { id: "urut95", answer: "Anak-anak", choices: ["Balita", "Anak-anak", "Remaja"], display: "Balita → __ → Remaja", ttsText: "balita lanjutkan remaja", level: "sulit" },
  { id: "urut96", answer: "Balita", choices: ["Bayi", "Balita", "Anak-anak"], display: "Bayi → __ → Anak-anak", ttsText: "bayi lanjutkan anak-anak", level: "sulit" },
  
  // Level Sulit: Urutan urutan kompleks lainnya
  { id: "urut97", answer: "April", choices: ["Maret", "April", "Mei"], display: "Maret → __ → Mei", ttsText: "maret lanjutkan mei", level: "sulit" },
  { id: "urut98", answer: "Mei", choices: ["April", "Mei", "Juni"], display: "April → __ → Juni", ttsText: "april lanjutkan juni", level: "sulit" },
  { id: "urut99", answer: "Juni", choices: ["Mei", "Juni", "Juli"], display: "Mei → __ → Juli", ttsText: "mei lanjutkan juli", level: "sulit" },
  { id: "urut100", answer: "Juli", choices: ["Juni", "Juli", "Agustus"], display: "Juni → __ → Agustus", ttsText: "juni lanjutkan agustus", level: "sulit" },
];
