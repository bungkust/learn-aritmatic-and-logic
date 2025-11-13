import { createQuizGenerator } from '../utils/generators';
import { subtractionData } from './data';

export const generateSubtractionQuestions = createQuizGenerator(
  subtractionData,
  {
    quizType: 'subtraction',
    defaultPrompt: 'Berapa hasil pengurangan?',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

