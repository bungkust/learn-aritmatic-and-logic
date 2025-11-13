export interface PolaBentukDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar (emoji)
  choices: string[];       // Array pilihan jawaban (emoji)
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const polaBentukData: PolaBentukDataItem[] = [
  // Level Mudah: Pola sederhana 2 elemen
  { id: "pola1", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔵 🔴 🔵 🔴 __", ttsText: "biru merah biru merah lanjutkan", level: "mudah" },
  { id: "pola2", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🟡 🔵 🟡 🔵 __", ttsText: "kuning biru kuning biru lanjutkan", level: "mudah" },
  { id: "pola3", answer: "🔴", choices: ["🔴", "🟡", "🔵"], display: "🔴 🟡 🔴 🟡 __", ttsText: "merah kuning merah kuning lanjutkan", level: "mudah" },
  { id: "pola4", answer: "⭐", choices: ["⭐", "🌙", "☀️"], display: "⭐ 🌙 ⭐ 🌙 __", ttsText: "bintang bulan bintang bulan lanjutkan", level: "mudah" },
  { id: "pola5", answer: "🌙", choices: ["🌙", "⭐", "☀️"], display: "⭐ 🌙 ⭐ 🌙 ⭐ __", ttsText: "bintang bulan bintang bulan bintang lanjutkan", level: "mudah" },
  { id: "pola6", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛ ⬜ ⬛ ⬜ __", ttsText: "hitam putih hitam putih lanjutkan", level: "mudah" },
  { id: "pola7", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛⬛⬜⬛⬛⬜ __", ttsText: "hitam hitam putih hitam hitam putih lanjutkan", level: "mudah" },
  { id: "pola8", answer: "⬜", choices: ["⬜", "⬛", "🟨"], display: "⬜⬜⬛⬜⬜⬛ __", ttsText: "putih putih hitam putih putih hitam lanjutkan", level: "mudah" },
  { id: "pola9", answer: "🔺", choices: ["🔺", "🔵", "⬛"], display: "🔺 🔵 🔺 🔵 __", ttsText: "segitiga lingkaran segitiga lingkaran lanjutkan", level: "mudah" },
  { id: "pola10", answer: "🟨", choices: ["🟨", "🔵", "🟥"], display: "🟨 🟥 🟨 🟥 __", ttsText: "kuning merah kuning merah lanjutkan", level: "mudah" },
  
  // Level Sedang: Pola 3 elemen
  { id: "pola11", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔵 🔴 🟡 🔵 🔴 __", ttsText: "biru merah kuning biru merah lanjutkan", level: "sedang" },
  { id: "pola12", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🟡 🔵 🔴 🟡 🔵 __", ttsText: "kuning biru merah kuning biru lanjutkan", level: "sedang" },
  { id: "pola13", answer: "🔴", choices: ["🔴", "🟡", "🔵"], display: "🔴 🟡 🔵 🔴 🟡 __", ttsText: "merah kuning biru merah kuning lanjutkan", level: "sedang" },
  { id: "pola14", answer: "🍎", choices: ["🍎", "🍌", "🍊"], display: "🍎 🍌 🍊 🍎 🍌 __", ttsText: "apel pisang jeruk apel pisang lanjutkan", level: "sedang" },
  { id: "pola15", answer: "🐱", choices: ["🐱", "🐶", "🐰"], display: "🐱 🐶 🐰 🐱 🐶 __", ttsText: "kucing anjing kelinci kucing anjing lanjutkan", level: "sedang" },
  { id: "pola16", answer: "🌱", choices: ["🌱", "🌿", "🌳"], display: "🌱 🌿 🌳 🌱 🌿 __", ttsText: "tunas daun pohon tunas daun lanjutkan", level: "sedang" },
  { id: "pola17", answer: "⭐", choices: ["⭐", "🌙", "☀️"], display: "⭐ ⭐ 🌙 ⭐ ⭐ __", ttsText: "bintang bintang bulan bintang bintang lanjutkan", level: "sedang" },
  { id: "pola18", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛ ⬜ ⬜ ⬛ ⬜ ⬜ __", ttsText: "hitam putih putih hitam putih putih lanjutkan", level: "sedang" },
  
  // Level Sedang-Sulit: Pola lebih kompleks
  { id: "pola19", answer: "🟨", choices: ["🟨", "🟥", "🟩"], display: "🟨 🟨 🟥 🟨 🟨 __", ttsText: "kuning kuning merah kuning kuning lanjutkan", level: "sedang" },
  { id: "pola20", answer: "🔵", choices: ["🔵", "🟥", "🟨"], display: "🔵 🔴 🔵 🔵 🔴 🔵 __", ttsText: "biru merah biru biru merah biru lanjutkan", level: "sedang" },
  { id: "pola21", answer: "🔺", choices: ["🔺", "⬛", "🔵"], display: "🔺 ⬛ 🔺 ⬛ 🔺 __", ttsText: "segitiga kotak segitiga kotak segitiga lanjutkan", level: "sedang" },
  { id: "pola22", answer: "🟩", choices: ["🟩", "🟨", "🟥"], display: "🟩 🟨 🟩 🟨 🟩 __", ttsText: "hijau kuning hijau kuning hijau lanjutkan", level: "sedang" },
  { id: "pola23", answer: "🌙", choices: ["🌙", "⭐", "☀️"], display: "🌙 ⭐ ⭐ 🌙 ⭐ ⭐ __", ttsText: "bulan bintang bintang bulan bintang bintang lanjutkan", level: "sulit" },
  { id: "pola24", answer: "⬜", choices: ["⬜", "⬛", "🟨"], display: "⬜ ⬛ ⬛ ⬜ ⬛ ⬛ __", ttsText: "putih hitam hitam putih hitam hitam lanjutkan", level: "sulit" },
  { id: "pola25", answer: "🟥", choices: ["🟥", "🟨", "🟩"], display: "🟥 🟥 🟨 🟥 🟥 __", ttsText: "merah merah kuning merah merah lanjutkan", level: "sulit" },
];

