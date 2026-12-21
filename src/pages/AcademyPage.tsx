import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';
import { CURRICULUM_EDITION } from '../data/curriculum';

export const AcademyPage: React.FC = () => {
  const { userState } = useAppState();
  const [selectedChapter, setSelectedChapter] = useState<string>('all');

  const chapters = useMemo(
    () =>
      selectedChapter === 'all'
        ? CONTENT_CATALOG.chapters
        : CONTENT_CATALOG.chapters.filter((c) => c.id === selectedChapter),
    [selectedChapter],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
        <div>
          <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
            CURRICULUM MANIFEST · 169 RECONCILED SECTIONS
          </div>
          <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
            Academy
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            {CURRICULUM_EDITION}. Follow the recommended textbook sequence or jump freely to any ready subsection.
          </p>
        </div>

        <div className="tab-strip" role="group" aria-label="Filter by chapter">
          <button
            type="button"
            className={`tab-btn ${selectedChapter === 'all' ? 'active' : ''}`}
            onClick={() => setSelectedChapter('all')}
          >
            All (5)
          </button>
          {CONTENT_CATALOG.chapters.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`tab-btn ${selectedChapter === ch.id ? 'active' : ''}`}
              onClick={() => setSelectedChapter(ch.id)}
            >
              Unit {ch.number}
            </button>
          ))}
        </div>
      </header>

      {chapters.map((ch) => {
        const sections = CONTENT_CATALOG.sections.filter((s) => s.chapterId === ch.id);
        const readyCount = sections.filter((s) => s.status === 'complete').length;

        return (
          <section
            key={ch.id}
            id={ch.id}
            className="surface-panel"
            style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <div>
                <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                  UNIT {ch.number} · PRINTED pp. {ch.printedPageRange} (PDF pp. {ch.pdfPageRange})
                </div>
                <h2 style={{ margin: '2px 0 0', fontSize: '17px' }}>{ch.title}</h2>
              </div>
              <span className={`status-pill ${readyCount > 0 ? 'uv' : 'pending'}`}>
                {readyCount > 0
                  ? `${readyCount} / ${sections.length} subsections ready`
                  : `Pending (${sections.length} sections — Phase 2+)`}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {sections.map((sec) => {
                const isParent = sec.parentId === null;
                const isReady = sec.status === 'complete' && sec.lessonId;
                const isConsumed = sec.lessonId
                  ? Boolean(userState.lessonProgress[sec.lessonId]?.consumed)
                  : false;

                return (
                  <div
                    key={sec.id}
                    id={sec.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '9px 12px',
                      marginLeft: isParent ? 0 : '18px',
                      borderRadius: 'var(--radius-sm)',
                      background: isReady ? '#090814' : '#050509',
                      border: '1px solid',
                      borderColor: isReady ? 'var(--uv-border)' : 'var(--border-subtle)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span className="mono-label" style={{ color: isReady ? 'var(--uv-soft)' : 'var(--text-muted)' }}>
                          {sec.sectionNumber}
                        </span>
                        <span style={{ fontSize: '14px', fontWeight: isParent ? 600 : 500, color: isReady ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                          {sec.title}
                        </span>
                        <span className="mono-label" style={{ fontSize: '11px' }}>
                          p. {sec.printedPage}
                        </span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {sec.auditTarget}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {isConsumed && (
                        <span className="status-pill ready">
                          <CheckCircle2 size={12} />
                          <span>Consumed</span>
                        </span>
                      )}
                      {isReady ? (
                        <Link to={`/lesson/${sec.lessonId}`} className="btn btn-primary" style={{ padding: '5px 11px', fontSize: '12.5px' }}>
                          <span>{isConsumed ? 'Revisit' : 'Learn'}</span>
                          <ArrowRight size={13} />
                        </Link>
                      ) : (
                        <span className="status-pill pending">
                          <Clock size={11} />
                          <span>Pending</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
