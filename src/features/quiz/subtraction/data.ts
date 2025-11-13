export interface SubtractionDataItem {
  id: string;              // Unique ID, e.g., "7-3"
  answer: string;          // Jawaban benar, e.g., "4"
  choices: string[];       // Array pilihan jawaban, minimal 3
  display?: string;        // Tampilan soal, e.g., "7 - 3 = __"
  ttsText?: string;        // Teks untuk TTS, e.g., "tujuh dikurangi tiga"
  image?: string;          // Emoji atau image
  level?: 'mudah' | 'sedang' | 'sulit';
}

export const subtractionData: SubtractionDataItem[] = [
  // Level Mudah: Pengurangan 1-5, hasil kecil
  { id: "2-1", answer: "1", choices: ["0", "1", "2"], display: "2 - 1 = __", ttsText: "dua dikurangi satu", level: "mudah" },
  { id: "3-1", answer: "2", choices: ["1", "2", "3"], display: "3 - 1 = __", ttsText: "tiga dikurangi satu", level: "mudah" },
  { id: "3-2", answer: "1", choices: ["0", "1", "2"], display: "3 - 2 = __", ttsText: "tiga dikurangi dua", level: "mudah" },
  { id: "4-1", answer: "3", choices: ["2", "3", "4"], display: "4 - 1 = __", ttsText: "empat dikurangi satu", level: "mudah" },
  { id: "4-2", answer: "2", choices: ["1", "2", "3"], display: "4 - 2 = __", ttsText: "empat dikurangi dua", level: "mudah" },
  { id: "4-3", answer: "1", choices: ["0", "1", "2"], display: "4 - 3 = __", ttsText: "empat dikurangi tiga", level: "mudah" },
  { id: "5-1", answer: "4", choices: ["3", "4", "5"], display: "5 - 1 = __", ttsText: "lima dikurangi satu", level: "mudah" },
  { id: "5-2", answer: "3", choices: ["2", "3", "4"], display: "5 - 2 = __", ttsText: "lima dikurangi dua", level: "mudah" },
  { id: "5-3", answer: "2", choices: ["1", "2", "3"], display: "5 - 3 = __", ttsText: "lima dikurangi tiga", level: "mudah" },
  { id: "5-4", answer: "1", choices: ["0", "1", "2"], display: "5 - 4 = __", ttsText: "lima dikurangi empat", level: "mudah" },
  
  // Level Sedang: Pengurangan 6-10, hasil 1-5
  { id: "6-1", answer: "5", choices: ["4", "5", "6"], display: "6 - 1 = __", ttsText: "enam dikurangi satu", level: "sedang" },
  { id: "6-2", answer: "4", choices: ["3", "4", "5"], display: "6 - 2 = __", ttsText: "enam dikurangi dua", level: "sedang" },
  { id: "6-3", answer: "3", choices: ["2", "3", "4"], display: "6 - 3 = __", ttsText: "enam dikurangi tiga", level: "sedang" },
  { id: "6-4", answer: "2", choices: ["1", "2", "3"], display: "6 - 4 = __", ttsText: "enam dikurangi empat", level: "sedang" },
  { id: "6-5", answer: "1", choices: ["0", "1", "2"], display: "6 - 5 = __", ttsText: "enam dikurangi lima", level: "sedang" },
  { id: "7-1", answer: "6", choices: ["5", "6", "7"], display: "7 - 1 = __", ttsText: "tujuh dikurangi satu", level: "sedang" },
  { id: "7-2", answer: "5", choices: ["4", "5", "6"], display: "7 - 2 = __", ttsText: "tujuh dikurangi dua", level: "sedang" },
  { id: "7-3", answer: "4", choices: ["3", "4", "5"], display: "7 - 3 = __", ttsText: "tujuh dikurangi tiga", level: "sedang" },
  { id: "7-4", answer: "3", choices: ["2", "3", "4"], display: "7 - 4 = __", ttsText: "tujuh dikurangi empat", level: "sedang" },
  { id: "7-5", answer: "2", choices: ["1", "2", "3"], display: "7 - 5 = __", ttsText: "tujuh dikurangi lima", level: "sedang" },
  { id: "7-6", answer: "1", choices: ["0", "1", "2"], display: "7 - 6 = __", ttsText: "tujuh dikurangi enam", level: "sedang" },
  { id: "8-1", answer: "7", choices: ["6", "7", "8"], display: "8 - 1 = __", ttsText: "delapan dikurangi satu", level: "sedang" },
  { id: "8-2", answer: "6", choices: ["5", "6", "7"], display: "8 - 2 = __", ttsText: "delapan dikurangi dua", level: "sedang" },
  { id: "8-3", answer: "5", choices: ["4", "5", "6"], display: "8 - 3 = __", ttsText: "delapan dikurangi tiga", level: "sedang" },
  { id: "8-4", answer: "4", choices: ["3", "4", "5"], display: "8 - 4 = __", ttsText: "delapan dikurangi empat", level: "sedang" },
  { id: "8-5", answer: "3", choices: ["2", "3", "4"], display: "8 - 5 = __", ttsText: "delapan dikurangi lima", level: "sedang" },
  { id: "8-6", answer: "2", choices: ["1", "2", "3"], display: "8 - 6 = __", ttsText: "delapan dikurangi enam", level: "sedang" },
  { id: "8-7", answer: "1", choices: ["0", "1", "2"], display: "8 - 7 = __", ttsText: "delapan dikurangi tujuh", level: "sedang" },
  { id: "9-1", answer: "8", choices: ["7", "8", "9"], display: "9 - 1 = __", ttsText: "sembilan dikurangi satu", level: "sedang" },
  { id: "9-2", answer: "7", choices: ["6", "7", "8"], display: "9 - 2 = __", ttsText: "sembilan dikurangi dua", level: "sedang" },
  { id: "9-3", answer: "6", choices: ["5", "6", "7"], display: "9 - 3 = __", ttsText: "sembilan dikurangi tiga", level: "sedang" },
  { id: "9-4", answer: "5", choices: ["4", "5", "6"], display: "9 - 4 = __", ttsText: "sembilan dikurangi empat", level: "sedang" },
  { id: "9-5", answer: "4", choices: ["3", "4", "5"], display: "9 - 5 = __", ttsText: "sembilan dikurangi lima", level: "sedang" },
  { id: "9-6", answer: "3", choices: ["2", "3", "4"], display: "9 - 6 = __", ttsText: "sembilan dikurangi enam", level: "sedang" },
  { id: "9-7", answer: "2", choices: ["1", "2", "3"], display: "9 - 7 = __", ttsText: "sembilan dikurangi tujuh", level: "sedang" },
  { id: "9-8", answer: "1", choices: ["0", "1", "2"], display: "9 - 8 = __", ttsText: "sembilan dikurangi delapan", level: "sedang" },
  { id: "10-1", answer: "9", choices: ["8", "9", "10"], display: "10 - 1 = __", ttsText: "sepuluh dikurangi satu", level: "sedang" },
  { id: "10-2", answer: "8", choices: ["7", "8", "9"], display: "10 - 2 = __", ttsText: "sepuluh dikurangi dua", level: "sedang" },
  { id: "10-3", answer: "7", choices: ["6", "7", "8"], display: "10 - 3 = __", ttsText: "sepuluh dikurangi tiga", level: "sedang" },
  { id: "10-4", answer: "6", choices: ["5", "6", "7"], display: "10 - 4 = __", ttsText: "sepuluh dikurangi empat", level: "sedang" },
  { id: "10-5", answer: "5", choices: ["4", "5", "6"], display: "10 - 5 = __", ttsText: "sepuluh dikurangi lima", level: "sedang" },
  
  // Level Sulit: Pengurangan dengan hasil lebih besar
  { id: "10-6", answer: "4", choices: ["3", "4", "5"], display: "10 - 6 = __", ttsText: "sepuluh dikurangi enam", level: "sulit" },
  { id: "10-7", answer: "3", choices: ["2", "3", "4"], display: "10 - 7 = __", ttsText: "sepuluh dikurangi tujuh", level: "sulit" },
  { id: "10-8", answer: "2", choices: ["1", "2", "3"], display: "10 - 8 = __", ttsText: "sepuluh dikurangi delapan", level: "sulit" },
  { id: "10-9", answer: "1", choices: ["0", "1", "2"], display: "10 - 9 = __", ttsText: "sepuluh dikurangi sembilan", level: "sulit" },
];

