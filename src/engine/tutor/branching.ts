import type {
  Derivation,
  FormulaEntry,
  Lesson,
  SceneDefinition,
  Step,
  TutorBranchNode,
  WorkedExample,
} from '../../types/curriculum';

export interface BranchContextInput {
  lesson: Lesson;
  step: Step;
  scene?: SceneDefinition;
  formulas: FormulaEntry[];
  derivations: Derivation[];
  examples: WorkedExample[];
}

/**
 * Resolves curated per-lesson branch nodes AND synthesizes structured
 * domain-grounded offline branches from the lesson's prerequisites, symbols,
 * derivations, worked examples, and visual scene states so every step offers
 * genuine, non-generic branching paths with multi-level sub-branches.
 */
export function resolveBranchesForStep(ctx: BranchContextInput): Record<string, TutorBranchNode> {
  const map: Record<string, TutorBranchNode> = { ...(ctx.lesson.branches ?? {}) };

  const preIds: string[] = [];
  for (const pre of ctx.lesson.prerequisites) {
    const id = `auto-pre-${pre.id}`;
    if (!map[id]) {
      map[id] = {
        id,
        kind: 'prerequisite',
        triggerLabel: `Foundation: ${pre.title}`,
        title: pre.title,
        explanation: pre.plainExplanation,
        analogy: pre.formalTerm ? `Formal textbook term: ${pre.formalTerm}` : undefined,
      };
    }
    preIds.push(id);
  }

  // Simpler explanation branch from plainLanguageFirst / prerequisite
  const simplerId = `auto-simpler-${ctx.step.id}`;
  if (!ctx.step.branchIds?.some((b) => map[b]?.kind === 'simpler') && !map[simplerId]) {
    map[simplerId] = {
      id: simplerId,
      kind: 'simpler',
      triggerLabel: 'Simpler explanation',
      title: `Plain Intuition — ${ctx.step.title}`,
      explanation:
        ctx.step.plainLanguageFirst ??
        `${ctx.lesson.purpose} Think about what happens physically first: ${ctx.step.explanation.split('. ')[0]}.`,
      analogy: ctx.lesson.assumptions[0]
        ? `Core physical setting: ${ctx.lesson.assumptions[0]}`
        : undefined,
      subBranchIds: preIds.length > 0 ? [preIds[0]] : undefined,
    };
  }

  // Why branch from law / causal reasoning / examEssential
  const whyId = `auto-why-${ctx.step.id}`;
  if (!ctx.step.branchIds?.some((b) => map[b]?.kind === 'why') && !map[whyId]) {
    const drv = ctx.derivations[0];
    map[whyId] = {
      id: whyId,
      kind: 'why',
      triggerLabel: 'Why does this happen?',
      title: drv ? `Causal Principle: ${drv.law}` : `Why — ${ctx.step.title}`,
      explanation: drv
        ? `${drv.purpose} ${drv.steps[0]?.whyValid ?? ''}`
        : ctx.step.examEssential ?? ctx.lesson.assumptions[0] ?? ctx.step.explanation,
      mathLatex: drv?.finalResultLatex,
      subBranchIds: ctx.formulas[0] ? [`auto-math-${ctx.step.id}`] : undefined,
    };
  }

  // Unfamiliar term / symbols branch
  const termId = `auto-term-${ctx.step.id}`;
  if (
    !ctx.step.branchIds?.some((b) => map[b]?.kind === 'term') &&
    ((ctx.step.symbolIntroductions && ctx.step.symbolIntroductions.length > 0) ||
      ctx.lesson.prerequisites.some((p) => p.formalTerm))
  ) {
    const lines = (ctx.step.symbolIntroductions ?? []).map(
      (s) => `${s.symbol} = ${s.meaning} (${s.unit})`,
    );
    const termsFromPre = ctx.lesson.prerequisites
      .filter((p) => p.formalTerm)
      .map((p) => `${p.formalTerm}: ${p.plainExplanation}`);
    map[termId] = {
      id: termId,
      kind: 'term',
      triggerLabel: 'Unfamiliar term / symbols',
      title: 'Symbols & Terminology Breakdown',
      explanation: [...lines, ...termsFromPre].join(' · '),
    };
  }

  // Math help branch when step has math or formulas
  const mathId = `auto-math-${ctx.step.id}`;
  if (
    !ctx.step.branchIds?.some((b) => map[b]?.kind === 'math') &&
    (ctx.step.mathLatex || ctx.formulas.length > 0)
  ) {
    const f = ctx.formulas[0];
    const d = ctx.derivations[0];
    map[mathId] = {
      id: mathId,
      kind: 'math',
      triggerLabel: 'Math help',
      title: f ? `Formula & Units: ${f.name}` : 'Step-by-Step Mathematical Aid',
      explanation: f
        ? `Condition: ${f.conditions.join(' ')} Caution: ${f.failureCases.join(' ')} Base SI: ${f.baseSiUnit} (${f.dimensionalFormula}).`
        : d
        ? d.steps.map((s, idx) => `Step ${idx + 1}: ${s.whyChosen} (${s.whatItAchieves})`).join(' ')
        : 'Carry SI units through every substitution and verify dimensional consistency.',
      mathLatex: ctx.step.mathLatex ?? f?.latex,
      subBranchIds: ctx.examples.length > 0 ? [`auto-ex-${ctx.step.id}`] : undefined,
    };
  }

  // Visual explanation branch when scene exists
  const visualId = `auto-visual-${ctx.step.id}`;
  if (!ctx.step.branchIds?.some((b) => map[b]?.kind === 'visual') && ctx.scene) {
    const st =
      ctx.scene.states.find((s) => s.id === ctx.step.sceneStateId) ?? ctx.scene.states[0];
    map[visualId] = {
      id: visualId,
      kind: 'visual',
      triggerLabel: 'Visual guide',
      title: `Reading the Diagram: ${st.title}`,
      explanation: `${st.reducedMotionSummary} Convention: ${ctx.scene.coordinateConvention} Key elements: ${st.revealedLabels.join(', ')}.`,
      analogy: ctx.scene.proportionsNote,
    };
  }

  // Another example branch from worked examples or textbook analogies
  const exId = `auto-ex-${ctx.step.id}`;
  if (!ctx.step.branchIds?.some((b) => map[b]?.kind === 'example') && ctx.examples.length > 0) {
    const ex = ctx.examples[0];
    map[exId] = {
      id: exId,
      kind: 'example',
      triggerLabel: 'Another example',
      title: `${ex.exampleNumber}: ${ex.title} (p. ${ex.printedPage})`,
      explanation: `${ex.statement} → ${ex.stages.map((st) => `${st.title}: ${st.body}`).join(' ')}`,
      mathLatex: ex.stages.find((st) => st.latex)?.latex,
    };
  }

  // Deeper prerequisite branch
  if (
    !ctx.step.branchIds?.some((b) => map[b]?.kind === 'prerequisite') &&
    preIds.length > 0
  ) {
    // Keep preIds[0] directly exposed
  }

  return map;
}

/**
 * Returns the ordered top-level branch IDs to offer for a given step.
 */
export function getStepBranchTriggerIds(
  ctx: BranchContextInput,
  resolvedMap: Record<string, TutorBranchNode>,
): string[] {
  if (ctx.step.branchIds && ctx.step.branchIds.length > 0) {
    return ctx.step.branchIds.filter((id) => Boolean(resolvedMap[id]));
  }
  const preferredOrder = [
    `auto-simpler-${ctx.step.id}`,
    `auto-why-${ctx.step.id}`,
    `auto-term-${ctx.step.id}`,
    `auto-math-${ctx.step.id}`,
    `auto-visual-${ctx.step.id}`,
    `auto-ex-${ctx.step.id}`,
    ...(ctx.lesson.prerequisites[0] ? [`auto-pre-${ctx.lesson.prerequisites[0].id}`] : []),
  ];
  return preferredOrder.filter((id) => Boolean(resolvedMap[id]));
}
