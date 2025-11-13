import { createQuizGenerator } from '../utils/generators';
import { urutanLogisData } from './data';

export const generateUrutanLogisQuestions = createQuizGenerator(
  urutanLogisData,
  {
    quizType: 'urutan_logis',
    defaultPrompt: 'Lanjutkan urutan logis yang ditampilkan',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

