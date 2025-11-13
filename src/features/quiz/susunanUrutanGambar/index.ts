import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateSusunanUrutanGambarQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const susunanUrutanGambarQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateSusunanUrutanGambarQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return susunanUrutanGambarQuiz;
}

export default susunanUrutanGambarQuiz;

