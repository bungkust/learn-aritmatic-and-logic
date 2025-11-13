export interface OddOneOutDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar (gambar yang berbeda)
  choices: string[];       // Array pilihan jawaban
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const oddOneOutData: OddOneOutDataItem[] = [
  // Level Mudah: Beda kategori jelas
  { id: "beda1", answer: "🧃", choices: ["🍎", "🍌", "🧃"], display: "🍎 🍌 🍊 🧃", ttsText: "apel pisang jeruk jus temukan yang berbeda", level: "mudah" },
  { id: "beda2", answer: "🚗", choices: ["🐱", "🐶", "🚗"], display: "🐱 🐶 🐸 🚗", ttsText: "kucing anjing katak mobil temukan yang berbeda", level: "mudah" },
  { id: "beda3", answer: "⬛", choices: ["🔺", "🔺", "⬛"], display: "🔺 🔺 🔺 ⬛", ttsText: "segitiga segitiga segitiga kotak temukan yang berbeda", level: "mudah" },
  { id: "beda4", answer: "📚", choices: ["⚽", "🏀", "📚"], display: "⚽ 🏀 🎾 📚", ttsText: "bola sepak bola basket tenis buku temukan yang berbeda", level: "mudah" },
  { id: "beda5", answer: "🌙", choices: ["☀️", "⭐", "🌙"], display: "☀️ ⭐ 💫 🌙", ttsText: "matahari bintang bersinar bulan temukan yang berbeda", level: "mudah" },
  { id: "beda6", answer: "🥕", choices: ["🍎", "🍌", "🥕"], display: "🍎 🍌 🍊 🥕", ttsText: "apel pisang jeruk wortel temukan yang berbeda", level: "mudah" },
  { id: "beda7", answer: "🚲", choices: ["🚗", "🚌", "🚲"], display: "🚗 🚌 🚕 🚲", ttsText: "mobil bus taksi sepeda temukan yang berbeda", level: "mudah" },
  { id: "beda8", answer: "🟥", choices: ["🔵", "🟢", "🟥"], display: "🔵 🟢 🟦 🟥", ttsText: "biru hijau biru tua merah temukan yang berbeda", level: "mudah" },
  
  // Level Sedang: Beda kategori lebih samar
  { id: "beda9", answer: "🐦", choices: ["🐱", "🐶", "🐦"], display: "🐱 🐶 🐰 🐦", ttsText: "kucing anjing kelinci burung temukan yang berbeda", level: "sedang" },
  { id: "beda10", answer: "🏠", choices: ["🌳", "🌿", "🏠"], display: "🌳 🌿 🌱 🏠", ttsText: "pohon daun tunas rumah temukan yang berbeda", level: "sedang" },
  { id: "beda11", answer: "✏️", choices: ["📚", "📖", "✏️"], display: "📚 📖 📝 ✏️", ttsText: "buku buku catatan pensil temukan yang berbeda", level: "sedang" },
  { id: "beda12", answer: "🔴", choices: ["🟢", "🟡", "🔴"], display: "🟢 🟡 🔵 🔴", ttsText: "hijau kuning biru merah temukan yang berbeda", level: "sedang" },
  { id: "beda13", answer: "🥤", choices: ["🍎", "🍌", "🥤"], display: "🍎 🍌 🍊 🥤", ttsText: "apel pisang jeruk minuman temukan yang berbeda", level: "sedang" },
  
  // Level Sulit: Beda kategori sangat samar
  { id: "beda14", answer: "🔺", choices: ["🔵", "🟢", "🔺"], display: "🔵 🟢 🟠 🔺", ttsText: "lingkaran biru lingkaran hijau lingkaran orange segitiga temukan yang berbeda", level: "sulit" },
  { id: "beda15", answer: "🐟", choices: ["🐱", "🐶", "🐟"], display: "🐱 🐶 🐰 🐟", ttsText: "kucing anjing kelinci ikan temukan yang berbeda", level: "sulit" },
];

