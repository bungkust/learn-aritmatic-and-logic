import { createQuizGenerator } from '../utils/generators';
import { mixedOpsData } from './data';

export const generateMixedOpsQuestions = createQuizGenerator(
  mixedOpsData,
  {
    quizType: 'mixed_ops',
    defaultPrompt: 'Berapa hasil operasi campuran?',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

