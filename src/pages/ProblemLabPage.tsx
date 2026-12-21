import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { MathBlock } from '../components/layout/MathBlock';
import { QuizGate } from '../components/lesson/QuizGate';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';

export const ProblemLabPage: React.FC = () => {
  const { userState, recordQuizAttempt } = useAppState();
  const [chapterFilter, setChapterFilter] = useState<'all' | 'ch1' | 'ch2'>('all');
  const [selectedExampleId, setSelectedExampleId] = useState<string>(
    () => CONTENT_CATALOG.examples[0]?.id ?? '',
  );
  const [stageIdx, setStageIdx] = useState(0);

  const filteredExamples = useMemo(() => {
    if (chapterFilter === 'all') return CONTENT_CATALOG.examples;
    return CONTENT_CATALOG.examples.filter((ex) => ex.chapterId === chapterFilter);
  }, [chapterFilter]);

  const activeExample = useMemo(
    () =>
      filteredExamples.find((ex) => ex.id === selectedExampleId) ??
      filteredExamples[0] ??
      CONTENT_CATALOG.examples[0],
    [filteredExamples, selectedExampleId],
  );

  const stage = activeExample.stages[Math.min(stageIdx, activeExample.stages.length - 1)];
  const stageQuiz = stage.checkId
    ? CONTENT_CATALOG.questions.find((q) => q.id === stage.checkId)
    : undefined;

  const selectExample = (id: string) => {
    setSelectedExampleId(id);
    setStageIdx(0);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '1180px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
        <div>
          <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
            WORKED NUMERICALS · {CONTENT_CATALOG.examples.length} TEXTBOOK EXAMPLES
          </div>
          <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
            Problem Lab
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Every textbook worked example unfolds one reasoning step at a time—decoding givens, selecting the law, carrying units, and checking physical meaning.
          </p>
        </div>

        <div className="tab-strip" role="group" aria-label="Filter worked examples by chapter">
          {(['all', 'ch1', 'ch2'] as const).map((f) => (
            <button
              key={f}
              type="button"
              className={`tab-btn ${chapterFilter === f ? 'active' : ''}`}
              onClick={() => {
                setChapterFilter(f);
                setStageIdx(0);
              }}
            >
              {f === 'all' ? 'All' : f === 'ch1' ? 'Unit 1' : 'Unit 2'}
            </button>
          ))}
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 310px) 1fr', gap: '18px', alignItems: 'start' }}>
        <aside
          className="surface-panel"
          style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '70vh', overflowY: 'auto' }}
        >
          {filteredExamples.map((ex) => {
            const active = ex.id === activeExample.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExample(ex.id)}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid',
                  borderColor: active ? 'var(--uv-active)' : 'var(--border-subtle)',
                  background: active ? 'var(--uv-tint)' : 'transparent',
                  cursor: 'pointer',
                }}
              >
                <div className="mono-label" style={{ fontSize: '10.5px', color: active ? 'var(--uv-soft)' : 'var(--text-muted)' }}>
                  {ex.exampleNumber} · §{ex.sectionNumber} · p. {ex.printedPage}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  {ex.title}
                </div>
              </button>
            );
          })}
        </aside>

        <section className="surface-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span className="status-pill ready">
              {activeExample.exampleNumber} · §{activeExample.sectionNumber} · Printed p. {activeExample.printedPage}
            </span>
            <span className="mono-label">
              Stage {stageIdx + 1} / {activeExample.stages.length}
            </span>
          </div>

          <div
            className="surface-reading"
            style={{ padding: '12px 14px', fontSize: '13.5px', color: 'var(--text-secondary)' }}
          >
            <strong style={{ color: 'var(--uv-soft)' }}>Problem statement: </strong>
            {activeExample.statement}
          </div>

          <h2 style={{ margin: 0, fontSize: '17px' }}>{stage.title}</h2>
          <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--text-primary)', lineHeight: 1.7 }}>
            {stage.body}
          </p>

          {stage.latex && <MathBlock latex={stage.latex} />}

          {stageQuiz && (
            <QuizGate
              question={stageQuiz}
              attemptRecord={userState.quizAttempts[stageQuiz.id]}
              lessonTitle={activeExample.title}
              onAttempt={recordQuizAttempt}
            />
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', paddingTop: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn"
              disabled={stageIdx === 0}
              onClick={() => setStageIdx((i) => Math.max(0, i - 1))}
            >
              Previous Stage
            </button>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="button" className="btn" onClick={() => setStageIdx(0)}>
                <RotateCcw size={14} />
                <span>Restart</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setStageIdx(activeExample.stages.length - 1)}
              >
                Final Answer
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={stageIdx >= activeExample.stages.length - 1}
                onClick={() => setStageIdx((i) => Math.min(activeExample.stages.length - 1, i + 1))}
              >
                <span>Next Stage</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
