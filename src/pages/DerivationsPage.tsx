import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { MathBlock } from '../components/layout/MathBlock';
import { CONTENT_CATALOG } from '../context/AppStateContext';
import type { Derivation } from '../types/curriculum';

export const DerivationsPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(
    () => CONTENT_CATALOG.derivations[0]?.id ?? '',
  );
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const [reconstructOrder, setReconstructOrder] = useState<string[]>([]);
  const [reconstructChecked, setReconstructChecked] = useState(false);

  const selected: Derivation | undefined = useMemo(
    () => CONTENT_CATALOG.derivations.find((d) => d.id === selectedId) ?? CONTENT_CATALOG.derivations[0],
    [selectedId],
  );

  // Deterministic shuffled pool for step reconstruction
  const shuffledSteps = useMemo(() => {
    if (!selected) return [];
    return [...selected.steps].sort((a, b) => a.equationLatex.localeCompare(b.equationLatex));
  }, [selected]);

  const handleSelectDerivation = (id: string) => {
    setSelectedId(id);
    setRevealedCount(1);
    setReconstructOrder([]);
    setReconstructChecked(false);
  };

  if (!selected) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '920px' }}>
        <header>
          <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
            STEP-BY-STEP DERIVATION ENGINE
          </div>
          <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
            Derivations
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Every textbook derivation explains why each algebraic step is valid, why it was chosen, and what it achieves.
          </p>
        </header>
        <div className="surface-panel" style={{ padding: '20px' }}>
          <Link to="/problems" className="btn btn-primary">
            <span>Open Problem Lab</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  const isOrderCorrect =
    reconstructOrder.length === selected.steps.length &&
    selected.steps.every((st, idx) => reconstructOrder[idx] === st.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '1180px' }}>
      <header>
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          STEP-BY-STEP DERIVATION ENGINE ({CONTENT_CATALOG.derivations.length} DERIVATIONS)
        </div>
        <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
          Derivations
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          Every textbook derivation shows physical setup, assumptions, why each transformation is valid, why selected, and what it achieves—plus sequence reconstruction.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 320px) 1fr', gap: '18px', alignItems: 'start' }}>
        {/* Derivation Selector List */}
        <aside className="surface-panel" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '72vh', overflowY: 'auto' }}>
          {CONTENT_CATALOG.derivations.map((d) => {
            const active = d.id === selected.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDerivation(d.id)}
                style={{
                  textAlign: 'left',
                  padding: '9px 11px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid',
                  borderColor: active ? 'var(--uv-active)' : 'var(--border-subtle)',
                  background: active ? 'var(--uv-tint)' : 'transparent',
                  cursor: 'pointer',
                }}
              >
                <div className="mono-label" style={{ fontSize: '10.5px', color: active ? 'var(--uv-soft)' : 'var(--text-muted)' }}>
                  Printed p. {d.sourceRef.printedPage}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                  {d.title}
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active Derivation Workbench */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <section className="surface-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <span className="status-pill uv">{selected.law}</span>
              <span className="mono-label">
                Printed p. {selected.sourceRef.printedPage} · PDF p. {selected.sourceRef.pdfPage}
              </span>
            </div>
            <h2 style={{ margin: 0, fontSize: '18px' }}>{selected.title}</h2>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              <strong>Purpose:</strong> {selected.purpose}
            </p>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              <strong>Assumptions:</strong> {selected.assumptions.join(' · ')}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
              {selected.steps.slice(0, revealedCount).map((st, idx) => (
                <div
                  key={st.id}
                  className="surface-reading"
                  style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}
                >
                  <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                    Step {idx + 1} of {selected.steps.length}
                  </div>
                  <MathBlock latex={st.equationLatex} />
                  <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', display: 'grid', gap: '4px' }}>
                    <div><strong style={{ color: 'var(--text-primary)' }}>Why valid:</strong> {st.whyValid}</div>
                    <div><strong style={{ color: 'var(--text-primary)' }}>Why chosen:</strong> {st.whyChosen}</div>
                    <div><strong style={{ color: 'var(--semantic-positive)' }}>What it achieves:</strong> {st.whatItAchieves}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={revealedCount >= selected.steps.length}
                onClick={() => setRevealedCount((c) => Math.min(selected.steps.length, c + 1))}
              >
                <span>Reveal Next Step ({revealedCount}/{selected.steps.length})</span>
                <ArrowRight size={14} />
              </button>
              <button type="button" className="btn" onClick={() => setRevealedCount(selected.steps.length)}>
                Reveal All
              </button>
              <button type="button" className="btn" onClick={() => setRevealedCount(1)}>
                <RotateCcw size={13} />
                <span>Restart</span>
              </button>
              <Link to={`/lesson/${selected.lessonId}`} className="btn">
                Open Full Lesson
              </Link>
            </div>

            {revealedCount >= selected.steps.length && (
              <div className="surface-reading" style={{ padding: '12px 14px', borderColor: 'var(--uv-border)' }}>
                <div className="mono-label" style={{ color: 'var(--uv-soft)', marginBottom: '6px' }}>
                  Final Result &amp; Applicability
                </div>
                <MathBlock latex={selected.finalResultLatex} />
                <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {selected.applicability}
                </p>
              </div>
            )}
          </section>

          {/* Independent Reconstruction via Sequence Selection */}
          <section className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '15px' }}>Independent Sequence Reconstruction</h3>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: '12px' }}
                onClick={() => {
                  setReconstructOrder([]);
                  setReconstructChecked(false);
                }}
              >
                Reset Sequence
              </button>
            </div>
            <p style={{ margin: 0, fontSize: '12.5px', color: 'var(--text-muted)' }}>
              Click the equations below in their logical derivation order from first principles to final result.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {shuffledSteps.map((st) => {
                const pos = reconstructOrder.indexOf(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    disabled={pos !== -1}
                    onClick={() => setReconstructOrder((o) => [...o, st.id])}
                    className="quiz-option"
                    style={{ alignItems: 'center', opacity: pos !== -1 ? 0.65 : 1 }}
                  >
                    <span className="mono-label" style={{ minWidth: '28px', color: 'var(--uv-soft)' }}>
                      {pos !== -1 ? `#${pos + 1}` : '—'}
                    </span>
                    <div style={{ flex: 1, overflowX: 'auto' }}>
                      <MathBlock latex={st.equationLatex} displayMode={false} />
                    </div>
                  </button>
                );
              })}
            </div>

            {reconstructOrder.length === selected.steps.length && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setReconstructChecked(true)}
                >
                  Check Sequence
                </button>
                {reconstructChecked && (
                  <span className={`status-pill ${isOrderCorrect ? 'ready' : ''}`}>
                    <CheckCircle2 size={13} />
                    <span>
                      {isOrderCorrect
                        ? 'Exact derivation sequence reconstructed!'
                        : 'Order differs from the textbook derivation — review the steps above and try again.'}
                    </span>
                  </span>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
