import { createQuizGenerator } from '../utils/generators';
import { penjumlahanTigaData } from './data';

export const generatePenjumlahanTigaQuestions = createQuizGenerator(
  penjumlahanTigaData,
  {
    quizType: 'penjumlahan_tiga',
    defaultPrompt: 'Berapa hasil penjumlahan?',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

