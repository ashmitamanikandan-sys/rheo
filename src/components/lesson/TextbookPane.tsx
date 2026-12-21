import React, { useEffect, useRef, useState } from 'react';
import { FileUp, BookOpen, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useAppState } from '../../context/AppStateContext';
import type { Lesson } from '../../types/curriculum';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface TextbookPaneProps {
  lesson: Lesson;
}

export const TextbookPane: React.FC<TextbookPaneProps> = ({ lesson }) => {
  const { importedPdf, importPdfFile, userState } = useAppState();
  const primaryRef = lesson.sourceRefs[0];
  const offset = userState.settings.pdfPageOffset ?? 8;
  const initialPdfPage = primaryRef ? primaryRef.printedPage + offset : 9;

  const [currentPdfPage, setCurrentPdfPage] = useState(initialPdfPage);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setCurrentPdfPage(primaryRef ? primaryRef.printedPage + offset : 9);
  }, [lesson.id, primaryRef, offset]);

  useEffect(() => {
    let cancelled = false;
    async function renderPage() {
      if (!importedPdf || !canvasRef.current) return;
      setRenderError(null);
      try {
        const copy = importedPdf.buffer.slice(0);
        const doc = await pdfjsLib.getDocument({ data: copy }).promise;
        if (currentPdfPage < 1 || currentPdfPage > doc.numPages) {
          setRenderError(`PDF page ${currentPdfPage} is out of range (1–${doc.numPages}).`);
          return;
        }
        const page = await doc.getPage(currentPdfPage);
        const viewport = page.getViewport({ scale: 1.35 });
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport }).promise;
      } catch (err) {
        if (!cancelled) {
          setRenderError(
            err instanceof Error ? err.message : 'Unable to render this PDF page locally.',
          );
        }
      }
    }
    void renderPage();
    return () => {
      cancelled = true;
    };
  }, [importedPdf, currentPdfPage]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    setRenderError(null);
    try {
      const buffer = await file.arrayBuffer();
      const doc = await pdfjsLib.getDocument({ data: buffer.slice(0) }).promise;
      await importPdfFile(file, doc.numPages, buffer);
    } catch (err) {
      setRenderError(
        err instanceof Error ? err.message : 'Could not read the selected PDF file.',
      );
    } finally {
      setImporting(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
      {/* Verified Textbook Excerpts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="surface-reading" style={{ padding: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
            <span className="status-pill ready">Verified Textbook Excerpt</span>
            <span className="mono-label">
              Printed p. {primaryRef?.printedPage}
              {primaryRef?.printedPageEnd && primaryRef.printedPageEnd !== primaryRef.printedPage
                ? `–${primaryRef.printedPageEnd}`
                : ''}{' '}
              · PDF p. {primaryRef?.pdfPage}
              {primaryRef?.pdfPageEnd && primaryRef.pdfPageEnd !== primaryRef.pdfPage
                ? `–${primaryRef.pdfPageEnd}`
                : ''}
            </span>
          </div>

          {lesson.textbookExcerpts.map((ex) => (
            <article
              key={ex.id}
              style={{
                paddingBottom: '14px',
                marginBottom: '14px',
                borderBottom: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '14.5px', color: 'var(--uv-soft)' }}>
                  {ex.heading}
                </h3>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ padding: '2px 8px', fontSize: '11.5px' }}
                  onClick={() => setCurrentPdfPage(ex.printedPage + offset)}
                >
                  Jump PDF to p. {ex.printedPage + offset}
                </button>
              </div>
              <p
                style={{
                  margin: 0,
                  whiteSpace: 'pre-line',
                  fontSize: '14px',
                  lineHeight: 1.7,
                  color: 'var(--text-primary)',
                }}
              >
                {ex.verbatimExcerpt}
              </p>

              {ex.keyPhrases.length > 0 && (
                <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {ex.keyPhrases.map((kp) => (
                    <span key={kp} className="status-pill" style={{ fontSize: '11px' }}>
                      {kp}
                    </span>
                  ))}
                </div>
              )}

              {ex.suggestedExamGuide && (
                <div
                  style={{
                    marginTop: '12px',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface-1)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mono-label" style={{ color: 'var(--uv-soft)', marginBottom: '4px' }}>
                    {ex.suggestedExamGuide.label}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {ex.suggestedExamGuide.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Local PDF Viewer */}
      <div className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={16} color="#7657FF" />
            <span style={{ fontSize: '14px', fontWeight: 500 }}>Local Textbook PDF Page</span>
          </div>

          <label className="btn" style={{ padding: '5px 10px', fontSize: '12px' }}>
            <FileUp size={13} />
            <span>{importing ? 'Importing...' : importedPdf ? 'Replace PDF' : 'Import Vol-1 PDF'}</span>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>
        </div>

        {!importedPdf ? (
          <div
            style={{
              padding: '28px 18px',
              border: '1px dashed var(--border-medium)',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <p style={{ margin: '0 0 8px', fontSize: '13.5px' }}>
              No local textbook PDF imported yet.
            </p>
            <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
              Select your local <code>12th_Physics_Vol-1_English Medium_Text.pdf</code> once. It is stored privately in your browser’s IndexedDB for offline page viewing and is never uploaded anywhere.
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
              <span className="mono-label" style={{ fontSize: '11px' }}>
                {importedPdf.name} · PDF p. {currentPdfPage} / {importedPdf.numPages} (Printed p.{' '}
                {Math.max(1, currentPdfPage - offset)})
              </span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '4px 9px', fontSize: '12px' }}
                  disabled={currentPdfPage <= 1}
                  onClick={() => setCurrentPdfPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={14} />
                  <span>Prev page</span>
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '4px 9px', fontSize: '12px' }}
                  disabled={currentPdfPage >= importedPdf.numPages}
                  onClick={() => setCurrentPdfPage((p) => Math.min(importedPdf.numPages, p + 1))}
                >
                  <span>Next page</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {renderError ? (
              <div
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--semantic-negative-bg)',
                  border: '1px solid rgba(242, 124, 143, 0.4)',
                  color: 'var(--semantic-negative)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '13px',
                }}
              >
                <AlertCircle size={15} />
                <span>{renderError}</span>
              </div>
            ) : (
              <div style={{ overflow: 'auto', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: '#ffffff' }}>
                <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: 'auto' }} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
