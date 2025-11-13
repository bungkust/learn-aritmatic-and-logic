import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateAdditionQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const additionQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateAdditionQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return additionQuiz;
}

export default additionQuiz;

