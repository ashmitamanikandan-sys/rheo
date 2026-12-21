import React, { useMemo, useState } from 'react';
import { MathBlock } from '../components/layout/MathBlock';
import { QuizGate } from '../components/lesson/QuizGate';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';

type ExamTab = 'mcqs' | 'short' | 'long' | 'exercises' | 'checks';

export const ExaminationPage: React.FC = () => {
  const { userState, recordQuizAttempt } = useAppState();
  const [chapterId, setChapterId] = useState<string>('ch1');
  const [activeTab, setActiveTab] = useState<ExamTab>('mcqs');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const activeEval = useMemo(
    () =>
      CONTENT_CATALOG.evaluations.find((ev) => ev.chapterId === chapterId) ??
      CONTENT_CATALOG.evaluations[0],
    [chapterId],
  );

  const chapterChecks = useMemo(
    () =>
      CONTENT_CATALOG.questions.filter((q) => {
        const lesson = CONTENT_CATALOG.lessons.find((l) => l.id === q.lessonId);
        return lesson?.chapterId === chapterId;
      }),
    [chapterId],
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '960px' }}>
      <header>
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          BOARD PREPARATION · TEXTBOOK EVALUATION & CONCEPT CHECKS
        </div>
        <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
          Examination
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          Confirmed Samacheer Kalvi book-back Evaluation items (MCQs, Short Answer, Long Answer, and Exercises) plus untimed lesson checks. Textbook answer keys are labelled explicitly; writing guides reflect textbook derivations rather than fabricated marking schemes.
        </p>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {CONTENT_CATALOG.evaluations.map((ev) => (
            <button
              key={ev.chapterId}
              type="button"
              onClick={() => setChapterId(ev.chapterId)}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                cursor: 'pointer',
                border: `1px solid ${chapterId === ev.chapterId ? 'var(--uv-core)' : 'var(--border-subtle)'}`,
                background: chapterId === ev.chapterId ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                color: chapterId === ev.chapterId ? 'var(--uv-soft)' : 'var(--text-secondary)',
              }}
            >
              {ev.chapterTitle} (pp. {ev.printedPageRange})
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {(
            [
              ['mcqs', `Book-Back MCQs (${activeEval?.mcqs.length ?? 0})`],
              ['short', `Short Answer (${activeEval?.shortAnswers.length ?? 0})`],
              ['long', `Long Answer (${activeEval?.longAnswers.length ?? 0})`],
              ['exercises', `Exercises (${activeEval?.exercises.length ?? 0})`],
              ['checks', `Lesson Checks (${chapterChecks.length})`],
            ] as const
          ).map(([tabKey, label]) => (
            <button
              key={tabKey}
              type="button"
              onClick={() => setActiveTab(tabKey)}
              style={{
                padding: '6px 11px',
                borderRadius: '6px',
                fontSize: '12px',
                cursor: 'pointer',
                border: `1px solid ${activeTab === tabKey ? 'var(--uv-core)' : 'var(--border-subtle)'}`,
                background: activeTab === tabKey ? 'rgba(118, 87, 255, 0.16)' : 'transparent',
                color: activeTab === tabKey ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'mcqs' &&
        activeEval?.mcqs.map((q) => {
          const lesson = CONTENT_CATALOG.lessons.find((l) => l.id === q.lessonId);
          return (
            <QuizGate
              key={q.id}
              question={q}
              attemptRecord={userState.quizAttempts[q.id]}
              lessonTitle={lesson ? `§${q.sectionNumber} ${lesson.title}` : `§${q.sectionNumber}`}
              onAttempt={recordQuizAttempt}
            />
          );
        })}

      {activeTab === 'short' &&
        activeEval?.shortAnswers.map((item) => {
          const open = !!revealedIds[item.id];
          return (
            <div key={item.id} className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                  II. SHORT ANSWER #{item.number} · §{item.sectionNumber} · p. {item.printedPage}
                </span>
                <button
                  type="button"
                  onClick={() => toggleReveal(item.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '5px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--uv-soft)',
                  }}
                >
                  {open ? 'Hide Guide' : 'Show Key Points'}
                </button>
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 500, color: 'var(--text-primary)' }}>
                {item.number}. {item.question}
              </div>
              {open && (
                <div style={{ paddingTop: '8px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {item.answerGuide.map((pt, idx) => (
                    <div key={idx} style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      • {pt}
                    </div>
                  ))}
                  {item.keyFormulaLatex && <MathBlock latex={item.keyFormulaLatex} displayMode />}
                </div>
              )}
            </div>
          );
        })}

      {activeTab === 'long' &&
        activeEval?.longAnswers.map((item) => {
          const open = !!revealedIds[item.id];
          return (
            <div key={item.id} className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                  III. LONG ANSWER (5-MARK) #{item.number} · §{item.sectionNumber} · p. {item.printedPage}
                </span>
                <button
                  type="button"
                  onClick={() => toggleReveal(item.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '5px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--uv-soft)',
                  }}
                >
                  {open ? 'Hide Outline' : 'Show Derivation Outline'}
                </button>
              </div>
              <div style={{ fontSize: '14.5px', fontWeight: 500, color: 'var(--text-primary)' }}>
                {item.number}. {item.question}
              </div>
              {open && (
                <div style={{ paddingTop: '8px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {item.answerGuide.map((pt, idx) => (
                    <div key={idx} style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {pt}
                    </div>
                  ))}
                  {item.keyFormulaLatex && <MathBlock latex={item.keyFormulaLatex} displayMode />}
                </div>
              )}
            </div>
          );
        })}

      {activeTab === 'exercises' &&
        activeEval?.exercises.map((ex) => {
          const open = !!revealedIds[ex.id];
          return (
            <div key={ex.id} className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
                <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                  BOOK-BACK EXERCISE #{ex.number} · §{ex.sectionNumber} · p. {ex.printedPage}
                </span>
                <button
                  type="button"
                  onClick={() => toggleReveal(ex.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '5px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-elevated)',
                    color: 'var(--uv-soft)',
                  }}
                >
                  {open ? 'Hide Solution' : 'Reveal Solution'}
                </button>
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.55 }}>
                <strong>{ex.number}.</strong> {ex.statement}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--uv-soft)' }}>
                <strong>Textbook Answer:</strong> {ex.printedAnswer}
              </div>
              {open && (
                <div style={{ paddingTop: '8px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {ex.solutionSteps.map((step, idx) => (
                    <div key={idx} style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {idx + 1}. {step}
                    </div>
                  ))}
                  {ex.resultLatex && <MathBlock latex={ex.resultLatex} displayMode />}
                </div>
              )}
            </div>
          );
        })}

      {activeTab === 'checks' &&
        chapterChecks.map((q) => {
          const lesson = CONTENT_CATALOG.lessons.find((l) => l.id === q.lessonId);
          return (
            <QuizGate
              key={q.id}
              question={q}
              attemptRecord={userState.quizAttempts[q.id]}
              lessonTitle={lesson?.title ?? q.sectionNumber}
              onAttempt={recordQuizAttempt}
            />
          );
        })}
    </div>
  );
};
