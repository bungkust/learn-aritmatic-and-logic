export interface MissingNumberDataItem {
  id: string;              // Unique ID, e.g., "3+?=7"
  answer: string;          // Jawaban benar, e.g., "4"
  choices: string[];       // Array pilihan jawaban, minimal 3
  display?: string;        // Tampilan soal, e.g., "3 + __ = 7"
  ttsText?: string;        // Teks untuk TTS, e.g., "tiga ditambah berapa sama dengan tujuh"
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const missingNumberData: MissingNumberDataItem[] = [
  // Level Mudah: Penjumlahan dengan bilangan hilang di tengah/akhir, angka kecil
  { id: "1+?=3", answer: "2", choices: ["1", "2", "3"], display: "1 + __ = 3", ttsText: "satu ditambah berapa sama dengan tiga", level: "mudah" },
  { id: "1+?=4", answer: "3", choices: ["2", "3", "4"], display: "1 + __ = 4", ttsText: "satu ditambah berapa sama dengan empat", level: "mudah" },
  { id: "1+?=5", answer: "4", choices: ["3", "4", "5"], display: "1 + __ = 5", ttsText: "satu ditambah berapa sama dengan lima", level: "mudah" },
  { id: "2+?=4", answer: "2", choices: ["1", "2", "3"], display: "2 + __ = 4", ttsText: "dua ditambah berapa sama dengan empat", level: "mudah" },
  { id: "2+?=5", answer: "3", choices: ["2", "3", "4"], display: "2 + __ = 5", ttsText: "dua ditambah berapa sama dengan lima", level: "mudah" },
  { id: "2+?=6", answer: "4", choices: ["3", "4", "5"], display: "2 + __ = 6", ttsText: "dua ditambah berapa sama dengan enam", level: "mudah" },
  { id: "3+?=5", answer: "2", choices: ["1", "2", "3"], display: "3 + __ = 5", ttsText: "tiga ditambah berapa sama dengan lima", level: "mudah" },
  { id: "3+?=6", answer: "3", choices: ["2", "3", "4"], display: "3 + __ = 6", ttsText: "tiga ditambah berapa sama dengan enam", level: "mudah" },
  { id: "3+?=7", answer: "4", choices: ["3", "4", "5"], display: "3 + __ = 7", ttsText: "tiga ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "4+?=6", answer: "2", choices: ["1", "2", "3"], display: "4 + __ = 6", ttsText: "empat ditambah berapa sama dengan enam", level: "mudah" },
  { id: "4+?=7", answer: "3", choices: ["2", "3", "4"], display: "4 + __ = 7", ttsText: "empat ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "4+?=8", answer: "4", choices: ["3", "4", "5"], display: "4 + __ = 8", ttsText: "empat ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "5+?=7", answer: "2", choices: ["1", "2", "3"], display: "5 + __ = 7", ttsText: "lima ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "5+?=8", answer: "3", choices: ["2", "3", "4"], display: "5 + __ = 8", ttsText: "lima ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "5+?=9", answer: "4", choices: ["3", "4", "5"], display: "5 + __ = 9", ttsText: "lima ditambah berapa sama dengan sembilan", level: "mudah" },
  
  // Level Sedang: Penjumlahan dengan bilangan hilang di awal
  { id: "?+1=4", answer: "3", choices: ["2", "3", "4"], display: "__ + 1 = 4", ttsText: "berapa ditambah satu sama dengan empat", level: "sedang" },
  { id: "?+2=5", answer: "3", choices: ["2", "3", "4"], display: "__ + 2 = 5", ttsText: "berapa ditambah dua sama dengan lima", level: "sedang" },
  { id: "?+3=7", answer: "4", choices: ["3", "4", "5"], display: "__ + 3 = 7", ttsText: "berapa ditambah tiga sama dengan tujuh", level: "sedang" },
  { id: "?+4=8", answer: "4", choices: ["3", "4", "5"], display: "__ + 4 = 8", ttsText: "berapa ditambah empat sama dengan delapan", level: "sedang" },
  { id: "?+4=10", answer: "6", choices: ["5", "6", "7"], display: "__ + 4 = 10", ttsText: "berapa ditambah empat sama dengan sepuluh", level: "sedang" },
  { id: "?+5=9", answer: "4", choices: ["3", "4", "5"], display: "__ + 5 = 9", ttsText: "berapa ditambah lima sama dengan sembilan", level: "sedang" },
  { id: "?+5=10", answer: "5", choices: ["4", "5", "6"], display: "__ + 5 = 10", ttsText: "berapa ditambah lima sama dengan sepuluh", level: "sedang" },
  { id: "?+6=10", answer: "4", choices: ["3", "4", "5"], display: "__ + 6 = 10", ttsText: "berapa ditambah enam sama dengan sepuluh", level: "sedang" },
  
  // Level Sedang: Pengurangan dengan bilangan hilang
  { id: "5-?=2", answer: "3", choices: ["2", "3", "4"], display: "5 - __ = 2", ttsText: "lima dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "6-?=3", answer: "3", choices: ["2", "3", "4"], display: "6 - __ = 3", ttsText: "enam dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "7-?=4", answer: "3", choices: ["2", "3", "4"], display: "7 - __ = 4", ttsText: "tujuh dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "8-?=3", answer: "5", choices: ["4", "5", "6"], display: "8 - __ = 3", ttsText: "delapan dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "8-?=5", answer: "3", choices: ["2", "3", "4"], display: "8 - __ = 5", ttsText: "delapan dikurangi berapa sama dengan lima", level: "sedang" },
  { id: "9-?=4", answer: "5", choices: ["4", "5", "6"], display: "9 - __ = 4", ttsText: "sembilan dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "9-?=5", answer: "4", choices: ["3", "4", "5"], display: "9 - __ = 5", ttsText: "sembilan dikurangi berapa sama dengan lima", level: "sedang" },
  { id: "10-?=6", answer: "4", choices: ["3", "4", "5"], display: "10 - __ = 6", ttsText: "sepuluh dikurangi berapa sama dengan enam", level: "sedang" },
  { id: "10-?=7", answer: "3", choices: ["2", "3", "4"], display: "10 - __ = 7", ttsText: "sepuluh dikurangi berapa sama dengan tujuh", level: "sedang" },
  { id: "10-?=8", answer: "2", choices: ["1", "2", "3"], display: "10 - __ = 8", ttsText: "sepuluh dikurangi berapa sama dengan delapan", level: "sedang" },
  
  // Level Sedang-Sulit: Penjumlahan dengan angka lebih besar
  { id: "6+?=10", answer: "4", choices: ["3", "4", "5"], display: "6 + __ = 10", ttsText: "enam ditambah berapa sama dengan sepuluh", level: "sedang" },
  { id: "7+?=10", answer: "3", choices: ["2", "3", "4"], display: "7 + __ = 10", ttsText: "tujuh ditambah berapa sama dengan sepuluh", level: "sedang" },
  { id: "8+?=10", answer: "2", choices: ["1", "2", "3"], display: "8 + __ = 10", ttsText: "delapan ditambah berapa sama dengan sepuluh", level: "sedang" },
  { id: "9+?=10", answer: "1", choices: ["0", "1", "2"], display: "9 + __ = 10", ttsText: "sembilan ditambah berapa sama dengan sepuluh", level: "sedang" },
  { id: "?+3=10", answer: "7", choices: ["6", "7", "8"], display: "__ + 3 = 10", ttsText: "berapa ditambah tiga sama dengan sepuluh", level: "sulit" },
  { id: "?+2=10", answer: "8", choices: ["7", "8", "9"], display: "__ + 2 = 10", ttsText: "berapa ditambah dua sama dengan sepuluh", level: "sulit" },
  { id: "?+1=10", answer: "9", choices: ["8", "9", "10"], display: "__ + 1 = 10", ttsText: "berapa ditambah satu sama dengan sepuluh", level: "sulit" },
  
  // Level Sulit: Pengurangan dengan bilangan hilang di awal
  { id: "?-2=5", answer: "7", choices: ["6", "7", "8"], display: "__ - 2 = 5", ttsText: "berapa dikurangi dua sama dengan lima", level: "sulit" },
  { id: "?-3=5", answer: "8", choices: ["7", "8", "9"], display: "__ - 3 = 5", ttsText: "berapa dikurangi tiga sama dengan lima", level: "sulit" },
  { id: "?-4=6", answer: "10", choices: ["9", "10", "11"], display: "__ - 4 = 6", ttsText: "berapa dikurangi empat sama dengan enam", level: "sulit" },
  { id: "?-5=5", answer: "10", choices: ["9", "10", "11"], display: "__ - 5 = 5", ttsText: "berapa dikurangi lima sama dengan lima", level: "sulit" },
];

