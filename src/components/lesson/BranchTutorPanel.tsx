import React from 'react';
import { ArrowLeft, CornerDownRight, HelpCircle, RotateCcw } from 'lucide-react';
import type { TutorBranchNode } from '../../types/curriculum';
import { MathBlock } from '../layout/MathBlock';

export interface BranchStackFrame {
  branchId: string;
  parentStepIndex: number;
  parentSceneStateId?: string;
}

interface BranchTutorPanelProps {
  branchMap: Record<string, TutorBranchNode>;
  triggerIds: string[];
  stack: BranchStackFrame[];
  onPushBranch: (branchId: string) => void;
  onPopBranch: () => void;
  onReturnToLesson: () => void;
}

export const BranchTutorPanel: React.FC<BranchTutorPanelProps> = ({
  branchMap,
  triggerIds,
  stack,
  onPushBranch,
  onPopBranch,
  onReturnToLesson,
}) => {
  const activeFrame = stack.length > 0 ? stack[stack.length - 1] : null;
  const activeNode = activeFrame ? branchMap[activeFrame.branchId] : undefined;

  return (
    <section
      className="surface-panel"
      aria-label="Offline branching tutor"
      style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
        <span className="mono-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--uv-soft)' }}>
          <HelpCircle size={13} />
          <span>NEED A DIFFERENT ANGLE? (OFFLINE BRANCHING TUTOR)</span>
        </span>
        {stack.length > 0 && (
          <div style={{ display: 'flex', gap: '6px' }}>
            <button type="button" className="btn" style={{ padding: '3px 9px', fontSize: '11.5px' }} onClick={onPopBranch}>
              <ArrowLeft size={12} />
              <span>Back</span>
            </button>
            <button type="button" className="btn btn-primary" style={{ padding: '3px 9px', fontSize: '11.5px' }} onClick={onReturnToLesson}>
              <RotateCcw size={12} />
              <span>Return to step {activeFrame ? activeFrame.parentStepIndex + 1 : ''}</span>
            </button>
          </div>
        )}
      </div>

      {/* Breadcrumb trail when branched */}
      {stack.length > 0 && (
        <div className="mono-label" style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span>Step {stack[0].parentStepIndex + 1}</span>
          {stack.map((frame, i) => (
            <React.Fragment key={`${frame.branchId}-${i}`}>
              <span>→</span>
              <span style={{ color: i === stack.length - 1 ? 'var(--uv-soft)' : 'var(--text-secondary)' }}>
                {branchMap[frame.branchId]?.triggerLabel ?? frame.branchId}
              </span>
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Active branch card OR top-level branch buttons */}
      {activeNode ? (
        <div
          style={{
            padding: '12px 14px',
            borderRadius: 'var(--radius-sm)',
            background: '#05050a',
            border: '1px solid var(--uv-border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="status-pill uv">{activeNode.kind.toUpperCase()}</span>
            <strong style={{ fontSize: '14.5px', color: 'var(--text-primary)' }}>{activeNode.title}</strong>
          </div>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-primary)', lineHeight: 1.65 }}>
            {activeNode.explanation}
          </p>
          {activeNode.mathLatex && <MathBlock latex={activeNode.mathLatex} />}
          {activeNode.analogy && (
            <div style={{ fontSize: '12.5px', color: 'var(--uv-soft)', lineHeight: 1.55 }}>
              <strong>Anchor / Note:</strong> {activeNode.analogy}
            </div>
          )}

          {activeNode.subBranchIds && activeNode.subBranchIds.length > 0 && (
            <div style={{ paddingTop: '6px', borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              <span className="mono-label" style={{ fontSize: '10.5px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <CornerDownRight size={11} />
                <span>Go deeper:</span>
              </span>
              {activeNode.subBranchIds.map((subId) => {
                const sub = branchMap[subId];
                if (!sub) return null;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    className="btn"
                    style={{ padding: '4px 10px', fontSize: '12px' }}
                    onClick={() => onPushBranch(sub.id)}
                  >
                    {sub.triggerLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {triggerIds.map((id) => {
            const node = branchMap[id];
            if (!node) return null;
            return (
              <button
                key={id}
                type="button"
                className="btn"
                style={{ padding: '5px 10px', fontSize: '12px' }}
                onClick={() => onPushBranch(id)}
              >
                {node.triggerLabel}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
