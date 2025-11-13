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
  { id: "urut4", answer: "Senin", choices: ["Senin", "Selasa", "Rabu"], display: "Minggu → __ → Selasa", ttsText: "minggu lanjutkan selasa", level: "mudah" },
  { id: "urut5", answer: "Rabu", choices: ["Selasa", "Rabu", "Kamis"], display: "Senin → Selasa → __", ttsText: "senin selasa lanjutkan", level: "mudah" },
  
  // Level Mudah: Urutan pertumbuhan
  { id: "urut6", answer: "Pohon", choices: ["Biji", "Tunas", "Pohon"], display: "Biji → Tunas → __", ttsText: "biji tunas lanjutkan", level: "mudah" },
  { id: "urut7", answer: "Kupu-kupu", choices: ["Ulat", "Kepompong", "Kupu-kupu"], display: "Telur → Ulat → Kepompong → __", ttsText: "telur ulat kepompong lanjutkan", level: "mudah" },
  { id: "urut8", answer: "Ayam", choices: ["Telur", "Anak ayam", "Ayam"], display: "Telur → Anak ayam → __", ttsText: "telur anak ayam lanjutkan", level: "mudah" },
  { id: "urut9", answer: "Dewasa", choices: ["Bayi", "Anak-anak", "Dewasa"], display: "Bayi → Anak-anak → __", ttsText: "bayi anak-anak lanjutkan", level: "mudah" },
  
  // Level Sedang: Urutan kegiatan harian
  { id: "urut10", answer: "Berangkat sekolah", choices: ["Mandi", "Pakai baju", "Berangkat sekolah"], display: "Mandi → Pakai baju → __", ttsText: "mandi pakai baju lanjutkan", level: "sedang" },
  { id: "urut11", answer: "Makan siang", choices: ["Sarapan", "Makan siang", "Makan malam"], display: "Sarapan → __ → Makan malam", ttsText: "sarapan lanjutkan makan malam", level: "sedang" },
  { id: "urut12", answer: "Bangun", choices: ["Bangun", "Mandir", "Sarapan"], display: "__ → Mandi → Sarapan", ttsText: "lanjutkan mandi sarapan", level: "sedang" },
  { id: "urut13", answer: "Tidur", choices: ["Makan malam", "Tidur", "Bangun"], display: "Makan malam → Cuci piring → __", ttsText: "makan malam cuci piring lanjutkan", level: "sedang" },
  
  // Level Sedang: Urutan proses
  { id: "urut14", answer: "Memasak", choices: ["Beli bahan", "Memasak", "Makan"], display: "Beli bahan → Cuci bahan → __", ttsText: "beli bahan cuci bahan lanjutkan", level: "sedang" },
  { id: "urut15", answer: "Menanam", choices: ["Siapkan tanah", "Menanam", "Menyiram"], display: "Siapkan tanah → __ → Menyiram", ttsText: "siapkan tanah lanjutkan menyiram", level: "sedang" },
  { id: "urut16", answer: "Membaca", choices: ["Buka buku", "Membaca", "Tutup buku"], display: "Buka buku → __ → Tutup buku", ttsText: "buka buku lanjutkan tutup buku", level: "sedang" },
  
  // Level Sulit: Urutan yang lebih kompleks
  { id: "urut17", answer: "Bunga", choices: ["Bunga", "Buah", "Biji"], display: "Tunas → Daun → __ → Buah", ttsText: "tunas daun lanjutkan buah", level: "sulit" },
  { id: "urut18", answer: "Musim semi", choices: ["Musim dingin", "Musim semi", "Musim panas"], display: "Musim dingin → __ → Musim panas", ttsText: "musim dingin lanjutkan musim panas", level: "sulit" },
];

