import type { UnitAtlasEntry } from '../../../types/curriculum';

export const CH1_UNITS: UnitAtlasEntry[] = [
  {
    id: 'ch1-u-charge',
    chapterId: 'ch1',
    sectionNumber: '1.1.2',
    quantity: 'Electric charge',
    symbol: 'q, Q',
    siUnit: 'coulomb (C)',
    baseSiUnit: 'A · s (ampere-second)',
    dimensionalFormula: '[M⁰ L⁰ T¹ A¹]',
    equivalentUnits: ['1 C = 1 A · s', '1 C ≈ 6.25 × 10¹⁸ elementary charges'],
    conversionsAndPrefixes: [
      '1 mC (millicoulomb) = 10⁻³ C',
      '1 μC (microcoulomb) = 10⁻⁶ C',
      '1 nC (nanocoulomb) = 10⁻⁹ C',
      '1 pC (picocoulomb) = 10⁻¹² C',
      'e = 1.6 × 10⁻¹⁹ C (magnitude of electron/proton charge)',
    ],
    reasoningCue:
      'Because 1 C equals 6.25 × 10¹⁸ electrons, 1 C is enormous in everyday electrostatics; practical laboratory and textbook charges are almost always in μC or nC.',
  },
];
