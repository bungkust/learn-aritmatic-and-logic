import { createQuizGenerator } from '../utils/generators';
import { additionData } from './data';

export const generateAdditionQuestions = createQuizGenerator(
  additionData,
  {
    quizType: 'addition',
    defaultPrompt: 'Berapa hasil penjumlahan?',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

