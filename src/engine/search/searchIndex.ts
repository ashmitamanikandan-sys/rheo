import Fuse from 'fuse.js';
import type {
  CurriculumSection,
  FormulaEntry,
  Lesson,
  Question,
  UnitAtlasEntry,
} from '../../types/curriculum';

export interface SearchDocument {
  id: string;
  kind: 'section' | 'lesson' | 'formula' | 'unit' | 'question' | 'concept';
  title: string;
  subtitle: string;
  body: string;
  route: string;
  status?: string;
}

export function buildSearchIndex(params: {
  sections: CurriculumSection[];
  lessons: Lesson[];
  formulas: FormulaEntry[];
  units: UnitAtlasEntry[];
  questions: Question[];
}): Fuse<SearchDocument> {
  const docs: SearchDocument[] = [];

  for (const s of params.sections) {
    docs.push({
      id: `sec:${s.id}`,
      kind: 'section',
      title: `${s.sectionNumber} ${s.title}`,
      subtitle: `Printed p. ${s.printedPage} · ${s.status === 'complete' ? 'Ready' : 'Pending'}`,
      body: s.auditTarget,
      route: s.lessonId ? `/lesson/${s.lessonId}` : `/academy#${s.id}`,
      status: s.status,
    });
  }

  for (const l of params.lessons) {
    docs.push({
      id: `lesson:${l.id}`,
      kind: 'lesson',
      title: `${l.sectionNumber} ${l.title}`,
      subtitle: `Lesson · ${l.steps.length} steps`,
      body: `${l.purpose} ${l.steps.map((st) => `${st.title} ${st.explanation}`).join(' ')}`,
      route: `/lesson/${l.id}`,
    });

    for (const p of l.prerequisites) {
      docs.push({
        id: `prereq:${l.id}:${p.id}`,
        kind: 'concept',
        title: p.title,
        subtitle: `Prerequisite in ${l.sectionNumber}`,
        body: `${p.plainExplanation} ${p.formalTerm ?? ''}`,
        route: `/lesson/${l.id}`,
      });
    }
  }

  for (const f of params.formulas) {
    docs.push({
      id: `formula:${f.id}`,
      kind: 'formula',
      title: f.name,
      subtitle: `Formula (${f.sectionNumber}) · ${f.siUnit}`,
      body: `${f.latex} ${f.conditions.join(' ')} ${f.recognitionCues.join(' ')}`,
      route: `/formulas#${f.id}`,
    });
  }

  for (const u of params.units) {
    docs.push({
      id: `unit:${u.id}`,
      kind: 'unit',
      title: `${u.quantity} (${u.symbol})`,
      subtitle: `SI: ${u.siUnit} · Dim: ${u.dimensionalFormula}`,
      body: `${u.baseSiUnit} ${u.equivalentUnits.join(' ')} ${u.reasoningCue}`,
      route: `/units#${u.id}`,
    });
  }

  for (const q of params.questions) {
    docs.push({
      id: `question:${q.id}`,
      kind: 'question',
      title: q.stem,
      subtitle: `Question (${q.sectionNumber})`,
      body: q.options.map((o) => o.label).join(' '),
      route: `/lesson/${q.lessonId}`,
    });
  }

  return new Fuse(docs, {
    keys: [
      { name: 'title', weight: 0.5 },
      { name: 'subtitle', weight: 0.2 },
      { name: 'body', weight: 0.3 },
    ],
    threshold: 0.36,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
}
