import React, { useMemo, useState } from 'react';
import { BookOpenCheck, CheckCircle2, Eye, EyeOff, RotateCcw } from 'lucide-react';
import { CONTENT_CATALOG, useAppState } from '../../context/AppStateContext';
import type { Lesson } from '../../types/curriculum';
import { MathBlock } from '../layout/MathBlock';
import { QuizGate } from './QuizGate';

interface LessonExamPanelProps {
  lesson: Lesson;
}

export const LessonExamPanel: React.FC<LessonExamPanelProps> = ({ lesson }) => {
  const { userState, recordQuizAttempt } = useAppState();
  const [mode, setMode] = useState<'quick' | 'training'>('quick');
  const [hideKeywords, setHideKeywords] = useState(false);
  const [revealedSentences, setRevealedSentences] = useState<number>(1);
  const [selectedOrder, setSelectedOrder] = useState<string[]>([]);

  const lessonQuestions = useMemo(
    () => CONTENT_CATALOG.questions.filter((q) => q.lessonId === lesson.id),
    [lesson.id],
  );
  const lessonDerivations = useMemo(
    () => CONTENT_CATALOG.derivations.filter((d) => lesson.derivationIds.includes(d.id)),
    [lesson.derivationIds],
  );
  const chapterEval = useMemo(
    () => CONTENT_CATALOG.evaluations.find((ev) => ev.chapterId === lesson.chapterId),
    [lesson.chapterId],
  );
  const sectionShorts = useMemo(
    () => (chapterEval?.shortAnswers ?? []).filter((s) => s.sectionNumber === lesson.sectionNumber),
    [chapterEval, lesson.sectionNumber],
  );
  const sectionLongs = useMemo(
    () => (chapterEval?.longAnswers ?? []).filter((l) => l.sectionNumber === lesson.sectionNumber),
    [chapterEval, lesson.sectionNumber],
  );
  const sectionExercises = useMemo(
    () => (chapterEval?.exercises ?? []).filter((ex) => ex.sectionNumber === lesson.sectionNumber),
    [chapterEval, lesson.sectionNumber],
  );

  // Build sentence-by-sentence recall items from textbook excerpts & steps
  const sentences = useMemo(() => {
    const raw = lesson.textbookExcerpts
      .flatMap((ex) => ex.verbatimExcerpt.split(/(?<=[.?!])\s+/))
      .map((s) => s.trim())
      .filter((s) => s.length > 20);
    return raw.length > 0 ? raw : lesson.learningOutcomes;
  }, [lesson]);

  const allKeywords = useMemo(
    () => Array.from(new Set(lesson.textbookExcerpts.flatMap((e) => e.keyPhrases))),
    [lesson.textbookExcerpts],
  );

  const primaryDerivation = lessonDerivations[0];
  const shuffledEqs = useMemo(() => {
    if (!primaryDerivation) return [];
    return [...primaryDerivation.steps].sort((a, b) => a.equationLatex.localeCompare(b.equationLatex));
  }, [primaryDerivation]);

  const sequenceIsCorrect =
    Boolean(primaryDerivation) &&
    selectedOrder.length === primaryDerivation.steps.length &&
    primaryDerivation.steps.every((st, i) => selectedOrder[i] === st.id);

  const renderMaskedText = (text: string) => {
    if (!hideKeywords || allKeywords.length === 0) return text;
    let masked = text;
    for (const kw of allKeywords) {
      if (kw.length > 2) {
        masked = masked.split(kw).join(' [ ░░░░░░ ] ');
      }
    }
    return masked;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '920px' }}>
      {/* Header + Quick Answer / Training switcher */}
      <div className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
              SEPARATE TEXTBOOK &amp; EXAMINATION VIEW · §{lesson.sectionNumber}
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: '17px' }}>
              Examination Preparation — {lesson.title}
            </h2>
          </div>

          <div className="tab-strip" role="group" aria-label="Examination preparation mode">
            <button
              type="button"
              className={`tab-btn ${mode === 'quick' ? 'active' : ''}`}
              onClick={() => setMode('quick')}
            >
              Quick Answer
            </button>
            <button
              type="button"
              className={`tab-btn ${mode === 'training' ? 'active' : ''}`}
              onClick={() => setMode('training')}
            >
              Optional Training
            </button>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)' }}>
          Quick Answer gives the complete uninterrupted textbook-aligned answer immediately. Optional Training offers recall, keyword blanking, and sequence practice without gating answers.
        </p>
      </div>

      {/* QUICK ANSWER MODE */}
      {mode === 'quick' && (
        <>
          <section className="surface-reading" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
              EXAMINATION ANSWER (TEXTBOOK ALIGNED)
            </div>
            {lesson.learningOutcomes.map((out, i) => (
              <div key={i} style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {i + 1}. {out}
              </div>
            ))}
            {lesson.steps
              .filter((s) => s.examEssential)
              .map((s) => (
                <div
                  key={s.id}
                  style={{
                    padding: '9px 12px',
                    borderLeft: '3px solid var(--uv-active)',
                    background: 'var(--uv-tint)',
                    fontSize: '13.5px',
                    color: 'var(--text-primary)',
                  }}
                >
                  <strong>Key Examination Point ({s.title}):</strong> {s.examEssential}
                </div>
              ))}
            {lessonDerivations.map((drv) => (
              <div key={drv.id} style={{ paddingTop: '8px', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'var(--uv-soft)' }}>
                  Derivation Order — {drv.title}
                </div>
                {drv.steps.map((st, idx) => (
                  <div key={st.id} style={{ marginTop: '6px' }}>
                    <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                      {idx + 1}. {st.whyValid}
                    </div>
                    <MathBlock latex={st.equationLatex} />
                  </div>
                ))}
              </div>
            ))}
          </section>

          {/* Linked Book-Back Short / Long / Numerical items for this exact subsection */}
          {(sectionShorts.length > 0 || sectionLongs.length > 0 || sectionExercises.length > 0) && (
            <section className="surface-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                CONFIRMED BOOK-BACK QUESTIONS LINKED TO §{lesson.sectionNumber}
              </div>
              {sectionShorts.map((sa) => (
                <div key={sa.id} style={{ padding: '10px 12px', background: '#05050a', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 600 }}>Short Answer #{sa.number} (p. {sa.printedPage}): {sa.question}</div>
                  {sa.answerGuide.map((p, i) => (
                    <div key={i} style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>• {p}</div>
                  ))}
                  {sa.keyFormulaLatex && <MathBlock latex={sa.keyFormulaLatex} />}
                </div>
              ))}
              {sectionLongs.map((la) => (
                <div key={la.id} style={{ padding: '10px 12px', background: '#05050a', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 600 }}>Long Answer #{la.number} (p. {la.printedPage}): {la.question}</div>
                  {la.answerGuide.map((p, i) => (
                    <div key={i} style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>• {p}</div>
                  ))}
                  {la.keyFormulaLatex && <MathBlock latex={la.keyFormulaLatex} />}
                </div>
              ))}
              {sectionExercises.map((ex) => (
                <div key={ex.id} style={{ padding: '10px 12px', background: '#05050a', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '13.5px', fontWeight: 600 }}>Exercise #{ex.number} (p. {ex.printedPage}): {ex.statement}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--uv-soft)', marginTop: '4px' }}>Printed Answer: {ex.printedAnswer}</div>
                  {ex.solutionSteps.map((s, i) => (
                    <div key={i} style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '3px' }}>{i + 1}. {s}</div>
                  ))}
                </div>
              ))}
            </section>
          )}
        </>
      )}

      {/* OPTIONAL TRAINING MODE */}
      {mode === 'training' && (
        <section className="surface-reading" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span className="mono-label" style={{ color: 'var(--uv-soft)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <BookOpenCheck size={14} />
              <span>SENTENCE-BY-SENTENCE RECALL &amp; KEYWORD BLANKING</span>
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: '12px' }}
                onClick={() => setHideKeywords((h) => !h)}
              >
                {hideKeywords ? <Eye size={13} /> : <EyeOff size={13} />}
                <span>{hideKeywords ? 'Reveal Keywords' : 'Hide Keywords'}</span>
              </button>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: '12px' }}
                onClick={() => setRevealedSentences((c) => Math.min(sentences.length, c + 1))}
                disabled={revealedSentences >= sentences.length}
              >
                Reveal Next Sentence ({revealedSentences}/{sentences.length})
              </button>
              <button
                type="button"
                className="btn"
                style={{ padding: '4px 10px', fontSize: '12px' }}
                onClick={() => setRevealedSentences(1)}
              >
                <RotateCcw size={12} />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sentences.slice(0, revealedSentences).map((s, idx) => (
              <div
                key={idx}
                style={{
                  padding: '9px 12px',
                  background: '#05050a',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '13.5px',
                  lineHeight: 1.6,
                }}
              >
                <span className="mono-label" style={{ marginRight: '8px' }}>{idx + 1}.</span>
                {renderMaskedText(s)}
              </div>
            ))}
          </div>

          {primaryDerivation && (
            <div style={{ paddingTop: '10px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                  DERIVATION SEQUENCE RECONSTRUCTION ({selectedOrder.length}/{primaryDerivation.steps.length})
                </span>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: '3px 9px', fontSize: '11.5px' }}
                  onClick={() => setSelectedOrder([])}
                >
                  Clear Order
                </button>
              </div>
              <div style={{ display: 'grid', gap: '6px' }}>
                {shuffledEqs.map((st) => {
                  const chosenPos = selectedOrder.indexOf(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      className="quiz-option"
                      onClick={() => {
                        if (chosenPos >= 0) {
                          setSelectedOrder((prev) => prev.filter((id) => id !== st.id));
                        } else {
                          setSelectedOrder((prev) => [...prev, st.id]);
                        }
                      }}
                    >
                      <span className="mono-label" style={{ minWidth: '24px', color: chosenPos >= 0 ? 'var(--uv-soft)' : undefined }}>
                        {chosenPos >= 0 ? `#${chosenPos + 1}` : '+'}
                      </span>
                      <div style={{ flex: 1 }}>
                        <MathBlock latex={st.equationLatex} />
                      </div>
                    </button>
                  );
                })}
              </div>
              {selectedOrder.length === primaryDerivation.steps.length && (
                <div className={`status-pill ${sequenceIsCorrect ? 'ready' : ''}`} style={{ alignSelf: 'flex-start' }}>
                  <CheckCircle2 size={13} />
                  <span>
                    {sequenceIsCorrect
                      ? 'Exact textbook derivation sequence reconstructed.'
                      : 'Order differs from the textbook derivation — compare why each step leads into the next.'}
                  </span>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Visibly Separate Optional Extra Points */}
      {(lesson.extraPoints?.length || lesson.steps.some((s) => s.enrichmentNote)) && (
        <section
          className="surface-panel"
          style={{
            padding: '14px 16px',
            borderLeft: '2px solid rgba(92, 224, 168, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div className="mono-label" style={{ color: 'var(--semantic-positive)' }}>
            EXTRA POINTS (OPTIONAL SCIENTIFIC ENRICHMENT · NOT COMPULSORY FOR BOARD MARKS)
          </div>
          {(lesson.extraPoints ?? []).map((pt, i) => (
            <div key={i} style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              • {pt}
            </div>
          ))}
          {lesson.steps
            .filter((s) => s.enrichmentNote)
            .map((s) => (
              <div key={s.id} style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                • {s.enrichmentNote}
              </div>
            ))}
        </section>
      )}

      {/* Lesson Concept Checks (MCQs) */}
      {lessonQuestions.map((q) => (
        <QuizGate
          key={q.id}
          question={q}
          attemptRecord={userState.quizAttempts[q.id]}
          lessonTitle={lesson.title}
          onAttempt={recordQuizAttempt}
        />
      ))}
    </div>
  );
};
