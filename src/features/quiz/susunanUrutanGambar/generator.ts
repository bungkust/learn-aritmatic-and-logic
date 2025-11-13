import { createQuizGenerator } from '../utils/generators';
import { susunanUrutanGambarData } from './data';

export const generateSusunanUrutanGambarQuestions = createQuizGenerator(
  susunanUrutanGambarData,
  {
    quizType: 'susunan_urutan_gambar',
    defaultPrompt: 'Urutkan gambar sesuai instruksi',
    getDisplay: (item) => item.display || item.id,
    getTtsText: (item) => item.ttsText || item.display || item.id,
  }
);

