import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, RotateCcw } from 'lucide-react';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';
import { isDueForRevision } from '../engine/revision/spaced';

export const HomePage: React.FC = () => {
  const { userState, importedPdf } = useAppState();

  // Find most recently visited lesson
  const recentProgress = Object.values(userState.lessonProgress).sort(
    (a, b) => new Date(b.lastVisitedAt).getTime() - new Date(a.lastVisitedAt).getTime(),
  )[0];
  const resumeLesson = recentProgress
    ? CONTENT_CATALOG.lessons.find((l) => l.id === recentProgress.lessonId)
    : CONTENT_CATALOG.lessons[0];

  const authorizedSections = CONTENT_CATALOG.sections.filter(
    (s) => s.chapterId === 'ch1' || s.chapterId === 'ch2',
  );
  const readyCount = authorizedSections.filter((s) => s.status === 'complete').length;
  const consumedCount = CONTENT_CATALOG.lessons.filter(
    (l) => userState.lessonProgress[l.id]?.consumed,
  ).length;

  const dueCount = Object.values(userState.revisionQueue).filter((r) => isDueForRevision(r)).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '34px', maxWidth: '1040px' }}>
      {/* Editorial Hero */}
      <section
        style={{
          paddingBottom: '26px',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          TAMIL NADU HIGHER SECONDARY SECOND YEAR · PHYSICS VOLUME I
        </div>
        <h1 className="brand-wordmark" style={{ margin: 0, fontSize: 'clamp(28px, 3.8vw, 42px)', fontWeight: 400 }}>
          rheo.
        </h1>
        <p className="editorial-statement" style={{ margin: '2px 0 0', maxWidth: '720px', fontSize: '18.5px', color: 'var(--uv-soft)' }}>
          From first principles in plain words to exact board mathematics.
        </p>
        <p style={{ margin: 0, maxWidth: '680px', fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          A quiet, local-first physics teacher built around the Samacheer Kalvi textbook. Every concept offers both Start from scratch and Teach normally paths before formal definitions, step-by-step derivations, and original diagrams.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '6px' }}>
          {resumeLesson && (
            <Link to={`/lesson/${resumeLesson.id}`} className="btn btn-primary">
              <span>
                {recentProgress
                  ? `Resume ${resumeLesson.sectionNumber} ${resumeLesson.title}`
                  : `Begin ${resumeLesson.sectionNumber} ${resumeLesson.title}`}
              </span>
              <ArrowRight size={15} />
            </Link>
          )}
          <Link to="/academy" className="btn">
            <BookOpen size={15} />
            <span>Open Curriculum ({CONTENT_CATALOG.sections.length} sections)</span>
          </Link>
          {dueCount > 0 && (
            <Link to="/revision" className="btn">
              <RotateCcw size={15} />
              <span>{dueCount} due for revision</span>
            </Link>
          )}
        </div>
      </section>

      {/* Calm Status Summary (no gamification) */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
        }}
      >
        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Units 1 &amp; 2 Complete</div>
          <div style={{ fontSize: '22px', fontWeight: 600, marginTop: '6px' }}>
            {readyCount} / {authorizedSections.length}{' '}
            <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--text-muted)' }}>
              sections authored
            </span>
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {consumedCount} consumed by you so far
          </div>
        </div>

        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Authoritative Textbook PDF</div>
          <div style={{ fontSize: '15px', fontWeight: 500, marginTop: '8px', color: 'var(--text-primary)' }}>
            {importedPdf ? importedPdf.name : 'Not imported locally yet'}
          </div>
          <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {importedPdf ? (
              `${importedPdf.numPages} pages cached offline`
            ) : (
              <Link to="/settings">Import your local PDF in Settings</Link>
            )}
          </div>
        </div>

        <div className="surface-panel" style={{ padding: '16px' }}>
          <div className="mono-label">Reference &amp; Practice</div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '10px' }}>
            <Link to="/formulas" className="btn" style={{ padding: '5px 10px', fontSize: '12.5px' }}>
              <Compass size={13} />
              <span>Formula Atlas</span>
            </Link>
            <Link to="/problems" className="btn" style={{ padding: '5px 10px', fontSize: '12.5px' }}>
              <span>Problem Lab ({CONTENT_CATALOG.examples.length})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Direct Chapter Access */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h2 className="display-heading" style={{ margin: 0, fontSize: '16px' }}>
            Volume I Chapters
          </h2>
          <span className="mono-label">Exact textbook order · pp. 1–285</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {CONTENT_CATALOG.chapters.map((ch) => {
            const isComplete = ch.status === 'complete';
            const chReady = CONTENT_CATALOG.sections.filter(
              (s) => s.chapterId === ch.id && s.status === 'complete',
            ).length;
            return (
              <div
                key={ch.id}
                className="surface-panel"
                style={{
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ minWidth: '260px', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                      UNIT {ch.number}
                    </span>
                    <span style={{ fontSize: '15px', fontWeight: 600 }}>{ch.title}</span>
                    <span className={`status-pill ${isComplete ? 'uv' : 'pending'}`}>
                      {isComplete ? `Complete · ${chReady}/${ch.sectionCount} ready` : 'Pending (Phase 2+)'}
                    </span>
                  </div>
                  <p style={{ margin: '5px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {ch.summary}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className="mono-label">pp. {ch.printedPageRange}</span>
                  {isComplete ? (
                    <Link to={`/academy#${ch.id}`} className="btn btn-primary" style={{ fontSize: '13px' }}>
                      <span>Open Unit {ch.number}</span>
                      <ArrowRight size={14} />
                    </Link>
                  ) : (
                    <Link to={`/academy#${ch.id}`} className="btn" style={{ fontSize: '13px' }}>
                      <span>View syllabus</span>
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
