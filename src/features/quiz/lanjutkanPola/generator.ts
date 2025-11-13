import { createQuizGenerator } from '../utils/generators';
import { lanjutkanPolaData } from './data';

export const generateLanjutkanPolaQuestions = createQuizGenerator(
  lanjutkanPolaData,
  {
    quizType: 'lanjutkan_pola',
    defaultPrompt: 'Lanjutkan pola angka yang ditampilkan',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

