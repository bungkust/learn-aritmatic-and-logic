export interface AdditionDataItem {
  id: string;              // Unique ID, e.g., "3+2"
  answer: string;          // Jawaban benar, e.g., "5"
  choices: string[];       // Array pilihan jawaban, minimal 3
  display?: string;        // Tampilan soal, e.g., "3 + 2 = __"
  ttsText?: string;        // Teks untuk TTS, e.g., "tiga ditambah dua"
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const additionData: AdditionDataItem[] = [
  // Level Mudah: Penjumlahan 1-5
  { id: "1+1", answer: "2", choices: ["1", "2", "3"], display: "1 + 1 = __", ttsText: "satu ditambah satu", level: "mudah" },
  { id: "1+2", answer: "3", choices: ["2", "3", "4"], display: "1 + 2 = __", ttsText: "satu ditambah dua", level: "mudah" },
  { id: "1+3", answer: "4", choices: ["3", "4", "5"], display: "1 + 3 = __", ttsText: "satu ditambah tiga", level: "mudah" },
  { id: "1+4", answer: "5", choices: ["4", "5", "6"], display: "1 + 4 = __", ttsText: "satu ditambah empat", level: "mudah" },
  { id: "2+1", answer: "3", choices: ["2", "3", "4"], display: "2 + 1 = __", ttsText: "dua ditambah satu", level: "mudah" },
  { id: "2+2", answer: "4", choices: ["3", "4", "5"], display: "2 + 2 = __", ttsText: "dua ditambah dua", level: "mudah" },
  { id: "2+3", answer: "5", choices: ["4", "5", "6"], display: "2 + 3 = __", ttsText: "dua ditambah tiga", level: "mudah" },
  { id: "3+1", answer: "4", choices: ["3", "4", "5"], display: "3 + 1 = __", ttsText: "tiga ditambah satu", level: "mudah" },
  { id: "3+2", answer: "5", choices: ["4", "5", "6"], display: "3 + 2 = __", ttsText: "tiga ditambah dua", level: "mudah" },
  { id: "3+3", answer: "6", choices: ["5", "6", "7"], display: "3 + 3 = __", ttsText: "tiga ditambah tiga", level: "mudah" },
  { id: "4+1", answer: "5", choices: ["4", "5", "6"], display: "4 + 1 = __", ttsText: "empat ditambah satu", level: "mudah" },
  { id: "4+2", answer: "6", choices: ["5", "6", "7"], display: "4 + 2 = __", ttsText: "empat ditambah dua", level: "mudah" },
  { id: "5+1", answer: "6", choices: ["5", "6", "7"], display: "5 + 1 = __", ttsText: "lima ditambah satu", level: "mudah" },
  { id: "5+2", answer: "7", choices: ["6", "7", "8"], display: "5 + 2 = __", ttsText: "lima ditambah dua", level: "mudah" },
  
  // Level Sedang: Penjumlahan 1-10, hasil sampai 10
  { id: "4+3", answer: "7", choices: ["6", "7", "8"], display: "4 + 3 = __", ttsText: "empat ditambah tiga", level: "sedang" },
  { id: "4+4", answer: "8", choices: ["7", "8", "9"], display: "4 + 4 = __", ttsText: "empat ditambah empat", level: "sedang" },
  { id: "4+5", answer: "9", choices: ["8", "9", "10"], display: "4 + 5 = __", ttsText: "empat ditambah lima", level: "sedang" },
  { id: "5+3", answer: "8", choices: ["7", "8", "9"], display: "5 + 3 = __", ttsText: "lima ditambah tiga", level: "sedang" },
  { id: "5+4", answer: "9", choices: ["8", "9", "10"], display: "5 + 4 = __", ttsText: "lima ditambah empat", level: "sedang" },
  { id: "5+5", answer: "10", choices: ["9", "10", "11"], display: "5 + 5 = __", ttsText: "lima ditambah lima", level: "sedang" },
  { id: "6+1", answer: "7", choices: ["6", "7", "8"], display: "6 + 1 = __", ttsText: "enam ditambah satu", level: "sedang" },
  { id: "6+2", answer: "8", choices: ["7", "8", "9"], display: "6 + 2 = __", ttsText: "enam ditambah dua", level: "sedang" },
  { id: "6+3", answer: "9", choices: ["8", "9", "10"], display: "6 + 3 = __", ttsText: "enam ditambah tiga", level: "sedang" },
  { id: "6+4", answer: "10", choices: ["9", "10", "11"], display: "6 + 4 = __", ttsText: "enam ditambah empat", level: "sedang" },
  { id: "7+1", answer: "8", choices: ["7", "8", "9"], display: "7 + 1 = __", ttsText: "tujuh ditambah satu", level: "sedang" },
  { id: "7+2", answer: "9", choices: ["8", "9", "10"], display: "7 + 2 = __", ttsText: "tujuh ditambah dua", level: "sedang" },
  { id: "7+3", answer: "10", choices: ["9", "10", "11"], display: "7 + 3 = __", ttsText: "tujuh ditambah tiga", level: "sedang" },
  { id: "8+1", answer: "9", choices: ["8", "9", "10"], display: "8 + 1 = __", ttsText: "delapan ditambah satu", level: "sedang" },
  { id: "8+2", answer: "10", choices: ["9", "10", "11"], display: "8 + 2 = __", ttsText: "delapan ditambah dua", level: "sedang" },
  { id: "9+1", answer: "10", choices: ["9", "10", "11"], display: "9 + 1 = __", ttsText: "sembilan ditambah satu", level: "sedang" },
  
  // Level Sedang-Sulit: Penjumlahan dengan hasil 11-15
  { id: "6+5", answer: "11", choices: ["10", "11", "12"], display: "6 + 5 = __", ttsText: "enam ditambah lima", level: "sedang" },
  { id: "7+4", answer: "11", choices: ["10", "11", "12"], display: "7 + 4 = __", ttsText: "tujuh ditambah empat", level: "sedang" },
  { id: "8+3", answer: "11", choices: ["10", "11", "12"], display: "8 + 3 = __", ttsText: "delapan ditambah tiga", level: "sedang" },
  { id: "9+2", answer: "11", choices: ["10", "11", "12"], display: "9 + 2 = __", ttsText: "sembilan ditambah dua", level: "sedang" },
  { id: "5+6", answer: "11", choices: ["10", "11", "12"], display: "5 + 6 = __", ttsText: "lima ditambah enam", level: "sedang" },
  { id: "7+5", answer: "12", choices: ["11", "12", "13"], display: "7 + 5 = __", ttsText: "tujuh ditambah lima", level: "sedang" },
  { id: "8+4", answer: "12", choices: ["11", "12", "13"], display: "8 + 4 = __", ttsText: "delapan ditambah empat", level: "sedang" },
  { id: "9+3", answer: "12", choices: ["11", "12", "13"], display: "9 + 3 = __", ttsText: "sembilan ditambah tiga", level: "sedang" },
  { id: "6+6", answer: "12", choices: ["11", "12", "13"], display: "6 + 6 = __", ttsText: "enam ditambah enam", level: "sedang" },
  { id: "8+5", answer: "13", choices: ["12", "13", "14"], display: "8 + 5 = __", ttsText: "delapan ditambah lima", level: "sedang" },
  { id: "9+4", answer: "13", choices: ["12", "13", "14"], display: "9 + 4 = __", ttsText: "sembilan ditambah empat", level: "sedang" },
  { id: "7+6", answer: "13", choices: ["12", "13", "14"], display: "7 + 6 = __", ttsText: "tujuh ditambah enam", level: "sedang" },
  { id: "9+5", answer: "14", choices: ["13", "14", "15"], display: "9 + 5 = __", ttsText: "sembilan ditambah lima", level: "sedang" },
  { id: "8+6", answer: "14", choices: ["13", "14", "15"], display: "8 + 6 = __", ttsText: "delapan ditambah enam", level: "sedang" },
  { id: "7+7", answer: "14", choices: ["13", "14", "15"], display: "7 + 7 = __", ttsText: "tujuh ditambah tujuh", level: "sedang" },
  { id: "9+6", answer: "15", choices: ["14", "15", "16"], display: "9 + 6 = __", ttsText: "sembilan ditambah enam", level: "sedang" },
  { id: "8+7", answer: "15", choices: ["14", "15", "16"], display: "8 + 7 = __", ttsText: "delapan ditambah tujuh", level: "sedang" },
  
  // Level Sulit: Penjumlahan dengan hasil 16-20
  { id: "9+7", answer: "16", choices: ["15", "16", "17"], display: "9 + 7 = __", ttsText: "sembilan ditambah tujuh", level: "sulit" },
  { id: "8+8", answer: "16", choices: ["15", "16", "17"], display: "8 + 8 = __", ttsText: "delapan ditambah delapan", level: "sulit" },
  { id: "9+8", answer: "17", choices: ["16", "17", "18"], display: "9 + 8 = __", ttsText: "sembilan ditambah delapan", level: "sulit" },
  { id: "9+9", answer: "18", choices: ["17", "18", "19"], display: "9 + 9 = __", ttsText: "sembilan ditambah sembilan", level: "sulit" },
  { id: "10+10", answer: "20", choices: ["18", "19", "20"], display: "10 + 10 = __", ttsText: "sepuluh ditambah sepuluh", level: "sulit" },
];

