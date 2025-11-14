import { QuizDefinition, QuizMetadata } from './types';
// Urutan dari paling mudah ke paling sulit untuk anak TK
import { getQuizDefinition as getAddition } from './addition';
import { getQuizDefinition as getSubtraction } from './subtraction';
import { getQuizDefinition as getPolaBentuk } from './polaBentuk';
import { getQuizDefinition as getSusunanUrutanGambar } from './susunanUrutanGambar';
import { getQuizDefinition as getPenjumlahanTiga } from './penjumlahanTiga';
import { getQuizDefinition as getKelompokWarnaBentuk } from './kelompokWarnaBentuk';
import { getQuizDefinition as getLanjutkanPola } from './lanjutkanPola';
import { getQuizDefinition as getMissingNumber } from './missingNumber';
import { getQuizDefinition as getUrutanLogis } from './urutanLogis';
import { getQuizDefinition as getOddOneOut } from './oddOneOut';
import { getQuizDefinition as getMixedOps } from './mixedOps';
import { getQuizDefinition as getAnalogiVisual } from './analogiVisual';
import { logger } from '@/utils/logger';

/**
 * Quiz registry - single source of truth for all quiz types
 * Urutan dari paling mudah ke paling sulit untuk anak TK
 * 
 * Level 1-2: Paling Mudah - Operasi Matematika Dasar (Addition, Subtraction)
 * Level 3-4: Mudah - Pola Visual Sederhana (Pola Bentuk, Susunan Urutan)
 * Level 5-7: Sedang - Operasi dan Pola Menengah (Penjumlahan Tiga, Kelompok, Lanjutkan Pola)
 * Level 8-10: Agak Sulit - Logika Menengah (Missing Number, Urutan Logis, Odd One Out)
 * Level 11-12: Paling Sulit - Operasi dan Logika Kompleks (Mixed Ops, Analogi Visual)
 * 
 * To add a new quiz: import it and add to this object
 */
export const QUIZ_REGISTRY = {
  // Level 1-2: Paling Mudah - Operasi Matematika Dasar
  addition: getAddition(),
  subtraction: getSubtraction(),
  
  // Level 3-4: Mudah - Pola Visual Sederhana
  pola_bentuk: getPolaBentuk(),
  susunan_urutan_gambar: getSusunanUrutanGambar(),
  
  // Level 5-7: Sedang - Operasi dan Pola Menengah
  penjumlahan_tiga: getPenjumlahanTiga(),
  kelompok_warna_bentuk: getKelompokWarnaBentuk(),
  lanjutkan_pola: getLanjutkanPola(),
  
  // Level 8-10: Agak Sulit - Logika Menengah
  missing_number: getMissingNumber(),
  urutan_logis: getUrutanLogis(),
  odd_one_out: getOddOneOut(),
  
  // Level 11-12: Paling Sulit - Operasi dan Logika Kompleks
  mixed_ops: getMixedOps(),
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

