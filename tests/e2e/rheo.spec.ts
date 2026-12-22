import { expect, test } from '@playwright/test';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve(process.cwd(), '.local-source/screenshots');

test('rheo. Batch 0 end-to-end flow, persistence, and visual screenshots', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });

  // 1. Home page
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'rheo.' })).toBeVisible();
  await expect(page.getByText('UNIT 2', { exact: true })).toBeVisible();
  await expect(page.getByText('Pending (Phase 2+)').first()).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-01-home.png`),
    fullPage: false,
  });

  // 2. Academy manifest: all 5 chapters and Section 1.1 ready, 1.2+ pending
  await page.getByRole('link', { name: /Open Curriculum/i }).click();
  await expect(page.getByRole('heading', { name: 'Academy' })).toBeVisible();
  await expect(page.getByText('169 RECONCILED SECTIONS')).toBeVisible();
  await expect(page.getByText('1.1.2')).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-02-academy.png`),
    fullPage: false,
  });

  // 3. Enter Section 1.1 -> test Version 3.0 Two-Mode Entry, Branching Tutor, Examination Training, QuizGate, note, bookmark
  await page.goto('/#/lesson/ch1-1-1');
  await expect(page.getByRole('heading', { name: 'Introduction to Electrostatics' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start from scratch' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Teach normally' })).toBeVisible();

  // Test two-mode switching: Teach normally jumps to Step 3, Start from scratch returns to Step 1
  await page.getByRole('button', { name: 'Teach normally' }).click();
  await expect(page.getByText(/Step 3 of 8/i)).toBeVisible();
  await page.getByRole('button', { name: 'Start from scratch' }).click();
  await expect(page.getByText(/Step 1 of 8/i)).toBeVisible();

  // Test offline multi-level branching tutor & stack return
  await page.getByRole('button', { name: /Simpler: why are pushes electrical/i }).click();
  await expect(page.getByText(/Why Every Touch Is an Electrical Push/i)).toBeVisible();
  await page.getByRole('button', { name: /Deeper prerequisite: Neutral atom/i }).click();
  await expect(page.getByText(/If Atoms Are Neutral, Why Do They Repel/i)).toBeVisible();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByText(/Why Every Touch Is an Electrical Push/i)).toBeVisible();
  await page.getByRole('button', { name: /Return to step 1/i }).click();

  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-03-lesson-1-1-step1.png`),
    fullPage: false,
  });

  // Advance to Step 4 (Standing on Earth normal force)
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: 'Next', exact: true }).click();
  }
  await expect(page.getByText(/Example 2: Standing on Earth/i)).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-04-lesson-1-1-normal.png`),
    fullPage: false,
  });

  // Advance to Step 6 (Concept check)
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page.getByText(/Concept Check · MCQ/i)).toBeVisible();

  // Wrong answer -> hint -> correct answer -> option-by-option rationale
  await page.getByText(/separate anti-gravity force/i).click();
  await expect(page.getByText(/Targeted Hint/i)).toBeVisible();
  await page.getByText(/Electromagnetic interaction between the atoms/i).click();
  await expect(page.getByText(/Option-by-option rationale/i)).toBeVisible();

  // Bookmark & save note
  await page.getByRole('button', { name: /Bookmark/i }).click();
  const noteBox = page.getByLabel(/Personal Step Note/i);
  await noteBox.fill('Remember: normal force is atomic EM repulsion.');

  // Switch tab to Textbook & Examination (Quick Answer + Training) and back without losing step
  await page.getByRole('tab', { name: 'Textbook' }).click();
  await expect(page.getByText(/Verified Textbook Excerpt/i)).toBeVisible();
  await page.getByRole('tab', { name: 'Examination' }).click();
  await expect(page.getByRole('button', { name: 'Quick Answer' })).toBeVisible();
  await expect(page.getByText(/EXTRA POINTS/i)).toBeVisible();
  await page.getByRole('button', { name: 'Optional Training' }).click();
  await expect(page.getByText(/SENTENCE-BY-SENTENCE RECALL/i)).toBeVisible();
  await page.getByRole('tab', { name: 'Understand' }).click();
  await expect(page.getByText(/Step 6 of 8/i)).toBeVisible();

  // Ask ChatGPT local assembly
  await page.getByRole('button', { name: /Prepare doubt/i }).click();
  await page.getByPlaceholder(/Why does pushing a wall/i).fill('Does gravity repel?');
  await expect(page.locator('textarea[readonly]')).toContainText('Does gravity repel?');

  // Reload and verify state persistence
  await page.reload();
  await expect(page.getByText(/Step 6 of 8/i)).toBeVisible();
  await expect(page.getByLabel(/Personal Step Note/i)).toHaveValue(
    'Remember: normal force is atomic EM repulsion.',
  );

  // 4. Inspect 1.1.1 (Figure 1.1) and 1.1.2 (Quantisation + Example 1.1)
  await page.goto('/#/lesson/ch1-1-1-1');
  for (let i = 0; i < 3; i++) {
    await page.getByRole('button', { name: 'Next', exact: true }).click();
  }
  await expect(page.getByText(/Figure 1.1\(a\)/i).first()).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-05-figure-1-1.png`),
    fullPage: false,
  });

  await page.goto('/#/lesson/ch1-1-1-2');
  for (let i = 0; i < 7; i++) {
    await page.getByRole('button', { name: 'Next', exact: true }).click();
  }
  await expect(page.getByText(/Example 1.1 — Step 2/i)).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-06-lesson-1-1-2-ex1-1.png`),
    fullPage: false,
  });

  // 5. Command Palette (Ctrl+K) -> Formula Atlas
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: 'Universal Search' })).toBeVisible();
  await page.getByPlaceholder(/Search subsections/i).fill('Quantisation');
  await expect(page.getByText(/Quantisation of Electric Charge/i).first()).toBeVisible();
  await page.keyboard.press('Escape');

  // 6. Notebook, Unit Atlas, Problem Lab, Overview
  await page.goto('/#/notebook');
  await expect(page.getByText(/Remember: normal force is atomic EM repulsion/i)).toBeVisible();

  await page.goto('/#/formulas');
  await expect(page.getByText(/Quantisation of Electric Charge/i)).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-07-formula-atlas.png`),
    fullPage: false,
  });

  await page.goto('/#/overview');
  await expect(page.getByText(/Local Misconception Journal/i)).toBeVisible();
  await expect(page.getByText('misc-normal-is-antigravity')).toBeVisible();
  await expect(page.getByText(/Chapter Completion Tracking/i)).toBeVisible();
  await expect(page.getByText('Electrostatics', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Current Electricity', { exact: true }).first()).toBeVisible();

  // 7. Chapter 1 Van de Graaff (1.9.4) & Chapter 2 Carbon Resistor Interactive Decoder (2.2.3)
  await page.goto('/#/lesson/ch1-1-9-4');
  await expect(page.getByRole('heading', { name: 'Van de Graaff Generator' })).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-08-ch1-vdg.png`),
    fullPage: false,
  });

  await page.goto('/#/lesson/ch2-2-2-3');
  await expect(page.getByRole('heading', { name: 'Colour Code for Carbon Resistors' })).toBeVisible();
  await expect(page.getByText('R = 56 × 10^3 Ω = 56 kΩ ±5%')).toBeVisible();
  await page.getByRole('button', { name: /MCQ 4 \(47 kΩ/i }).click();
  await expect(page.getByText('R = 47 × 10^3 Ω = 47 kΩ ±10%')).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-09-ch2-resistor-code.png`),
    fullPage: false,
  });

  // 8. Problem Lab (52 worked examples), Derivations, and Book-Back Examination
  await page.goto('/#/problems');
  await expect(page.getByText(/Example 2\.15/i)).toBeVisible();

  await page.goto('/#/derivations');
  await expect(page.getByText(/Condition for Balance in Wheatstone/i)).toBeVisible();

  await page.goto('/#/examination');
  await expect(page.getByRole('button', { name: /Unit 2 — Current Electricity/i })).toBeVisible();
  await page.getByRole('button', { name: /Unit 2 — Current Electricity/i }).click();
  await expect(page.getByText(/\[Book-Back Q1\]/i).first()).toBeVisible();
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${testInfo.project.name}-10-exam-ch2.png`),
    fullPage: false,
  });

  // 9. Test Topbar Fullscreen Toggle (desktop/tablet responsive immersive mode)
  await page.keyboard.press('F11');
  await page.waitForTimeout(150);
  await page.keyboard.press('F11');

  expect(errors).toEqual([]);
});
