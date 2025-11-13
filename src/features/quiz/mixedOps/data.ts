export interface MixedOpsDataItem {
  id: string;              // Unique ID, e.g., "4+2-1"
  answer: string;          // Jawaban benar, e.g., "5"
  choices: string[];       // Array pilihan jawaban, minimal 3
  display?: string;        // Tampilan soal, e.g., "4 + 2 - 1 = __"
  ttsText?: string;        // Teks untuk TTS, e.g., "empat ditambah dua dikurangi satu"
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const mixedOpsData: MixedOpsDataItem[] = [
  // Level Mudah: Penjumlahan lalu pengurangan kecil
  { id: "1+2-1", answer: "2", choices: ["1", "2", "3"], display: "1 + 2 - 1 = __", ttsText: "satu ditambah dua dikurangi satu", level: "mudah" },
  { id: "2+1-1", answer: "2", choices: ["1", "2", "3"], display: "2 + 1 - 1 = __", ttsText: "dua ditambah satu dikurangi satu", level: "mudah" },
  { id: "2+2-1", answer: "3", choices: ["2", "3", "4"], display: "2 + 2 - 1 = __", ttsText: "dua ditambah dua dikurangi satu", level: "mudah" },
  { id: "2+3-1", answer: "4", choices: ["3", "4", "5"], display: "2 + 3 - 1 = __", ttsText: "dua ditambah tiga dikurangi satu", level: "mudah" },
  { id: "3+1-1", answer: "3", choices: ["2", "3", "4"], display: "3 + 1 - 1 = __", ttsText: "tiga ditambah satu dikurangi satu", level: "mudah" },
  { id: "3+1-2", answer: "2", choices: ["1", "2", "3"], display: "3 + 1 - 2 = __", ttsText: "tiga ditambah satu dikurangi dua", level: "mudah" },
  { id: "3+2-1", answer: "4", choices: ["3", "4", "5"], display: "3 + 2 - 1 = __", ttsText: "tiga ditambah dua dikurangi satu", level: "mudah" },
  { id: "3+2-2", answer: "3", choices: ["2", "3", "4"], display: "3 + 2 - 2 = __", ttsText: "tiga ditambah dua dikurangi dua", level: "mudah" },
  { id: "4+1-1", answer: "4", choices: ["3", "4", "5"], display: "4 + 1 - 1 = __", ttsText: "empat ditambah satu dikurangi satu", level: "mudah" },
  { id: "4+1-2", answer: "3", choices: ["2", "3", "4"], display: "4 + 1 - 2 = __", ttsText: "empat ditambah satu dikurangi dua", level: "mudah" },
  { id: "4+2-1", answer: "5", choices: ["4", "5", "6"], display: "4 + 2 - 1 = __", ttsText: "empat ditambah dua dikurangi satu", level: "mudah" },
  { id: "4+2-2", answer: "4", choices: ["3", "4", "5"], display: "4 + 2 - 2 = __", ttsText: "empat ditambah dua dikurangi dua", level: "mudah" },
  { id: "5+1-1", answer: "5", choices: ["4", "5", "6"], display: "5 + 1 - 1 = __", ttsText: "lima ditambah satu dikurangi satu", level: "mudah" },
  { id: "5+1-2", answer: "4", choices: ["3", "4", "5"], display: "5 + 1 - 2 = __", ttsText: "lima ditambah satu dikurangi dua", level: "mudah" },
  { id: "5+2-1", answer: "6", choices: ["5", "6", "7"], display: "5 + 2 - 1 = __", ttsText: "lima ditambah dua dikurangi satu", level: "mudah" },
  { id: "5+2-3", answer: "4", choices: ["3", "4", "5"], display: "5 + 2 - 3 = __", ttsText: "lima ditambah dua dikurangi tiga", level: "mudah" },
  
  // Level Sedang: Operasi campuran dengan angka lebih besar
  { id: "3+4-1", answer: "6", choices: ["5", "6", "7"], display: "3 + 4 - 1 = __", ttsText: "tiga ditambah empat dikurangi satu", level: "sedang" },
  { id: "3+4-2", answer: "5", choices: ["4", "5", "6"], display: "3 + 4 - 2 = __", ttsText: "tiga ditambah empat dikurangi dua", level: "sedang" },
  { id: "4+3-1", answer: "6", choices: ["5", "6", "7"], display: "4 + 3 - 1 = __", ttsText: "empat ditambah tiga dikurangi satu", level: "sedang" },
  { id: "4+3-2", answer: "5", choices: ["4", "5", "6"], display: "4 + 3 - 2 = __", ttsText: "empat ditambah tiga dikurangi dua", level: "sedang" },
  { id: "5+3-2", answer: "6", choices: ["5", "6", "7"], display: "5 + 3 - 2 = __", ttsText: "lima ditambah tiga dikurangi dua", level: "sedang" },
  { id: "5+3-3", answer: "5", choices: ["4", "5", "6"], display: "5 + 3 - 3 = __", ttsText: "lima ditambah tiga dikurangi tiga", level: "sedang" },
  { id: "6+2-1", answer: "7", choices: ["6", "7", "8"], display: "6 + 2 - 1 = __", ttsText: "enam ditambah dua dikurangi satu", level: "sedang" },
  { id: "6+2-3", answer: "5", choices: ["4", "5", "6"], display: "6 + 2 - 3 = __", ttsText: "enam ditambah dua dikurangi tiga", level: "sedang" },
  { id: "7-3+2", answer: "6", choices: ["5", "6", "7"], display: "7 - 3 + 2 = __", ttsText: "tujuh dikurangi tiga ditambah dua", level: "sedang" },
  { id: "7-2+1", answer: "6", choices: ["5", "6", "7"], display: "7 - 2 + 1 = __", ttsText: "tujuh dikurangi dua ditambah satu", level: "sedang" },
  { id: "8-3+2", answer: "7", choices: ["6", "7", "8"], display: "8 - 3 + 2 = __", ttsText: "delapan dikurangi tiga ditambah dua", level: "sedang" },
  { id: "8-2+1", answer: "7", choices: ["6", "7", "8"], display: "8 - 2 + 1 = __", ttsText: "delapan dikurangi dua ditambah satu", level: "sedang" },
  { id: "5+3-4", answer: "4", choices: ["3", "4", "5"], display: "5 + 3 - 4 = __", ttsText: "lima ditambah tiga dikurangi empat", level: "sedang" },
  { id: "6+3-4", answer: "5", choices: ["4", "5", "6"], display: "6 + 3 - 4 = __", ttsText: "enam ditambah tiga dikurangi empat", level: "sedang" },
  { id: "7+2-3", answer: "6", choices: ["5", "6", "7"], display: "7 + 2 - 3 = __", ttsText: "tujuh ditambah dua dikurangi tiga", level: "sedang" },
  { id: "8+1-4", answer: "5", choices: ["4", "5", "6"], display: "8 + 1 - 4 = __", ttsText: "delapan ditambah satu dikurangi empat", level: "sedang" },
  
  // Level Sulit: Operasi campuran dengan hasil lebih besar
  { id: "9-3+2", answer: "8", choices: ["7", "8", "9"], display: "9 - 3 + 2 = __", ttsText: "sembilan dikurangi tiga ditambah dua", level: "sulit" },
  { id: "9-4+3", answer: "8", choices: ["7", "8", "9"], display: "9 - 4 + 3 = __", ttsText: "sembilan dikurangi empat ditambah tiga", level: "sulit" },
  { id: "10-3+2", answer: "9", choices: ["8", "9", "10"], display: "10 - 3 + 2 = __", ttsText: "sepuluh dikurangi tiga ditambah dua", level: "sulit" },
  { id: "10-4+3", answer: "9", choices: ["8", "9", "10"], display: "10 - 4 + 3 = __", ttsText: "sepuluh dikurangi empat ditambah tiga", level: "sulit" },
  { id: "8+3-4", answer: "7", choices: ["6", "7", "8"], display: "8 + 3 - 4 = __", ttsText: "delapan ditambah tiga dikurangi empat", level: "sulit" },
  { id: "9+2-4", answer: "7", choices: ["6", "7", "8"], display: "9 + 2 - 4 = __", ttsText: "sembilan ditambah dua dikurangi empat", level: "sulit" },
  { id: "6+4-2", answer: "8", choices: ["7", "8", "9"], display: "6 + 4 - 2 = __", ttsText: "enam ditambah empat dikurangi dua", level: "sulit" },
  { id: "7+3-3", answer: "7", choices: ["6", "7", "8"], display: "7 + 3 - 3 = __", ttsText: "tujuh ditambah tiga dikurangi tiga", level: "sulit" },
  { id: "8+2-3", answer: "7", choices: ["6", "7", "8"], display: "8 + 2 - 3 = __", ttsText: "delapan ditambah dua dikurangi tiga", level: "sulit" },
];

