export interface SusunanUrutanGambarDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar (urutan yang benar)
  choices: string[];       // Array pilihan jawaban
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const susunanUrutanGambarData: SusunanUrutanGambarDataItem[] = [
  // Level Mudah: Urutan ukuran (kecil ke besar)
  { id: "urut1", answer: "🍒 🍎 🍉", choices: ["🍒 🍎 🍉", "🍎 🍉 🍒", "🍉 🍎 🍒"], display: "Urutkan dari kecil ke besar: 🍎 🍉 🍒", ttsText: "urutkan dari kecil ke besar apel semangka ceri", level: "mudah" },
  { id: "urut2", answer: "🐛 🐌 🐢", choices: ["🐛 🐌 🐢", "🐌 🐛 🐢", "🐢 🐌 🐛"], display: "Urutkan dari kecil ke besar: 🐢 🐌 🐛", ttsText: "urutkan dari kecil ke besar kura-kura siput ulat", level: "mudah" },
  { id: "urut3", answer: "🌱 🌿 🌳", choices: ["🌱 🌿 🌳", "🌿 🌱 🌳", "🌳 🌿 🌱"], display: "Urutkan dari pendek ke tinggi: 🌱 🌳 🌿", ttsText: "urutkan dari pendek ke tinggi tunas pohon daun", level: "mudah" },
  { id: "urut4", answer: "🔵 🟢 🟠", choices: ["🔵 🟢 🟠", "🟢 🔵 🟠", "🟠 🟢 🔵"], display: "Urutkan dari kecil ke besar: 🟠 🟢 🔵", ttsText: "urutkan dari kecil ke besar lingkaran besar lingkaran sedang lingkaran kecil", level: "mudah" },
  { id: "urut5", answer: "⭐ 🌙 ☀️", choices: ["⭐ 🌙 ☀️", "🌙 ⭐ ☀️", "☀️ 🌙 ⭐"], display: "Urutkan dari kecil ke besar: ☀️ ⭐ 🌙", ttsText: "urutkan dari kecil ke besar matahari bintang bulan", level: "mudah" },
  
  // Level Mudah: Urutan waktu (pagi → malam)
  { id: "urut6", answer: "🌅 🌞 🌙", choices: ["🌅 🌞 🌙", "🌞 🌅 🌙", "🌙 🌞 🌅"], display: "Urutkan dari pagi → malam: 🌅, 🌞, 🌙", ttsText: "urutkan dari pagi ke malam matahari terbit matahari tengah hari bulan", level: "mudah" },
  { id: "urut7", answer: "🥚 🐣 🐔", choices: ["🥚 🐣 🐔", "🐣 🥚 🐔", "🐔 🐣 🥚"], display: "Urutkan pertumbuhan: 🐔 🥚 🐣", ttsText: "urutkan pertumbuhan ayam telur anak ayam", level: "mudah" },
  { id: "urut8", answer: "🌱 🌿 🌳", choices: ["🌱 🌿 🌳", "🌿 🌱 🌳", "🌳 🌿 🌱"], display: "Urutkan dari pendek ke tinggi: 🌱 🌳 🌿", ttsText: "urutkan dari pendek ke tinggi tunas pohon daun", level: "mudah" },
  { id: "urut9", answer: "🍼 👶 👧", choices: ["🍼 👶 👧", "👶 👧 🍼", "👧 👶 🍼"], display: "Urutkan pertumbuhan: 👧 👶 🍼", ttsText: "urutkan pertumbuhan anak perempuan bayi botol susu", level: "mudah" },
  { id: "urut10", answer: "🌱 🌸 🍎", choices: ["🌱 🌸 🍎", "🌸 🌱 🍎", "🍎 🌸 🌱"], display: "Urutkan pertumbuhan pohon apel: 🍎 🌱 🌸", ttsText: "urutkan pertumbuhan pohon apel apel tunas bunga", level: "mudah" },
  
  // Level Sedang: Urutan yang lebih kompleks
  { id: "urut11", answer: "🕐 🕑 🕒", choices: ["🕐 🕑 🕒", "🕑 🕐 🕒", "🕒 🕑 🕐"], display: "Urutkan waktu: 🕒 🕐 🕑", ttsText: "urutkan waktu jam tiga jam satu jam dua", level: "sedang" },
  { id: "urut12", answer: "1️⃣ 2️⃣ 3️⃣", choices: ["1️⃣ 2️⃣ 3️⃣", "2️⃣ 1️⃣ 3️⃣", "3️⃣ 2️⃣ 1️⃣"], display: "Urutkan angka: 3️⃣ 1️⃣ 2️⃣", ttsText: "urutkan angka tiga satu dua", level: "sedang" },
  { id: "urut13", answer: "🔴 🟡 🟢", choices: ["🔴 🟡 🟢", "🟡 🔴 🟢", "🟢 🟡 🔴"], display: "Urutkan warna pelangi: 🟢 🔴 🟡", ttsText: "urutkan warna pelangi hijau merah kuning", level: "sedang" },
  { id: "urut14", answer: "🌑 🌒 🌓", choices: ["🌑 🌒 🌓", "🌒 🌑 🌓", "🌓 🌒 🌑"], display: "Urutkan fase bulan: 🌓 🌑 🌒", ttsText: "urutkan fase bulan bulan sabit bulan penuh bulan separuh", level: "sedang" },
  { id: "urut15", answer: "🥉 🥈 🥇", choices: ["🥉 🥈 🥇", "🥈 🥉 🥇", "🥇 🥈 🥉"], display: "Urutkan dari terakhir ke pertama: 🥇 🥉 🥈", ttsText: "urutkan dari terakhir ke pertama emas perunggu perak", level: "sedang" },
  
  // Level Sulit: Urutan logis yang lebih kompleks
  { id: "urut16", answer: "A B C", choices: ["A B C", "B A C", "C B A"], display: "Urutkan alfabet: C A B", ttsText: "urutkan alfabet c a b", level: "sulit" },
  { id: "urut17", answer: "🟦 🟧 🟨", choices: ["🟦 🟧 🟨", "🟧 🟦 🟨", "🟨 🟧 🟦"], display: "Urutkan dari gelap ke terang: 🟨 🟦 🟧", ttsText: "urutkan dari gelap ke terang kuning biru orange", level: "sulit" },
];

