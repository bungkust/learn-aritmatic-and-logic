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
  // Level Mudah: Penjumlahan dengan bilangan hilang di tengah/akhir, angka kecil (1-10)
  { id: "1+?=2", answer: "1", choices: ["0", "1", "2"], display: "1 + __ = 2", ttsText: "satu ditambah berapa sama dengan dua", level: "mudah" },
  { id: "1+?=3", answer: "2", choices: ["1", "2", "3"], display: "1 + __ = 3", ttsText: "satu ditambah berapa sama dengan tiga", level: "mudah" },
  { id: "1+?=4", answer: "3", choices: ["2", "3", "4"], display: "1 + __ = 4", ttsText: "satu ditambah berapa sama dengan empat", level: "mudah" },
  { id: "1+?=5", answer: "4", choices: ["3", "4", "5"], display: "1 + __ = 5", ttsText: "satu ditambah berapa sama dengan lima", level: "mudah" },
  { id: "1+?=6", answer: "5", choices: ["4", "5", "6"], display: "1 + __ = 6", ttsText: "satu ditambah berapa sama dengan enam", level: "mudah" },
  { id: "1+?=7", answer: "6", choices: ["5", "6", "7"], display: "1 + __ = 7", ttsText: "satu ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "1+?=8", answer: "7", choices: ["6", "7", "8"], display: "1 + __ = 8", ttsText: "satu ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "1+?=9", answer: "8", choices: ["7", "8", "9"], display: "1 + __ = 9", ttsText: "satu ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "1+?=10", answer: "9", choices: ["8", "9", "10"], display: "1 + __ = 10", ttsText: "satu ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "2+?=3", answer: "1", choices: ["0", "1", "2"], display: "2 + __ = 3", ttsText: "dua ditambah berapa sama dengan tiga", level: "mudah" },
  { id: "2+?=4", answer: "2", choices: ["1", "2", "3"], display: "2 + __ = 4", ttsText: "dua ditambah berapa sama dengan empat", level: "mudah" },
  { id: "2+?=5", answer: "3", choices: ["2", "3", "4"], display: "2 + __ = 5", ttsText: "dua ditambah berapa sama dengan lima", level: "mudah" },
  { id: "2+?=6", answer: "4", choices: ["3", "4", "5"], display: "2 + __ = 6", ttsText: "dua ditambah berapa sama dengan enam", level: "mudah" },
  { id: "2+?=7", answer: "5", choices: ["4", "5", "6"], display: "2 + __ = 7", ttsText: "dua ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "2+?=8", answer: "6", choices: ["5", "6", "7"], display: "2 + __ = 8", ttsText: "dua ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "2+?=9", answer: "7", choices: ["6", "7", "8"], display: "2 + __ = 9", ttsText: "dua ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "2+?=10", answer: "8", choices: ["7", "8", "9"], display: "2 + __ = 10", ttsText: "dua ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "3+?=4", answer: "1", choices: ["0", "1", "2"], display: "3 + __ = 4", ttsText: "tiga ditambah berapa sama dengan empat", level: "mudah" },
  { id: "3+?=5", answer: "2", choices: ["1", "2", "3"], display: "3 + __ = 5", ttsText: "tiga ditambah berapa sama dengan lima", level: "mudah" },
  { id: "3+?=6", answer: "3", choices: ["2", "3", "4"], display: "3 + __ = 6", ttsText: "tiga ditambah berapa sama dengan enam", level: "mudah" },
  { id: "3+?=7", answer: "4", choices: ["3", "4", "5"], display: "3 + __ = 7", ttsText: "tiga ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "3+?=8", answer: "5", choices: ["4", "5", "6"], display: "3 + __ = 8", ttsText: "tiga ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "3+?=9", answer: "6", choices: ["5", "6", "7"], display: "3 + __ = 9", ttsText: "tiga ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "3+?=10", answer: "7", choices: ["6", "7", "8"], display: "3 + __ = 10", ttsText: "tiga ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "4+?=5", answer: "1", choices: ["0", "1", "2"], display: "4 + __ = 5", ttsText: "empat ditambah berapa sama dengan lima", level: "mudah" },
  { id: "4+?=6", answer: "2", choices: ["1", "2", "3"], display: "4 + __ = 6", ttsText: "empat ditambah berapa sama dengan enam", level: "mudah" },
  { id: "4+?=7", answer: "3", choices: ["2", "3", "4"], display: "4 + __ = 7", ttsText: "empat ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "4+?=8", answer: "4", choices: ["3", "4", "5"], display: "4 + __ = 8", ttsText: "empat ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "4+?=9", answer: "5", choices: ["4", "5", "6"], display: "4 + __ = 9", ttsText: "empat ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "4+?=10", answer: "6", choices: ["5", "6", "7"], display: "4 + __ = 10", ttsText: "empat ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "5+?=6", answer: "1", choices: ["0", "1", "2"], display: "5 + __ = 6", ttsText: "lima ditambah berapa sama dengan enam", level: "mudah" },
  { id: "5+?=7", answer: "2", choices: ["1", "2", "3"], display: "5 + __ = 7", ttsText: "lima ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "5+?=8", answer: "3", choices: ["2", "3", "4"], display: "5 + __ = 8", ttsText: "lima ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "5+?=9", answer: "4", choices: ["3", "4", "5"], display: "5 + __ = 9", ttsText: "lima ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "5+?=10", answer: "5", choices: ["4", "5", "6"], display: "5 + __ = 10", ttsText: "lima ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "6+?=7", answer: "1", choices: ["0", "1", "2"], display: "6 + __ = 7", ttsText: "enam ditambah berapa sama dengan tujuh", level: "mudah" },
  { id: "6+?=8", answer: "2", choices: ["1", "2", "3"], display: "6 + __ = 8", ttsText: "enam ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "6+?=9", answer: "3", choices: ["2", "3", "4"], display: "6 + __ = 9", ttsText: "enam ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "6+?=10", answer: "4", choices: ["3", "4", "5"], display: "6 + __ = 10", ttsText: "enam ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "7+?=8", answer: "1", choices: ["0", "1", "2"], display: "7 + __ = 8", ttsText: "tujuh ditambah berapa sama dengan delapan", level: "mudah" },
  { id: "7+?=9", answer: "2", choices: ["1", "2", "3"], display: "7 + __ = 9", ttsText: "tujuh ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "7+?=10", answer: "3", choices: ["2", "3", "4"], display: "7 + __ = 10", ttsText: "tujuh ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "8+?=9", answer: "1", choices: ["0", "1", "2"], display: "8 + __ = 9", ttsText: "delapan ditambah berapa sama dengan sembilan", level: "mudah" },
  { id: "8+?=10", answer: "2", choices: ["1", "2", "3"], display: "8 + __ = 10", ttsText: "delapan ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  { id: "9+?=10", answer: "1", choices: ["0", "1", "2"], display: "9 + __ = 10", ttsText: "sembilan ditambah berapa sama dengan sepuluh", level: "mudah" },
  
  // Level Sedang: Penjumlahan dengan bilangan hilang di awal
  { id: "?+1=2", answer: "1", choices: ["0", "1", "2"], display: "__ + 1 = 2", ttsText: "berapa ditambah satu sama dengan dua", level: "sedang" },
  { id: "?+1=3", answer: "2", choices: ["1", "2", "3"], display: "__ + 1 = 3", ttsText: "berapa ditambah satu sama dengan tiga", level: "sedang" },
  { id: "?+1=4", answer: "3", choices: ["2", "3", "4"], display: "__ + 1 = 4", ttsText: "berapa ditambah satu sama dengan empat", level: "sedang" },
  { id: "?+1=5", answer: "4", choices: ["3", "4", "5"], display: "__ + 1 = 5", ttsText: "berapa ditambah satu sama dengan lima", level: "sedang" },
  { id: "?+1=6", answer: "5", choices: ["4", "5", "6"], display: "__ + 1 = 6", ttsText: "berapa ditambah satu sama dengan enam", level: "sedang" },
  { id: "?+1=7", answer: "6", choices: ["5", "6", "7"], display: "__ + 1 = 7", ttsText: "berapa ditambah satu sama dengan tujuh", level: "sedang" },
  { id: "?+1=8", answer: "7", choices: ["6", "7", "8"], display: "__ + 1 = 8", ttsText: "berapa ditambah satu sama dengan delapan", level: "sedang" },
  { id: "?+1=9", answer: "8", choices: ["7", "8", "9"], display: "__ + 1 = 9", ttsText: "berapa ditambah satu sama dengan sembilan", level: "sedang" },
  { id: "?+1=10", answer: "9", choices: ["8", "9", "10"], display: "__ + 1 = 10", ttsText: "berapa ditambah satu sama dengan sepuluh", level: "sedang" },
  
  { id: "?+2=3", answer: "1", choices: ["0", "1", "2"], display: "__ + 2 = 3", ttsText: "berapa ditambah dua sama dengan tiga", level: "sedang" },
  { id: "?+2=4", answer: "2", choices: ["1", "2", "3"], display: "__ + 2 = 4", ttsText: "berapa ditambah dua sama dengan empat", level: "sedang" },
  { id: "?+2=5", answer: "3", choices: ["2", "3", "4"], display: "__ + 2 = 5", ttsText: "berapa ditambah dua sama dengan lima", level: "sedang" },
  { id: "?+2=6", answer: "4", choices: ["3", "4", "5"], display: "__ + 2 = 6", ttsText: "berapa ditambah dua sama dengan enam", level: "sedang" },
  { id: "?+2=7", answer: "5", choices: ["4", "5", "6"], display: "__ + 2 = 7", ttsText: "berapa ditambah dua sama dengan tujuh", level: "sedang" },
  { id: "?+2=8", answer: "6", choices: ["5", "6", "7"], display: "__ + 2 = 8", ttsText: "berapa ditambah dua sama dengan delapan", level: "sedang" },
  { id: "?+2=9", answer: "7", choices: ["6", "7", "8"], display: "__ + 2 = 9", ttsText: "berapa ditambah dua sama dengan sembilan", level: "sedang" },
  { id: "?+2=10", answer: "8", choices: ["7", "8", "9"], display: "__ + 2 = 10", ttsText: "berapa ditambah dua sama dengan sepuluh", level: "sedang" },
  
  { id: "?+3=4", answer: "1", choices: ["0", "1", "2"], display: "__ + 3 = 4", ttsText: "berapa ditambah tiga sama dengan empat", level: "sedang" },
  { id: "?+3=5", answer: "2", choices: ["1", "2", "3"], display: "__ + 3 = 5", ttsText: "berapa ditambah tiga sama dengan lima", level: "sedang" },
  { id: "?+3=6", answer: "3", choices: ["2", "3", "4"], display: "__ + 3 = 6", ttsText: "berapa ditambah tiga sama dengan enam", level: "sedang" },
  { id: "?+3=7", answer: "4", choices: ["3", "4", "5"], display: "__ + 3 = 7", ttsText: "berapa ditambah tiga sama dengan tujuh", level: "sedang" },
  { id: "?+3=8", answer: "5", choices: ["4", "5", "6"], display: "__ + 3 = 8", ttsText: "berapa ditambah tiga sama dengan delapan", level: "sedang" },
  { id: "?+3=9", answer: "6", choices: ["5", "6", "7"], display: "__ + 3 = 9", ttsText: "berapa ditambah tiga sama dengan sembilan", level: "sedang" },
  { id: "?+3=10", answer: "7", choices: ["6", "7", "8"], display: "__ + 3 = 10", ttsText: "berapa ditambah tiga sama dengan sepuluh", level: "sedang" },
  
  { id: "?+4=5", answer: "1", choices: ["0", "1", "2"], display: "__ + 4 = 5", ttsText: "berapa ditambah empat sama dengan lima", level: "sedang" },
  { id: "?+4=6", answer: "2", choices: ["1", "2", "3"], display: "__ + 4 = 6", ttsText: "berapa ditambah empat sama dengan enam", level: "sedang" },
  { id: "?+4=7", answer: "3", choices: ["2", "3", "4"], display: "__ + 4 = 7", ttsText: "berapa ditambah empat sama dengan tujuh", level: "sedang" },
  { id: "?+4=8", answer: "4", choices: ["3", "4", "5"], display: "__ + 4 = 8", ttsText: "berapa ditambah empat sama dengan delapan", level: "sedang" },
  { id: "?+4=9", answer: "5", choices: ["4", "5", "6"], display: "__ + 4 = 9", ttsText: "berapa ditambah empat sama dengan sembilan", level: "sedang" },
  { id: "?+4=10", answer: "6", choices: ["5", "6", "7"], display: "__ + 4 = 10", ttsText: "berapa ditambah empat sama dengan sepuluh", level: "sedang" },
  
  { id: "?+5=6", answer: "1", choices: ["0", "1", "2"], display: "__ + 5 = 6", ttsText: "berapa ditambah lima sama dengan enam", level: "sedang" },
  { id: "?+5=7", answer: "2", choices: ["1", "2", "3"], display: "__ + 5 = 7", ttsText: "berapa ditambah lima sama dengan tujuh", level: "sedang" },
  { id: "?+5=8", answer: "3", choices: ["2", "3", "4"], display: "__ + 5 = 8", ttsText: "berapa ditambah lima sama dengan delapan", level: "sedang" },
  { id: "?+5=9", answer: "4", choices: ["3", "4", "5"], display: "__ + 5 = 9", ttsText: "berapa ditambah lima sama dengan sembilan", level: "sedang" },
  { id: "?+5=10", answer: "5", choices: ["4", "5", "6"], display: "__ + 5 = 10", ttsText: "berapa ditambah lima sama dengan sepuluh", level: "sedang" },
  
  { id: "?+6=7", answer: "1", choices: ["0", "1", "2"], display: "__ + 6 = 7", ttsText: "berapa ditambah enam sama dengan tujuh", level: "sedang" },
  { id: "?+6=8", answer: "2", choices: ["1", "2", "3"], display: "__ + 6 = 8", ttsText: "berapa ditambah enam sama dengan delapan", level: "sedang" },
  { id: "?+6=9", answer: "3", choices: ["2", "3", "4"], display: "__ + 6 = 9", ttsText: "berapa ditambah enam sama dengan sembilan", level: "sedang" },
  { id: "?+6=10", answer: "4", choices: ["3", "4", "5"], display: "__ + 6 = 10", ttsText: "berapa ditambah enam sama dengan sepuluh", level: "sedang" },
  
  { id: "?+7=8", answer: "1", choices: ["0", "1", "2"], display: "__ + 7 = 8", ttsText: "berapa ditambah tujuh sama dengan delapan", level: "sedang" },
  { id: "?+7=9", answer: "2", choices: ["1", "2", "3"], display: "__ + 7 = 9", ttsText: "berapa ditambah tujuh sama dengan sembilan", level: "sedang" },
  { id: "?+7=10", answer: "3", choices: ["2", "3", "4"], display: "__ + 7 = 10", ttsText: "berapa ditambah tujuh sama dengan sepuluh", level: "sedang" },
  
  { id: "?+8=9", answer: "1", choices: ["0", "1", "2"], display: "__ + 8 = 9", ttsText: "berapa ditambah delapan sama dengan sembilan", level: "sedang" },
  { id: "?+8=10", answer: "2", choices: ["1", "2", "3"], display: "__ + 8 = 10", ttsText: "berapa ditambah delapan sama dengan sepuluh", level: "sedang" },
  
  { id: "?+9=10", answer: "1", choices: ["0", "1", "2"], display: "__ + 9 = 10", ttsText: "berapa ditambah sembilan sama dengan sepuluh", level: "sedang" },
  
  // Level Sedang: Pengurangan dengan bilangan hilang di tengah
  { id: "2-?=1", answer: "1", choices: ["0", "1", "2"], display: "2 - __ = 1", ttsText: "dua dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "3-?=1", answer: "2", choices: ["1", "2", "3"], display: "3 - __ = 1", ttsText: "tiga dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "3-?=2", answer: "1", choices: ["0", "1", "2"], display: "3 - __ = 2", ttsText: "tiga dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "4-?=1", answer: "3", choices: ["2", "3", "4"], display: "4 - __ = 1", ttsText: "empat dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "4-?=2", answer: "2", choices: ["1", "2", "3"], display: "4 - __ = 2", ttsText: "empat dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "4-?=3", answer: "1", choices: ["0", "1", "2"], display: "4 - __ = 3", ttsText: "empat dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "5-?=1", answer: "4", choices: ["3", "4", "5"], display: "5 - __ = 1", ttsText: "lima dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "5-?=2", answer: "3", choices: ["2", "3", "4"], display: "5 - __ = 2", ttsText: "lima dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "5-?=3", answer: "2", choices: ["1", "2", "3"], display: "5 - __ = 3", ttsText: "lima dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "5-?=4", answer: "1", choices: ["0", "1", "2"], display: "5 - __ = 4", ttsText: "lima dikurangi berapa sama dengan empat", level: "sedang" },
  
  { id: "6-?=1", answer: "5", choices: ["4", "5", "6"], display: "6 - __ = 1", ttsText: "enam dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "6-?=2", answer: "4", choices: ["3", "4", "5"], display: "6 - __ = 2", ttsText: "enam dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "6-?=3", answer: "3", choices: ["2", "3", "4"], display: "6 - __ = 3", ttsText: "enam dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "6-?=4", answer: "2", choices: ["1", "2", "3"], display: "6 - __ = 4", ttsText: "enam dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "6-?=5", answer: "1", choices: ["0", "1", "2"], display: "6 - __ = 5", ttsText: "enam dikurangi berapa sama dengan lima", level: "sedang" },
  
  { id: "7-?=1", answer: "6", choices: ["5", "6", "7"], display: "7 - __ = 1", ttsText: "tujuh dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "7-?=2", answer: "5", choices: ["4", "5", "6"], display: "7 - __ = 2", ttsText: "tujuh dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "7-?=3", answer: "4", choices: ["3", "4", "5"], display: "7 - __ = 3", ttsText: "tujuh dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "7-?=4", answer: "3", choices: ["2", "3", "4"], display: "7 - __ = 4", ttsText: "tujuh dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "7-?=5", answer: "2", choices: ["1", "2", "3"], display: "7 - __ = 5", ttsText: "tujuh dikurangi berapa sama dengan lima", level: "sedang" },
  { id: "7-?=6", answer: "1", choices: ["0", "1", "2"], display: "7 - __ = 6", ttsText: "tujuh dikurangi berapa sama dengan enam", level: "sedang" },
  
  { id: "8-?=1", answer: "7", choices: ["6", "7", "8"], display: "8 - __ = 1", ttsText: "delapan dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "8-?=2", answer: "6", choices: ["5", "6", "7"], display: "8 - __ = 2", ttsText: "delapan dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "8-?=3", answer: "5", choices: ["4", "5", "6"], display: "8 - __ = 3", ttsText: "delapan dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "8-?=4", answer: "4", choices: ["3", "4", "5"], display: "8 - __ = 4", ttsText: "delapan dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "8-?=5", answer: "3", choices: ["2", "3", "4"], display: "8 - __ = 5", ttsText: "delapan dikurangi berapa sama dengan lima", level: "sedang" },
  { id: "8-?=6", answer: "2", choices: ["1", "2", "3"], display: "8 - __ = 6", ttsText: "delapan dikurangi berapa sama dengan enam", level: "sedang" },
  { id: "8-?=7", answer: "1", choices: ["0", "1", "2"], display: "8 - __ = 7", ttsText: "delapan dikurangi berapa sama dengan tujuh", level: "sedang" },
  
  { id: "9-?=1", answer: "8", choices: ["7", "8", "9"], display: "9 - __ = 1", ttsText: "sembilan dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "9-?=2", answer: "7", choices: ["6", "7", "8"], display: "9 - __ = 2", ttsText: "sembilan dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "9-?=3", answer: "6", choices: ["5", "6", "7"], display: "9 - __ = 3", ttsText: "sembilan dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "9-?=4", answer: "5", choices: ["4", "5", "6"], display: "9 - __ = 4", ttsText: "sembilan dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "9-?=5", answer: "4", choices: ["3", "4", "5"], display: "9 - __ = 5", ttsText: "sembilan dikurangi berapa sama dengan lima", level: "sedang" },
  { id: "9-?=6", answer: "3", choices: ["2", "3", "4"], display: "9 - __ = 6", ttsText: "sembilan dikurangi berapa sama dengan enam", level: "sedang" },
  { id: "9-?=7", answer: "2", choices: ["1", "2", "3"], display: "9 - __ = 7", ttsText: "sembilan dikurangi berapa sama dengan tujuh", level: "sedang" },
  { id: "9-?=8", answer: "1", choices: ["0", "1", "2"], display: "9 - __ = 8", ttsText: "sembilan dikurangi berapa sama dengan delapan", level: "sedang" },
  
  { id: "10-?=1", answer: "9", choices: ["8", "9", "10"], display: "10 - __ = 1", ttsText: "sepuluh dikurangi berapa sama dengan satu", level: "sedang" },
  { id: "10-?=2", answer: "8", choices: ["7", "8", "9"], display: "10 - __ = 2", ttsText: "sepuluh dikurangi berapa sama dengan dua", level: "sedang" },
  { id: "10-?=3", answer: "7", choices: ["6", "7", "8"], display: "10 - __ = 3", ttsText: "sepuluh dikurangi berapa sama dengan tiga", level: "sedang" },
  { id: "10-?=4", answer: "6", choices: ["5", "6", "7"], display: "10 - __ = 4", ttsText: "sepuluh dikurangi berapa sama dengan empat", level: "sedang" },
  { id: "10-?=5", answer: "5", choices: ["4", "5", "6"], display: "10 - __ = 5", ttsText: "sepuluh dikurangi berapa sama dengan lima", level: "sedang" },
  { id: "10-?=6", answer: "4", choices: ["3", "4", "5"], display: "10 - __ = 6", ttsText: "sepuluh dikurangi berapa sama dengan enam", level: "sedang" },
  { id: "10-?=7", answer: "3", choices: ["2", "3", "4"], display: "10 - __ = 7", ttsText: "sepuluh dikurangi berapa sama dengan tujuh", level: "sedang" },
  { id: "10-?=8", answer: "2", choices: ["1", "2", "3"], display: "10 - __ = 8", ttsText: "sepuluh dikurangi berapa sama dengan delapan", level: "sedang" },
  { id: "10-?=9", answer: "1", choices: ["0", "1", "2"], display: "10 - __ = 9", ttsText: "sepuluh dikurangi berapa sama dengan sembilan", level: "sedang" },
  
  // Level Sulit: Pengurangan dengan bilangan hilang di awal
  { id: "?-1=1", answer: "2", choices: ["1", "2", "3"], display: "__ - 1 = 1", ttsText: "berapa dikurangi satu sama dengan satu", level: "sulit" },
  { id: "?-1=2", answer: "3", choices: ["2", "3", "4"], display: "__ - 1 = 2", ttsText: "berapa dikurangi satu sama dengan dua", level: "sulit" },
  { id: "?-1=3", answer: "4", choices: ["3", "4", "5"], display: "__ - 1 = 3", ttsText: "berapa dikurangi satu sama dengan tiga", level: "sulit" },
  { id: "?-1=4", answer: "5", choices: ["4", "5", "6"], display: "__ - 1 = 4", ttsText: "berapa dikurangi satu sama dengan empat", level: "sulit" },
  { id: "?-1=5", answer: "6", choices: ["5", "6", "7"], display: "__ - 1 = 5", ttsText: "berapa dikurangi satu sama dengan lima", level: "sulit" },
  { id: "?-1=6", answer: "7", choices: ["6", "7", "8"], display: "__ - 1 = 6", ttsText: "berapa dikurangi satu sama dengan enam", level: "sulit" },
  { id: "?-1=7", answer: "8", choices: ["7", "8", "9"], display: "__ - 1 = 7", ttsText: "berapa dikurangi satu sama dengan tujuh", level: "sulit" },
  { id: "?-1=8", answer: "9", choices: ["8", "9", "10"], display: "__ - 1 = 8", ttsText: "berapa dikurangi satu sama dengan delapan", level: "sulit" },
  { id: "?-1=9", answer: "10", choices: ["9", "10", "11"], display: "__ - 1 = 9", ttsText: "berapa dikurangi satu sama dengan sembilan", level: "sulit" },
  
  { id: "?-2=1", answer: "3", choices: ["2", "3", "4"], display: "__ - 2 = 1", ttsText: "berapa dikurangi dua sama dengan satu", level: "sulit" },
  { id: "?-2=2", answer: "4", choices: ["3", "4", "5"], display: "__ - 2 = 2", ttsText: "berapa dikurangi dua sama dengan dua", level: "sulit" },
  { id: "?-2=3", answer: "5", choices: ["4", "5", "6"], display: "__ - 2 = 3", ttsText: "berapa dikurangi dua sama dengan tiga", level: "sulit" },
  { id: "?-2=4", answer: "6", choices: ["5", "6", "7"], display: "__ - 2 = 4", ttsText: "berapa dikurangi dua sama dengan empat", level: "sulit" },
  { id: "?-2=5", answer: "7", choices: ["6", "7", "8"], display: "__ - 2 = 5", ttsText: "berapa dikurangi dua sama dengan lima", level: "sulit" },
  { id: "?-2=6", answer: "8", choices: ["7", "8", "9"], display: "__ - 2 = 6", ttsText: "berapa dikurangi dua sama dengan enam", level: "sulit" },
  { id: "?-2=7", answer: "9", choices: ["8", "9", "10"], display: "__ - 2 = 7", ttsText: "berapa dikurangi dua sama dengan tujuh", level: "sulit" },
  { id: "?-2=8", answer: "10", choices: ["9", "10", "11"], display: "__ - 2 = 8", ttsText: "berapa dikurangi dua sama dengan delapan", level: "sulit" },
  
  { id: "?-3=1", answer: "4", choices: ["3", "4", "5"], display: "__ - 3 = 1", ttsText: "berapa dikurangi tiga sama dengan satu", level: "sulit" },
  { id: "?-3=2", answer: "5", choices: ["4", "5", "6"], display: "__ - 3 = 2", ttsText: "berapa dikurangi tiga sama dengan dua", level: "sulit" },
  { id: "?-3=3", answer: "6", choices: ["5", "6", "7"], display: "__ - 3 = 3", ttsText: "berapa dikurangi tiga sama dengan tiga", level: "sulit" },
  { id: "?-3=4", answer: "7", choices: ["6", "7", "8"], display: "__ - 3 = 4", ttsText: "berapa dikurangi tiga sama dengan empat", level: "sulit" },
  { id: "?-3=5", answer: "8", choices: ["7", "8", "9"], display: "__ - 3 = 5", ttsText: "berapa dikurangi tiga sama dengan lima", level: "sulit" },
  { id: "?-3=6", answer: "9", choices: ["8", "9", "10"], display: "__ - 3 = 6", ttsText: "berapa dikurangi tiga sama dengan enam", level: "sulit" },
  { id: "?-3=7", answer: "10", choices: ["9", "10", "11"], display: "__ - 3 = 7", ttsText: "berapa dikurangi tiga sama dengan tujuh", level: "sulit" },
  
  { id: "?-4=1", answer: "5", choices: ["4", "5", "6"], display: "__ - 4 = 1", ttsText: "berapa dikurangi empat sama dengan satu", level: "sulit" },
  { id: "?-4=2", answer: "6", choices: ["5", "6", "7"], display: "__ - 4 = 2", ttsText: "berapa dikurangi empat sama dengan dua", level: "sulit" },
  { id: "?-4=3", answer: "7", choices: ["6", "7", "8"], display: "__ - 4 = 3", ttsText: "berapa dikurangi empat sama dengan tiga", level: "sulit" },
  { id: "?-4=4", answer: "8", choices: ["7", "8", "9"], display: "__ - 4 = 4", ttsText: "berapa dikurangi empat sama dengan empat", level: "sulit" },
  { id: "?-4=5", answer: "9", choices: ["8", "9", "10"], display: "__ - 4 = 5", ttsText: "berapa dikurangi empat sama dengan lima", level: "sulit" },
  { id: "?-4=6", answer: "10", choices: ["9", "10", "11"], display: "__ - 4 = 6", ttsText: "berapa dikurangi empat sama dengan enam", level: "sulit" },
  
  { id: "?-5=1", answer: "6", choices: ["5", "6", "7"], display: "__ - 5 = 1", ttsText: "berapa dikurangi lima sama dengan satu", level: "sulit" },
  { id: "?-5=2", answer: "7", choices: ["6", "7", "8"], display: "__ - 5 = 2", ttsText: "berapa dikurangi lima sama dengan dua", level: "sulit" },
  { id: "?-5=3", answer: "8", choices: ["7", "8", "9"], display: "__ - 5 = 3", ttsText: "berapa dikurangi lima sama dengan tiga", level: "sulit" },
  { id: "?-5=4", answer: "9", choices: ["8", "9", "10"], display: "__ - 5 = 4", ttsText: "berapa dikurangi lima sama dengan empat", level: "sulit" },
  { id: "?-5=5", answer: "10", choices: ["9", "10", "11"], display: "__ - 5 = 5", ttsText: "berapa dikurangi lima sama dengan lima", level: "sulit" },
  
  { id: "?-6=1", answer: "7", choices: ["6", "7", "8"], display: "__ - 6 = 1", ttsText: "berapa dikurangi enam sama dengan satu", level: "sulit" },
  { id: "?-6=2", answer: "8", choices: ["7", "8", "9"], display: "__ - 6 = 2", ttsText: "berapa dikurangi enam sama dengan dua", level: "sulit" },
  { id: "?-6=3", answer: "9", choices: ["8", "9", "10"], display: "__ - 6 = 3", ttsText: "berapa dikurangi enam sama dengan tiga", level: "sulit" },
  { id: "?-6=4", answer: "10", choices: ["9", "10", "11"], display: "__ - 6 = 4", ttsText: "berapa dikurangi enam sama dengan empat", level: "sulit" },
  
  { id: "?-7=1", answer: "8", choices: ["7", "8", "9"], display: "__ - 7 = 1", ttsText: "berapa dikurangi tujuh sama dengan satu", level: "sulit" },
  { id: "?-7=2", answer: "9", choices: ["8", "9", "10"], display: "__ - 7 = 2", ttsText: "berapa dikurangi tujuh sama dengan dua", level: "sulit" },
  { id: "?-7=3", answer: "10", choices: ["9", "10", "11"], display: "__ - 7 = 3", ttsText: "berapa dikurangi tujuh sama dengan tiga", level: "sulit" },
  
  { id: "?-8=1", answer: "9", choices: ["8", "9", "10"], display: "__ - 8 = 1", ttsText: "berapa dikurangi delapan sama dengan satu", level: "sulit" },
  { id: "?-8=2", answer: "10", choices: ["9", "10", "11"], display: "__ - 8 = 2", ttsText: "berapa dikurangi delapan sama dengan dua", level: "sulit" },
  
  { id: "?-9=1", answer: "10", choices: ["9", "10", "11"], display: "__ - 9 = 1", ttsText: "berapa dikurangi sembilan sama dengan satu", level: "sulit" },
];
