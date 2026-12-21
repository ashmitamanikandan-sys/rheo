import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Download, Printer, Search } from 'lucide-react';
import { CONTENT_CATALOG, useAppState } from '../context/AppStateContext';

export const NotebookPage: React.FC = () => {
  const { userState } = useAppState();
  const [filter, setFilter] = useState('');
  const [selectedFormulaIds, setSelectedFormulaIds] = useState<string[]>(() =>
    CONTENT_CATALOG.formulas.map((f) => f.id),
  );

  const bookmarks = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return Object.values(userState.bookmarks).filter(
      (b) => !q || b.title.toLowerCase().includes(q) || b.sectionNumber.includes(q),
    );
  }, [userState.bookmarks, filter]);

  const annotations = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return Object.values(userState.annotations).filter(
      (a) => !q || a.text.toLowerCase().includes(q) || a.sectionNumber.includes(q),
    );
  }, [userState.annotations, filter]);

  const exportMarkdownSheet = () => {
    const lines: string[] = [
      '# rheo. Revision Sheet',
      `Exported: ${new Date().toLocaleString()}`,
      '',
      '## Selected Formulas',
    ];
    for (const f of CONTENT_CATALOG.formulas.filter((item) => selectedFormulaIds.includes(item.id))) {
      lines.push(`- **${f.name} (${f.sectionNumber})**: \`${f.latex}\` [${f.siUnit}]`);
    }
    lines.push('', '## Personal Step Notes');
    for (const a of annotations) {
      lines.push(`- **Section ${a.sectionNumber}** (${a.stepId}): ${a.text}`);
    }
    lines.push('', '## Bookmarked Steps');
    for (const b of bookmarks) {
      lines.push(`- **${b.title}**`);
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rheo-revision-sheet.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
      <header className="no-print" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' }}>
        <div>
          <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
            BOOKMARKS, ANNOTATIONS &amp; PRINTABLE REVISION SHEET
          </div>
          <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
            Notebook
          </h1>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
            Search your personal step bookmarks and notes, choose formulas to include, and print or export a clean revision sheet.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn" onClick={() => window.print()}>
            <Printer size={14} />
            <span>Print sheet</span>
          </button>
          <button type="button" className="btn btn-primary" onClick={exportMarkdownSheet}>
            <Download size={14} />
            <span>Export .md</span>
          </button>
        </div>
      </header>

      <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Search size={15} color="#7657FF" />
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter bookmarks and notes..."
          style={{
            flex: 1,
            maxWidth: '420px',
            padding: '8px 10px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-medium)',
            background: '#05050a',
          }}
        />
      </div>

      {/* Bookmarks */}
      <section className="surface-panel" style={{ padding: '16px' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bookmark size={15} color="#7657FF" />
          <span>Bookmarks ({bookmarks.length})</span>
        </h2>
        {bookmarks.length === 0 ? (
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            No bookmarks yet. Press the Bookmark button (or B) on any lesson step.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {bookmarks.map((b) => (
              <div
                key={b.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: '#05050a',
                }}
              >
                <span style={{ fontSize: '13.5px' }}>{b.title}</span>
                <Link to={`/lesson/${b.lessonId}`} className="btn no-print" style={{ padding: '4px 10px', fontSize: '12px' }}>
                  Open lesson
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personal Notes */}
      <section className="surface-panel" style={{ padding: '16px' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '16px' }}>Personal Annotations ({annotations.length})</h2>
        {annotations.length === 0 ? (
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
            No notes saved yet. Notes typed inside any lesson step appear here automatically.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {annotations.map((a) => (
              <div
                key={a.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: '#05050a',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                    Section {a.sectionNumber}
                  </span>
                  <Link to={`/lesson/${a.lessonId}`} className="mono-label no-print">
                    Open lesson
                  </Link>
                </div>
                <p style={{ margin: 0, fontSize: '13.5px', whiteSpace: 'pre-wrap' }}>{a.text}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Selectable formulas for revision sheet */}
      <section className="surface-panel" style={{ padding: '16px' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '16px' }}>Formulas Included in Revision Export</h2>
        {CONTENT_CATALOG.formulas.map((f) => {
          const checked = selectedFormulaIds.includes(f.id);
          return (
            <label
              key={f.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '6px 0',
                cursor: 'pointer',
                fontSize: '13.5px',
              }}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() =>
                  setSelectedFormulaIds((ids) =>
                    checked ? ids.filter((id) => id !== f.id) : [...ids, f.id],
                  )
                }
              />
              <span>
                <strong>{f.name}</strong> ({f.sectionNumber}): <code>{f.latex}</code> [{f.siUnit}]
              </span>
            </label>
          );
        })}
      </section>
    </div>
  );
};
