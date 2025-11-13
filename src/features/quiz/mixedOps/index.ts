import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateMixedOpsQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const mixedOpsQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateMixedOpsQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return mixedOpsQuiz;
}

export default mixedOpsQuiz;

