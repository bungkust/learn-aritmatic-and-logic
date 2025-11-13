import { createQuizGenerator } from '../utils/generators';
import { polaBentukData } from './data';

export const generatePolaBentukQuestions = createQuizGenerator(
  polaBentukData,
  {
    quizType: 'pola_bentuk',
    defaultPrompt: 'Lanjutkan pola yang ditampilkan',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

