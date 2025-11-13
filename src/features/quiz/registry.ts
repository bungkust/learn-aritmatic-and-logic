import { QuizDefinition, QuizMetadata } from './types';
import { getQuizDefinition as getLengkapiSukuKataBelakang } from './lengkapiSukuKataBelakang';
import { getQuizDefinition as getAddition } from './addition';
import { getQuizDefinition as getPenjumlahanTiga } from './penjumlahanTiga';
import { getQuizDefinition as getSubtraction } from './subtraction';
import { getQuizDefinition as getMixedOps } from './mixedOps';
import { getQuizDefinition as getMissingNumber } from './missingNumber';
import { getQuizDefinition as getPolaBentuk } from './polaBentuk';
import { getQuizDefinition as getSusunanUrutanGambar } from './susunanUrutanGambar';
import { getQuizDefinition as getKelompokWarnaBentuk } from './kelompokWarnaBentuk';
import { getQuizDefinition as getLanjutkanPola } from './lanjutkanPola';
import { getQuizDefinition as getUrutanLogis } from './urutanLogis';
import { getQuizDefinition as getOddOneOut } from './oddOneOut';
import { getQuizDefinition as getAnalogiVisual } from './analogiVisual';
import { logger } from '@/utils/logger';

/**
 * Quiz registry - single source of truth for all quiz types
 * To add a new quiz: import it and add to this object
 */
export const QUIZ_REGISTRY = {
  lengkapi_suku_kata_belakang: getLengkapiSukuKataBelakang(),
  addition: getAddition(),
  penjumlahan_tiga: getPenjumlahanTiga(),
  subtraction: getSubtraction(),
  mixed_ops: getMixedOps(),
  missing_number: getMissingNumber(),
  pola_bentuk: getPolaBentuk(),
  susunan_urutan_gambar: getSusunanUrutanGambar(),
  kelompok_warna_bentuk: getKelompokWarnaBentuk(),
  lanjutkan_pola: getLanjutkanPola(),
  urutan_logis: getUrutanLogis(),
  odd_one_out: getOddOneOut(),
  analogi_visual: getAnalogiVisual(),
} as const;

/**
 * Type-safe quiz ID - auto-generated from registry keys
 */
export type QuizId = keyof typeof QUIZ_REGISTRY;

/**
 * Get quiz definition by ID
 */
export function getQuizDefinition(id: string): QuizDefinition | undefined {
  if (!isValidQuizId(id)) {
    logger.warn(`Quiz type "${id}" not found in registry`);
    return undefined;
  }
  return QUIZ_REGISTRY[id];
}

/**
 * Get all quiz metadata for UI display
 */
export function getAllQuizMetadata(): QuizMetadata[] {
  return Object.values(QUIZ_REGISTRY).map(q => q.metadata);
}

/**
 * Get all registered quiz IDs
 */
export function getQuizIds(): QuizId[] {
  return Object.keys(QUIZ_REGISTRY) as QuizId[];
}

/**
 * Check if quiz is a special type (doesn't generate questions)
 */
export function isSpecialQuiz(id: string): boolean {
  const quiz = getQuizDefinition(id);
  return quiz?.metadata.isSpecial === true;
}

/**
 * Validate if quiz ID exists in registry
 */
export function isValidQuizId(id: string): id is QuizId {
  return id in QUIZ_REGISTRY;
}

