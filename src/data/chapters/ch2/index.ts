import { CH2_DERIVATIONS } from './derivations';
import { CH2_EVALUATION } from './evaluation';
import { CH2_EXAMPLES } from './examples';
import { CH2_FLASHCARDS } from './flashcards';
import { CH2_FORMULAS } from './formulas';
import { CH2_LESSONS_PART1 } from './lessons/part1';
import { CH2_LESSONS_PART2 } from './lessons/part2';
import { CH2_LESSONS_PART3 } from './lessons/part3';
import { CH2_MEMORY } from './memory';
import { CH2_QUESTIONS } from './questions';
import { CH2_SCENES } from './scenes';
import { CH2_UNITS } from './units';

export const CH2_LESSONS = [...CH2_LESSONS_PART1, ...CH2_LESSONS_PART2, ...CH2_LESSONS_PART3];

export {
  CH2_DERIVATIONS,
  CH2_EVALUATION,
  CH2_EXAMPLES,
  CH2_FLASHCARDS,
  CH2_FORMULAS,
  CH2_MEMORY,
  CH2_QUESTIONS,
  CH2_SCENES,
  CH2_UNITS,
};
