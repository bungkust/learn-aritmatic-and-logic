import { createQuizGenerator } from '../utils/generators';
import { kelompokWarnaBentukData } from './data';

export const generateKelompokWarnaBentukQuestions = createQuizGenerator(
  kelompokWarnaBentukData,
  {
    quizType: 'kelompok_warna_bentuk',
    defaultPrompt: 'Pilih gambar yang sesuai dengan kelompok',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

