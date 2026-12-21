import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
}

export const MathBlock: React.FC<MathBlockProps> = ({ latex, displayMode = true }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  return (
    <div
      className={displayMode ? 'math-display-box' : 'math-inline-box'}
      style={
        displayMode
          ? {
              padding: '12px 16px',
              background: '#05050a',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              overflowX: 'auto',
            }
          : { display: 'inline-block' }
      }
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
