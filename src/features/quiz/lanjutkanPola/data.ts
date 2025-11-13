export interface LanjutkanPolaDataItem {
  id: string;              // Unique ID
  answer: string;          // Jawaban benar (angka)
  choices: string[];       // Array pilihan jawaban
  display?: string;        // Tampilan soal
  ttsText?: string;        // Teks untuk TTS
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const lanjutkanPolaData: LanjutkanPolaDataItem[] = [
  // Level Mudah: Pola penjumlahan sederhana
  { id: "pola1", answer: "10", choices: ["8", "10", "12"], display: "2, 4, 6, 8, __", ttsText: "dua empat enam delapan lanjutkan", level: "mudah" },
  { id: "pola2", answer: "12", choices: ["10", "12", "14"], display: "2, 4, 6, 8, 10, __", ttsText: "dua empat enam delapan sepuluh lanjutkan", level: "mudah" },
  { id: "pola3", answer: "9", choices: ["7", "9", "11"], display: "3, 5, 7, __", ttsText: "tiga lima tujuh lanjutkan", level: "mudah" },
  { id: "pola4", answer: "12", choices: ["10", "12", "14"], display: "4, 6, 8, 10, __", ttsText: "empat enam delapan sepuluh lanjutkan", level: "mudah" },
  { id: "pola5", answer: "15", choices: ["13", "15", "17"], display: "5, 7, 9, 11, 13, __", ttsText: "lima tujuh sembilan sebelas tiga belas lanjutkan", level: "mudah" },
  { id: "pola6", answer: "10", choices: ["8", "10", "12"], display: "1, 3, 5, 7, 9, __", ttsText: "satu tiga lima tujuh sembilan lanjutkan", level: "mudah" },
  { id: "pola7", answer: "8", choices: ["6", "8", "10"], display: "2, 3, 4, 5, 6, 7, __", ttsText: "dua tiga empat lima enam tujuh lanjutkan", level: "mudah" },
  { id: "pola8", answer: "12", choices: ["10", "12", "14"], display: "4, 5, 6, 7, 8, 9, 10, 11, __", ttsText: "empat lima enam tujuh delapan sembilan sepuluh sebelas lanjutkan", level: "mudah" },
  
  // Level Sedang: Pola yang lebih kompleks
  { id: "pola9", answer: "15", choices: ["13", "15", "17"], display: "1, 3, 6, 10, __", ttsText: "satu tiga enam sepuluh lanjutkan", level: "sedang" },
  { id: "pola10", answer: "21", choices: ["19", "21", "23"], display: "1, 3, 6, 10, 15, __", ttsText: "satu tiga enam sepuluh lima belas lanjutkan", level: "sedang" },
  { id: "pola11", answer: "20", choices: ["18", "20", "22"], display: "5, 8, 11, 14, 17, __", ttsText: "lima delapan sebelas empat belas tujuh belas lanjutkan", level: "sedang" },
  { id: "pola12", answer: "16", choices: ["14", "16", "18"], display: "4, 6, 8, 10, 12, 14, __", ttsText: "empat enam delapan sepuluh dua belas empat belas lanjutkan", level: "sedang" },
  { id: "pola13", answer: "13", choices: ["11", "13", "15"], display: "3, 5, 7, 9, 11, __", ttsText: "tiga lima tujuh sembilan sebelas lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola pengurangan
  { id: "pola14", answer: "0", choices: ["0", "1", "2"], display: "10, 9, 7, 4, __", ttsText: "sepuluh sembilan tujuh empat lanjutkan", level: "sedang" },
  { id: "pola15", answer: "5", choices: ["5", "6", "7"], display: "10, 9, 8, 7, 6, __", ttsText: "sepuluh sembilan delapan tujuh enam lanjutkan", level: "sedang" },
  { id: "pola16", answer: "2", choices: ["2", "3", "4"], display: "8, 7, 5, 3, __", ttsText: "delapan tujuh lima tiga lanjutkan", level: "sedang" },
  { id: "pola17", answer: "1", choices: ["1", "2", "3"], display: "9, 8, 6, 4, 2, __", ttsText: "sembilan delapan enam empat dua lanjutkan", level: "sedang" },
  
  // Level Sulit: Pola yang lebih kompleks
  { id: "pola18", answer: "20", choices: ["18", "20", "22"], display: "2, 5, 8, 11, 14, 17, __", ttsText: "dua lima delapan sebelas empat belas tujuh belas lanjutkan", level: "sulit" },
  { id: "pola19", answer: "25", choices: ["23", "25", "27"], display: "5, 9, 13, 17, 21, __", ttsText: "lima sembilan tiga belas tujuh belas dua puluh satu lanjutkan", level: "sulit" },
  { id: "pola20", answer: "28", choices: ["26", "28", "30"], display: "4, 8, 12, 16, 20, 24, __", ttsText: "empat delapan dua belas enam belas dua puluh dua puluh empat lanjutkan", level: "sulit" },
];

