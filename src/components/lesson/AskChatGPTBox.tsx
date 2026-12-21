import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, MessageSquare } from 'lucide-react';
import { buildAskChatGPTPrompt } from '../../engine/handoff/chatgptContext';
import type { Lesson, Step } from '../../types/curriculum';
import type { MisconceptionRecord, QuizAttemptRecord } from '../../types/progress';

interface AskChatGPTBoxProps {
  lesson: Lesson;
  step: Step;
  stepIndex: number;
  quizAttempts: Record<string, QuizAttemptRecord>;
  misconceptions: Record<string, MisconceptionRecord>;
}

export const AskChatGPTBox: React.FC<AskChatGPTBoxProps> = ({
  lesson,
  step,
  stepIndex,
  quizAttempts,
  misconceptions,
}) => {
  const [open, setOpen] = useState(false);
  const [doubt, setDoubt] = useState('');
  const [copied, setCopied] = useState(false);

  const assembledPrompt = useMemo(
    () =>
      buildAskChatGPTPrompt({
        lesson,
        step,
        stepIndex,
        studentQuestion: doubt,
        quizAttempts,
        misconceptions,
      }),
    [lesson, step, stepIndex, doubt, quizAttempts, misconceptions],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="surface-panel no-print"
      style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '10px' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquare size={15} color="#7657FF" />
          <span style={{ fontSize: '13px', fontWeight: 500 }}>Ask ChatGPT (local handoff)</span>
        </div>
        <button
          type="button"
          className="btn"
          style={{ padding: '4px 10px', fontSize: '12px' }}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Hide' : 'Prepare doubt'}
        </button>
      </div>

      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>
            Assembles a reviewable plain-text context summary locally on your device. Nothing is sent automatically or via any API.
          </p>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12.5px' }}>
            <span>Your specific doubt about this step</span>
            <input
              type="text"
              value={doubt}
              onChange={(e) => setDoubt(e.target.value)}
              placeholder="e.g., Why does pushing a wall involve electron clouds rather than nuclei?"
              style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-medium)',
                background: '#05050a',
                color: 'var(--text-primary)',
              }}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Reviewable summary to copy</span>
            <textarea
              readOnly
              rows={7}
              value={assembledPrompt}
              style={{
                padding: '8px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-subtle)',
                background: '#040408',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                resize: 'vertical',
              }}
            />
          </label>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button type="button" className="btn btn-primary" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied summary' : 'Copy to clipboard'}</span>
            </button>
            <a
              href="https://chatgpt.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <ExternalLink size={14} />
              <span>Open ChatGPT</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
