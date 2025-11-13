import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateOddOneOutQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const oddOneOutQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateOddOneOutQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return oddOneOutQuiz;
}

export default oddOneOutQuiz;

