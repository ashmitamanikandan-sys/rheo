import type { Lesson, Step } from '../../types/curriculum';
import type { MisconceptionRecord, QuizAttemptRecord } from '../../types/progress';

export interface AskChatGPTContextInput {
  lesson: Lesson;
  step: Step;
  stepIndex: number;
  studentQuestion: string;
  quizAttempts: Record<string, QuizAttemptRecord>;
  misconceptions: Record<string, MisconceptionRecord>;
}

export function buildAskChatGPTPrompt(input: AskChatGPTContextInput): string {
  const { lesson, step, stepIndex, studentQuestion, quizAttempts, misconceptions } = input;
  const sourceRef = lesson.sourceRefs[0];
  const printedPage = sourceRef
    ? sourceRef.printedPageEnd && sourceRef.printedPageEnd !== sourceRef.printedPage
      ? `${sourceRef.printedPage}–${sourceRef.printedPageEnd}`
      : `${sourceRef.printedPage}`
    : 'Unmapped';

  const recentLessonMistakes = Object.values(quizAttempts)
    .filter((a) => a.lessonId === lesson.id && a.selectedIndices.length > 0 && !a.solvedCorrectly)
    .map((a) => `${a.questionId} (tags: ${a.misconceptionTags.join(', ') || 'none'})`);

  const lessonMisconceptions = lesson.misconceptionIds
    .map((id) => misconceptions[id])
    .filter((m): m is MisconceptionRecord => Boolean(m))
    .map((m) => `${m.tag} (observed ${m.count}x)`);

  const lines: string[] = [
    'Context from rheo. (Tamil Nadu Class XII Physics Vol I — Samacheer Kalvi):',
    `Section: ${lesson.sectionNumber} ${lesson.title} (Printed p. ${printedPage})`,
    `Current Step (${stepIndex + 1}/${lesson.steps.length}, role: ${step.role}): ${step.title}`,
  ];

  if (step.mathLatex) {
    lines.push(`Current Equation (LaTeX): ${step.mathLatex}`);
  }

  lines.push(`What the lesson just taught: ${step.explanation}`);

  if (recentLessonMistakes.length > 0 || lessonMisconceptions.length > 0) {
    lines.push(
      `Observed mistakes / inferred misconceptions (local trace): ${[
        ...recentLessonMistakes,
        ...lessonMisconceptions,
      ].join('; ')}`,
    );
  } else {
    lines.push('Observed mistakes / inferred misconceptions: none recorded yet in this lesson.');
  }

  lines.push(
    'Teaching preferences: Assume no prior Class XI/XII mastery unless stated; explain in plain intuition first before formal terms; never skip algebraic steps; use SI units throughout.',
  );
  lines.push('');
  lines.push(`My specific doubt: ${studentQuestion.trim() || '(please type your question here)'}`);

  return lines.join('\n');
}
