import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateUrutanLogisQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const urutanLogisQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateUrutanLogisQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return urutanLogisQuiz;
}

export default urutanLogisQuiz;

