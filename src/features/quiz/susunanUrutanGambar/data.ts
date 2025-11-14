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
  { id: "urut2", answer: "🍓 🍊 🍋", choices: ["🍓 🍊 🍋", "🍊 🍓 🍋", "🍋 🍊 🍓"], display: "Urutkan dari kecil ke besar: 🍋 🍊 🍓", ttsText: "urutkan dari kecil ke besar lemon jeruk stroberi", level: "mudah" },
  { id: "urut3", answer: "🍇 🍑 🍌", choices: ["🍇 🍑 🍌", "🍑 🍇 🍌", "🍌 🍑 🍇"], display: "Urutkan dari kecil ke besar: 🍌 🍑 🍇", ttsText: "urutkan dari kecil ke besar pisang persik anggur", level: "mudah" },
  { id: "urut4", answer: "🐛 🐌 🐢", choices: ["🐛 🐌 🐢", "🐌 🐛 🐢", "🐢 🐌 🐛"], display: "Urutkan dari kecil ke besar: 🐢 🐌 🐛", ttsText: "urutkan dari kecil ke besar kura-kura siput ulat", level: "mudah" },
  { id: "urut5", answer: "🐭 🐱 🐶", choices: ["🐭 🐱 🐶", "🐱 🐭 🐶", "🐶 🐱 🐭"], display: "Urutkan dari kecil ke besar: 🐶 🐱 🐭", ttsText: "urutkan dari kecil ke besar anjing kucing tikus", level: "mudah" },
  { id: "urut6", answer: "🐦 🦅 🦉", choices: ["🐦 🦅 🦉", "🦅 🐦 🦉", "🦉 🦅 🐦"], display: "Urutkan dari kecil ke besar: 🦉 🦅 🐦", ttsText: "urutkan dari kecil ke besar burung hantu elang burung", level: "mudah" },
  { id: "urut7", answer: "🌱 🌿 🌳", choices: ["🌱 🌿 🌳", "🌿 🌱 🌳", "🌳 🌿 🌱"], display: "Urutkan dari pendek ke tinggi: 🌱 🌳 🌿", ttsText: "urutkan dari pendek ke tinggi tunas pohon daun", level: "mudah" },
  { id: "urut8", answer: "🔵 🟢 🟠", choices: ["🔵 🟢 🟠", "🟢 🔵 🟠", "🟠 🟢 🔵"], display: "Urutkan dari kecil ke besar: 🟠 🟢 🔵", ttsText: "urutkan dari kecil ke besar lingkaran besar lingkaran sedang lingkaran kecil", level: "mudah" },
  { id: "urut9", answer: "⭐ 🌙 ☀️", choices: ["⭐ 🌙 ☀️", "🌙 ⭐ ☀️", "☀️ 🌙 ⭐"], display: "Urutkan dari kecil ke besar: ☀️ ⭐ 🌙", ttsText: "urutkan dari kecil ke besar matahari bintang bulan", level: "mudah" },
  { id: "urut10", answer: "🔺 🔷 ⬛", choices: ["🔺 🔷 ⬛", "🔷 🔺 ⬛", "⬛ 🔷 🔺"], display: "Urutkan dari kecil ke besar: ⬛ 🔷 🔺", ttsText: "urutkan dari kecil ke besar kotak persegi segitiga", level: "mudah" },
  { id: "urut11", answer: "📏 📐 📊", choices: ["📏 📐 📊", "📐 📏 📊", "📊 📐 📏"], display: "Urutkan dari kecil ke besar: 📊 📐 📏", ttsText: "urutkan dari kecil ke besar grafik segitiga penggaris", level: "mudah" },
  { id: "urut12", answer: "🏠 🏢 🏰", choices: ["🏠 🏢 🏰", "🏢 🏠 🏰", "🏰 🏢 🏠"], display: "Urutkan dari kecil ke besar: 🏰 🏢 🏠", ttsText: "urutkan dari kecil ke besar istana gedung rumah", level: "mudah" },
  
  // Level Mudah: Urutan waktu (pagi → malam)
  { id: "urut13", answer: "🌅 🌞 🌙", choices: ["🌅 🌞 🌙", "🌞 🌅 🌙", "🌙 🌞 🌅"], display: "Urutkan dari pagi → malam: 🌅, 🌞, 🌙", ttsText: "urutkan dari pagi ke malam matahari terbit matahari tengah hari bulan", level: "mudah" },
  { id: "urut14", answer: "🌄 🌅 🌆", choices: ["🌄 🌅 🌆", "🌅 🌄 🌆", "🌆 🌅 🌄"], display: "Urutkan dari pagi → malam: 🌆 🌅 🌄", ttsText: "urutkan dari pagi ke malam senja matahari terbit fajar", level: "mudah" },
  { id: "urut15", answer: "🕐 🕑 🕒", choices: ["🕐 🕑 🕒", "🕑 🕐 🕒", "🕒 🕑 🕐"], display: "Urutkan waktu: 🕒 🕐 🕑", ttsText: "urutkan waktu jam tiga jam satu jam dua", level: "mudah" },
  { id: "urut16", answer: "🕕 🕖 🕗", choices: ["🕕 🕖 🕗", "🕖 🕕 🕗", "🕗 🕖 🕕"], display: "Urutkan waktu: 🕗 🕕 🕖", ttsText: "urutkan waktu jam delapan jam enam jam tujuh", level: "mudah" },
  { id: "urut17", answer: "🕘 🕙 🕚", choices: ["🕘 🕙 🕚", "🕙 🕘 🕚", "🕚 🕙 🕘"], display: "Urutkan waktu: 🕚 🕘 🕙", ttsText: "urutkan waktu jam sebelas jam sembilan jam sepuluh", level: "mudah" },
  
  // Level Mudah: Urutan pertumbuhan
  { id: "urut18", answer: "🥚 🐣 🐔", choices: ["🥚 🐣 🐔", "🐣 🥚 🐔", "🐔 🐣 🥚"], display: "Urutkan pertumbuhan: 🐔 🥚 🐣", ttsText: "urutkan pertumbuhan ayam telur anak ayam", level: "mudah" },
  { id: "urut19", answer: "🍼 👶 👧", choices: ["🍼 👶 👧", "👶 👧 🍼", "👧 👶 🍼"], display: "Urutkan pertumbuhan: 👧 👶 🍼", ttsText: "urutkan pertumbuhan anak perempuan bayi botol susu", level: "mudah" },
  { id: "urut20", answer: "🌱 🌸 🍎", choices: ["🌱 🌸 🍎", "🌸 🌱 🍎", "🍎 🌸 🌱"], display: "Urutkan pertumbuhan pohon apel: 🍎 🌱 🌸", ttsText: "urutkan pertumbuhan pohon apel apel tunas bunga", level: "mudah" },
  { id: "urut21", answer: "🌱 🌿 🌳", choices: ["🌱 🌿 🌳", "🌿 🌱 🌳", "🌳 🌿 🌱"], display: "Urutkan pertumbuhan pohon: 🌳 🌱 🌿", ttsText: "urutkan pertumbuhan pohon pohon tunas daun", level: "mudah" },
  { id: "urut22", answer: "🐛 🐛 🦋", choices: ["🐛 🐛 🦋", "🦋 🐛 🐛", "🐛 🦋 🐛"], display: "Urutkan pertumbuhan: 🦋 🐛 🐛", ttsText: "urutkan pertumbuhan kupu-kupu ulat ulat", level: "mudah" },
  { id: "urut23", answer: "🐸 🐸 🐸", choices: ["🐸 🐸 🐸", "🐸 🐸 🐸", "🐸 🐸 🐸"], display: "Urutkan pertumbuhan katak: 🐸 🐸 🐸", ttsText: "urutkan pertumbuhan katak kecebong katak kecil katak besar", level: "mudah" },
  
  // Level Mudah: Urutan angka
  { id: "urut24", answer: "1️⃣ 2️⃣ 3️⃣", choices: ["1️⃣ 2️⃣ 3️⃣", "2️⃣ 1️⃣ 3️⃣", "3️⃣ 2️⃣ 1️⃣"], display: "Urutkan angka: 3️⃣ 1️⃣ 2️⃣", ttsText: "urutkan angka tiga satu dua", level: "mudah" },
  { id: "urut25", answer: "4️⃣ 5️⃣ 6️⃣", choices: ["4️⃣ 5️⃣ 6️⃣", "5️⃣ 4️⃣ 6️⃣", "6️⃣ 5️⃣ 4️⃣"], display: "Urutkan angka: 6️⃣ 4️⃣ 5️⃣", ttsText: "urutkan angka enam empat lima", level: "mudah" },
  { id: "urut26", answer: "7️⃣ 8️⃣ 9️⃣", choices: ["7️⃣ 8️⃣ 9️⃣", "8️⃣ 7️⃣ 9️⃣", "9️⃣ 8️⃣ 7️⃣"], display: "Urutkan angka: 9️⃣ 7️⃣ 8️⃣", ttsText: "urutkan angka sembilan tujuh delapan", level: "mudah" },
  { id: "urut27", answer: "1️⃣ 3️⃣ 5️⃣", choices: ["1️⃣ 3️⃣ 5️⃣", "3️⃣ 1️⃣ 5️⃣", "5️⃣ 3️⃣ 1️⃣"], display: "Urutkan angka: 5️⃣ 1️⃣ 3️⃣", ttsText: "urutkan angka lima satu tiga", level: "mudah" },
  { id: "urut28", answer: "2️⃣ 4️⃣ 6️⃣", choices: ["2️⃣ 4️⃣ 6️⃣", "4️⃣ 2️⃣ 6️⃣", "6️⃣ 4️⃣ 2️⃣"], display: "Urutkan angka: 6️⃣ 2️⃣ 4️⃣", ttsText: "urutkan angka enam dua empat", level: "mudah" },
  
  // Level Sedang: Urutan warna pelangi
  { id: "urut29", answer: "🔴 🟡 🟢", choices: ["🔴 🟡 🟢", "🟡 🔴 🟢", "🟢 🟡 🔴"], display: "Urutkan warna pelangi: 🟢 🔴 🟡", ttsText: "urutkan warna pelangi hijau merah kuning", level: "sedang" },
  { id: "urut30", answer: "🟢 🔵 🟣", choices: ["🟢 🔵 🟣", "🔵 🟢 🟣", "🟣 🔵 🟢"], display: "Urutkan warna pelangi: 🟣 🟢 🔵", ttsText: "urutkan warna pelangi ungu hijau biru", level: "sedang" },
  { id: "urut31", answer: "🟠 🟡 🟢", choices: ["🟠 🟡 🟢", "🟡 🟠 🟢", "🟢 🟡 🟠"], display: "Urutkan warna pelangi: 🟢 🟠 🟡", ttsText: "urutkan warna pelangi hijau orange kuning", level: "sedang" },
  { id: "urut32", answer: "🔴 🟠 🟡", choices: ["🔴 🟠 🟡", "🟠 🔴 🟡", "🟡 🟠 🔴"], display: "Urutkan warna pelangi: 🟡 🔴 🟠", ttsText: "urutkan warna pelangi kuning merah orange", level: "sedang" },
  
  // Level Sedang: Urutan fase bulan
  { id: "urut33", answer: "🌑 🌒 🌓", choices: ["🌑 🌒 🌓", "🌒 🌑 🌓", "🌓 🌒 🌑"], display: "Urutkan fase bulan: 🌓 🌑 🌒", ttsText: "urutkan fase bulan bulan sabit bulan penuh bulan separuh", level: "sedang" },
  { id: "urut34", answer: "🌔 🌕 🌖", choices: ["🌔 🌕 🌖", "🌕 🌔 🌖", "🌖 🌕 🌔"], display: "Urutkan fase bulan: 🌖 🌔 🌕", ttsText: "urutkan fase bulan bulan sabit besar bulan separuh bulan penuh", level: "sedang" },
  { id: "urut35", answer: "🌗 🌘 🌑", choices: ["🌗 🌘 🌑", "🌘 🌗 🌑", "🌑 🌘 🌗"], display: "Urutkan fase bulan: 🌑 🌗 🌘", ttsText: "urutkan fase bulan bulan gelap bulan separuh bulan sabit kecil", level: "sedang" },
  
  // Level Sedang: Urutan medali/pemenang
  { id: "urut36", answer: "🥉 🥈 🥇", choices: ["🥉 🥈 🥇", "🥈 🥉 🥇", "🥇 🥈 🥉"], display: "Urutkan dari terakhir ke pertama: 🥇 🥉 🥈", ttsText: "urutkan dari terakhir ke pertama emas perunggu perak", level: "sedang" },
  { id: "urut37", answer: "3️⃣ 2️⃣ 1️⃣", choices: ["3️⃣ 2️⃣ 1️⃣", "2️⃣ 3️⃣ 1️⃣", "1️⃣ 2️⃣ 3️⃣"], display: "Urutkan dari terakhir ke pertama: 1️⃣ 3️⃣ 2️⃣", ttsText: "urutkan dari terakhir ke pertama satu tiga dua", level: "sedang" },
  
  // Level Sedang: Urutan ukuran (besar ke kecil)
  { id: "urut38", answer: "🍉 🍎 🍒", choices: ["🍉 🍎 🍒", "🍎 🍉 🍒", "🍒 🍎 🍉"], display: "Urutkan dari besar ke kecil: 🍒 🍎 🍉", ttsText: "urutkan dari besar ke kecil ceri apel semangka", level: "sedang" },
  { id: "urut39", answer: "🐢 🐌 🐛", choices: ["🐢 🐌 🐛", "🐌 🐢 🐛", "🐛 🐌 🐢"], display: "Urutkan dari besar ke kecil: 🐛 🐌 🐢", ttsText: "urutkan dari besar ke kecil ulat siput kura-kura", level: "sedang" },
  { id: "urut40", answer: "🐶 🐱 🐭", choices: ["🐶 🐱 🐭", "🐱 🐶 🐭", "🐭 🐱 🐶"], display: "Urutkan dari besar ke kecil: 🐭 🐱 🐶", ttsText: "urutkan dari besar ke kecil tikus kucing anjing", level: "sedang" },
  { id: "urut41", answer: "🌳 🌿 🌱", choices: ["🌳 🌿 🌱", "🌿 🌳 🌱", "🌱 🌿 🌳"], display: "Urutkan dari tinggi ke pendek: 🌱 🌿 🌳", ttsText: "urutkan dari tinggi ke pendek tunas daun pohon", level: "sedang" },
  { id: "urut42", answer: "🏰 🏢 🏠", choices: ["🏰 🏢 🏠", "🏢 🏰 🏠", "🏠 🏢 🏰"], display: "Urutkan dari besar ke kecil: 🏠 🏢 🏰", ttsText: "urutkan dari besar ke kecil rumah gedung istana", level: "sedang" },
  
  // Level Sedang: Urutan huruf alfabet
  { id: "urut43", answer: "A B C", choices: ["A B C", "B A C", "C B A"], display: "Urutkan alfabet: C A B", ttsText: "urutkan alfabet c a b", level: "sedang" },
  { id: "urut44", answer: "D E F", choices: ["D E F", "E D F", "F E D"], display: "Urutkan alfabet: F D E", ttsText: "urutkan alfabet f d e", level: "sedang" },
  { id: "urut45", answer: "G H I", choices: ["G H I", "H G I", "I H G"], display: "Urutkan alfabet: I G H", ttsText: "urutkan alfabet i g h", level: "sedang" },
  { id: "urut46", answer: "J K L", choices: ["J K L", "K J L", "L K J"], display: "Urutkan alfabet: L J K", ttsText: "urutkan alfabet l j k", level: "sedang" },
  
  // Level Sedang: Urutan aktivitas harian
  { id: "urut47", answer: "🌅 🍞 🚌", choices: ["🌅 🍞 🚌", "🍞 🌅 🚌", "🚌 🍞 🌅"], display: "Urutkan aktivitas pagi: 🚌 🌅 🍞", ttsText: "urutkan aktivitas pagi naik bus matahari terbit sarapan", level: "sedang" },
  { id: "urut48", answer: "📚 🍎 🏠", choices: ["📚 🍎 🏠", "🍎 📚 🏠", "🏠 🍎 📚"], display: "Urutkan aktivitas: 🏠 📚 🍎", ttsText: "urutkan aktivitas pulang belajar makan siang", level: "sedang" },
  { id: "urut49", answer: "🌙 🛁 🛏️", choices: ["🌙 🛁 🛏️", "🛁 🌙 🛏️", "🛏️ 🛁 🌙"], display: "Urutkan sebelum tidur: 🛏️ 🌙 🛁", ttsText: "urutkan sebelum tidur tidur bulan mandi", level: "sedang" },
  
  // Level Sedang: Urutan musim
  { id: "urut50", answer: "🌸 ☀️ 🍂", choices: ["🌸 ☀️ 🍂", "☀️ 🌸 🍂", "🍂 ☀️ 🌸"], display: "Urutkan musim: 🍂 🌸 ☀️", ttsText: "urutkan musim gugur semi panas", level: "sedang" },
  { id: "urut51", answer: "☀️ 🍂 ❄️", choices: ["☀️ 🍂 ❄️", "🍂 ☀️ ❄️", "❄️ 🍂 ☀️"], display: "Urutkan musim: ❄️ ☀️ 🍂", ttsText: "urutkan musim dingin panas gugur", level: "sedang" },
  
  // Level Sedang: Urutan dari gelap ke terang
  { id: "urut52", answer: "🟦 🟧 🟨", choices: ["🟦 🟧 🟨", "🟧 🟦 🟨", "🟨 🟧 🟦"], display: "Urutkan dari gelap ke terang: 🟨 🟦 🟧", ttsText: "urutkan dari gelap ke terang kuning biru orange", level: "sedang" },
  { id: "urut53", answer: "🟥 🟧 🟨", choices: ["🟥 🟧 🟨", "🟧 🟥 🟨", "🟨 🟧 🟥"], display: "Urutkan dari gelap ke terang: 🟨 🟥 🟧", ttsText: "urutkan dari gelap ke terang kuning merah orange", level: "sedang" },
  { id: "urut54", answer: "🟦 🟩 🟨", choices: ["🟦 🟩 🟨", "🟩 🟦 🟨", "🟨 🟩 🟦"], display: "Urutkan dari gelap ke terang: 🟨 🟦 🟩", ttsText: "urutkan dari gelap ke terang kuning biru hijau", level: "sedang" },
  
  // Level Sulit: Urutan logis yang lebih kompleks
  { id: "urut55", answer: "🌱 🌿 🌳 🍎", choices: ["🌱 🌿 🌳 🍎", "🌿 🌱 🌳 🍎", "🍎 🌳 🌿 🌱"], display: "Urutkan pertumbuhan apel: 🍎 🌱 🌿 🌳", ttsText: "urutkan pertumbuhan apel apel tunas daun pohon", level: "sulit" },
  { id: "urut56", answer: "🥚 🐣 🐔 🥚", choices: ["🥚 🐣 🐔 🥚", "🐣 🥚 🐔 🥚", "🥚 🐔 🐣 🥚"], display: "Urutkan siklus: 🥚 🐔 🐣 🥚", ttsText: "urutkan siklus telur ayam anak ayam telur", level: "sulit" },
  { id: "urut57", answer: "1️⃣ 2️⃣ 3️⃣ 4️⃣", choices: ["1️⃣ 2️⃣ 3️⃣ 4️⃣", "2️⃣ 1️⃣ 3️⃣ 4️⃣", "4️⃣ 3️⃣ 2️⃣ 1️⃣"], display: "Urutkan angka: 4️⃣ 1️⃣ 2️⃣ 3️⃣", ttsText: "urutkan angka empat satu dua tiga", level: "sulit" },
  { id: "urut58", answer: "5️⃣ 6️⃣ 7️⃣ 8️⃣", choices: ["5️⃣ 6️⃣ 7️⃣ 8️⃣", "6️⃣ 5️⃣ 7️⃣ 8️⃣", "8️⃣ 7️⃣ 6️⃣ 5️⃣"], display: "Urutkan angka: 8️⃣ 5️⃣ 6️⃣ 7️⃣", ttsText: "urutkan angka delapan lima enam tujuh", level: "sulit" },
  
  // Level Sulit: Urutan waktu lebih kompleks
  { id: "urut59", answer: "🕐 🕑 🕒 🕓", choices: ["🕐 🕑 🕒 🕓", "🕑 🕐 🕒 🕓", "🕓 🕒 🕑 🕐"], display: "Urutkan waktu: 🕓 🕐 🕑 🕒", ttsText: "urutkan waktu jam empat jam satu jam dua jam tiga", level: "sulit" },
  { id: "urut60", answer: "🌅 🌞 🌆 🌙", choices: ["🌅 🌞 🌆 🌙", "🌞 🌅 🌆 🌙", "🌙 🌆 🌞 🌅"], display: "Urutkan waktu hari: 🌙 🌅 🌞 🌆", ttsText: "urutkan waktu hari bulan matahari terbit matahari tengah hari senja", level: "sulit" },
  
  // Level Sulit: Urutan ukuran 4 elemen
  { id: "urut61", answer: "🍒 🍎 🍊 🍉", choices: ["🍒 🍎 🍊 🍉", "🍎 🍒 🍊 🍉", "🍉 🍊 🍎 🍒"], display: "Urutkan dari kecil ke besar: 🍉 🍊 🍎 🍒", ttsText: "urutkan dari kecil ke besar semangka jeruk apel ceri", level: "sulit" },
  { id: "urut62", answer: "🐭 🐱 🐶 🐻", choices: ["🐭 🐱 🐶 🐻", "🐱 🐭 🐶 🐻", "🐻 🐶 🐱 🐭"], display: "Urutkan dari kecil ke besar: 🐻 🐶 🐱 🐭", ttsText: "urutkan dari kecil ke besar beruang anjing kucing tikus", level: "sulit" },
  { id: "urut63", answer: "🔺 🔷 ⬛ 🔵", choices: ["🔺 🔷 ⬛ 🔵", "🔷 🔺 ⬛ 🔵", "🔵 ⬛ 🔷 🔺"], display: "Urutkan dari kecil ke besar: 🔵 ⬛ 🔷 🔺", ttsText: "urutkan dari kecil ke besar lingkaran kotak persegi segitiga", level: "sulit" },
  
  // Level Sulit: Urutan huruf alfabet 4 elemen
  { id: "urut64", answer: "M N O P", choices: ["M N O P", "N M O P", "P O N M"], display: "Urutkan alfabet: P M N O", ttsText: "urutkan alfabet p m n o", level: "sulit" },
  { id: "urut65", answer: "Q R S T", choices: ["Q R S T", "R Q S T", "T S R Q"], display: "Urutkan alfabet: T Q R S", ttsText: "urutkan alfabet t q r s", level: "sulit" },
  { id: "urut66", answer: "U V W X", choices: ["U V W X", "V U W X", "X W V U"], display: "Urutkan alfabet: X U V W", ttsText: "urutkan alfabet x u v w", level: "sulit" },
  
  // Level Sulit: Urutan warna pelangi lengkap
  { id: "urut67", answer: "🔴 🟠 🟡 🟢", choices: ["🔴 🟠 🟡 🟢", "🟠 🔴 🟡 🟢", "🟢 🟡 🟠 🔴"], display: "Urutkan warna pelangi: 🟢 🟠 🟡 🔴", ttsText: "urutkan warna pelangi hijau orange kuning merah", level: "sulit" },
  { id: "urut68", answer: "🟢 🔵 🟣 🟤", choices: ["🟢 🔵 🟣 🟤", "🔵 🟢 🟣 🟤", "🟤 🟣 🔵 🟢"], display: "Urutkan warna pelangi: 🟤 🟣 🔵 🟢", ttsText: "urutkan warna pelangi coklat ungu biru hijau", level: "sulit" },
  
  // Level Sulit: Urutan dari terang ke gelap
  { id: "urut69", answer: "🟨 🟧 🟥", choices: ["🟨 🟧 🟥", "🟧 🟨 🟥", "🟥 🟧 🟨"], display: "Urutkan dari terang ke gelap: 🟥 🟧 🟨", ttsText: "urutkan dari terang ke gelap merah orange kuning", level: "sulit" },
  { id: "urut70", answer: "🟨 🟩 🟦", choices: ["🟨 🟩 🟦", "🟩 🟨 🟦", "🟦 🟩 🟨"], display: "Urutkan dari terang ke gelap: 🟦 🟩 🟨", ttsText: "urutkan dari terang ke gelap biru hijau kuning", level: "sulit" },
  { id: "urut71", answer: "🟨 🟢 🟦", choices: ["🟨 🟢 🟦", "🟢 🟨 🟦", "🟦 🟢 🟨"], display: "Urutkan dari terang ke gelap: 🟦 🟢 🟨", ttsText: "urutkan dari terang ke gelap biru hijau kuning", level: "sulit" },
  
  // Level Sulit: Urutan fase bulan lengkap
  { id: "urut72", answer: "🌑 🌒 🌓 🌔", choices: ["🌑 🌒 🌓 🌔", "🌒 🌑 🌓 🌔", "🌔 🌓 🌒 🌑"], display: "Urutkan fase bulan: 🌔 🌓 🌒 🌑", ttsText: "urutkan fase bulan bulan sabit besar bulan separuh bulan sabit bulan gelap", level: "sulit" },
  { id: "urut73", answer: "🌕 🌖 🌗 🌘", choices: ["🌕 🌖 🌗 🌘", "🌖 🌕 🌗 🌘", "🌘 🌗 🌖 🌕"], display: "Urutkan fase bulan: 🌘 🌗 🌖 🌕", ttsText: "urutkan fase bulan bulan sabit kecil bulan separuh bulan sabit besar bulan penuh", level: "sulit" },
  
  // Level Sulit: Urutan aktivitas kompleks
  { id: "urut74", answer: "🌅 🍞 📚 🏠", choices: ["🌅 🍞 📚 🏠", "🍞 🌅 📚 🏠", "🏠 📚 🍞 🌅"], display: "Urutkan aktivitas hari: 🏠 📚 🍞 🌅", ttsText: "urutkan aktivitas hari pulang belajar sarapan bangun", level: "sulit" },
  { id: "urut75", answer: "🚌 📚 🍎 🌙", choices: ["🚌 📚 🍎 🌙", "📚 🚌 🍎 🌙", "🌙 🍎 📚 🚌"], display: "Urutkan aktivitas: 🌙 🍎 📚 🚌", ttsText: "urutkan aktivitas tidur makan siang sekolah naik bus", level: "sulit" },
  
  // Level Sulit: Urutan musim lengkap
  { id: "urut76", answer: "🌸 ☀️ 🍂 ❄️", choices: ["🌸 ☀️ 🍂 ❄️", "☀️ 🌸 🍂 ❄️", "❄️ 🍂 ☀️ 🌸"], display: "Urutkan musim: ❄️ 🍂 ☀️ 🌸", ttsText: "urutkan musim dingin gugur panas semi", level: "sulit" },
  
  // Level Sulit: Urutan angka 5 elemen
  { id: "urut77", answer: "1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣", choices: ["1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣", "2️⃣ 1️⃣ 3️⃣ 4️⃣ 5️⃣", "5️⃣ 4️⃣ 3️⃣ 2️⃣ 1️⃣"], display: "Urutkan angka: 5️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣", ttsText: "urutkan angka lima satu dua tiga empat", level: "sulit" },
  { id: "urut78", answer: "6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟", choices: ["6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟", "7️⃣ 6️⃣ 8️⃣ 9️⃣ 🔟", "🔟 9️⃣ 8️⃣ 7️⃣ 6️⃣"], display: "Urutkan angka: 🔟 6️⃣ 7️⃣ 8️⃣ 9️⃣", ttsText: "urutkan angka sepuluh enam tujuh delapan sembilan", level: "sulit" },
  
  // Level Sulit: Urutan ukuran 5 elemen
  { id: "urut79", answer: "🍒 🍎 🍊 🍑 🍉", choices: ["🍒 🍎 🍊 🍑 🍉", "🍎 🍒 🍊 🍑 🍉", "🍉 🍑 🍊 🍎 🍒"], display: "Urutkan dari kecil ke besar: 🍉 🍑 🍊 🍎 🍒", ttsText: "urutkan dari kecil ke besar semangka persik jeruk apel ceri", level: "sulit" },
  { id: "urut80", answer: "🐭 🐱 🐶 🐻 🦁", choices: ["🐭 🐱 🐶 🐻 🦁", "🐱 🐭 🐶 🐻 🦁", "🦁 🐻 🐶 🐱 🐭"], display: "Urutkan dari kecil ke besar: 🦁 🐻 🐶 🐱 🐭", ttsText: "urutkan dari kecil ke besar singa beruang anjing kucing tikus", level: "sulit" },
  
  // Level Sulit: Urutan waktu 5 elemen
  { id: "urut81", answer: "🕐 🕑 🕒 🕓 🕔", choices: ["🕐 🕑 🕒 🕓 🕔", "🕑 🕐 🕒 🕓 🕔", "🕔 🕓 🕒 🕑 🕐"], display: "Urutkan waktu: 🕔 🕐 🕑 🕒 🕓", ttsText: "urutkan waktu jam lima jam satu jam dua jam tiga jam empat", level: "sulit" },
  { id: "urut82", answer: "🌅 🌞 🌆 🌙 ⭐", choices: ["🌅 🌞 🌆 🌙 ⭐", "🌞 🌅 🌆 🌙 ⭐", "⭐ 🌙 🌆 🌞 🌅"], display: "Urutkan waktu hari: ⭐ 🌙 🌆 🌞 🌅", ttsText: "urutkan waktu hari bintang bulan senja matahari tengah hari matahari terbit", level: "sulit" },
  
  // Level Sulit: Urutan huruf alfabet 5 elemen
  { id: "urut83", answer: "A B C D E", choices: ["A B C D E", "B A C D E", "E D C B A"], display: "Urutkan alfabet: E A B C D", ttsText: "urutkan alfabet e a b c d", level: "sulit" },
  { id: "urut84", answer: "F G H I J", choices: ["F G H I J", "G F H I J", "J I H G F"], display: "Urutkan alfabet: J F G H I", ttsText: "urutkan alfabet j f g h i", level: "sulit" },
  
  // Level Sulit: Urutan warna pelangi 5 elemen
  { id: "urut85", answer: "🔴 🟠 🟡 🟢 🔵", choices: ["🔴 🟠 🟡 🟢 🔵", "🟠 🔴 🟡 🟢 🔵", "🔵 🟢 🟡 🟠 🔴"], display: "Urutkan warna pelangi: 🔵 🟢 🟡 🟠 🔴", ttsText: "urutkan warna pelangi biru hijau kuning orange merah", level: "sulit" },
  { id: "urut86", answer: "🟢 🔵 🟣 🟤 ⚫", choices: ["🟢 🔵 🟣 🟤 ⚫", "🔵 🟢 🟣 🟤 ⚫", "⚫ 🟤 🟣 🔵 🟢"], display: "Urutkan dari terang ke gelap: ⚫ 🟤 🟣 🔵 🟢", ttsText: "urutkan dari terang ke gelap hitam coklat ungu biru hijau", level: "sulit" },
  
  // Level Sulit: Urutan medali/pemenang 4 elemen
  { id: "urut87", answer: "4️⃣ 3️⃣ 2️⃣ 1️⃣", choices: ["4️⃣ 3️⃣ 2️⃣ 1️⃣", "3️⃣ 4️⃣ 2️⃣ 1️⃣", "1️⃣ 2️⃣ 3️⃣ 4️⃣"], display: "Urutkan dari terakhir ke pertama: 1️⃣ 3️⃣ 4️⃣ 2️⃣", ttsText: "urutkan dari terakhir ke pertama satu tiga empat dua", level: "sulit" },
  { id: "urut88", answer: "🥉 🥈 🥇 🏆", choices: ["🥉 🥈 🥇 🏆", "🥈 🥉 🥇 🏆", "🏆 🥇 🥈 🥉"], display: "Urutkan dari terakhir ke pertama: 🏆 🥇 🥈 🥉", ttsText: "urutkan dari terakhir ke pertama piala emas perak perunggu", level: "sulit" },
  
  // Level Sulit: Urutan logis kompleks lainnya
  { id: "urut89", answer: "🌱 🌿 🌳 🍃", choices: ["🌱 🌿 🌳 🍃", "🌿 🌱 🌳 🍃", "🍃 🌳 🌿 🌱"], display: "Urutkan pertumbuhan daun: 🍃 🌳 🌿 🌱", ttsText: "urutkan pertumbuhan daun daun jatuh pohon daun tunas", level: "sulit" },
  { id: "urut90", answer: "🍼 👶 👧 👩", choices: ["🍼 👶 👧 👩", "👶 👧 👩 🍼", "👩 👧 👶 🍼"], display: "Urutkan pertumbuhan manusia: 👩 👧 👶 🍼", ttsText: "urutkan pertumbuhan manusia wanita anak perempuan bayi botol susu", level: "sulit" },
  { id: "urut91", answer: "🥚 🐣 🐔 🪶", choices: ["🥚 🐣 🐔 🪶", "🐣 🥚 🐔 🪶", "🪶 🐔 🐣 🥚"], display: "Urutkan pertumbuhan: 🪶 🐔 🐣 🥚", ttsText: "urutkan pertumbuhan bulu ayam anak ayam telur", level: "sulit" },
  
  // Level Sulit: Urutan aktivitas sekolah
  { id: "urut92", answer: "🚌 📚 🍎 🏠", choices: ["🚌 📚 🍎 🏠", "📚 🚌 🍎 🏠", "🏠 🍎 📚 🚌"], display: "Urutkan aktivitas sekolah: 🏠 🍎 📚 🚌", ttsText: "urutkan aktivitas sekolah pulang makan siang belajar naik bus", level: "sulit" },
  { id: "urut93", answer: "🌅 🍞 🚌 📚", choices: ["🌅 🍞 🚌 📚", "🍞 🌅 🚌 📚", "📚 🚌 🍞 🌅"], display: "Urutkan aktivitas pagi: 📚 🍞 🚌 🌅", ttsText: "urutkan aktivitas pagi sekolah sarapan naik bus bangun", level: "sulit" },
  
  // Level Sulit: Urutan ukuran 6 elemen
  { id: "urut94", answer: "🍒 🍎 🍊 🍑 🍌 🍉", choices: ["🍒 🍎 🍊 🍑 🍌 🍉", "🍎 🍒 🍊 🍑 🍌 🍉", "🍉 🍌 🍑 🍊 🍎 🍒"], display: "Urutkan dari kecil ke besar: 🍉 🍌 🍑 🍊 🍎 🍒", ttsText: "urutkan dari kecil ke besar semangka pisang persik jeruk apel ceri", level: "sulit" },
  { id: "urut95", answer: "🐭 🐱 🐰 🐶 🐻 🦁", choices: ["🐭 🐱 🐰 🐶 🐻 🦁", "🐱 🐭 🐰 🐶 🐻 🦁", "🦁 🐻 🐶 🐰 🐱 🐭"], display: "Urutkan dari kecil ke besar: 🦁 🐻 🐶 🐰 🐱 🐭", ttsText: "urutkan dari kecil ke besar singa beruang anjing kelinci kucing tikus", level: "sulit" },
  
  // Level Sulit: Urutan angka 6 elemen
  { id: "urut96", answer: "1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣", choices: ["1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣", "2️⃣ 1️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣", "6️⃣ 5️⃣ 4️⃣ 3️⃣ 2️⃣ 1️⃣"], display: "Urutkan angka: 6️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣", ttsText: "urutkan angka enam satu dua tiga empat lima", level: "sulit" },
  { id: "urut97", answer: "7️⃣ 8️⃣ 9️⃣ 🔟 1️⃣1️⃣ 1️⃣2️⃣", choices: ["7️⃣ 8️⃣ 9️⃣ 🔟 1️⃣1️⃣ 1️⃣2️⃣", "8️⃣ 7️⃣ 9️⃣ 🔟 1️⃣1️⃣ 1️⃣2️⃣", "1️⃣2️⃣ 1️⃣1️⃣ 🔟 9️⃣ 8️⃣ 7️⃣"], display: "Urutkan angka: 1️⃣2️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟 1️⃣1️⃣", ttsText: "urutkan angka dua belas tujuh delapan sembilan sepuluh sebelas", level: "sulit" },
  
  // Level Sulit: Urutan huruf alfabet 6 elemen
  { id: "urut98", answer: "K L M N O P", choices: ["K L M N O P", "L K M N O P", "P O N M L K"], display: "Urutkan alfabet: P K L M N O", ttsText: "urutkan alfabet p k l m n o", level: "sulit" },
  { id: "urut99", answer: "V W X Y Z", choices: ["V W X Y Z", "W V X Y Z", "Z Y X W V"], display: "Urutkan alfabet: Z V W X Y", ttsText: "urutkan alfabet z v w x y", level: "sulit" },
  
  // Level Sulit: Urutan kompleks kombinasi
  { id: "urut100", answer: "🌱 🌿 🌳 🍎 🌸", choices: ["🌱 🌿 🌳 🍎 🌸", "🌿 🌱 🌳 🍎 🌸", "🌸 🍎 🌳 🌿 🌱"], display: "Urutkan siklus apel: 🌸 🍎 🌳 🌿 🌱", ttsText: "urutkan siklus apel bunga apel pohon daun tunas", level: "sulit" },
];
