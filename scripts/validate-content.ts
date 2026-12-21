import {
  CH1_DERIVATIONS,
  CH1_FORMULAS,
  CH1_LESSONS,
  CH1_QUESTIONS,
  CH1_SCENES,
} from '../src/data/chapters/ch1';
import {
  CH2_DERIVATIONS,
  CH2_FORMULAS,
  CH2_LESSONS,
  CH2_QUESTIONS,
  CH2_SCENES,
} from '../src/data/chapters/ch2';
import { CURRICULUM_CHAPTERS, CURRICULUM_SECTIONS } from '../src/data/curriculum';
import { validateContentBundle } from '../src/engine/validation/schema';

const lessons = [...CH1_LESSONS, ...CH2_LESSONS];
const scenes = [...CH1_SCENES, ...CH2_SCENES];
const questions = [...CH1_QUESTIONS, ...CH2_QUESTIONS];
const formulas = [...CH1_FORMULAS, ...CH2_FORMULAS];
const derivations = [...CH1_DERIVATIONS, ...CH2_DERIVATIONS];

const errors = validateContentBundle({
  chapters: CURRICULUM_CHAPTERS,
  sections: CURRICULUM_SECTIONS,
  lessons,
  scenes,
  questions,
  formulas,
  derivations,
});

if (errors.length > 0) {
  console.error('Content validation FAILED:');
  for (const err of errors) {
    console.error(` - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Content validation PASSED: ${CURRICULUM_CHAPTERS.length} chapters, ${CURRICULUM_SECTIONS.length} sections, ${lessons.length} lessons, ${scenes.length} scenes, ${questions.length} questions, ${formulas.length} formulas, ${derivations.length} derivations.`,
);
