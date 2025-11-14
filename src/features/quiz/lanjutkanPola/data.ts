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
  // Level Mudah: Pola penjumlahan sederhana +2
  { id: "pola1", answer: "10", choices: ["8", "10", "12"], display: "2, 4, 6, 8, __", ttsText: "dua empat enam delapan lanjutkan", level: "mudah" },
  { id: "pola2", answer: "12", choices: ["10", "12", "14"], display: "2, 4, 6, 8, 10, __", ttsText: "dua empat enam delapan sepuluh lanjutkan", level: "mudah" },
  { id: "pola3", answer: "8", choices: ["6", "8", "10"], display: "0, 2, 4, 6, __", ttsText: "nol dua empat enam lanjutkan", level: "mudah" },
  { id: "pola4", answer: "14", choices: ["12", "14", "16"], display: "2, 4, 6, 8, 10, 12, __", ttsText: "dua empat enam delapan sepuluh dua belas lanjutkan", level: "mudah" },
  { id: "pola5", answer: "12", choices: ["10", "12", "14"], display: "4, 6, 8, 10, __", ttsText: "empat enam delapan sepuluh lanjutkan", level: "mudah" },
  { id: "pola6", answer: "14", choices: ["12", "14", "16"], display: "6, 8, 10, 12, __", ttsText: "enam delapan sepuluh dua belas lanjutkan", level: "mudah" },
  { id: "pola7", answer: "16", choices: ["14", "16", "18"], display: "8, 10, 12, 14, __", ttsText: "delapan sepuluh dua belas empat belas lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola penjumlahan +2 (bilangan ganjil)
  { id: "pola8", answer: "9", choices: ["7", "9", "11"], display: "3, 5, 7, __", ttsText: "tiga lima tujuh lanjutkan", level: "mudah" },
  { id: "pola9", answer: "11", choices: ["9", "11", "13"], display: "3, 5, 7, 9, __", ttsText: "tiga lima tujuh sembilan lanjutkan", level: "mudah" },
  { id: "pola10", answer: "15", choices: ["13", "15", "17"], display: "5, 7, 9, 11, 13, __", ttsText: "lima tujuh sembilan sebelas tiga belas lanjutkan", level: "mudah" },
  { id: "pola11", answer: "10", choices: ["8", "10", "12"], display: "1, 3, 5, 7, 9, __", ttsText: "satu tiga lima tujuh sembilan lanjutkan", level: "mudah" },
  { id: "pola12", answer: "13", choices: ["11", "13", "15"], display: "1, 3, 5, 7, 9, 11, __", ttsText: "satu tiga lima tujuh sembilan sebelas lanjutkan", level: "mudah" },
  { id: "pola13", answer: "17", choices: ["15", "17", "19"], display: "5, 7, 9, 11, 13, 15, __", ttsText: "lima tujuh sembilan sebelas tiga belas lima belas lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola penjumlahan +1
  { id: "pola14", answer: "8", choices: ["6", "8", "10"], display: "2, 3, 4, 5, 6, 7, __", ttsText: "dua tiga empat lima enam tujuh lanjutkan", level: "mudah" },
  { id: "pola15", answer: "9", choices: ["7", "9", "11"], display: "1, 2, 3, 4, 5, 6, 7, 8, __", ttsText: "satu dua tiga empat lima enam tujuh delapan lanjutkan", level: "mudah" },
  { id: "pola16", answer: "12", choices: ["10", "12", "14"], display: "4, 5, 6, 7, 8, 9, 10, 11, __", ttsText: "empat lima enam tujuh delapan sembilan sepuluh sebelas lanjutkan", level: "mudah" },
  { id: "pola17", answer: "11", choices: ["9", "11", "13"], display: "5, 6, 7, 8, 9, 10, __", ttsText: "lima enam tujuh delapan sembilan sepuluh lanjutkan", level: "mudah" },
  { id: "pola18", answer: "6", choices: ["4", "6", "8"], display: "0, 1, 2, 3, 4, 5, __", ttsText: "nol satu dua tiga empat lima lanjutkan", level: "mudah" },
  { id: "pola19", answer: "10", choices: ["8", "10", "12"], display: "3, 4, 5, 6, 7, 8, 9, __", ttsText: "tiga empat lima enam tujuh delapan sembilan lanjutkan", level: "mudah" },
  
  // Level Mudah: Pola pengurangan -1
  { id: "pola20", answer: "5", choices: ["5", "6", "7"], display: "10, 9, 8, 7, 6, __", ttsText: "sepuluh sembilan delapan tujuh enam lanjutkan", level: "mudah" },
  { id: "pola21", answer: "8", choices: ["6", "8", "10"], display: "12, 11, 10, 9, __", ttsText: "dua belas sebelas sepuluh sembilan lanjutkan", level: "mudah" },
  { id: "pola22", answer: "6", choices: ["4", "6", "8"], display: "10, 9, 8, 7, __", ttsText: "sepuluh sembilan delapan tujuh lanjutkan", level: "mudah" },
  { id: "pola23", answer: "4", choices: ["2", "4", "6"], display: "8, 7, 6, 5, __", ttsText: "delapan tujuh enam lima lanjutkan", level: "mudah" },
  { id: "pola24", answer: "3", choices: ["1", "3", "5"], display: "7, 6, 5, 4, __", ttsText: "tujuh enam lima empat lanjutkan", level: "mudah" },
  
  // Level Sedang: Pola penjumlahan +3
  { id: "pola25", answer: "13", choices: ["11", "13", "15"], display: "1, 4, 7, 10, __", ttsText: "satu empat tujuh sepuluh lanjutkan", level: "sedang" },
  { id: "pola26", answer: "16", choices: ["14", "16", "18"], display: "1, 4, 7, 10, 13, __", ttsText: "satu empat tujuh sepuluh tiga belas lanjutkan", level: "sedang" },
  { id: "pola27", answer: "15", choices: ["13", "15", "17"], display: "3, 6, 9, 12, __", ttsText: "tiga enam sembilan dua belas lanjutkan", level: "sedang" },
  { id: "pola28", answer: "18", choices: ["16", "18", "20"], display: "3, 6, 9, 12, 15, __", ttsText: "tiga enam sembilan dua belas lima belas lanjutkan", level: "sedang" },
  { id: "pola29", answer: "17", choices: ["15", "17", "19"], display: "2, 5, 8, 11, 14, __", ttsText: "dua lima delapan sebelas empat belas lanjutkan", level: "sedang" },
  { id: "pola30", answer: "20", choices: ["18", "20", "22"], display: "2, 5, 8, 11, 14, 17, __", ttsText: "dua lima delapan sebelas empat belas tujuh belas lanjutkan", level: "sedang" },
  { id: "pola31", answer: "19", choices: ["17", "19", "21"], display: "4, 7, 10, 13, 16, __", ttsText: "empat tujuh sepuluh tiga belas enam belas lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola penjumlahan +4
  { id: "pola32", answer: "17", choices: ["15", "17", "19"], display: "1, 5, 9, 13, __", ttsText: "satu lima sembilan tiga belas lanjutkan", level: "sedang" },
  { id: "pola33", answer: "21", choices: ["19", "21", "23"], display: "1, 5, 9, 13, 17, __", ttsText: "satu lima sembilan tiga belas tujuh belas lanjutkan", level: "sedang" },
  { id: "pola34", answer: "20", choices: ["18", "20", "22"], display: "4, 8, 12, 16, __", ttsText: "empat delapan dua belas enam belas lanjutkan", level: "sedang" },
  { id: "pola35", answer: "24", choices: ["22", "24", "26"], display: "4, 8, 12, 16, 20, __", ttsText: "empat delapan dua belas enam belas dua puluh lanjutkan", level: "sedang" },
  { id: "pola36", answer: "25", choices: ["23", "25", "27"], display: "5, 9, 13, 17, 21, __", ttsText: "lima sembilan tiga belas tujuh belas dua puluh satu lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola penjumlahan +5
  { id: "pola37", answer: "21", choices: ["19", "21", "23"], display: "1, 6, 11, 16, __", ttsText: "satu enam sebelas enam belas lanjutkan", level: "sedang" },
  { id: "pola38", answer: "26", choices: ["24", "26", "28"], display: "1, 6, 11, 16, 21, __", ttsText: "satu enam sebelas enam belas dua puluh satu lanjutkan", level: "sedang" },
  { id: "pola39", answer: "25", choices: ["23", "25", "27"], display: "5, 10, 15, 20, __", ttsText: "lima sepuluh lima belas dua puluh lanjutkan", level: "sedang" },
  { id: "pola40", answer: "30", choices: ["28", "30", "32"], display: "5, 10, 15, 20, 25, __", ttsText: "lima sepuluh lima belas dua puluh dua puluh lima lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola pengurangan -2
  { id: "pola41", answer: "6", choices: ["4", "6", "8"], display: "12, 10, 8, __", ttsText: "dua belas sepuluh delapan lanjutkan", level: "sedang" },
  { id: "pola42", answer: "4", choices: ["2", "4", "6"], display: "12, 10, 8, 6, __", ttsText: "dua belas sepuluh delapan enam lanjutkan", level: "sedang" },
  { id: "pola43", answer: "8", choices: ["6", "8", "10"], display: "16, 14, 12, 10, __", ttsText: "enam belas empat belas dua belas sepuluh lanjutkan", level: "sedang" },
  { id: "pola44", answer: "10", choices: ["8", "10", "12"], display: "18, 16, 14, 12, __", ttsText: "delapan belas enam belas empat belas dua belas lanjutkan", level: "sedang" },
  { id: "pola45", answer: "5", choices: ["3", "5", "7"], display: "15, 13, 11, 9, 7, __", ttsText: "lima belas tiga belas sebelas sembilan tujuh lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola pengurangan -3
  { id: "pola46", answer: "7", choices: ["5", "7", "9"], display: "16, 13, 10, __", ttsText: "enam belas tiga belas sepuluh lanjutkan", level: "sedang" },
  { id: "pola47", answer: "4", choices: ["2", "4", "6"], display: "16, 13, 10, 7, __", ttsText: "enam belas tiga belas sepuluh tujuh lanjutkan", level: "sedang" },
  { id: "pola48", answer: "12", choices: ["10", "12", "14"], display: "21, 18, 15, __", ttsText: "dua puluh satu delapan belas lima belas lanjutkan", level: "sedang" },
  { id: "pola49", answer: "9", choices: ["7", "9", "11"], display: "21, 18, 15, 12, __", ttsText: "dua puluh satu delapan belas lima belas dua belas lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola triangular (1, 3, 6, 10, 15...)
  { id: "pola50", answer: "15", choices: ["13", "15", "17"], display: "1, 3, 6, 10, __", ttsText: "satu tiga enam sepuluh lanjutkan", level: "sedang" },
  { id: "pola51", answer: "21", choices: ["19", "21", "23"], display: "1, 3, 6, 10, 15, __", ttsText: "satu tiga enam sepuluh lima belas lanjutkan", level: "sedang" },
  { id: "pola52", answer: "28", choices: ["26", "28", "30"], display: "1, 3, 6, 10, 15, 21, __", ttsText: "satu tiga enam sepuluh lima belas dua puluh satu lanjutkan", level: "sedang" },
  { id: "pola53", answer: "20", choices: ["18", "20", "22"], display: "3, 6, 10, 15, __", ttsText: "tiga enam sepuluh lima belas lanjutkan", level: "sedang" },
  { id: "pola54", answer: "27", choices: ["25", "27", "29"], display: "3, 6, 10, 15, 20, __", ttsText: "tiga enam sepuluh lima belas dua puluh lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola pengurangan yang lebih kompleks
  { id: "pola55", answer: "0", choices: ["0", "1", "2"], display: "10, 9, 7, 4, __", ttsText: "sepuluh sembilan tujuh empat lanjutkan", level: "sedang" },
  { id: "pola56", answer: "5", choices: ["5", "6", "7"], display: "10, 9, 8, 7, 6, __", ttsText: "sepuluh sembilan delapan tujuh enam lanjutkan", level: "sedang" },
  { id: "pola57", answer: "2", choices: ["2", "3", "4"], display: "8, 7, 5, 3, __", ttsText: "delapan tujuh lima tiga lanjutkan", level: "sedang" },
  { id: "pola58", answer: "1", choices: ["1", "2", "3"], display: "9, 8, 6, 4, 2, __", ttsText: "sembilan delapan enam empat dua lanjutkan", level: "sedang" },
  { id: "pola59", answer: "3", choices: ["1", "3", "5"], display: "11, 9, 7, 5, __", ttsText: "sebelas sembilan tujuh lima lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola perkalian sederhana (x2)
  { id: "pola60", answer: "16", choices: ["14", "16", "18"], display: "2, 4, 8, __", ttsText: "dua empat delapan lanjutkan", level: "sedang" },
  { id: "pola61", answer: "32", choices: ["30", "32", "34"], display: "2, 4, 8, 16, __", ttsText: "dua empat delapan enam belas lanjutkan", level: "sedang" },
  { id: "pola62", answer: "12", choices: ["10", "12", "14"], display: "3, 6, __", ttsText: "tiga enam lanjutkan", level: "sedang" },
  { id: "pola63", answer: "10", choices: ["8", "10", "12"], display: "5, 10, __", ttsText: "lima sepuluh lanjutkan", level: "sedang" },
  
  // Level Sedang: Pola fibonacci sederhana
  { id: "pola64", answer: "8", choices: ["6", "8", "10"], display: "1, 1, 2, 3, 5, __", ttsText: "satu satu dua tiga lima lanjutkan", level: "sedang" },
  { id: "pola65", answer: "13", choices: ["11", "13", "15"], display: "1, 1, 2, 3, 5, 8, __", ttsText: "satu satu dua tiga lima delapan lanjutkan", level: "sedang" },
  { id: "pola66", answer: "21", choices: ["19", "21", "23"], display: "1, 1, 2, 3, 5, 8, 13, __", ttsText: "satu satu dua tiga lima delapan tiga belas lanjutkan", level: "sedang" },
  
  // Level Sulit: Pola yang lebih kompleks
  { id: "pola67", answer: "20", choices: ["18", "20", "22"], display: "2, 5, 8, 11, 14, 17, __", ttsText: "dua lima delapan sebelas empat belas tujuh belas lanjutkan", level: "sulit" },
  { id: "pola68", answer: "25", choices: ["23", "25", "27"], display: "5, 9, 13, 17, 21, __", ttsText: "lima sembilan tiga belas tujuh belas dua puluh satu lanjutkan", level: "sulit" },
  { id: "pola69", answer: "28", choices: ["26", "28", "30"], display: "4, 8, 12, 16, 20, 24, __", ttsText: "empat delapan dua belas enam belas dua puluh dua puluh empat lanjutkan", level: "sulit" },
  { id: "pola70", answer: "26", choices: ["24", "26", "28"], display: "6, 10, 14, 18, 22, __", ttsText: "enam sepuluh empat belas delapan belas dua puluh dua lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola pengurangan kompleks
  { id: "pola71", answer: "1", choices: ["0", "1", "2"], display: "10, 8, 6, 4, 2, __", ttsText: "sepuluh delapan enam empat dua lanjutkan", level: "sulit" },
  { id: "pola72", answer: "0", choices: ["0", "1", "2"], display: "12, 10, 8, 6, 4, 2, __", ttsText: "dua belas sepuluh delapan enam empat dua lanjutkan", level: "sulit" },
  { id: "pola73", answer: "5", choices: ["3", "5", "7"], display: "20, 17, 14, 11, 8, __", ttsText: "dua puluh tujuh belas empat belas sebelas delapan lanjutkan", level: "sulit" },
  { id: "pola74", answer: "2", choices: ["0", "2", "4"], display: "20, 17, 14, 11, 8, 5, __", ttsText: "dua puluh tujuh belas empat belas sebelas delapan lima lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola penjumlahan +6
  { id: "pola75", answer: "25", choices: ["23", "25", "27"], display: "1, 7, 13, 19, __", ttsText: "satu tujuh tiga belas sembilan belas lanjutkan", level: "sulit" },
  { id: "pola76", answer: "31", choices: ["29", "31", "33"], display: "1, 7, 13, 19, 25, __", ttsText: "satu tujuh tiga belas sembilan belas dua puluh lima lanjutkan", level: "sulit" },
  { id: "pola77", answer: "28", choices: ["26", "28", "30"], display: "4, 10, 16, 22, __", ttsText: "empat sepuluh enam belas dua puluh dua lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola penjumlahan +7
  { id: "pola78", answer: "22", choices: ["20", "22", "24"], display: "1, 8, 15, __", ttsText: "satu delapan lima belas lanjutkan", level: "sulit" },
  { id: "pola79", answer: "29", choices: ["27", "29", "31"], display: "1, 8, 15, 22, __", ttsText: "satu delapan lima belas dua puluh dua lanjutkan", level: "sulit" },
  { id: "pola80", answer: "36", choices: ["34", "36", "38"], display: "1, 8, 15, 22, 29, __", ttsText: "satu delapan lima belas dua puluh dua dua puluh sembilan lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola penjumlahan +8
  { id: "pola81", answer: "25", choices: ["23", "25", "27"], display: "1, 9, 17, __", ttsText: "satu sembilan tujuh belas lanjutkan", level: "sulit" },
  { id: "pola82", answer: "33", choices: ["31", "33", "35"], display: "1, 9, 17, 25, __", ttsText: "satu sembilan tujuh belas dua puluh lima lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola penjumlahan +10
  { id: "pola83", answer: "31", choices: ["29", "31", "33"], display: "1, 11, 21, __", ttsText: "satu sebelas dua puluh satu lanjutkan", level: "sulit" },
  { id: "pola84", answer: "41", choices: ["39", "41", "43"], display: "1, 11, 21, 31, __", ttsText: "satu sebelas dua puluh satu tiga puluh satu lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola pengurangan -4
  { id: "pola85", answer: "12", choices: ["10", "12", "14"], display: "24, 20, 16, __", ttsText: "dua puluh empat dua puluh enam belas lanjutkan", level: "sulit" },
  { id: "pola86", answer: "8", choices: ["6", "8", "10"], display: "24, 20, 16, 12, __", ttsText: "dua puluh empat dua puluh enam belas dua belas lanjutkan", level: "sulit" },
  { id: "pola87", answer: "16", choices: ["14", "16", "18"], display: "28, 24, 20, __", ttsText: "dua puluh delapan dua puluh empat dua puluh lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola pengurangan -5
  { id: "pola88", answer: "15", choices: ["13", "15", "17"], display: "30, 25, 20, __", ttsText: "tiga puluh dua puluh lima dua puluh lanjutkan", level: "sulit" },
  { id: "pola89", answer: "10", choices: ["8", "10", "12"], display: "30, 25, 20, 15, __", ttsText: "tiga puluh dua puluh lima dua puluh lima belas lanjutkan", level: "sulit" },
  { id: "pola90", answer: "5", choices: ["3", "5", "7"], display: "30, 25, 20, 15, 10, __", ttsText: "tiga puluh dua puluh lima dua puluh lima belas sepuluh lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola kuadrat sederhana
  { id: "pola91", answer: "16", choices: ["14", "16", "18"], display: "1, 4, 9, __", ttsText: "satu empat sembilan lanjutkan", level: "sulit" },
  { id: "pola92", answer: "25", choices: ["23", "25", "27"], display: "1, 4, 9, 16, __", ttsText: "satu empat sembilan enam belas lanjutkan", level: "sulit" },
  { id: "pola93", answer: "36", choices: ["34", "36", "38"], display: "1, 4, 9, 16, 25, __", ttsText: "satu empat sembilan enam belas dua puluh lima lanjutkan", level: "sulit" },
  { id: "pola94", answer: "4", choices: ["4", "6", "8"], display: "1, 1, 2, __", ttsText: "satu satu dua lanjutkan", level: "sulit" },
  
  // Level Sulit: Pola campuran
  { id: "pola95", answer: "19", choices: ["17", "19", "21"], display: "2, 5, 8, 11, 14, 17, __", ttsText: "dua lima delapan sebelas empat belas tujuh belas lanjutkan", level: "sulit" },
  { id: "pola96", answer: "22", choices: ["20", "22", "24"], display: "2, 5, 8, 11, 14, 17, 20, __", ttsText: "dua lima delapan sebelas empat belas tujuh belas dua puluh lanjutkan", level: "sulit" },
  { id: "pola97", answer: "23", choices: ["21", "23", "25"], display: "3, 7, 11, 15, 19, __", ttsText: "tiga tujuh sebelas lima belas sembilan belas lanjutkan", level: "sulit" },
  { id: "pola98", answer: "27", choices: ["25", "27", "29"], display: "3, 7, 11, 15, 19, 23, __", ttsText: "tiga tujuh sebelas lima belas sembilan belas dua puluh tiga lanjutkan", level: "sulit" },
  { id: "pola99", answer: "24", choices: ["22", "24", "26"], display: "6, 10, 14, 18, 22, __", ttsText: "enam sepuluh empat belas delapan belas dua puluh dua lanjutkan", level: "sulit" },
  { id: "pola100", answer: "28", choices: ["26", "28", "30"], display: "6, 10, 14, 18, 22, 24, __", ttsText: "enam sepuluh empat belas delapan belas dua puluh dua dua puluh empat lanjutkan", level: "sulit" },
  
  // Bonus: Lebih dari 100
  { id: "pola101", answer: "18", choices: ["16", "18", "20"], display: "4, 7, 10, 13, 16, __", ttsText: "empat tujuh sepuluh tiga belas enam belas lanjutkan", level: "sulit" },
  { id: "pola102", answer: "21", choices: ["19", "21", "23"], display: "4, 7, 10, 13, 16, 19, __", ttsText: "empat tujuh sepuluh tiga belas enam belas sembilan belas lanjutkan", level: "sulit" },
];
