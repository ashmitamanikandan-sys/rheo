export type SectionStatus = 'complete' | 'in_progress' | 'pending';

export type LessonType =
  | 'concept'
  | 'history'
  | 'law'
  | 'apparatus'
  | 'derivation'
  | 'graph'
  | 'numerical';

export type StepRole =
  | 'purpose'
  | 'prerequisite'
  | 'setting'
  | 'component'
  | 'event'
  | 'why'
  | 'theory'
  | 'math'
  | 'check'
  | 'summary';

export type ValidationStatus =
  | 'source_checked_ai_reasoned_pending_human_review'
  | 'human_verified'
  | 'draft';

export interface SourceReference {
  printedPage: number;
  printedPageEnd?: number;
  pdfPage: number;
  pdfPageEnd?: number;
  heading: string;
  figureNumbers?: string[];
  exampleNumbers?: string[];
}

export interface CurriculumSection {
  id: string;
  chapterId: string;
  parentId: string | null;
  sectionNumber: string;
  title: string;
  printedPage: number;
  pdfPage: number | null;
  auditTarget: string;
  lessonId?: string;
  status: SectionStatus;
}

export interface CurriculumChapter {
  id: string;
  number: number;
  title: string;
  printedPageRange: string;
  pdfPageRange: string;
  status: SectionStatus;
  sectionCount: number;
  summary: string;
}

export interface PrerequisiteItem {
  id: string;
  title: string;
  plainExplanation: string;
  formalTerm?: string;
}

export interface SymbolIntroduction {
  symbol: string;
  meaning: string;
  unit: string;
}

export type TutorBranchKind =
  | 'simpler'
  | 'why'
  | 'term'
  | 'math'
  | 'visual'
  | 'example'
  | 'prerequisite';

export interface TutorBranchNode {
  id: string;
  kind: TutorBranchKind;
  triggerLabel: string;
  title: string;
  explanation: string;
  mathLatex?: string;
  analogy?: string;
  subBranchIds?: string[];
}

export interface LessonEntryModes {
  scratchStartStepId: string;
  normalStartStepId: string;
  scratchSummary: string;
  normalSummary: string;
}

export interface Step {
  id: string;
  role: StepRole;
  title: string;
  explanation: string;
  plainLanguageFirst?: string;
  examEssential?: string;
  enrichmentNote?: string;
  prerequisiteRefs?: string[];
  sceneId?: string;
  sceneStateId?: string;
  labels?: string[];
  mathLatex?: string;
  symbolIntroductions?: SymbolIntroduction[];
  altText: string;
  viewTransitionReason?: string;
  checkId?: string;
  branchIds?: string[];
}

export interface SceneLegendItem {
  label: string;
  symbol?: string;
  color: string;
  meaning: string;
}

export interface SceneState {
  id: string;
  title: string;
  caption: string;
  revealedLabels: string[];
  reducedMotionSummary: string;
}

export interface SceneDefinition {
  id: string;
  lessonId: string;
  title: string;
  coordinateConvention: string;
  units: string;
  proportionsNote: string;
  legend: SceneLegendItem[];
  states: SceneState[];
  validationRefs: string[];
}

export interface DerivationStep {
  id: string;
  equationLatex: string;
  whyValid: string;
  whyChosen: string;
  whatItAchieves: string;
  sceneStateId?: string;
}

export interface Derivation {
  id: string;
  lessonId: string;
  title: string;
  purpose: string;
  law: string;
  assumptions: string[];
  steps: DerivationStep[];
  finalResultLatex: string;
  applicability: string;
  optionalAlternative?: string;
  sourceRef: SourceReference;
  validationStatus: ValidationStatus;
}

export interface MCQOption {
  label: string;
  explanation: string;
  misconceptionId?: string;
}

export interface Question {
  id: string;
  lessonId: string;
  sectionNumber: string;
  stem: string;
  options: MCQOption[];
  correctIndex: number;
  hint: string;
  misconceptionTags: string[];
  provenance: 'authored_concept_check' | 'textbook_book_back' | 'textbook_example';
  modelOrOfficial: 'authored_model' | 'confirmed_book_item';
  confirmedMarks?: 1 | 2 | 3 | 5;
  sourceRef: SourceReference;
  relatedStepId?: string;
}

export interface FormulaEntry {
  id: string;
  chapterId: string;
  sectionNumber: string;
  name: string;
  latex: string;
  variables: SymbolIntroduction[];
  siUnit: string;
  baseSiUnit: string;
  dimensionalFormula: string;
  conditions: string[];
  failureCases: string[];
  recognitionCues: string[];
  distinctions: string[];
  relatedFormulaIds: string[];
  sourceRef: SourceReference;
}

export interface UnitAtlasEntry {
  id: string;
  chapterId: string;
  sectionNumber: string;
  quantity: string;
  symbol: string;
  siUnit: string;
  baseSiUnit: string;
  dimensionalFormula: string;
  equivalentUnits: string[];
  conversionsAndPrefixes: string[];
  reasoningCue: string;
}

export interface MemoryBankEntry {
  id: string;
  chapterId: string;
  sectionNumber: string;
  title: string;
  analogy: string;
  analogyLimit: string;
  mnemonic: string;
  formulaRecognition: string;
  examAnchor: string;
}

export interface TextbookExcerpt {
  id: string;
  heading: string;
  printedPage: number;
  pdfPage: number;
  verbatimExcerpt: string;
  keyPhrases: string[];
  suggestedExamGuide?: {
    label: string;
    points: string[];
  };
}

export interface Flashcard {
  id: string;
  chapterId: string;
  sectionNumber: string;
  prompt: string;
  answer: string;
  sourceRef: SourceReference;
}

export interface WorkedExampleStage {
  title: string;
  body: string;
  latex?: string;
  checkId?: string;
}

export interface WorkedExample {
  id: string;
  chapterId: string;
  sectionNumber: string;
  exampleNumber: string;
  title: string;
  printedPage: number;
  pdfPage: number;
  statement: string;
  stages: WorkedExampleStage[];
}

export interface EvaluationSubjectiveItem {
  id: string;
  chapterId: string;
  number: number;
  kind: 'short_answer' | 'long_answer';
  question: string;
  sectionNumber: string;
  printedPage: number;
  answerGuide: string[];
  keyFormulaLatex?: string;
}

export interface EvaluationExerciseItem {
  id: string;
  chapterId: string;
  number: number;
  statement: string;
  printedAnswer: string;
  sectionNumber: string;
  printedPage: number;
  solutionSteps: string[];
  resultLatex?: string;
}

export interface ChapterEvaluation {
  chapterId: string;
  chapterTitle: string;
  printedPageRange: string;
  mcqs: Question[];
  shortAnswers: EvaluationSubjectiveItem[];
  longAnswers: EvaluationSubjectiveItem[];
  exercises: EvaluationExerciseItem[];
}

export interface Lesson {
  id: string;
  sectionId: string;
  chapterId: string;
  sectionNumber: string;
  title: string;
  type: LessonType;
  usesVisualStage: boolean;
  purpose: string;
  prerequisites: PrerequisiteItem[];
  learningOutcomes: string[];
  assumptions: string[];
  sourceRefs: SourceReference[];
  steps: Step[];
  formulaIds: string[];
  derivationIds: string[];
  quizIds: string[];
  textbookExcerpts: TextbookExcerpt[];
  misconceptionIds: string[];
  entryModes?: LessonEntryModes;
  branches?: Record<string, TutorBranchNode>;
  extraPoints?: string[];
  validationStatus: ValidationStatus;
  validationNotes: string;
}
