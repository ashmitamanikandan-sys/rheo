import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Compass,
  RotateCcw,
} from 'lucide-react';
import { CONTENT_CATALOG, useAppState } from '../../context/AppStateContext';
import {
  getStepBranchTriggerIds,
  resolveBranchesForStep,
} from '../../engine/tutor/branching';
import type { Lesson } from '../../types/curriculum';
import { isEditableTarget } from '../layout/AppShell';
import { MathBlock } from '../layout/MathBlock';
import { SceneRenderer } from '../visualization/SceneRenderer';
import { AskChatGPTBox } from './AskChatGPTBox';
import { BranchTutorPanel, type BranchStackFrame } from './BranchTutorPanel';
import { LessonExamPanel } from './LessonExamPanel';
import { QuizGate } from './QuizGate';
import { TextbookPane } from './TextbookPane';

interface LessonWorkspaceProps {
  lesson: Lesson;
}

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({ lesson }) => {
  const {
    loaded,
    userState,
    updateLessonPosition,
    recordQuizAttempt,
    toggleBookmark,
    saveAnnotation,
    setLessonEntryMode,
  } = useAppState();

  const savedProgress = userState.lessonProgress[lesson.id];
  const savedEntryMode = userState.entryChoiceByLesson?.[lesson.id];

  const scratchStartIndex = useMemo(() => {
    if (!lesson.entryModes?.scratchStartStepId) return 0;
    const idx = lesson.steps.findIndex((s) => s.id === lesson.entryModes?.scratchStartStepId);
    return idx >= 0 ? idx : 0;
  }, [lesson]);

  const normalStartIndex = useMemo(() => {
    if (lesson.entryModes?.normalStartStepId) {
      const idx = lesson.steps.findIndex((s) => s.id === lesson.entryModes?.normalStartStepId);
      if (idx >= 0) return idx;
    }
    const firstNonPre = lesson.steps.findIndex(
      (s) => s.role !== 'prerequisite' && s.role !== 'setting',
    );
    return firstNonPre >= 0 ? firstNonPre : 0;
  }, [lesson]);

  const [entryMode, setEntryMode] = useState<'scratch' | 'normal'>(
    () => savedEntryMode ?? 'scratch',
  );
  const [stepIndex, setStepIndex] = useState<number>(() => {
    if (!savedProgress) return 0;
    return Math.min(lesson.steps.length - 1, Math.max(0, savedProgress.lastStepIndex));
  });
  const [activeTab, setActiveTab] = useState<'understand' | 'textbook' | 'examination'>(
    () => savedProgress?.activeTab ?? 'understand',
  );
  const [prereqOpen, setPrereqOpen] = useState(false);
  const [branchStack, setBranchStack] = useState<BranchStackFrame[]>([]);
  const hydratedLessonRef = useRef<string | null>(null);

  // Restore saved step/tab/mode when switching lessons or once async IndexedDB hydration finishes
  useEffect(() => {
    if (!loaded) return;
    if (hydratedLessonRef.current === lesson.id) return;
    hydratedLessonRef.current = lesson.id;
    const p = userState.lessonProgress[lesson.id];
    const m = userState.entryChoiceByLesson?.[lesson.id] ?? 'scratch';
    setEntryMode(m);
    setBranchStack([]);
    if (p) {
      setStepIndex(Math.min(lesson.steps.length - 1, Math.max(0, p.lastStepIndex)));
      setActiveTab(p.activeTab);
    } else {
      setStepIndex(m === 'normal' ? normalStartIndex : scratchStartIndex);
      setActiveTab('understand');
    }
  }, [
    lesson.id,
    lesson.steps.length,
    loaded,
    normalStartIndex,
    scratchStartIndex,
    userState.entryChoiceByLesson,
    userState.lessonProgress,
  ]);

  // Persist position & consumption only after initial hydration for this lesson
  useEffect(() => {
    if (!loaded || hydratedLessonRef.current !== lesson.id) return;
    updateLessonPosition(lesson.id, stepIndex, activeTab, lesson.steps.length);
  }, [loaded, lesson.id, stepIndex, activeTab, lesson.steps.length, updateLessonPosition]);

  const currentStep = lesson.steps[stepIndex] ?? lesson.steps[0];
  const currentScene = useMemo(
    () => CONTENT_CATALOG.scenes.find((s) => s.id === currentStep.sceneId),
    [currentStep.sceneId],
  );
  const currentQuestion = useMemo(
    () =>
      currentStep.checkId
        ? CONTENT_CATALOG.questions.find((q) => q.id === currentStep.checkId)
        : undefined,
    [currentStep.checkId],
  );

  const lessonFormulas = useMemo(
    () => CONTENT_CATALOG.formulas.filter((f) => lesson.formulaIds.includes(f.id)),
    [lesson.formulaIds],
  );
  const lessonDerivations = useMemo(
    () => CONTENT_CATALOG.derivations.filter((d) => lesson.derivationIds.includes(d.id)),
    [lesson.derivationIds],
  );
  const lessonExamples = useMemo(
    () =>
      CONTENT_CATALOG.examples.filter(
        (ex) => ex.chapterId === lesson.chapterId && ex.sectionNumber === lesson.sectionNumber,
      ),
    [lesson.chapterId, lesson.sectionNumber],
  );

  const branchContext = useMemo(
    () => ({
      lesson,
      step: currentStep,
      scene: currentScene,
      formulas: lessonFormulas,
      derivations: lessonDerivations,
      examples: lessonExamples,
    }),
    [lesson, currentStep, currentScene, lessonFormulas, lessonDerivations, lessonExamples],
  );

  const branchMap = useMemo(() => resolveBranchesForStep(branchContext), [branchContext]);
  const branchTriggerIds = useMemo(
    () => getStepBranchTriggerIds(branchContext, branchMap),
    [branchContext, branchMap],
  );

  const bookmarkId = `${lesson.id}::${currentStep.id}`;
  const isBookmarked = Boolean(userState.bookmarks[bookmarkId]);
  const savedAnnotation = userState.annotations[bookmarkId]?.text ?? '';
  const [noteDraft, setNoteDraft] = useState(savedAnnotation);

  useEffect(() => {
    setNoteDraft(userState.annotations[bookmarkId]?.text ?? '');
  }, [bookmarkId, userState.annotations]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;
      if (activeTab !== 'understand') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setBranchStack([]);
        setStepIndex((i) => Math.min(lesson.steps.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setBranchStack([]);
        setStepIndex((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'b' && !e.ctrlKey && !e.metaKey) {
        toggleBookmark({
          lessonId: lesson.id,
          stepId: currentStep.id,
          sectionNumber: lesson.sectionNumber,
          title: `${lesson.sectionNumber} · ${currentStep.title}`,
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, lesson, currentStep, toggleBookmark]);

  const handleSelectEntryMode = (mode: 'scratch' | 'normal') => {
    setEntryMode(mode);
    setLessonEntryMode(lesson.id, mode);
    setBranchStack([]);
    setActiveTab('understand');
    setStepIndex(mode === 'scratch' ? scratchStartIndex : normalStartIndex);
  };

  const handleStepChange = (nextIdx: number) => {
    setBranchStack([]);
    setStepIndex(nextIdx);
  };

  const visitedSet = new Set(savedProgress?.visitedStepIndices ?? [stepIndex]);

  const allLessons = CONTENT_CATALOG.lessons;
  const lessonIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIdx > 0 ? allLessons[lessonIdx - 1] : null;
  const nextLesson = lessonIdx >= 0 && lessonIdx < allLessons.length - 1 ? allLessons[lessonIdx + 1] : null;

  const activeSceneStateId =
    branchStack.length > 0
      ? branchStack[branchStack.length - 1].parentSceneStateId
      : currentStep.sceneStateId;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Lesson Header */}
      <header
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '12px',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="status-pill uv">Section {lesson.sectionNumber}</span>
            <span className="mono-label">
              Printed pp. {lesson.sourceRefs[0]?.printedPage}
              {lesson.sourceRefs[0]?.printedPageEnd &&
              lesson.sourceRefs[0].printedPageEnd !== lesson.sourceRefs[0].printedPage
                ? `–${lesson.sourceRefs[0].printedPageEnd}`
                : ''}{' '}
              (PDF pp. {lesson.sourceRefs[0]?.pdfPage}
              {lesson.sourceRefs[0]?.pdfPageEnd &&
              lesson.sourceRefs[0].pdfPageEnd !== lesson.sourceRefs[0].pdfPage
                ? `–${lesson.sourceRefs[0].pdfPageEnd}`
                : ''}
              )
            </span>
            <span className="status-pill" title={lesson.validationNotes}>
              {lesson.validationStatus === 'human_verified'
                ? 'Human verified'
                : 'Source checked · pending human physics review'}
            </span>
            {savedProgress?.consumed && <span className="status-pill ready">Consumed</span>}
          </div>
          <h1 className="display-heading" style={{ margin: 0, fontSize: '21px' }}>
            {lesson.title}
          </h1>
          <p style={{ margin: '5px 0 0', fontSize: '13.5px', color: 'var(--text-secondary)', maxWidth: '820px' }}>
            {lesson.purpose}
          </p>
        </div>

        <div className="tab-strip" role="tablist" aria-label="Lesson workspace views">
          {(['understand', 'textbook', 'examination'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'understand' ? 'Understand' : tab === 'textbook' ? 'Textbook' : 'Examination'}
            </button>
          ))}
        </div>
      </header>

      {/* Version 3.0 Two-Mode Entry Choice Strip */}
      <section
        className="surface-panel"
        aria-label="Learning entry path"
        style={{
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span className="mono-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--uv-soft)' }}>
            <Compass size={13} />
            <span>ENTRY PATH:</span>
          </span>
          <span style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
            {entryMode === 'scratch'
              ? lesson.entryModes?.scratchSummary ??
                'Elementary foundations first (matter, particles, charge, math) → full board mastery.'
              : lesson.entryModes?.normalSummary ??
                'Direct conceptual entry point → full derivation & board mastery.'}
          </span>
        </div>
        <div className="tab-strip" role="group" aria-label="Entry choice selector">
          <button
            type="button"
            className={`tab-btn ${entryMode === 'scratch' ? 'active' : ''}`}
            onClick={() => handleSelectEntryMode('scratch')}
          >
            Start from scratch
          </button>
          <button
            type="button"
            className={`tab-btn ${entryMode === 'normal' ? 'active' : ''}`}
            onClick={() => handleSelectEntryMode('normal')}
          >
            Teach normally
          </button>
        </div>
      </section>

      {/* Expandable Prerequisites */}
      {lesson.prerequisites.length > 0 && (
        <section className="surface-panel" style={{ padding: '10px 14px' }}>
          <button
            type="button"
            onClick={() => setPrereqOpen((o) => !o)}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--uv-soft)' }}>
              Expandable Prerequisites ({lesson.prerequisites.length} from-scratch foundations)
            </span>
            {prereqOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          {prereqOpen && (
            <div
              style={{
                marginTop: '10px',
                paddingTop: '10px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '12px',
              }}
            >
              {lesson.prerequisites.map((pre) => (
                <div
                  key={pre.id}
                  style={{
                    padding: '10px 12px',
                    background: '#05050a',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {pre.title}
                  </div>
                  <p style={{ margin: '4px 0', fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                    {pre.plainExplanation}
                  </p>
                  {pre.formalTerm && (
                    <div className="mono-label" style={{ fontSize: '11px', color: 'var(--uv-soft)' }}>
                      Formal: {pre.formalTerm}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 1: UNDERSTAND */}
      {activeTab === 'understand' && (
        <div className={lesson.usesVisualStage && currentScene ? 'lesson-split' : 'lesson-theory-only'}>
          {lesson.usesVisualStage && currentScene && (
            <SceneRenderer
              scene={currentScene}
              stateId={activeSceneStateId}
              altText={currentStep.altText}
              reducedMotion={userState.settings.reducedMotion}
            />
          )}

          {/* Right Teaching Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {/* Step progress & jump bar */}
            <div
              className="surface-panel"
              style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span className="mono-label" style={{ color: 'var(--uv-soft)' }}>
                  Step {stepIndex + 1} of {lesson.steps.length} · {currentStep.role.toUpperCase()}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button
                    type="button"
                    className={`btn ${isBookmarked ? 'btn-primary' : ''}`}
                    style={{ padding: '4px 9px', fontSize: '12px' }}
                    onClick={() =>
                      toggleBookmark({
                        lessonId: lesson.id,
                        stepId: currentStep.id,
                        sectionNumber: lesson.sectionNumber,
                        title: `${lesson.sectionNumber} · ${currentStep.title}`,
                      })
                    }
                    aria-pressed={isBookmarked}
                    title="Bookmark this step (B)"
                  >
                    <Bookmark size={13} />
                    <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn"
                    style={{ padding: '4px 9px', fontSize: '12px' }}
                    onClick={() => handleStepChange(0)}
                    title="Restart lesson from Step 1 (Start from scratch)"
                  >
                    <RotateCcw size={13} />
                    <span>Restart</span>
                  </button>
                </div>
              </div>

              {/* Jump to visited steps */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }} aria-label="Lesson steps">
                {lesson.steps.map((st, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isVisited = visitedSet.has(idx);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled={!isVisited && !isCurrent}
                      onClick={() => handleStepChange(idx)}
                      title={isVisited ? `Jump to Step ${idx + 1}: ${st.title}` : `Step ${idx + 1} (advance with Next)`}
                      style={{
                        minWidth: '28px',
                        height: '26px',
                        padding: '0 7px',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid',
                        borderColor: isCurrent
                          ? 'var(--uv-active)'
                          : isVisited
                          ? 'var(--border-medium)'
                          : 'var(--border-subtle)',
                        background: isCurrent
                          ? 'var(--uv-tint)'
                          : isVisited
                          ? 'var(--bg-surface-2)'
                          : 'transparent',
                        color: isCurrent
                          ? 'var(--uv-soft)'
                          : isVisited
                          ? 'var(--text-primary)'
                          : 'var(--text-muted)',
                        fontSize: '11.5px',
                        fontFamily: 'var(--font-mono)',
                        cursor: isVisited || isCurrent ? 'pointer' : 'not-allowed',
                      }}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step Explanation Card */}
            <article className="surface-reading" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: 'var(--text-primary)' }}>
                {currentStep.title}
              </h2>

              {currentStep.plainLanguageFirst && (
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--uv-soft)', lineHeight: 1.65 }}>
                  {currentStep.plainLanguageFirst}
                </p>
              )}

              <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--text-primary)', lineHeight: 1.7 }}>
                {currentStep.explanation}
              </p>

              {currentStep.mathLatex && <MathBlock latex={currentStep.mathLatex} />}

              {currentStep.symbolIntroductions && currentStep.symbolIntroductions.length > 0 && (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--bg-surface-1)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div className="mono-label" style={{ marginBottom: '6px' }}>
                    Symbols &amp; Units
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px' }}>
                    {currentStep.symbolIntroductions.map((sym) => (
                      <div key={sym.symbol} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <code style={{ color: 'var(--uv-soft)', fontFamily: 'var(--font-mono)' }}>{sym.symbol}</code>
                        <span style={{ color: 'var(--text-secondary)' }}>— {sym.meaning}</span>
                        <span className="mono-label">[{sym.unit}]</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentStep.examEssential && (
                <div
                  style={{
                    padding: '9px 12px',
                    borderLeft: '3px solid var(--uv-active)',
                    background: 'var(--uv-tint)',
                    borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                    fontSize: '13px',
                    color: 'var(--text-primary)',
                  }}
                >
                  <strong style={{ color: 'var(--uv-soft)' }}>Board Essential: </strong>
                  {currentStep.examEssential}
                </div>
              )}

              {currentStep.enrichmentNote && (
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                  <em>Optional enrichment:</em> {currentStep.enrichmentNote}
                </div>
              )}
            </article>

            {/* Offline Multi-Level Branching Tutor */}
            {branchTriggerIds.length > 0 && (
              <BranchTutorPanel
                branchMap={branchMap}
                triggerIds={branchTriggerIds}
                stack={branchStack}
                onPushBranch={(branchId) =>
                  setBranchStack((prev) => [
                    ...prev,
                    {
                      branchId,
                      parentStepIndex: stepIndex,
                      parentSceneStateId: currentStep.sceneStateId,
                    },
                  ])
                }
                onPopBranch={() => setBranchStack((prev) => prev.slice(0, -1))}
                onReturnToLesson={() => {
                  const origin = branchStack[0];
                  setBranchStack([]);
                  if (origin) {
                    setStepIndex(origin.parentStepIndex);
                  }
                }}
              />
            )}

            {/* MCQ Check if this step has one */}
            {currentQuestion && (
              <QuizGate
                question={currentQuestion}
                attemptRecord={userState.quizAttempts[currentQuestion.id]}
                lessonTitle={lesson.title}
                onAttempt={recordQuizAttempt}
              />
            )}

            {/* Clear Previous / Next navigation */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <button
                type="button"
                className="btn"
                disabled={stepIndex <= 0}
                onClick={() => handleStepChange(Math.max(0, stepIndex - 1))}
              >
                <ArrowLeft size={15} />
                <span>Previous</span>
              </button>

              {stepIndex < lesson.steps.length - 1 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleStepChange(Math.min(lesson.steps.length - 1, stepIndex + 1))}
                >
                  <span>Next</span>
                  <ArrowRight size={15} />
                </button>
              ) : nextLesson ? (
                <Link to={`/lesson/${nextLesson.id}`} className="btn btn-primary">
                  <span>Next section: {nextLesson.sectionNumber}</span>
                  <ArrowRight size={15} />
                </Link>
              ) : (
                <Link to="/academy" className="btn btn-primary">
                  <span>Back to Academy</span>
                  <ArrowRight size={15} />
                </Link>
              )}
            </div>

            {/* Auto-saved personal annotation */}
            <div className="surface-panel" style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label htmlFor={`note-${currentStep.id}`} style={{ fontSize: '12.5px', fontWeight: 500 }}>
                  Personal Step Note (auto-saved locally)
                </label>
                <span className="mono-label" style={{ fontSize: '10.5px' }}>
                  {noteDraft ? 'Saved in Notebook' : 'Optional'}
                </span>
              </div>
              <textarea
                id={`note-${currentStep.id}`}
                rows={2}
                value={noteDraft}
                onChange={(e) => {
                  const val = e.target.value;
                  setNoteDraft(val);
                  saveAnnotation({
                    lessonId: lesson.id,
                    stepId: currentStep.id,
                    sectionNumber: lesson.sectionNumber,
                    text: val,
                  });
                }}
                placeholder="Write a reminder, question, or memory cue for this step..."
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  background: '#05050a',
                  fontSize: '13px',
                  resize: 'vertical',
                }}
              />
            </div>

            {/* Context-aware Ask ChatGPT */}
            <AskChatGPTBox
              lesson={lesson}
              step={currentStep}
              stepIndex={stepIndex}
              quizAttempts={userState.quizAttempts}
              misconceptions={userState.misconceptions}
            />
          </div>
        </div>
      )}

      {/* TAB 2: TEXTBOOK */}
      {activeTab === 'textbook' && <TextbookPane lesson={lesson} />}

      {/* TAB 3: EXAMINATION */}
      {activeTab === 'examination' && <LessonExamPanel lesson={lesson} />}

      {/* Bottom section switcher */}
      <footer
        className="no-print"
        style={{
          paddingTop: '14px',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        {prevLesson ? (
          <Link to={`/lesson/${prevLesson.id}`} className="btn">
            <ArrowLeft size={14} />
            <span>
              Previous: {prevLesson.sectionNumber} {prevLesson.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {nextLesson && (
          <Link to={`/lesson/${nextLesson.id}`} className="btn">
            <span>
              Next: {nextLesson.sectionNumber} {nextLesson.title}
            </span>
            <ArrowRight size={14} />
          </Link>
        )}
      </footer>
    </div>
  );
};
