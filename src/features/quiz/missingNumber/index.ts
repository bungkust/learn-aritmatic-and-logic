import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateMissingNumberQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const missingNumberQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateMissingNumberQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return missingNumberQuiz;
}

export default missingNumberQuiz;

