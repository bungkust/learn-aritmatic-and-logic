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
  // Level Mudah: Pola sederhana 2 elemen (ABAB)
  { id: "pola1", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔵 🔴 🔵 🔴 __", ttsText: "biru merah biru merah lanjutkan", level: "mudah" },
  { id: "pola2", answer: "🔴", choices: ["🔴", "🔵", "🟡"], display: "🔴 🔵 🔴 🔵 __", ttsText: "merah biru merah biru lanjutkan", level: "mudah" },
  { id: "pola3", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🟡 🔵 🟡 🔵 __", ttsText: "kuning biru kuning biru lanjutkan", level: "mudah" },
  { id: "pola4", answer: "🔴", choices: ["🔴", "🟡", "🔵"], display: "🔴 🟡 🔴 🟡 __", ttsText: "merah kuning merah kuning lanjutkan", level: "mudah" },
  { id: "pola5", answer: "🟡", choices: ["🟡", "🔴", "🔵"], display: "🟡 🔴 🟡 🔴 __", ttsText: "kuning merah kuning merah lanjutkan", level: "mudah" },
  { id: "pola6", answer: "🟩", choices: ["🟩", "🟨", "🟥"], display: "🟩 🟨 🟩 🟨 __", ttsText: "hijau kuning hijau kuning lanjutkan", level: "mudah" },
  { id: "pola7", answer: "🟨", choices: ["🟨", "🟩", "🟥"], display: "🟨 🟩 🟨 🟩 __", ttsText: "kuning hijau kuning hijau lanjutkan", level: "mudah" },
  { id: "pola8", answer: "🟥", choices: ["🟥", "🟨", "🟩"], display: "🟥 🟨 🟥 🟨 __", ttsText: "merah kuning merah kuning lanjutkan", level: "mudah" },
  { id: "pola9", answer: "🟧", choices: ["🟧", "🟨", "🟥"], display: "🟧 🟨 🟧 🟨 __", ttsText: "oranye kuning oranye kuning lanjutkan", level: "mudah" },
  { id: "pola10", answer: "🟪", choices: ["🟪", "🟦", "🟧"], display: "🟪 🟦 🟪 🟦 __", ttsText: "ungu biru ungu biru lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola dengan emoji bintang/bulan
  { id: "pola11", answer: "⭐", choices: ["⭐", "🌙", "☀️"], display: "⭐ 🌙 ⭐ 🌙 __", ttsText: "bintang bulan bintang bulan lanjutkan", level: "mudah" },
  { id: "pola12", answer: "🌙", choices: ["🌙", "⭐", "☀️"], display: "🌙 ⭐ 🌙 ⭐ __", ttsText: "bulan bintang bulan bintang lanjutkan", level: "mudah" },
  { id: "pola13", answer: "🌙", choices: ["🌙", "⭐", "☀️"], display: "⭐ 🌙 ⭐ 🌙 ⭐ __", ttsText: "bintang bulan bintang bulan bintang lanjutkan", level: "mudah" },
  { id: "pola14", answer: "⭐", choices: ["⭐", "🌙", "☀️"], display: "🌙 ⭐ 🌙 ⭐ 🌙 __", ttsText: "bulan bintang bulan bintang bulan lanjutkan", level: "mudah" },
  { id: "pola15", answer: "☀️", choices: ["☀️", "⭐", "🌙"], display: "☀️ 🌙 ☀️ 🌙 __", ttsText: "matahari bulan matahari bulan lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola hitam putih
  { id: "pola16", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛ ⬜ ⬛ ⬜ __", ttsText: "hitam putih hitam putih lanjutkan", level: "mudah" },
  { id: "pola17", answer: "⬜", choices: ["⬜", "⬛", "🟨"], display: "⬜ ⬛ ⬜ ⬛ __", ttsText: "putih hitam putih hitam lanjutkan", level: "mudah" },
  { id: "pola18", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛⬛⬜⬛⬛⬜ __", ttsText: "hitam hitam putih hitam hitam putih lanjutkan", level: "mudah" },
  { id: "pola19", answer: "⬜", choices: ["⬜", "⬛", "🟨"], display: "⬜⬜⬛⬜⬜⬛ __", ttsText: "putih putih hitam putih putih hitam lanjutkan", level: "mudah" },
  { id: "pola20", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛ ⬜ ⬜ ⬛ ⬜ ⬜ __", ttsText: "hitam putih putih hitam putih putih lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola bentuk geometris
  { id: "pola21", answer: "🔺", choices: ["🔺", "🔵", "⬛"], display: "🔺 🔵 🔺 🔵 __", ttsText: "segitiga lingkaran segitiga lingkaran lanjutkan", level: "mudah" },
  { id: "pola22", answer: "🔵", choices: ["🔵", "🔺", "⬛"], display: "🔵 🔺 🔵 🔺 __", ttsText: "lingkaran segitiga lingkaran segitiga lanjutkan", level: "mudah" },
  { id: "pola23", answer: "🔷", choices: ["🔷", "🔺", "🔵"], display: "🔷 🔺 🔷 🔺 __", ttsText: "persegi segitiga persegi segitiga lanjutkan", level: "mudah" },
  { id: "pola24", answer: "🔺", choices: ["🔺", "🔷", "🔵"], display: "🔺 🔷 🔺 🔷 __", ttsText: "segitiga persegi segitiga persegi lanjutkan", level: "mudah" },
  { id: "pola25", answer: "⬛", choices: ["⬛", "🔺", "🔵"], display: "⬛ 🔺 ⬛ 🔺 __", ttsText: "kotak segitiga kotak segitiga lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola buah-buahan
  { id: "pola26", answer: "🍎", choices: ["🍎", "🍌", "🍊"], display: "🍎 🍌 🍎 🍌 __", ttsText: "apel pisang apel pisang lanjutkan", level: "mudah" },
  { id: "pola27", answer: "🍌", choices: ["🍌", "🍎", "🍊"], display: "🍌 🍎 🍌 🍎 __", ttsText: "pisang apel pisang apel lanjutkan", level: "mudah" },
  { id: "pola28", answer: "🍊", choices: ["🍊", "🍎", "🍌"], display: "🍊 🍎 🍊 🍎 __", ttsText: "jeruk apel jeruk apel lanjutkan", level: "mudah" },
  { id: "pola29", answer: "🍓", choices: ["🍓", "🍇", "🍉"], display: "🍓 🍇 🍓 🍇 __", ttsText: "stroberi anggur stroberi anggur lanjutkan", level: "mudah" },
  { id: "pola30", answer: "🍇", choices: ["🍇", "🍓", "🍉"], display: "🍇 🍓 🍇 🍓 __", ttsText: "anggur stroberi anggur stroberi lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola binatang
  { id: "pola31", answer: "🐱", choices: ["🐱", "🐶", "🐰"], display: "🐱 🐶 🐱 🐶 __", ttsText: "kucing anjing kucing anjing lanjutkan", level: "mudah" },
  { id: "pola32", answer: "🐶", choices: ["🐶", "🐱", "🐰"], display: "🐶 🐱 🐶 🐱 __", ttsText: "anjing kucing anjing kucing lanjutkan", level: "mudah" },
  { id: "pola33", answer: "🐰", choices: ["🐰", "🐱", "🐶"], display: "🐰 🐱 🐰 🐱 __", ttsText: "kelinci kucing kelinci kucing lanjutkan", level: "mudah" },
  { id: "pola34", answer: "🐻", choices: ["🐻", "🦁", "🐷"], display: "🐻 🦁 🐻 🦁 __", ttsText: "beruang singa beruang singa lanjutkan", level: "mudah" },
  { id: "pola35", answer: "🦁", choices: ["🦁", "🐻", "🐷"], display: "🦁 🐻 🦁 🐻 __", ttsText: "singa beruang singa beruang lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola bunga
  { id: "pola36", answer: "🌸", choices: ["🌸", "🌺", "🌻"], display: "🌸 🌺 🌸 🌺 __", ttsText: "sakura mawar sakura mawar lanjutkan", level: "mudah" },
  { id: "pola37", answer: "🌺", choices: ["🌺", "🌸", "🌻"], display: "🌺 🌸 🌺 🌸 __", ttsText: "mawar sakura mawar sakura lanjutkan", level: "mudah" },
  { id: "pola38", answer: "🌻", choices: ["🌻", "🌸", "🌺"], display: "🌻 🌸 🌻 🌸 __", ttsText: "matahari sakura matahari sakura lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola warna khusus
  { id: "pola39", answer: "🟨", choices: ["🟨", "🔵", "🟥"], display: "🟨 🟥 🟨 🟥 __", ttsText: "kuning merah kuning merah lanjutkan", level: "mudah" },
  { id: "pola40", answer: "🟥", choices: ["🟥", "🟨", "🟩"], display: "🟥 🟩 🟥 🟩 __", ttsText: "merah hijau merah hijau lanjutkan", level: "mudah" },
  { id: "pola41", answer: "🟩", choices: ["🟩", "🟥", "🟦"], display: "🟩 🟦 🟩 🟦 __", ttsText: "hijau biru hijau biru lanjutkan", level: "mudah" },
  { id: "pola42", answer: "🟦", choices: ["🟦", "🟩", "🟧"], display: "🟦 🟧 🟦 🟧 __", ttsText: "biru oranye biru oranye lanjutkan", level: "mudah" },
  
  // Level Sedang: Pola 3 elemen (ABCABC)
  { id: "pola43", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔵 🔴 🟡 🔵 🔴 __", ttsText: "biru merah kuning biru merah lanjutkan", level: "sedang" },
  { id: "pola44", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🟡 🔵 🔴 🟡 🔵 __", ttsText: "kuning biru merah kuning biru lanjutkan", level: "sedang" },
  { id: "pola45", answer: "🔴", choices: ["🔴", "🟡", "🔵"], display: "🔴 🟡 🔵 🔴 🟡 __", ttsText: "merah kuning biru merah kuning lanjutkan", level: "sedang" },
  { id: "pola46", answer: "🟩", choices: ["🟩", "🟨", "🟥"], display: "🟩 🟨 🟥 🟩 🟨 __", ttsText: "hijau kuning merah hijau kuning lanjutkan", level: "sedang" },
  { id: "pola47", answer: "🟥", choices: ["🟥", "🟩", "🟨"], display: "🟥 🟩 🟨 🟥 🟩 __", ttsText: "merah hijau kuning merah hijau lanjutkan", level: "sedang" },
  { id: "pola48", answer: "🟨", choices: ["🟨", "🟥", "🟩"], display: "🟨 🟥 🟩 🟨 🟥 __", ttsText: "kuning merah hijau kuning merah lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola buah-buahan 3 elemen
  { id: "pola49", answer: "🍎", choices: ["🍎", "🍌", "🍊"], display: "🍎 🍌 🍊 🍎 🍌 __", ttsText: "apel pisang jeruk apel pisang lanjutkan", level: "sedang" },
  { id: "pola50", answer: "🍊", choices: ["🍊", "🍎", "🍌"], display: "🍊 🍎 🍌 🍊 🍎 __", ttsText: "jeruk apel pisang jeruk apel lanjutkan", level: "sedang" },
  { id: "pola51", answer: "🍌", choices: ["🍌", "🍊", "🍎"], display: "🍌 🍊 🍎 🍌 🍊 __", ttsText: "pisang jeruk apel pisang jeruk lanjutkan", level: "sedang" },
  { id: "pola52", answer: "🍓", choices: ["🍓", "🍇", "🍉"], display: "🍓 🍇 🍉 🍓 🍇 __", ttsText: "stroberi anggur semangka stroberi anggur lanjutkan", level: "sedang" },
  { id: "pola53", answer: "🍉", choices: ["🍉", "🍓", "🍇"], display: "🍉 🍓 🍇 🍉 🍓 __", ttsText: "semangka stroberi anggur semangka stroberi lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola binatang 3 elemen
  { id: "pola54", answer: "🐱", choices: ["🐱", "🐶", "🐰"], display: "🐱 🐶 🐰 🐱 🐶 __", ttsText: "kucing anjing kelinci kucing anjing lanjutkan", level: "sedang" },
  { id: "pola55", answer: "🐰", choices: ["🐰", "🐱", "🐶"], display: "🐰 🐱 🐶 🐰 🐱 __", ttsText: "kelinci kucing anjing kelinci kucing lanjutkan", level: "sedang" },
  { id: "pola56", answer: "🐻", choices: ["🐻", "🦁", "🐷"], display: "🐻 🦁 🐷 🐻 🦁 __", ttsText: "beruang singa babi beruang singa lanjutkan", level: "sedang" },
  { id: "pola57", answer: "🐷", choices: ["🐷", "🐻", "🦁"], display: "🐷 🐻 🦁 🐷 🐻 __", ttsText: "babi beruang singa babi beruang lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola bunga dan tanaman
  { id: "pola58", answer: "🌱", choices: ["🌱", "🌿", "🌳"], display: "🌱 🌿 🌳 🌱 🌿 __", ttsText: "tunas daun pohon tunas daun lanjutkan", level: "sedang" },
  { id: "pola59", answer: "🌳", choices: ["🌳", "🌱", "🌿"], display: "🌳 🌱 🌿 🌳 🌱 __", ttsText: "pohon tunas daun pohon tunas lanjutkan", level: "sedang" },
  { id: "pola60", answer: "🌸", choices: ["🌸", "🌺", "🌻"], display: "🌸 🌺 🌻 🌸 🌺 __", ttsText: "sakura mawar matahari sakura mawar lanjutkan", level: "sedang" },
  { id: "pola61", answer: "🌻", choices: ["🌻", "🌸", "🌺"], display: "🌻 🌸 🌺 🌻 🌸 __", ttsText: "matahari sakura mawar matahari sakura lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola AABBAABB
  { id: "pola62", answer: "⭐", choices: ["⭐", "🌙", "☀️"], display: "⭐ ⭐ 🌙 ⭐ ⭐ __", ttsText: "bintang bintang bulan bintang bintang lanjutkan", level: "sedang" },
  { id: "pola63", answer: "🌙", choices: ["🌙", "⭐", "☀️"], display: "🌙 🌙 ⭐ 🌙 🌙 __", ttsText: "bulan bulan bintang bulan bulan lanjutkan", level: "sedang" },
  { id: "pola64", answer: "⬛", choices: ["⬛", "⬜", "🟨"], display: "⬛ ⬜ ⬜ ⬛ ⬜ ⬜ __", ttsText: "hitam putih putih hitam putih putih lanjutkan", level: "sedang" },
  { id: "pola65", answer: "🟨", choices: ["🟨", "🟥", "🟩"], display: "🟨 🟨 🟥 🟨 🟨 __", ttsText: "kuning kuning merah kuning kuning lanjutkan", level: "sedang" },
  { id: "pola66", answer: "🔵", choices: ["🔵", "🟥", "🟨"], display: "🔵 🔴 🔵 🔵 🔴 🔵 __", ttsText: "biru merah biru biru merah biru lanjutkan", level: "sedang" },
  { id: "pola67", answer: "🟥", choices: ["🟥", "🟨", "🟩"], display: "🟥 🟥 🟨 🟥 🟥 __", ttsText: "merah merah kuning merah merah lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola bentuk geometris kompleks
  { id: "pola68", answer: "🔺", choices: ["🔺", "⬛", "🔵"], display: "🔺 ⬛ 🔺 ⬛ 🔺 __", ttsText: "segitiga kotak segitiga kotak segitiga lanjutkan", level: "sedang" },
  { id: "pola69", answer: "🟩", choices: ["🟩", "🟨", "🟥"], display: "🟩 🟨 🟩 🟨 🟩 __", ttsText: "hijau kuning hijau kuning hijau lanjutkan", level: "sedang" },
  { id: "pola70", answer: "🔷", choices: ["🔷", "🔺", "🔵"], display: "🔷 🔺 🔵 🔷 🔺 __", ttsText: "persegi segitiga lingkaran persegi segitiga lanjutkan", level: "sedang" },
  { id: "pola71", answer: "🔵", choices: ["🔵", "🔷", "🔺"], display: "🔵 🔷 🔺 🔵 🔷 __", ttsText: "lingkaran persegi segitiga lingkaran persegi lanjutkan", level: "sedang" },
  
  // Level Sulit: Pola lebih kompleks 4 elemen
  { id: "pola72", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔵 🔴 🟡 🟩 🔵 🔴 __", ttsText: "biru merah kuning hijau biru merah lanjutkan", level: "sulit" },
  { id: "pola73", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🟡 🟩 🔵 🔴 🟡 🟩 __", ttsText: "kuning hijau biru merah kuning hijau lanjutkan", level: "sulit" },
  { id: "pola74", answer: "🟩", choices: ["🟩", "🟡", "🔵"], display: "🟩 🔵 🔴 🟡 🟩 🔵 __", ttsText: "hijau biru merah kuning hijau biru lanjutkan", level: "sulit" },
  { id: "pola75", answer: "🍎", choices: ["🍎", "🍌", "🍊"], display: "🍎 🍌 🍊 🍇 🍎 🍌 __", ttsText: "apel pisang jeruk anggur apel pisang lanjutkan", level: "sulit" },
  { id: "pola76", answer: "🍊", choices: ["🍊", "🍎", "🍌"], display: "🍊 🍇 🍎 🍌 🍊 🍇 __", ttsText: "jeruk anggur apel pisang jeruk anggur lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola AABBCC
  { id: "pola77", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🔴 🔴 🟡 🟡 🔵 🔵 🔴 🔴 __", ttsText: "merah merah kuning kuning biru biru merah merah lanjutkan", level: "sulit" },
  { id: "pola78", answer: "🟩", choices: ["🟩", "🟨", "🟥"], display: "🟥 🟥 🟨 🟨 🟩 🟩 🟥 🟥 __", ttsText: "merah merah kuning kuning hijau hijau merah merah lanjutkan", level: "sulit" },
  { id: "pola79", answer: "🐰", choices: ["🐰", "🐱", "🐶"], display: "🐱 🐱 🐶 🐶 🐰 🐰 🐱 🐱 __", ttsText: "kucing kucing anjing anjing kelinci kelinci kucing kucing lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola dengan urutan kompleks
  { id: "pola80", answer: "🌙", choices: ["🌙", "⭐", "☀️"], display: "🌙 ⭐ ⭐ 🌙 ⭐ ⭐ __", ttsText: "bulan bintang bintang bulan bintang bintang lanjutkan", level: "sulit" },
  { id: "pola81", answer: "⬜", choices: ["⬜", "⬛", "🟨"], display: "⬜ ⬛ ⬛ ⬜ ⬛ ⬛ __", ttsText: "putih hitam hitam putih hitam hitam lanjutkan", level: "sulit" },
  { id: "pola82", answer: "🔺", choices: ["🔺", "🔷", "🔵"], display: "🔺 🔺 🔷 🔺 🔺 🔷 __", ttsText: "segitiga segitiga persegi segitiga segitiga persegi lanjutkan", level: "sulit" },
  { id: "pola83", answer: "🔷", choices: ["🔷", "🔺", "🔵"], display: "🔷 🔷 🔺 🔷 🔷 🔺 __", ttsText: "persegi persegi segitiga persegi persegi segitiga lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola dengan variasi jumlah
  { id: "pola84", answer: "⭐", choices: ["⭐", "🌙", "☀️"], display: "⭐ 🌙 ⭐⭐ 🌙 ⭐⭐⭐ __", ttsText: "bintang bulan bintang bintang bulan bintang bintang bintang lanjutkan", level: "sulit" },
  { id: "pola85", answer: "🟨", choices: ["🟨", "🟥", "🟩"], display: "🟨 🟥 🟨🟨 🟥 🟨🟨🟨 __", ttsText: "kuning merah kuning kuning merah kuning kuning kuning lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola ABBACC
  { id: "pola86", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔴 🔵 🔵 🔴 🟡 🔵 __", ttsText: "merah biru biru merah kuning biru lanjutkan", level: "sulit" },
  { id: "pola87", answer: "🟡", choices: ["🟡", "🔵", "🔴"], display: "🔵 🟡 🟡 🔵 🔴 🟡 __", ttsText: "biru kuning kuning biru merah kuning lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola AABABBC
  { id: "pola88", answer: "🍎", choices: ["🍎", "🍌", "🍊"], display: "🍎 🍎 🍌 🍎 🍎 🍌 🍊 __", ttsText: "apel apel pisang apel apel pisang jeruk lanjutkan", level: "sulit" },
  { id: "pola89", answer: "🐱", choices: ["🐱", "🐶", "🐰"], display: "🐱 🐱 🐶 🐱 🐱 🐶 🐰 __", ttsText: "kucing kucing anjing kucing kucing anjing kelinci lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola warna gradasi
  { id: "pola90", answer: "🟧", choices: ["🟧", "🟨", "🟥"], display: "🟥 🟧 🟨 🟥 🟧 __", ttsText: "merah oranye kuning merah oranye lanjutkan", level: "sulit" },
  { id: "pola91", answer: "🟨", choices: ["🟨", "🟧", "🟩"], display: "🟩 🟨 🟧 🟩 🟨 __", ttsText: "hijau kuning oranye hijau kuning lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola dengan kombinasi lebih banyak
  { id: "pola92", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔴 🟡 🔵 🔴 🟡 🔵 🔴 🟡 __", ttsText: "merah kuning biru merah kuning biru merah kuning lanjutkan", level: "sulit" },
  { id: "pola93", answer: "🔵", choices: ["🔵", "🟥", "🟨"], display: "🟥 🟨 🟩 🔵 🟥 🟨 🟩 __", ttsText: "merah kuning hijau biru merah kuning hijau lanjutkan", level: "sulit" },
  { id: "pola94", answer: "🟦", choices: ["🟦", "🟩", "🟧"], display: "🟦 🟩 🟧 🟪 🟦 🟩 🟧 __", ttsText: "biru hijau oranye ungu biru hijau oranye lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola binatang kompleks
  { id: "pola95", answer: "🐰", choices: ["🐰", "🐱", "🐶"], display: "🐱 🐶 🐰 🐻 🐱 🐶 🐰 __", ttsText: "kucing anjing kelinci beruang kucing anjing kelinci lanjutkan", level: "sulit" },
  { id: "pola96", answer: "🐷", choices: ["🐷", "🐻", "🦁"], display: "🐻 🦁 🐷 🐸 🐻 🦁 🐷 __", ttsText: "beruang singa babi katak beruang singa babi lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola dengan variasi bentuk
  { id: "pola97", answer: "🔺", choices: ["🔺", "🔷", "🔵"], display: "🔵 🔷 🔺 ⬛ 🔵 🔷 🔺 __", ttsText: "lingkaran persegi segitiga kotak lingkaran persegi segitiga lanjutkan", level: "sulit" },
  { id: "pola98", answer: "⬛", choices: ["⬛", "🔺", "🔵"], display: "⬛ 🔺 🔵 🔷 ⬛ 🔺 🔵 __", ttsText: "kotak segitiga lingkaran persegi kotak segitiga lingkaran lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola kombinasi warna dan bentuk
  { id: "pola99", answer: "🔵", choices: ["🔵", "🔴", "🟡"], display: "🔴🔺 🔵🔵 🔴🔺 🔵🔵 __", ttsText: "merah segitiga biru biru merah segitiga biru biru lanjutkan", level: "sulit" },
  { id: "pola100", answer: "🟨", choices: ["🟨", "🟩", "🟥"], display: "🟩🟨 🟥🟥 🟩🟨 🟥🟥 __", ttsText: "hijau kuning merah merah hijau kuning merah merah lanjutkan", level: "sulit" },
];
