import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QuizGate } from '../../src/components/lesson/QuizGate';
import { CH1_QUESTIONS } from '../../src/data/chapters/ch1';

describe('QuizGate Pedagogical Flow', () => {
  it('shows a targeted hint on wrong answer without revealing answer, then shows all rationales on correct answer', () => {
    const q = CH1_QUESTIONS[0];
    let lastAttemptCorrect: boolean | null = null;

    render(
      <MemoryRouter>
        <QuizGate
          question={q}
          lessonTitle="Introduction to Electrostatics"
          onAttempt={(p) => {
            lastAttemptCorrect = p.isCorrect;
          }}
        />
      </MemoryRouter>,
    );

    // Click wrong option (index 1)
    fireEvent.click(screen.getByText(q.options[1].label));
    expect(lastAttemptCorrect).toBe(false);
    expect(screen.getByText(/Targeted Hint/i)).toBeInTheDocument();
    expect(screen.queryByText(/Option-by-option rationale/i)).not.toBeInTheDocument();

    // Now click correct option (index 0)
    fireEvent.click(screen.getByText(q.options[0].label));
    expect(lastAttemptCorrect).toBe(true);
    expect(screen.getByText(/Option-by-option rationale/i)).toBeInTheDocument();
    expect(screen.getByText(q.options[0].explanation)).toBeInTheDocument();
    expect(screen.getByText(q.options[1].explanation)).toBeInTheDocument();
  });
});
