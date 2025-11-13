import { QuizDefinition } from '../types';
import { metadata } from './metadata';
import { generateKelompokWarnaBentukQuestions } from './generator';
import { filterAndSelectQuestions } from '../utils';

const kelompokWarnaBentukQuiz: QuizDefinition = {
  metadata,
  generateQuestions: (count: number, seenIds: Set<string>) => {
    const allQuestions = generateKelompokWarnaBentukQuestions();
    return filterAndSelectQuestions(allQuestions, count, seenIds);
  },
};

export function getQuizDefinition(): QuizDefinition {
  return kelompokWarnaBentukQuiz;
}

export default kelompokWarnaBentukQuiz;

