import type { WorkedExample } from '../../../types/curriculum';

export const CH1_EXAMPLES_BATCH0: WorkedExample[] = [
  {
    id: 'ch1-ex-1-1',
    chapterId: 'ch1',
    sectionNumber: '1.1.2',
    exampleNumber: 'Example 1.1',
    title: 'Number of electrons in one coulomb of negative charge',
    printedPage: 4,
    pdfPage: 12,
    statement: 'Calculate the number of electrons in one coulomb of negative charge.',
    stages: [
      {
        title: '1. Decode the Question & Physical Situation',
        body: 'An isolated object holds a net negative charge of 1 C because it carries an excess of electrons, each carrying fundamental charge magnitude e = 1.6 × 10⁻¹⁹ C.',
      },
      {
        title: '2. Separate Givens and Unknown',
        body: 'Given total charge magnitude |q| = 1 C and elementary charge e = 1.6 × 10⁻¹⁹ C. Unknown: integer number of electrons n.',
      },
      {
        title: '3. Select Governing Law (MCQ)',
        body: 'Choose the algebraic form that isolates the electron count n.',
        checkId: 'ch1-q-1-1-2-ex1-1-formula',
      },
      {
        title: '4. Substitute & Cancel Units',
        body: 'Both |q| and e have SI unit coulomb (C), so C/C cancels cleanly to a pure integer count: 1 / 1.6 = 0.625 and 1 / 10⁻¹⁹ = 10⁺¹⁹.',
        latex:
          '\\begin{aligned} n &= \\frac{|q|}{e} = \\frac{1\\text{ C}}{1.6 \\times 10^{-19}\\text{ C}} \\\\[4pt] &= 0.625 \\times 10^{19} = 6.25 \\times 10^{18}\\text{ electrons} \\end{aligned}',
      },
      {
        title: '5. Reasonableness & Analogous Questions',
        body: '6.25 × 10¹⁸ is enormous, confirming why 1 C is huge in everyday electrostatics and lab problems usually use μC or nC. For 1 μC = 10⁻⁶ C, dividing by 1.6 × 10⁻¹⁹ C gives 6.25 × 10¹² electrons.',
      },
    ],
  },
];
