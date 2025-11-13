import { createQuizGenerator } from '../utils/generators';
import { analogiVisualData } from './data';

export const generateAnalogiVisualQuestions = createQuizGenerator(
  analogiVisualData,
  {
    quizType: 'analogi_visual',
    defaultPrompt: 'Pilih jawaban yang memiliki hubungan yang sama',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

