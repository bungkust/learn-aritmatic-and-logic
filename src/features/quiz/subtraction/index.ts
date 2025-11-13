import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateSubtractionQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const subtractionQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateSubtractionQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return subtractionQuiz;
}

export default subtractionQuiz;

