import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generatePenjumlahanTigaQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const penjumlahanTigaQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generatePenjumlahanTigaQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return penjumlahanTigaQuiz;
}

export default penjumlahanTigaQuiz;

