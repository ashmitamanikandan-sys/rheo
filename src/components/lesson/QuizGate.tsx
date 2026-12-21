import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import type { Question } from '../../types/curriculum';
import type { QuizAttemptRecord } from '../../types/progress';

interface QuizGateProps {
  question: Question;
  attemptRecord?: QuizAttemptRecord;
  lessonTitle: string;
  onAttempt: (params: {
    questionId: string;
    lessonId: string;
    sectionNumber: string;
    lessonTitle: string;
    selectedIndex: number;
    isCorrect: boolean;
    misconceptionId?: string;
  }) => void;
}

export const QuizGate: React.FC<QuizGateProps> = ({
  question,
  attemptRecord,
  lessonTitle,
  onAttempt,
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [revealedAll, setRevealedAll] = useState(Boolean(attemptRecord?.solvedCorrectly));

  const isSolved = Boolean(attemptRecord?.solvedCorrectly);
  const hasTriedWrong = Boolean(
    attemptRecord && !attemptRecord.solvedCorrectly && attemptRecord.attempts > 0,
  );

  const handleSelect = (idx: number) => {
    if (isSolved || revealedAll) return;
    setSelected(idx);
    const isCorrect = idx === question.correctIndex;
    if (!isCorrect) {
      setShowHint(true);
    } else {
      setRevealedAll(true);
    }
    onAttempt({
      questionId: question.id,
      lessonId: question.lessonId,
      sectionNumber: question.sectionNumber,
      lessonTitle,
      selectedIndex: idx,
      isCorrect,
      misconceptionId: question.options[idx]?.misconceptionId,
    });
  };

  return (
    <div
      className="surface-panel"
      style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span className="status-pill uv">Concept Check · MCQ</span>
        <span className="mono-label" style={{ fontSize: '11px' }}>
          {question.modelOrOfficial === 'confirmed_book_item'
            ? `Book item · p. ${question.sourceRef.printedPage}`
            : `Authored check · p. ${question.sourceRef.printedPage}`}
        </span>
      </div>

      <p style={{ margin: 0, fontSize: '14.5px', fontWeight: 500, color: 'var(--text-primary)' }}>
        {question.stem}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {question.options.map((opt, idx) => {
          const wasPicked =
            selected === idx || (attemptRecord?.selectedIndices.includes(idx) ?? false);
          const isCorrectOpt = idx === question.correctIndex;
          const showAsCorrect = (isSolved || revealedAll) && isCorrectOpt;
          const showAsWrong = wasPicked && !isCorrectOpt;

          return (
            <button
              key={opt.label}
              type="button"
              disabled={isSolved || revealedAll}
              onClick={() => handleSelect(idx)}
              className={`quiz-option ${showAsCorrect ? 'correct' : showAsWrong ? 'incorrect' : ''}`}
            >
              <span className="mono-label" style={{ minWidth: '20px', color: 'var(--text-secondary)' }}>
                {String.fromCharCode(65 + idx)}.
              </span>
              <span style={{ flex: 1, fontSize: '13.5px', color: 'var(--text-primary)' }}>
                {opt.label}
              </span>
              {showAsCorrect && <CheckCircle2 size={16} color="#5CE0A8" />}
              {showAsWrong && <XCircle size={16} color="#F27C8F" />}
            </button>
          );
        })}
      </div>

      {(showHint || hasTriedWrong) && !isSolved && !revealedAll && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--semantic-warning-bg)',
            border: '1px solid rgba(240, 184, 101, 0.35)',
            fontSize: '13px',
            color: 'var(--text-primary)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--semantic-warning)', fontWeight: 600 }}>
            <HelpCircle size={14} />
            <span>Targeted Hint — Try Again</span>
          </div>
          <p style={{ margin: '4px 0 6px' }}>{question.hint}</p>
          <button
            type="button"
            className="btn"
            style={{ padding: '4px 10px', fontSize: '12px' }}
            onClick={() => setRevealedAll(true)}
          >
            Reveal all option explanations
          </button>
        </div>
      )}

      {(isSolved || revealedAll) && (
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
            Option-by-option rationale
          </div>
          {question.options.map((opt, idx) => (
            <div
              key={opt.label}
              style={{
                fontSize: '12.5px',
                padding: '6px 9px',
                borderRadius: 'var(--radius-sm)',
                background: idx === question.correctIndex ? 'var(--semantic-positive-bg)' : '#05050a',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <strong style={{ color: idx === question.correctIndex ? 'var(--semantic-positive)' : 'var(--text-secondary)' }}>
                {String.fromCharCode(65 + idx)}:
              </strong>{' '}
              <span style={{ color: 'var(--text-secondary)' }}>{opt.explanation}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
