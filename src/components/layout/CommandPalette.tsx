import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const { searchIndex } = useAppState();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return [
        {
          id: 'quick-1',
          kind: 'lesson' as const,
          title: '1.1 Introduction to Electrostatics',
          subtitle: 'Start at first textbook section · Printed pp. 1–2',
          body: '',
          route: '/lesson/ch1-1-1',
        },
        {
          id: 'quick-2',
          kind: 'lesson' as const,
          title: '1.1.1 Historical Background of Electric Charges',
          subtitle: 'Figure 1.1 & Triboelectric charging · Printed pp. 2–3',
          body: '',
          route: '/lesson/ch1-1-1-1',
        },
        {
          id: 'quick-3',
          kind: 'lesson' as const,
          title: '1.1.2 Basic Properties of Charges',
          subtitle: 'Conservation, Quantisation q = ne & Example 1.1 · Printed pp. 3–4',
          body: '',
          route: '/lesson/ch1-1-1-2',
        },
        {
          id: 'quick-4',
          kind: 'formula' as const,
          title: 'Formula Atlas',
          subtitle: 'Variables, units, conditions, and recognition cues',
          body: '',
          route: '/formulas',
        },
        {
          id: 'quick-5',
          kind: 'unit' as const,
          title: 'Unit Atlas',
          subtitle: 'SI units, base expansions, dimensions, prefixes',
          body: '',
          route: '/units',
        },
      ];
    }
    return searchIndex.search(trimmed, { limit: 12 }).map((r) => r.item);
  }, [query, searchIndex]);

  if (!open) return null;

  const goTo = (route: string) => {
    onClose();
    navigate(route);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universal Search"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.72)',
        zIndex: 80,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '11vh',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
    >
      <div
        className="optical-glass"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '640px',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 16px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={16} color="#7657FF" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && results[activeIdx]) {
                e.preventDefault();
                goTo(results[activeIdx].route);
              } else if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              }
            }}
            placeholder="Search subsections, concepts, formulas, units, or questions..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: '14.5px',
              color: 'var(--text-primary)',
            }}
          />
          <button
            type="button"
            className="btn btn-ghost icon-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ maxHeight: '380px', overflowY: 'auto', padding: '8px' }}>
          {results.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No matching sections, concepts, formulas, or questions found.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(item.route)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid transparent',
                  background: idx === activeIdx ? 'var(--uv-tint)' : 'transparent',
                  borderColor: idx === activeIdx ? 'var(--uv-border)' : 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span style={{ fontSize: '13.5px', fontWeight: 500, color: 'var(--text-primary)' }}>
                    {item.title}
                  </span>
                  <span className="mono-label" style={{ textTransform: 'uppercase', fontSize: '10px' }}>
                    {item.kind}
                  </span>
                </div>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.subtitle}</span>
              </button>
            ))
          )}
        </div>

        <div
          className="mono-label"
          style={{
            padding: '8px 16px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <span>↑↓ navigate · Enter open</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
};
