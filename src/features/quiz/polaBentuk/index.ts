import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generatePolaBentukQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const polaBentukQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generatePolaBentukQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return polaBentukQuiz;
}

export default polaBentukQuiz;

