import { createQuizGenerator } from '../utils/generators';
import { missingNumberData } from './data';

export const generateMissingNumberQuestions = createQuizGenerator(
  missingNumberData,
  {
    quizType: 'missing_number',
    defaultPrompt: 'Berapa bilangan yang hilang?',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

