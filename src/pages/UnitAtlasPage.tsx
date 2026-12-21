import React from 'react';
import { CONTENT_CATALOG } from '../context/AppStateContext';

export const UnitAtlasPage: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '960px' }}>
      <header>
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          QUANTITIES, BASE SI, DIMENSIONS &amp; PREFIXES
        </div>
        <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
          Unit Atlas
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          Units are derived alongside equations, expanded to base SI units and dimensional formulas, and paired with prefix conversions and physical reasoning cues.
        </p>
      </header>

      {CONTENT_CATALOG.units.map((u) => (
        <article
          key={u.id}
          id={u.id}
          className="surface-panel"
          style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <span className="status-pill uv">Section {u.sectionNumber}</span>
              <h2 style={{ margin: '6px 0 0', fontSize: '17px' }}>
                {u.quantity} ({u.symbol})
              </h2>
            </div>
            <div className="mono-label">
              SI: {u.siUnit} · Base SI: {u.baseSiUnit} · Dim: {u.dimensionalFormula}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
            <div className="surface-reading" style={{ padding: '12px' }}>
              <div className="mono-label" style={{ marginBottom: '6px' }}>Equivalent Units</div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {u.equivalentUnits.map((eq) => (
                  <li key={eq}>{eq}</li>
                ))}
              </ul>
            </div>

            <div className="surface-reading" style={{ padding: '12px' }}>
              <div className="mono-label" style={{ marginBottom: '6px' }}>Prefixes &amp; Constants</div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {u.conversionsAndPrefixes.map((cp) => (
                  <li key={cp}>{cp}</li>
                ))}
              </ul>
            </div>
          </div>

          <div
            style={{
              padding: '10px 12px',
              borderLeft: '3px solid var(--uv-active)',
              background: 'var(--uv-tint)',
              fontSize: '13px',
            }}
          >
            <strong style={{ color: 'var(--uv-soft)' }}>Reasoning Cue: </strong>
            {u.reasoningCue}
          </div>
        </article>
      ))}
    </div>
  );
};
