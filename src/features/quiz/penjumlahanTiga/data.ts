export interface PenjumlahanTigaDataItem {
  id: string;              // Unique ID, e.g., "1+2+3"
  answer: string;          // Jawaban benar, e.g., "6"
  choices: string[];       // Array pilihan jawaban, minimal 3
  display?: string;        // Tampilan soal, e.g., "1 + 2 + 3 = __"
  ttsText?: string;        // Teks untuk TTS, e.g., "satu ditambah dua ditambah tiga"
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const penjumlahanTigaData: PenjumlahanTigaDataItem[] = [
  // Level Mudah: Penjumlahan tiga angka kecil (1-4), hasil sampai 10
  { id: "1+1+1", answer: "3", choices: ["2", "3", "4"], display: "1 + 1 + 1 = __", ttsText: "satu ditambah satu ditambah satu", level: "mudah" },
  { id: "1+1+2", answer: "4", choices: ["3", "4", "5"], display: "1 + 1 + 2 = __", ttsText: "satu ditambah satu ditambah dua", level: "mudah" },
  { id: "1+2+1", answer: "4", choices: ["3", "4", "5"], display: "1 + 2 + 1 = __", ttsText: "satu ditambah dua ditambah satu", level: "mudah" },
  { id: "1+2+2", answer: "5", choices: ["4", "5", "6"], display: "1 + 2 + 2 = __", ttsText: "satu ditambah dua ditambah dua", level: "mudah" },
  { id: "1+2+3", answer: "6", choices: ["5", "6", "7"], display: "1 + 2 + 3 = __", ttsText: "satu ditambah dua ditambah tiga", level: "mudah" },
  { id: "1+3+1", answer: "5", choices: ["4", "5", "6"], display: "1 + 3 + 1 = __", ttsText: "satu ditambah tiga ditambah satu", level: "mudah" },
  { id: "1+3+2", answer: "6", choices: ["5", "6", "7"], display: "1 + 3 + 2 = __", ttsText: "satu ditambah tiga ditambah dua", level: "mudah" },
  { id: "2+1+1", answer: "4", choices: ["3", "4", "5"], display: "2 + 1 + 1 = __", ttsText: "dua ditambah satu ditambah satu", level: "mudah" },
  { id: "2+1+2", answer: "5", choices: ["4", "5", "6"], display: "2 + 1 + 2 = __", ttsText: "dua ditambah satu ditambah dua", level: "mudah" },
  { id: "2+2+1", answer: "5", choices: ["4", "5", "6"], display: "2 + 2 + 1 = __", ttsText: "dua ditambah dua ditambah satu", level: "mudah" },
  { id: "2+2+2", answer: "6", choices: ["5", "6", "7"], display: "2 + 2 + 2 = __", ttsText: "dua ditambah dua ditambah dua", level: "mudah" },
  { id: "2+3+1", answer: "6", choices: ["5", "6", "7"], display: "2 + 3 + 1 = __", ttsText: "dua ditambah tiga ditambah satu", level: "mudah" },
  { id: "2+3+2", answer: "7", choices: ["6", "7", "8"], display: "2 + 3 + 2 = __", ttsText: "dua ditambah tiga ditambah dua", level: "mudah" },
  { id: "3+1+1", answer: "5", choices: ["4", "5", "6"], display: "3 + 1 + 1 = __", ttsText: "tiga ditambah satu ditambah satu", level: "mudah" },
  { id: "3+1+2", answer: "6", choices: ["5", "6", "7"], display: "3 + 1 + 2 = __", ttsText: "tiga ditambah satu ditambah dua", level: "mudah" },
  { id: "3+2+1", answer: "6", choices: ["5", "6", "7"], display: "3 + 2 + 1 = __", ttsText: "tiga ditambah dua ditambah satu", level: "mudah" },
  { id: "3+2+3", answer: "8", choices: ["7", "8", "9"], display: "3 + 2 + 3 = __", ttsText: "tiga ditambah dua ditambah tiga", level: "mudah" },
  { id: "3+3+1", answer: "7", choices: ["6", "7", "8"], display: "3 + 3 + 1 = __", ttsText: "tiga ditambah tiga ditambah satu", level: "mudah" },
  { id: "4+1+1", answer: "6", choices: ["5", "6", "7"], display: "4 + 1 + 1 = __", ttsText: "empat ditambah satu ditambah satu", level: "mudah" },
  { id: "4+1+2", answer: "7", choices: ["6", "7", "8"], display: "4 + 1 + 2 = __", ttsText: "empat ditambah satu ditambah dua", level: "mudah" },
  { id: "4+1+5", answer: "10", choices: ["9", "10", "11"], display: "4 + 1 + 5 = __", ttsText: "empat ditambah satu ditambah lima", level: "mudah" },
  
  // Level Sedang: Penjumlahan dengan angka lebih besar, hasil sampai 15
  { id: "2+3+4", answer: "9", choices: ["8", "9", "10"], display: "2 + 3 + 4 = __", ttsText: "dua ditambah tiga ditambah empat", level: "sedang" },
  { id: "3+3+3", answer: "9", choices: ["8", "9", "10"], display: "3 + 3 + 3 = __", ttsText: "tiga ditambah tiga ditambah tiga", level: "sedang" },
  { id: "4+2+3", answer: "9", choices: ["8", "9", "10"], display: "4 + 2 + 3 = __", ttsText: "empat ditambah dua ditambah tiga", level: "sedang" },
  { id: "4+3+2", answer: "9", choices: ["8", "9", "10"], display: "4 + 3 + 2 = __", ttsText: "empat ditambah tiga ditambah dua", level: "sedang" },
  { id: "5+1+3", answer: "9", choices: ["8", "9", "10"], display: "5 + 1 + 3 = __", ttsText: "lima ditambah satu ditambah tiga", level: "sedang" },
  { id: "1+4+5", answer: "10", choices: ["9", "10", "11"], display: "1 + 4 + 5 = __", ttsText: "satu ditambah empat ditambah lima", level: "sedang" },
  { id: "2+4+4", answer: "10", choices: ["9", "10", "11"], display: "2 + 4 + 4 = __", ttsText: "dua ditambah empat ditambah empat", level: "sedang" },
  { id: "3+3+4", answer: "10", choices: ["9", "10", "11"], display: "3 + 3 + 4 = __", ttsText: "tiga ditambah tiga ditambah empat", level: "sedang" },
  { id: "4+2+4", answer: "10", choices: ["9", "10", "11"], display: "4 + 2 + 4 = __", ttsText: "empat ditambah dua ditambah empat", level: "sedang" },
  { id: "5+2+3", answer: "10", choices: ["9", "10", "11"], display: "5 + 2 + 3 = __", ttsText: "lima ditambah dua ditambah tiga", level: "sedang" },
  { id: "2+5+4", answer: "11", choices: ["10", "11", "12"], display: "2 + 5 + 4 = __", ttsText: "dua ditambah lima ditambah empat", level: "sedang" },
  { id: "3+4+4", answer: "11", choices: ["10", "11", "12"], display: "3 + 4 + 4 = __", ttsText: "tiga ditambah empat ditambah empat", level: "sedang" },
  { id: "4+3+4", answer: "11", choices: ["10", "11", "12"], display: "4 + 3 + 4 = __", ttsText: "empat ditambah tiga ditambah empat", level: "sedang" },
  { id: "5+3+3", answer: "11", choices: ["10", "11", "12"], display: "5 + 3 + 3 = __", ttsText: "lima ditambah tiga ditambah tiga", level: "sedang" },
  { id: "1+5+5", answer: "11", choices: ["10", "11", "12"], display: "1 + 5 + 5 = __", ttsText: "satu ditambah lima ditambah lima", level: "sedang" },
  { id: "3+5+4", answer: "12", choices: ["11", "12", "13"], display: "3 + 5 + 4 = __", ttsText: "tiga ditambah lima ditambah empat", level: "sedang" },
  { id: "4+4+4", answer: "12", choices: ["11", "12", "13"], display: "4 + 4 + 4 = __", ttsText: "empat ditambah empat ditambah empat", level: "sedang" },
  { id: "5+4+3", answer: "12", choices: ["11", "12", "13"], display: "5 + 4 + 3 = __", ttsText: "lima ditambah empat ditambah tiga", level: "sedang" },
  { id: "2+5+5", answer: "12", choices: ["11", "12", "13"], display: "2 + 5 + 5 = __", ttsText: "dua ditambah lima ditambah lima", level: "sedang" },
  
  // Level Sedang-Sulit: Hasil sampai 20
  { id: "5+5+3", answer: "13", choices: ["12", "13", "14"], display: "5 + 5 + 3 = __", ttsText: "lima ditambah lima ditambah tiga", level: "sedang" },
  { id: "4+5+4", answer: "13", choices: ["12", "13", "14"], display: "4 + 5 + 4 = __", ttsText: "empat ditambah lima ditambah empat", level: "sedang" },
  { id: "5+4+4", answer: "13", choices: ["12", "13", "14"], display: "5 + 4 + 4 = __", ttsText: "lima ditambah empat ditambah empat", level: "sedang" },
  { id: "3+5+5", answer: "13", choices: ["12", "13", "14"], display: "3 + 5 + 5 = __", ttsText: "tiga ditambah lima ditambah lima", level: "sedang" },
  { id: "5+5+4", answer: "14", choices: ["13", "14", "15"], display: "5 + 5 + 4 = __", ttsText: "lima ditambah lima ditambah empat", level: "sedang" },
  { id: "6+4+4", answer: "14", choices: ["13", "14", "15"], display: "6 + 4 + 4 = __", ttsText: "enam ditambah empat ditambah empat", level: "sedang" },
  { id: "4+5+5", answer: "14", choices: ["13", "14", "15"], display: "4 + 5 + 5 = __", ttsText: "empat ditambah lima ditambah lima", level: "sedang" },
  { id: "5+5+5", answer: "15", choices: ["14", "15", "16"], display: "5 + 5 + 5 = __", ttsText: "lima ditambah lima ditambah lima", level: "sulit" },
  { id: "6+5+4", answer: "15", choices: ["14", "15", "16"], display: "6 + 5 + 4 = __", ttsText: "enam ditambah lima ditambah empat", level: "sulit" },
  { id: "5+6+4", answer: "15", choices: ["14", "15", "16"], display: "5 + 6 + 4 = __", ttsText: "lima ditambah enam ditambah empat", level: "sulit" },
];

