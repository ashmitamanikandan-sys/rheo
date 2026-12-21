import { CH1_DERIVATIONS_BATCH1_2 } from './derivations_batch1_2';
import { CH1_DERIVATIONS_BATCH3_5 } from './derivations_batch3_5';
import { CH1_DERIVATIONS_BATCH6_9 } from './derivations_batch6_9';
import { CH1_EVALUATION } from './evaluation';
import { CH1_EXAMPLES_BATCH0 } from './examples_batch0';
import { CH1_EXAMPLES_BATCH1_2 } from './examples_batch1_2';
import { CH1_EXAMPLES_BATCH3_5 } from './examples_batch3_5';
import { CH1_EXAMPLES_BATCH6_9 } from './examples_batch6_9';
import { CH1_FLASHCARDS } from './flashcards';
import { CH1_FORMULAS as CH1_FORMULAS_B0 } from './formulas';
import { CH1_FORMULAS_BATCH1_2 } from './formulas_batch1_2';
import { CH1_FORMULAS_BATCH3_5 } from './formulas_batch3_5';
import { CH1_FORMULAS_BATCH6_9 } from './formulas_batch6_9';
import { CH1_LESSONS_BATCH1_2 } from './lessons/batch1_2';
import { CH1_LESSONS_BATCH3_4 } from './lessons/batch3_4';
import { CH1_LESSONS_BATCH5 } from './lessons/batch5';
import { CH1_LESSONS_BATCH6_7 } from './lessons/batch6_7';
import { CH1_LESSONS_BATCH8 } from './lessons/batch8';
import { LESSON_1_1 } from './lessons/sec1_1';
import { LESSON_1_1_1 } from './lessons/sec1_1_1';
import { LESSON_1_1_2 } from './lessons/sec1_1_2';
import { CH1_MEMORY } from './memory';
import { CH1_QUESTIONS as CH1_QUESTIONS_B0 } from './questions';
import { CH1_QUESTIONS_BATCH1_2 } from './questions_batch1_2';
import { CH1_QUESTIONS_BATCH3_5 } from './questions_batch3_5';
import { CH1_QUESTIONS_BATCH6_9 } from './questions_batch6_9';
import { CH1_SCENES as CH1_SCENES_B0 } from './scenes';
import { CH1_SCENES_BATCH1_2 } from './scenes_batch1_2';
import { CH1_SCENES_BATCH3_5 } from './scenes_batch3_5';
import { CH1_SCENES_BATCH6_9 } from './scenes_batch6_9';
import { CH1_UNITS as CH1_UNITS_B0 } from './units';
import { CH1_UNITS_BATCH1_2 } from './units_batch1_2';
import { CH1_UNITS_BATCH3_5 } from './units_batch3_5';
import { CH1_UNITS_BATCH6_9 } from './units_batch6_9';

export const CH1_LESSONS = [
  LESSON_1_1,
  LESSON_1_1_1,
  LESSON_1_1_2,
  ...CH1_LESSONS_BATCH1_2,
  ...CH1_LESSONS_BATCH3_4,
  ...CH1_LESSONS_BATCH5,
  ...CH1_LESSONS_BATCH6_7,
  ...CH1_LESSONS_BATCH8,
];
export const CH1_DERIVATIONS = [
  ...CH1_DERIVATIONS_BATCH1_2,
  ...CH1_DERIVATIONS_BATCH3_5,
  ...CH1_DERIVATIONS_BATCH6_9,
];
export const CH1_EXAMPLES = [
  ...CH1_EXAMPLES_BATCH0,
  ...CH1_EXAMPLES_BATCH1_2,
  ...CH1_EXAMPLES_BATCH3_5,
  ...CH1_EXAMPLES_BATCH6_9,
];
export const CH1_FORMULAS = [
  ...CH1_FORMULAS_B0,
  ...CH1_FORMULAS_BATCH1_2,
  ...CH1_FORMULAS_BATCH3_5,
  ...CH1_FORMULAS_BATCH6_9,
];
export const CH1_UNITS = [
  ...CH1_UNITS_B0,
  ...CH1_UNITS_BATCH1_2,
  ...CH1_UNITS_BATCH3_5,
  ...CH1_UNITS_BATCH6_9,
];
export const CH1_QUESTIONS = [
  ...CH1_QUESTIONS_B0,
  ...CH1_QUESTIONS_BATCH1_2,
  ...CH1_QUESTIONS_BATCH3_5,
  ...CH1_QUESTIONS_BATCH6_9,
];
export const CH1_SCENES = [
  ...CH1_SCENES_B0,
  ...CH1_SCENES_BATCH1_2,
  ...CH1_SCENES_BATCH3_5,
  ...CH1_SCENES_BATCH6_9,
];

export {
  CH1_EVALUATION,
  CH1_FLASHCARDS,
  CH1_MEMORY,
};
