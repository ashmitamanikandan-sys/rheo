import React, { useState } from 'react';
import { AlertTriangle, Download, FileUp, Trash2, Upload } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useAppState } from '../context/AppStateContext';
import { serializeBackup, validateAndParseBackup } from '../engine/storage/backup';
import type { UserStateBackup } from '../types/progress';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export const SettingsPage: React.FC = () => {
  const {
    userState,
    importedPdf,
    importPdfFile,
    removeImportedPdf,
    updateSettings,
    replaceStateFromBackup,
    resetAllProgress,
  } = useAppState();

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingRestore, setPendingRestore] = useState<UserStateBackup | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleImportPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const buffer = await file.arrayBuffer();
      const doc = await pdfjsLib.getDocument({ data: buffer.slice(0) }).promise;
      await importPdfFile(file, doc.numPages, buffer);
      setStatusMessage(`Imported "${file.name}" (${doc.numPages} pages) into local IndexedDB.`);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to load PDF file.');
    }
  };

  const handleExportBackup = () => {
    const json = serializeBackup(userState);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rheo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Downloaded manual JSON backup.');
  };

  const handleBackupFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const text = await file.text();
      const parsed = validateAndParseBackup(text);
      if (!parsed.ok) {
        setErrorMessage(parsed.error);
        return;
      }
      setPendingRestore(parsed.data);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Could not read backup file.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '820px' }}>
      <header>
        <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
          LOCAL STORAGE, PDF SOURCE &amp; ACCESSIBILITY
        </div>
        <h1 className="display-heading" style={{ margin: '4px 0 6px', fontSize: '21px' }}>
          Settings
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)' }}>
          All data stays strictly in your browser (IndexedDB + localStorage). No accounts, cloud sync, or external APIs.
        </p>
      </header>

      {statusMessage && (
        <div className="status-pill ready" style={{ padding: '10px 14px', fontSize: '12.5px' }}>
          {statusMessage}
        </div>
      )}
      {errorMessage && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--semantic-negative-bg)',
            border: '1px solid rgba(242,124,143,0.4)',
            color: 'var(--semantic-negative)',
            fontSize: '13px',
          }}
        >
          {errorMessage}
        </div>
      )}

      {/* Local PDF import */}
      <section className="surface-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '16px' }}>Authoritative Local Textbook PDF</h2>
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
          {importedPdf
            ? `Currently cached: ${importedPdf.name} (${importedPdf.numPages} pages).`
            : 'No PDF imported yet. Import 12th_Physics_Vol-1_English Medium_Text.pdf to inspect original textbook pages offline.'}
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <label className="btn btn-primary">
            <FileUp size={14} />
            <span>{importedPdf ? 'Replace local PDF' : 'Import local PDF'}</span>
            <input type="file" accept="application/pdf" onChange={handleImportPdf} className="sr-only" />
          </label>
          {importedPdf && (
            <button
              type="button"
              className="btn"
              onClick={async () => {
                await removeImportedPdf();
                setStatusMessage('Removed cached PDF from IndexedDB.');
              }}
            >
              <Trash2 size={14} />
              <span>Remove cached PDF</span>
            </button>
          )}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', marginTop: '4px' }}>
          <span>Printed-to-PDF page offset (verified +8 for Vol-1):</span>
          <input
            type="number"
            value={userState.settings.pdfPageOffset}
            onChange={(e) => updateSettings({ pdfPageOffset: Number(e.target.value) || 0 })}
            style={{
              width: '72px',
              padding: '5px 8px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-medium)',
              background: '#05050a',
            }}
          />
        </label>
      </section>

      {/* Accessibility & workspace */}
      <section className="surface-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 style={{ margin: 0, fontSize: '16px' }}>Accessibility &amp; Study Preferences</h2>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={userState.settings.reducedMotion}
            onChange={(e) => updateSettings({ reducedMotion: e.target.checked })}
          />
          <span>Reduced motion (static diagram states and instant step transitions)</span>
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13.5px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={userState.settings.focusModeDefault}
            onChange={(e) => updateSettings({ focusModeDefault: e.target.checked })}
          />
          <span>Start in Focus Mode (hide sidebar rail)</span>
        </label>
      </section>

      {/* Backup & Restore */}
      <section className="surface-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '16px' }}>Manual Backup &amp; Restore</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn" onClick={handleExportBackup}>
            <Download size={14} />
            <span>Export JSON backup</span>
          </button>
          <label className="btn">
            <Upload size={14} />
            <span>Restore from JSON backup</span>
            <input type="file" accept="application/json" onChange={handleBackupFileSelected} className="sr-only" />
          </label>
        </div>

        {pendingRestore && (
          <div
            style={{
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--semantic-warning-bg)',
              border: '1px solid rgba(240,184,101,0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--semantic-warning)', fontWeight: 600 }}>
              <AlertTriangle size={15} />
              <span>Confirm Backup Replacement</span>
            </div>
            <p style={{ margin: 0, fontSize: '13px' }}>
              Replace your current progress, bookmarks, notes, and revision queue with the backup exported on{' '}
              {new Date(pendingRestore.exportedAt).toLocaleString()}?
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  replaceStateFromBackup(pendingRestore);
                  setPendingRestore(null);
                  setStatusMessage('Backup restored successfully.');
                }}
              >
                Confirm replace
              </button>
              <button type="button" className="btn" onClick={() => setPendingRestore(null)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        <div style={{ paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
          {!confirmReset ? (
            <button type="button" className="btn" onClick={() => setConfirmReset(true)}>
              <Trash2 size={14} />
              <span>Reset all local study progress</span>
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', color: 'var(--semantic-negative)' }}>
                Erase all local progress, notes, and bookmarks?
              </span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                  setStatusMessage('All study progress reset.');
                }}
              >
                Yes, reset everything
              </button>
              <button type="button" className="btn" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
