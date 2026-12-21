import { z } from 'zod';
import type {
  CurriculumChapter,
  CurriculumSection,
  Derivation,
  FormulaEntry,
  Lesson,
  Question,
  SceneDefinition,
} from '../../types/curriculum';

const SourceRefSchema = z.object({
  printedPage: z.number().int().positive(),
  printedPageEnd: z.number().int().positive().optional(),
  pdfPage: z.number().int().positive(),
  pdfPageEnd: z.number().int().positive().optional(),
  heading: z.string().min(1),
  figureNumbers: z.array(z.string()).optional(),
  exampleNumbers: z.array(z.string()).optional(),
});

const StepSchema = z.object({
  id: z.string().min(1),
  role: z.enum([
    'purpose',
    'prerequisite',
    'setting',
    'component',
    'event',
    'why',
    'theory',
    'math',
    'check',
    'summary',
  ]),
  title: z.string().min(1),
  explanation: z.string().min(1),
  plainLanguageFirst: z.string().optional(),
  examEssential: z.string().optional(),
  enrichmentNote: z.string().optional(),
  prerequisiteRefs: z.array(z.string()).optional(),
  sceneId: z.string().optional(),
  sceneStateId: z.string().optional(),
  labels: z.array(z.string()).optional(),
  mathLatex: z.string().optional(),
  symbolIntroductions: z
    .array(
      z.object({
        symbol: z.string().min(1),
        meaning: z.string().min(1),
        unit: z.string().min(1),
      }),
    )
    .optional(),
  altText: z.string().min(5),
  viewTransitionReason: z.string().optional(),
  checkId: z.string().optional(),
});

export const LessonSchema = z.object({
  id: z.string().min(1),
  sectionId: z.string().min(1),
  chapterId: z.string().min(1),
  sectionNumber: z.string().min(1),
  title: z.string().min(1),
  type: z.enum(['concept', 'history', 'law', 'apparatus', 'derivation', 'graph', 'numerical']),
  usesVisualStage: z.boolean(),
  purpose: z.string().min(1),
  prerequisites: z.array(
    z.object({
      id: z.string().min(1),
      title: z.string().min(1),
      plainExplanation: z.string().min(1),
      formalTerm: z.string().optional(),
    }),
  ),
  learningOutcomes: z.array(z.string().min(1)).min(1),
  assumptions: z.array(z.string()),
  sourceRefs: z.array(SourceRefSchema).min(1),
  steps: z.array(StepSchema).min(1),
  formulaIds: z.array(z.string()),
  derivationIds: z.array(z.string()),
  quizIds: z.array(z.string()),
  textbookExcerpts: z
    .array(
      z.object({
        id: z.string().min(1),
        heading: z.string().min(1),
        printedPage: z.number().int().positive(),
        pdfPage: z.number().int().positive(),
        verbatimExcerpt: z.string().min(1),
        keyPhrases: z.array(z.string()),
        suggestedExamGuide: z
          .object({
            label: z.string().min(1),
            points: z.array(z.string().min(1)).min(1),
          })
          .optional(),
      }),
    )
    .min(1),
  misconceptionIds: z.array(z.string()),
  validationStatus: z.enum([
    'source_checked_ai_reasoned_pending_human_review',
    'human_verified',
    'draft',
  ]),
  validationNotes: z.string().min(1),
});

export const QuestionSchema = z
  .object({
    id: z.string().min(1),
    lessonId: z.string().min(1),
    sectionNumber: z.string().min(1),
    stem: z.string().min(1),
    options: z
      .array(
        z.object({
          label: z.string().min(1),
          explanation: z.string().min(1),
          misconceptionId: z.string().optional(),
        }),
      )
      .min(2),
    correctIndex: z.number().int().nonnegative(),
    hint: z.string().min(1),
    misconceptionTags: z.array(z.string()),
    provenance: z.enum(['authored_concept_check', 'textbook_book_back', 'textbook_example']),
    modelOrOfficial: z.enum(['authored_model', 'confirmed_book_item']),
    confirmedMarks: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(5)]).optional(),
    sourceRef: SourceRefSchema,
    relatedStepId: z.string().optional(),
  })
  .refine((q) => q.correctIndex < q.options.length, {
    message: 'correctIndex must refer to an existing option',
  });

export const FormulaSchema = z.object({
  id: z.string().min(1),
  chapterId: z.string().min(1),
  sectionNumber: z.string().min(1),
  name: z.string().min(1),
  latex: z.string().min(1),
  variables: z
    .array(
      z.object({
        symbol: z.string().min(1),
        meaning: z.string().min(1),
        unit: z.string().min(1),
      }),
    )
    .min(1),
  siUnit: z.string().min(1),
  baseSiUnit: z.string().min(1),
  dimensionalFormula: z.string().min(1),
  conditions: z.array(z.string().min(1)).min(1),
  failureCases: z.array(z.string().min(1)).min(1),
  recognitionCues: z.array(z.string().min(1)).min(1),
  distinctions: z.array(z.string().min(1)).min(1),
  relatedFormulaIds: z.array(z.string()),
  sourceRef: SourceRefSchema,
});

export interface ValidationBundle {
  chapters: CurriculumChapter[];
  sections: CurriculumSection[];
  lessons: Lesson[];
  scenes: SceneDefinition[];
  questions: Question[];
  formulas: FormulaEntry[];
  derivations: Derivation[];
}

export function validateContentBundle(bundle: ValidationBundle): string[] {
  const errors: string[] = [];
  const sectionIds = new Set<string>();
  const lessonIds = new Set<string>();
  const sceneIds = new Set<string>();
  const questionIds = new Set<string>();
  const formulaIds = new Set<string>();
  const derivationIds = new Set<string>();

  for (const ch of bundle.chapters) {
    const count = bundle.sections.filter((s) => s.chapterId === ch.id).length;
    if (count !== ch.sectionCount) {
      errors.push(`Chapter ${ch.id} declares ${ch.sectionCount} sections but has ${count}.`);
    }
    if (ch.number >= 3 && ch.status !== 'pending') {
      errors.push(`Chapter ${ch.id} must remain pending until its batch phase.`);
    }
  }

  for (const s of bundle.sections) {
    if (sectionIds.has(s.id)) errors.push(`Duplicate section id: ${s.id}`);
    sectionIds.add(s.id);
    if (s.chapterId !== 'ch1' && s.chapterId !== 'ch2' && s.status !== 'pending') {
      errors.push(`Future section ${s.id} must remain pending.`);
    }
  }

  for (const sc of bundle.scenes) {
    if (sceneIds.has(sc.id)) errors.push(`Duplicate scene id: ${sc.id}`);
    sceneIds.add(sc.id);
  }

  for (const q of bundle.questions) {
    if (questionIds.has(q.id)) errors.push(`Duplicate question id: ${q.id}`);
    questionIds.add(q.id);
    const parsed = QuestionSchema.safeParse(q);
    if (!parsed.success) {
      errors.push(`Question ${q.id}: ${parsed.error.issues[0]?.message}`);
    }
  }

  for (const f of bundle.formulas) {
    if (formulaIds.has(f.id)) errors.push(`Duplicate formula id: ${f.id}`);
    formulaIds.add(f.id);
    const parsed = FormulaSchema.safeParse(f);
    if (!parsed.success) {
      errors.push(`Formula ${f.id}: ${parsed.error.issues[0]?.message}`);
    }
  }

  for (const d of bundle.derivations) {
    if (derivationIds.has(d.id)) errors.push(`Duplicate derivation id: ${d.id}`);
    derivationIds.add(d.id);
  }

  for (const l of bundle.lessons) {
    if (lessonIds.has(l.id)) errors.push(`Duplicate lesson id: ${l.id}`);
    lessonIds.add(l.id);

    const parsed = LessonSchema.safeParse(l);
    if (!parsed.success) {
      errors.push(
        `Lesson ${l.id}: ${parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ')}`,
      );
    }

    if (!sectionIds.has(l.sectionId)) {
      errors.push(`Lesson ${l.id} references missing sectionId ${l.sectionId}`);
    }

    for (const qId of l.quizIds) {
      if (!questionIds.has(qId)) errors.push(`Lesson ${l.id} references missing quizId ${qId}`);
    }

    for (const fId of l.formulaIds) {
      if (!formulaIds.has(fId)) errors.push(`Lesson ${l.id} references missing formulaId ${fId}`);
    }

    for (const dId of l.derivationIds) {
      if (!derivationIds.has(dId)) {
        errors.push(`Lesson ${l.id} references missing derivationId ${dId}`);
      }
    }

    for (const step of l.steps) {
      if (step.sceneId) {
        const scene = bundle.scenes.find((s) => s.id === step.sceneId);
        if (!scene) {
          errors.push(`Step ${step.id} in ${l.id} references missing scene ${step.sceneId}`);
        } else if (step.sceneStateId && !scene.states.some((st) => st.id === step.sceneStateId)) {
          errors.push(
            `Step ${step.id} in ${l.id} references missing sceneStateId ${step.sceneStateId} in ${step.sceneId}`,
          );
        }
      }
      if (step.checkId && !questionIds.has(step.checkId)) {
        errors.push(`Step ${step.id} in ${l.id} references missing checkId ${step.checkId}`);
      }
    }
  }

  return errors;
}
