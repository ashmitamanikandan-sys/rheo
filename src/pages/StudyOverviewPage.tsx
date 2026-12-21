import React from 'react';
import { Link } from 'react-router-dom';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';
import { isDueForRevision } from '../engine/revision/spaced';

export const StudyOverviewPage: React.FC = () => {
  const { userState } = useAppState();

  const totalAuthoredLessons = CONTENT_CATALOG.lessons.length;
  const consumedLessons = CONTENT_CATALOG.lessons.filter(
    (l) => userState.lessonProgress[l.id]?.consumed,
  ).length;

  const totalQuestions = CONTENT_CATALOG.questions.length;
  const solvedQuestions = CONTENT_CATALOG.questions.filter(
    (q) => userState.quizAttempts[q.id]?.solvedCorrectly,
  ).length;
  const firstTryCorrect = CONTENT_CATALOG.questions.filter((q) => {
    const a = userState.quizAttempts[q.id];
    return a?.solvedCorrectly && a.attempts === 1;
  }).length;

  const revisionItems = Object.values(userState.revisionQueue);
  const dueRevision = revisionItems.filter((r) => isDueForRevision(r)).length;
  const misconceptions = Object.values(userState.misconceptions);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
      <header>
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          HONEST LOCAL TELEMETRY · NO STREAKS OR TIMERS
        </div>
        <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
          Study Overview
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          Reading completion, demonstrated understanding from MCQs, spaced retention, and active misconception traces are tracked separately so consumption never masquerades as mastery.
        </p>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Reading Consumption</div>
          <div style={{ fontSize: '22px', fontWeight: 600, marginTop: '6px' }}>
            {consumedLessons} / {totalAuthoredLessons}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Authored lessons read to end
          </div>
        </div>

        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Demonstrated Understanding</div>
          <div style={{ fontSize: '22px', fontWeight: 600, marginTop: '6px' }}>
            {solvedQuestions} / {totalQuestions}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            MCQs solved ({firstTryCorrect} solved on first attempt)
          </div>
        </div>

        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Retention Queue</div>
          <div style={{ fontSize: '22px', fontWeight: 600, marginTop: '6px' }}>
            {revisionItems.length}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {dueRevision} currently due for spaced recall
          </div>
        </div>

        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Misconceptions Logged</div>
          <div style={{ fontSize: '22px', fontWeight: 600, marginTop: '6px' }}>
            {misconceptions.length}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Distinct error patterns recorded locally
          </div>
        </div>
      </section>

      {/* Chapter-wise Completion Tracking */}
      <section className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '16px' }}>Chapter Completion Tracking</h2>
        {CONTENT_CATALOG.chapters.map((ch) => {
          const chLessons = CONTENT_CATALOG.lessons.filter((l) => l.chapterId === ch.id);
          const chConsumed = chLessons.filter((l) => userState.lessonProgress[l.id]?.consumed).length;
          const chQuestions = CONTENT_CATALOG.questions.filter((q) =>
            chLessons.some((l) => l.id === q.lessonId),
          );
          const chSolved = chQuestions.filter((q) => userState.quizAttempts[q.id]?.solvedCorrectly).length;
          const pct = ch.sectionCount > 0 ? Math.round((chConsumed / ch.sectionCount) * 100) : 0;

          return (
            <div
              key={ch.id}
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-sm)',
                background: '#05050a',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>UNIT {ch.number}</span>{' '}
                  <strong>{ch.title}</strong>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span className="mono-label" style={{ fontSize: '11px' }}>
                    Consumed: {chConsumed}/{ch.sectionCount} · MCQs: {chSolved}/{chQuestions.length}
                  </span>
                  <Link to={`/academy#${ch.id}`} className="btn" style={{ padding: '3px 9px', fontSize: '11.5px' }}>
                    Open
                  </Link>
                </div>
              </div>
              <div
                aria-label={`Unit ${ch.number} reading progress`}
                style={{
                  height: '6px',
                  borderRadius: '999px',
                  background: '#131022',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: 'var(--uv-active)',
                    transition: 'width 200ms ease',
                  }}
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Subtle Milestones */}
      <section className="surface-panel" style={{ padding: '16px' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '16px' }}>Subtle Milestones</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <span className={`status-pill ${consumedLessons >= 1 ? 'ready' : 'pending'}`}>
            First Section Read
          </span>
          <span className={`status-pill ${consumedLessons >= 3 ? 'ready' : 'pending'}`}>
            Section 1.1–1.1.2 Completed
          </span>
          <span className={`status-pill ${solvedQuestions > 0 && solvedQuestions >= totalQuestions ? 'ready' : 'pending'}`}>
            All Authored MCQs Solved
          </span>
        </div>
      </section>

      {/* Misconception Journal */}
      <section className="surface-panel" style={{ padding: '16px' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '16px' }}>Local Misconception Journal</h2>
        {misconceptions.length === 0 ? (
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            No misconceptions recorded yet. Incorrect MCQ choices are automatically logged here with their underlying concept tags so you can revisit them intentionally.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {misconceptions.map((m) => (
              <div
                key={m.tag}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: '#05050a',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <span className="mono-label" style={{ color: 'var(--semantic-warning)' }}>
                  {m.tag}
                </span>
                <span className="mono-label">
                  Observed {m.count}× · Sections: {m.lessonIds.join(', ')}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
