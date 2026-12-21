import React from 'react';
import { MathBlock } from '../components/layout/MathBlock';
import { CONTENT_CATALOG } from '../context/AppStateContext';

export const FormulaAtlasPage: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '960px' }}>
      <header>
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          FORMULA CONNECTIONS &amp; APPLICABILITY
        </div>
        <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
          Formula Atlas
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          Every formula documents symbol meanings, base SI units, dimensional form, validity conditions, failure cases, and situation-recognition cues.
        </p>
      </header>

      {CONTENT_CATALOG.formulas.map((f) => (
        <article
          key={f.id}
          id={f.id}
          className="surface-panel"
          style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <span className="status-pill uv">Section {f.sectionNumber}</span>
              <h2 style={{ margin: '6px 0 0', fontSize: '17px' }}>{f.name}</h2>
            </div>
            <span className="mono-label">
              Printed p. {f.sourceRef.printedPage} · SI: {f.siUnit} · Dim: {f.dimensionalFormula}
            </span>
          </div>

          <MathBlock latex={f.latex} />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
            <div className="surface-reading" style={{ padding: '12px' }}>
              <div className="mono-label" style={{ marginBottom: '6px' }}>Variables &amp; Units</div>
              {f.variables.map((v) => (
                <div key={v.symbol} style={{ fontSize: '13px', marginBottom: '4px' }}>
                  <code style={{ color: 'var(--uv-soft)', fontFamily: 'var(--font-mono)' }}>{v.symbol}</code> —{' '}
                  {v.meaning} <span className="mono-label">[{v.unit}]</span>
                </div>
              ))}
              <div className="mono-label" style={{ marginTop: '8px', fontSize: '11px' }}>
                Base SI: {f.baseSiUnit}
              </div>
            </div>

            <div className="surface-reading" style={{ padding: '12px' }}>
              <div className="mono-label" style={{ marginBottom: '6px' }}>Applicability Conditions</div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {f.conditions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="surface-reading" style={{ padding: '12px' }}>
              <div className="mono-label" style={{ marginBottom: '6px', color: 'var(--semantic-warning)' }}>
                Failure Cases &amp; Distinctions
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {[...f.failureCases, ...f.distinctions].map((fc) => (
                  <li key={fc}>{fc}</li>
                ))}
              </ul>
            </div>

            <div className="surface-reading" style={{ padding: '12px' }}>
              <div className="mono-label" style={{ marginBottom: '6px', color: 'var(--semantic-positive)' }}>
                Recognition Cues
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {f.recognitionCues.map((rc) => (
                  <li key={rc}>{rc}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};
