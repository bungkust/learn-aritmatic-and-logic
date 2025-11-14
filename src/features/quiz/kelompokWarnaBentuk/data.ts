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
  
  // Level Sedang: Kelompokkan berdasarkan kategori makanan
  { id: "kel16", answer: "🥕 🥦", choices: ["🥕 🥦", "🍎 🍌", "🥦 🍎"], display: "Kelompokkan sayur: 🥕 🥦 🍎 🍌", ttsText: "kelompokkan sayur wortel brokoli apel pisang", level: "sedang" },
  { id: "kel17", answer: "🍎 🍌", choices: ["🥕 🥦", "🍎 🍌", "🥦 🍎"], display: "Kelompokkan buah: 🥕 🍎 🥦 🍌", ttsText: "kelompokkan buah wortel apel brokoli pisang", level: "sedang" },
  { id: "kel18", answer: "🍞 🥐", choices: ["🍞 🥐", "🥛 🍶", "🥐 🥛"], display: "Kelompokkan roti: 🍞 🥐 🥛 🍶", ttsText: "kelompokkan roti roti croissant susu botol", level: "sedang" },
  { id: "kel19", answer: "🥛 🍶", choices: ["🍞 🥐", "🥛 🍶", "🥐 🥛"], display: "Kelompokkan minuman: 🍞 🥛 🥐 🍶", ttsText: "kelompokkan minuman roti susu croissant botol", level: "sedang" },
  
  // Level Sedang: Kelompokkan berdasarkan kategori hewan
  { id: "kel20", answer: "🐦 🦅", choices: ["🐦 🦅", "🐟 🦈", "🦅 🐟"], display: "Kelompokkan burung: 🐦 🦅 🐟 🦈", ttsText: "kelompokkan burung burung elang ikan hiu", level: "sedang" },
  { id: "kel21", answer: "🐟 🦈", choices: ["🐦 🦅", "🐟 🦈", "🦅 🐟"], display: "Kelompokkan hewan laut: 🐦 🐟 🦅 🦈", ttsText: "kelompokkan hewan laut burung ikan elang hiu", level: "sedang" },
  { id: "kel22", answer: "🐰 🐹", choices: ["🐰 🐹", "🐍 🦎", "🐹 🐍"], display: "Kelompokkan hewan kecil: 🐰 🐹 🐍 🦎", ttsText: "kelompokkan hewan kecil kelinci hamster ular kadal", level: "sedang" },
  { id: "kel23", answer: "🐍 🦎", choices: ["🐰 🐹", "🐍 🦎", "🐹 🐍"], display: "Kelompokkan hewan merayap: 🐰 🐍 🐹 🦎", ttsText: "kelompokkan hewan merayap kelinci ular hamster kadal", level: "sedang" },
  
  // Level Sedang: Kelompokkan berdasarkan warna tambahan
  { id: "kel24", answer: "🟠 🧡", choices: ["🟠 🧡", "🟣 💜", "🧡 🟣"], display: "Kelompokkan yang berwarna orange: 🟠 🧡 🟣 💜", ttsText: "kelompokkan yang berwarna orange orange orange ungu ungu", level: "sedang" },
  { id: "kel25", answer: "🟣 💜", choices: ["🟠 🧡", "🟣 💜", "🧡 🟣"], display: "Kelompokkan yang berwarna ungu: 🟠 🟣 🧡 💜", ttsText: "kelompokkan yang berwarna ungu orange ungu orange ungu", level: "sedang" },
  { id: "kel26", answer: "⚫ ⬛", choices: ["⚫ ⬛", "⚪ ⬜", "⬛ ⚪"], display: "Kelompokkan yang berwarna hitam: ⚫ ⬛ ⚪ ⬜", ttsText: "kelompokkan yang berwarna hitam hitam kotak hitam putih kotak putih", level: "sedang" },
  { id: "kel27", answer: "⚪ ⬜", choices: ["⚫ ⬛", "⚪ ⬜", "⬛ ⚪"], display: "Kelompokkan yang berwarna putih: ⚫ ⚪ ⬛ ⬜", ttsText: "kelompokkan yang berwarna putih hitam putih kotak hitam kotak putih", level: "sedang" },
  
  // Level Sedang: Kelompokkan berdasarkan bentuk tambahan
  { id: "kel28", answer: "⬛ ⬜ 🟩", choices: ["⬛ ⬜ 🟩", "🔺 🔺", "⬜ 🟩 🔵"], display: "Kelompokkan bentuk kotak: ⬛ ⬜ 🟩 🔺 🔵", ttsText: "kelompokkan bentuk kotak kotak hitam kotak putih kotak hijau segitiga lingkaran biru", level: "sedang" },
  { id: "kel29", answer: "🔺 🔺 🔺", choices: ["🔺 🔺 🔺", "⬛ ⬛ ⬛", "🔵 🔵 🔵"], display: "Pilih semua segitiga: 🔺 🔺 🔵 🔺 ⬛", ttsText: "pilih semua segitiga segitiga segitiga lingkaran segitiga kotak", level: "sedang" },
  { id: "kel30", answer: "🔵 🟢 🟡", choices: ["🔵 🟢 🟡", "🔺 ⬛", "🟢 🟡 🔺"], display: "Kelompokkan bentuk lingkaran: 🔵 🟢 🟡 🔺 ⬛", ttsText: "kelompokkan bentuk lingkaran lingkaran biru lingkaran hijau lingkaran kuning segitiga kotak", level: "sedang" },
  
  // Level Sedang: Kelompokkan berdasarkan kategori alat
  { id: "kel31", answer: "✏️ 🖊️", choices: ["✏️ 🖊️", "📚 📖", "🖊️ 📚"], display: "Kelompokkan alat tulis: ✏️ 🖊️ 📚 📖", ttsText: "kelompokkan alat tulis pensil pulpen buku buku", level: "sedang" },
  { id: "kel32", answer: "📚 📖", choices: ["✏️ 🖊️", "📚 📖", "🖊️ 📚"], display: "Kelompokkan buku: ✏️ 📚 🖊️ 📖", ttsText: "kelompokkan buku pensil buku pulpen buku", level: "sedang" },
  { id: "kel33", answer: "🎨 🖌️", choices: ["🎨 🖌️", "✂️ 📎", "🖌️ ✂️"], display: "Kelompokkan alat menggambar: 🎨 🖌️ ✂️ 📎", ttsText: "kelompokkan alat menggambar palet kuas gunting klip", level: "sedang" },
  
  // Level Sedang: Kelompokkan berdasarkan kategori benda langit
  { id: "kel34", answer: "⭐ 💫", choices: ["⭐ 💫", "🌙 🌜", "💫 🌙"], display: "Kelompokkan bintang: ⭐ 💫 🌙 🌜", ttsText: "kelompokkan bintang bintang bersinar bulan bulan sabit", level: "sedang" },
  { id: "kel35", answer: "🌙 🌜", choices: ["⭐ 💫", "🌙 🌜", "💫 🌙"], display: "Kelompokkan bulan: ⭐ 🌙 💫 🌜", ttsText: "kelompokkan bulan bintang bulan bersinar bulan sabit", level: "sedang" },
  
  // Level Sedang: Kelompokkan berdasarkan kategori transportasi
  { id: "kel36", answer: "✈️ 🚁", choices: ["✈️ 🚁", "🚢 ⛵", "🚁 🚢"], display: "Kelompokkan transportasi udara: ✈️ 🚁 🚢 ⛵", ttsText: "kelompokkan transportasi udara pesawat helikopter kapal perahu", level: "sedang" },
  { id: "kel37", answer: "🚢 ⛵", choices: ["✈️ 🚁", "🚢 ⛵", "🚁 🚢"], display: "Kelompokkan transportasi air: ✈️ 🚢 🚁 ⛵", ttsText: "kelompokkan transportasi air pesawat kapal helikopter perahu", level: "sedang" },
  { id: "kel38", answer: "🚲 🛴", choices: ["🚲 🛴", "🚗 🚕", "🛴 🚗"], display: "Kelompokkan sepeda: 🚲 🛴 🚗 🚕", ttsText: "kelompokkan sepeda sepeda skuter mobil taksi", level: "sedang" },
  
  // Level Sulit: Kelompokkan yang lebih abstrak
  { id: "kel39", answer: "❤️ 💙", choices: ["❤️ 💙", "💚 💛", "💙 💚"], display: "Kelompokkan warna primer: ❤️ 💙 💚 💛", ttsText: "kelompokkan warna primer merah biru hijau kuning", level: "sulit" },
  { id: "kel40", answer: "🔺 🔺", choices: ["🔺 🔺", "🔵 ⬛", "⬛ ⬛"], display: "Pilih semua bentuk runcing: 🔺 🔵 🔺 ⬛", ttsText: "pilih semua bentuk runcing segitiga lingkaran segitiga kotak", level: "sulit" },
  { id: "kel41", answer: "🔵 🟢 🟡 🟠", choices: ["🔵 🟢 🟡 🟠", "🔴 ⚫ ⚪", "🟡 🟠 🔴"], display: "Kelompokkan warna cerah: 🔵 🟢 🟡 🟠 🔴 ⚫ ⚪", ttsText: "kelompokkan warna cerah biru hijau kuning orange merah hitam putih", level: "sulit" },
  { id: "kel42", answer: "🔴 ⚫ ⚪", choices: ["🔵 🟢 🟡 🟠", "🔴 ⚫ ⚪", "🟡 🟠 🔴"], display: "Kelompokkan warna netral: 🔵 🔴 🟢 ⚫ 🟡 ⚪ 🟠", ttsText: "kelompokkan warna netral biru merah hijau hitam kuning putih orange", level: "sulit" },
  { id: "kel43", answer: "🐾 🐾", choices: ["🐾 🐾", "🪶 🪶", "🐾 🪶"], display: "Pilih semua yang punya empat kaki: 🐾 🐾 🐦 🪶", ttsText: "pilih semua yang punya empat kaki kaki kaki burung bulu", level: "sulit" },
  { id: "kel44", answer: "🪶 🪶", choices: ["🐾 🐾", "🪶 🪶", "🐾 🪶"], display: "Pilih semua yang punya bulu: 🐾 🦅 🪶 🐕", ttsText: "pilih semua yang punya bulu kaki elang bulu anjing", level: "sulit" },
  { id: "kel45", answer: "🌿 🌱 🌳", choices: ["🌿 🌱 🌳", "🌸 🌺 🌻", "🌱 🌳 🌸"], display: "Kelompokkan bagian tumbuhan: 🌿 🌱 🌳 🌸 🌺 🌻", ttsText: "kelompokkan bagian tumbuhan daun tunas pohon bunga mawar bunga matahari", level: "sulit" },
  { id: "kel46", answer: "🌸 🌺 🌻", choices: ["🌿 🌱 🌳", "🌸 🌺 🌻", "🌱 🌳 🌸"], display: "Kelompokkan bunga: 🌿 🌸 🌱 🌺 🌳 🌻", ttsText: "kelompokkan bunga daun bunga tunas mawar pohon matahari", level: "sulit" },
  { id: "kel47", answer: "🍎 🍓 🍒", choices: ["🍎 🍓 🍒", "🍊 🍋 🍌", "🍓 🍒 🍊"], display: "Kelompokkan buah merah: 🍎 🍓 🍒 🍊 🍋 🍌", ttsText: "kelompokkan buah merah apel stroberi ceri jeruk lemon pisang", level: "sulit" },
  { id: "kel48", answer: "🍊 🍋 🍌", choices: ["🍎 🍓 🍒", "🍊 🍋 🍌", "🍓 🍒 🍊"], display: "Kelompokkan buah kuning/orange: 🍎 🍊 🍓 🍋 🍒 🍌", ttsText: "kelompokkan buah kuning orange apel jeruk stroberi lemon ceri pisang", level: "sulit" },
  { id: "kel49", answer: "🏠 🏢 🏫", choices: ["🏠 🏢 🏫", "🏰 🏛️ ⛪", "🏢 🏫 🏰"], display: "Kelompokkan bangunan biasa: 🏠 🏢 🏫 🏰 🏛️ ⛪", ttsText: "kelompokkan bangunan biasa rumah gedung sekolah istana museum gereja", level: "sulit" },
  { id: "kel50", answer: "🏰 🏛️ ⛪", choices: ["🏠 🏢 🏫", "🏰 🏛️ ⛪", "🏢 🏫 🏰"], display: "Kelompokkan bangunan khusus: 🏠 🏰 🏢 🏛️ 🏫 ⛪", ttsText: "kelompokkan bangunan khusus rumah istana gedung museum sekolah gereja", level: "sulit" },
];

