export interface KelompokWarnaBentukDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar (gambar yang dipilih)
  choices: string[];       // Array pilihan jawaban
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const kelompokWarnaBentukData: KelompokWarnaBentukDataItem[] = [
  // Level Mudah: Kelompokkan berdasarkan warna
  { id: "kel1", answer: "🍎 🍓", choices: ["🍎 🍓", "🍌 ⛳", "🍎 🍌"], display: "Kelompokkan yang berwarna merah: 🍎 🍌 🍓 ⛳", ttsText: "kelompokkan yang berwarna merah apel pisang stroberi bendera", level: "mudah" },
  { id: "kel2", answer: "🍌 🟡", choices: ["🍌 🟡", "🍎 🔴", "🟡 🔴"], display: "Kelompokkan yang berwarna kuning: 🍎 🍌 🟡 🔴", ttsText: "kelompokkan yang berwarna kuning apel pisang kuning merah", level: "mudah" },
  { id: "kel3", answer: "🍃 🟢", choices: ["🍃 🟢", "🔴 🍎", "🟢 🔴"], display: "Kelompokkan yang berwarna hijau: 🍃 🔴 🟢 🍎", ttsText: "kelompokkan yang berwarna hijau daun merah hijau apel", level: "mudah" },
  { id: "kel4", answer: "🔵 💙", choices: ["🔵 💙", "🔴 ❤️", "💙 🔴"], display: "Kelompokkan yang berwarna biru: 🔵 🔴 💙 ❤️", ttsText: "kelompokkan yang berwarna biru lingkaran biru merah hati merah hati biru", level: "mudah" },
  { id: "kel5", answer: "🌞 ☀️", choices: ["🌞 ☀️", "🌙 ⭐", "☀️ 🌙"], display: "Kelompokkan benda bercahaya: 🌞 🌙 ☀️ ⭐", ttsText: "kelompokkan benda bercahaya matahari bulan matahari bintang", level: "mudah" },
  
  // Level Mudah: Kelompokkan berdasarkan bentuk
  { id: "kel6", answer: "⚽ 🔵 🟢", choices: ["⚽ 🔵 🟢", "🔺 ⬛", "🔵 🟥"], display: "Kelompokkan bentuk lingkaran: ⚽ 🔵 🟥 🟢", ttsText: "kelompokkan bentuk lingkaran bola lingkaran biru lingkaran merah lingkaran hijau", level: "mudah" },
  { id: "kel7", answer: "🔺 🔺", choices: ["🔺 🔺", "⬛ ⬛", "🔵 🔵"], display: "Pilih semua segitiga: 🔺 🔵 🔺 ⬛", ttsText: "pilih semua segitiga segitiga lingkaran segitiga kotak", level: "mudah" },
  { id: "kel8", answer: "⬛ ⬜", choices: ["⬛ ⬜", "🔺 🔵", "⬜ 🔵"], display: "Kelompokkan bentuk kotak: ⬛ 🔺 ⬜ 🔵", ttsText: "kelompokkan bentuk kotak kotak hitam segitiga kotak putih lingkaran", level: "mudah" },
  { id: "kel9", answer: "⭐ ✨", choices: ["⭐ ✨", "🌙 ☁️", "✨ 🌙"], display: "Kelompokkan benda bersinar: ⭐ 🌙 ✨ ☁️", ttsText: "kelompokkan benda bersinar bintang bulan bersinar awan", level: "mudah" },
  
  // Level Sedang: Kelompokkan lebih kompleks
  { id: "kel10", answer: "🐱 🐶", choices: ["🐱 🐶", "🐸 🐰", "🐶 🐸"], display: "Kelompokkan hewan peliharaan: 🐱 🐶 🐸 🐰", ttsText: "kelompokkan hewan peliharaan kucing anjing katak kelinci", level: "sedang" },
  { id: "kel11", answer: "🐸 🐢", choices: ["🐸 🐢", "🐦 🐟", "🐢 🐦"], display: "Kelompokkan hewan air: 🐸 🐦 🐢 🐟", ttsText: "kelompokkan hewan air katak burung kura-kura ikan", level: "sedang" },
  { id: "kel12", answer: "🍎 🍊", choices: ["🍎 🍊", "🍌 🥕", "🍊 🍌"], display: "Kelompokkan buah: 🍎 🍊 🍌 🥕", ttsText: "kelompokkan buah apel jeruk pisang wortel", level: "sedang" },
  { id: "kel13", answer: "🚗 🚌", choices: ["🚗 🚌", "🚲 🚶", "🚌 🚲"], display: "Kelompokkan kendaraan: 🚗 🚌 🚲 🚶", ttsText: "kelompokkan kendaraan mobil bus sepeda pejalan kaki", level: "sedang" },
  { id: "kel14", answer: "📚 ✏️", choices: ["📚 ✏️", "⚽ 🎮", "✏️ ⚽"], display: "Kelompokkan alat sekolah: 📚 ⚽ ✏️ 🎮", ttsText: "kelompokkan alat sekolah buku bola pensil game", level: "sedang" },
  { id: "kel15", answer: "🌱 🌿", choices: ["🌱 🌿", "🌳 🏠", "🌿 🌳"], display: "Kelompokkan tanaman: 🌱 🌿 🌳 🏠", ttsText: "kelompokkan tanaman tunas daun pohon rumah", level: "sedang" },
  
  // Level Sulit: Kelompokkan yang lebih abstrak
  { id: "kel16", answer: "❤️ 💙", choices: ["❤️ 💙", "💚 💛", "💙 💚"], display: "Kelompokkan warna primer: ❤️ 💙 💚 💛", ttsText: "kelompokkan warna primer merah biru hijau kuning", level: "sulit" },
  { id: "kel17", answer: "🔺 🔺", choices: ["🔺 🔺", "🔵 ⬛", "⬛ ⬛"], display: "Pilih semua bentuk runcing: 🔺 🔵 🔺 ⬛", ttsText: "pilih semua bentuk runcing segitiga lingkaran segitiga kotak", level: "sulit" },
];

