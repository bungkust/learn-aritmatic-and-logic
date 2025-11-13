import { createQuizGenerator } from '../utils/generators';
import { oddOneOutData } from './data';

export const generateOddOneOutQuestions = createQuizGenerator(
  oddOneOutData,
  {
    quizType: 'odd_one_out',
    defaultPrompt: 'Temukan gambar yang berbeda dari kelompok',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

