import type { FormulaEntry } from '../../../types/curriculum';

export const CH1_FORMULAS: FormulaEntry[] = [
  {
    id: 'ch1-f-quantisation',
    chapterId: 'ch1',
    sectionNumber: '1.1.2',
    name: 'Quantisation of Electric Charge',
    latex: 'q = n e',
    variables: [
      { symbol: 'q', meaning: 'Total net electric charge on an object', unit: 'C (coulomb)' },
      { symbol: 'n', meaning: 'Integer count of excess or deficit elementary charges (0, ±1, ±2, ...)', unit: 'dimensionless' },
      { symbol: 'e', meaning: 'Fundamental unit of electric charge (1.6 × 10⁻¹⁹ C)', unit: 'C (coulomb)' },
    ],
    siUnit: 'coulomb (C)',
    baseSiUnit: 'A · s',
    dimensionalFormula: '[M⁰ L⁰ T¹ A¹]',
    conditions: [
      'Valid for any isolated or transferred net charge on observable matter.',
      'n must strictly be an integer (positive for deficit of electrons, negative for excess of electrons).',
      'At macroscopic scales (e.g., ~10¹⁰ or more transferred charges), discrete steps are tiny compared to total charge so charge appears continuous.',
    ],
    failureCases: [
      'Never substitute a fractional value for n when solving for allowable net charge on an isolated body.',
      'Do not confuse elementary charge magnitude e (+1.6 × 10⁻¹⁹ C) with the signed electron charge (−e).',
      'Quarks inside hadrons carry fractional charges (±1/3 e, ±2/3 e), but free isolated particles in electrostatics always appear in integer multiples of e.',
    ],
    recognitionCues: [
      'Question asks how many electrons are in a given charge (find n = |q|/e).',
      'Question asks whether a specific charge value (such as 3.2 × 10⁻²⁰ C) can exist on a body (check if q/e is an integer).',
      'Question gives number of transferred electrons and asks for resulting charge q and its sign.',
    ],
    distinctions: [
      'q = ne counts discrete charges; it does NOT give the force between charges (that is Coulomb’s law F = kq₁q₂/r²).',
      'Unlike mass, electric charge is strictly quantised in known units of e and conserved in every process.',
    ],
    relatedFormulaIds: [],
    sourceRef: {
      printedPage: 4,
      pdfPage: 12,
      heading: '1.1.2 (iii) Quantisation of charges — Equation (1.1) & Example 1.1',
      exampleNumbers: ['1.1'],
    },
  },
];
