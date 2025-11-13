import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateAnalogiVisualQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const analogiVisualQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateAnalogiVisualQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return analogiVisualQuiz;
}

export default analogiVisualQuiz;

