import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateLanjutkanPolaQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const lanjutkanPolaQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateLanjutkanPolaQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return lanjutkanPolaQuiz;
}

export default lanjutkanPolaQuiz;

