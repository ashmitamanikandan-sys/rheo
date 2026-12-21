import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, RotateCcw } from 'lucide-react';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';
import { DETERMINISTIC_INTERVALS_DAYS, isDueForRevision } from '../engine/revision/spaced';

export const RevisionPage: React.FC = () => {
  const { userState, markRevisionReviewed } = useAppState();
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState<'queue' | 'flashcards' | 'memory'>('queue');

  const queueItems = Object.values(userState.revisionQueue);
  const dueItems = queueItems.filter((item) => isDueForRevision(item));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '960px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
        <div>
          <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
            DETERMINISTIC SPACED REVIEW ({DETERMINISTIC_INTERVALS_DAYS.join(', ')} DAYS)
          </div>
          <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
            Revision &amp; Memory Bank
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Transparent deterministic schedule (shortened on repeat error), self-check recall flashcards, and analogies with explicit physical limits.
          </p>
        </div>

        <div className="tab-strip" role="tablist">
          <button type="button" className={`tab-btn ${tab === 'queue' ? 'active' : ''}`} onClick={() => setTab('queue')}>
            Daily Queue ({dueItems.length}/{queueItems.length})
          </button>
          <button type="button" className={`tab-btn ${tab === 'flashcards' ? 'active' : ''}`} onClick={() => setTab('flashcards')}>
            Flashcards ({CONTENT_CATALOG.flashcards.length})
          </button>
          <button type="button" className={`tab-btn ${tab === 'memory' ? 'active' : ''}`} onClick={() => setTab('memory')}>
            Memory Bank ({CONTENT_CATALOG.memory.length})
          </button>
        </div>
      </header>

      {tab === 'queue' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {queueItems.length === 0 ? (
            <div className="surface-panel" style={{ padding: '20px', color: 'var(--text-secondary)' }}>
              Complete (consume) any lesson to add it to your deterministic 1 / 3 / 7 / 14-day review queue, or open Flashcards &amp; Memory Bank right now.
            </div>
          ) : (
            queueItems.map((item) => {
              const due = isDueForRevision(item);
              return (
                <div
                  key={item.lessonId}
                  className="surface-panel"
                  style={{
                    padding: '14px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="status-pill uv">{item.sectionNumber}</span>
                      <strong>{item.title}</strong>
                      <span className={`status-pill ${due ? 'ready' : ''}`}>
                        {due ? 'Due now' : `Next in ${item.intervalDays}d`}
                      </span>
                    </div>
                    <div className="mono-label" style={{ marginTop: '4px', fontSize: '11px' }}>
                      Interval: {item.intervalDays} day(s) · Errors recorded: {item.errorCount} · Next review:{' '}
                      {new Date(item.nextReviewAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link to={`/lesson/${item.lessonId}`} className="btn" style={{ fontSize: '12.5px' }}>
                      Review lesson
                    </Link>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ fontSize: '12.5px' }}
                      onClick={() => markRevisionReviewed(item.lessonId, item.sectionNumber, item.title, false)}
                    >
                      <Check size={14} />
                      <span>Recalled cleanly</span>
                    </button>
                    <button
                      type="button"
                      className="btn"
                      style={{ fontSize: '12.5px' }}
                      onClick={() => markRevisionReviewed(item.lessonId, item.sectionNumber, item.title, true)}
                    >
                      <RotateCcw size={14} />
                      <span>Need shorter interval</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'flashcards' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {CONTENT_CATALOG.flashcards.map((fc) => {
            const isOpen = Boolean(revealedCards[fc.id]);
            return (
              <div key={fc.id} className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="status-pill uv">Section {fc.sectionNumber}</span>
                  <span className="mono-label">Printed p. {fc.sourceRef.printedPage} · Self-check recall</span>
                </div>
                <div style={{ fontSize: '15px', fontWeight: 500 }}>{fc.prompt}</div>
                {isOpen ? (
                  <div
                    className="surface-reading"
                    style={{ padding: '12px', fontSize: '14px', color: 'var(--semantic-positive)' }}
                  >
                    {fc.answer}
                  </div>
                ) : null}
                <div>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setRevealedCards((r) => ({ ...r, [fc.id]: !isOpen }))}
                  >
                    <Eye size={14} />
                    <span>{isOpen ? 'Hide answer' : 'Reveal answer'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'memory' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {CONTENT_CATALOG.memory.map((m) => (
            <article key={m.id} className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="status-pill uv">Section {m.sectionNumber}</span>
                <h2 style={{ margin: 0, fontSize: '16px' }}>{m.title}</h2>
              </div>
              <div style={{ fontSize: '13.5px', color: 'var(--text-primary)' }}>
                <strong>Analogy:</strong> {m.analogy}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--semantic-warning)' }}>
                <strong>Limit of analogy:</strong> {m.analogyLimit}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--uv-soft)' }}>
                <strong>Memory cue:</strong> {m.mnemonic}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                <strong>Exam anchor:</strong> {m.examAnchor}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
