import type { Question } from '../../../types/curriculum';

export const CH1_QUESTIONS_BATCH6_9: Question[] = [
  {
    id: 'ch1-q-1-7-conductor-vs-dielectric',
    lessonId: 'ch1-1-7-5',
    sectionNumber: '1.7.5',
    stem: 'How does the net electric field inside a dielectric slab placed in an external field E_ext compare with the net electric field inside a metal conductor in electrostatic equilibrium?',
    options: [
      {
        label: 'Inside a conductor net E = 0; inside a dielectric net E is reduced (E_ext / ε_r) and points parallel to E_ext, NOT zero',
        explanation:
          'Correct. Conductors have free electrons that completely cancel E_ext; dielectrics have only bound charges creating a weaker opposing E_int.',
      },
      {
        label: 'Both conductors and dielectrics have E = 0 everywhere inside',
        explanation:
          'Incorrect. Only conductors achieve zero internal field in electrostatic equilibrium; dielectrics have nonzero reduced internal field.',
        misconceptionId: 'misc-dielectric-zero-field',
      },
      {
        label: 'Inside a dielectric the net field becomes stronger than E_ext',
        explanation:
          'Incorrect. Induced bound charges oppose E_ext, always reducing the net internal field.',
        misconceptionId: 'misc-dielectric-amplifies-field',
      },
    ],
    correctIndex: 0,
    hint: 'Compare Figure 1.42 (free electrons in conductor) with Figure 1.50 (bound charges in dielectric).',
    misconceptionTags: ['misc-dielectric-zero-field', 'misc-dielectric-amplifies-field'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 46, printedPageEnd: 53, pdfPage: 54, pdfPageEnd: 61, heading: '1.7.1 & 1.7.5' },
  },
  {
    id: 'ch1-q-1-8-dielectric-battery',
    lessonId: 'ch1-1-8-4',
    sectionNumber: '1.8.4',
    stem: 'A parallel-plate capacitor is charged to voltage V₀, then the battery is DISCONNECTED. Next, a dielectric slab (ε_r > 1) is inserted to fill the gap. What happens to Q, V, C, and stored energy U?',
    options: [
      {
        label: 'Q stays constant; C increases by ε_r; both V and U decrease by factor ε_r',
        explanation:
          'Correct (Table 1.2 row 1). With battery disconnected, charge Q₀ is trapped; dielectric lowers E and V = V₀/ε_r, raises C = ε_r C₀, and lowers U = Q₀²/(2ε_r C₀) = U₀/ε_r.',
      },
      {
        label: 'V stays constant and U increases by factor ε_r',
        explanation:
          'Incorrect. V stays constant only when the battery remains CONNECTED.',
        misconceptionId: 'misc-cap-disconnected-vs-connected',
      },
      {
        label: 'Q, V, C, and U all increase by factor ε_r',
        explanation:
          'Incorrect. Isolated plates cannot gain extra charge when no battery is connected.',
        misconceptionId: 'misc-cap-disconnected-vs-connected',
      },
    ],
    correctIndex: 0,
    hint: 'Ask first: with the battery disconnected, can charge flow onto or off the plates?',
    misconceptionTags: ['misc-cap-disconnected-vs-connected'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 57, printedPageEnd: 60, pdfPage: 65, pdfPageEnd: 68, heading: '1.8.4 & Table 1.2' },
  },
  {
    id: 'ch1-q-1-8-bb-12',
    lessonId: 'ch1-1-8-1',
    sectionNumber: '1.8.1',
    stem: 'Book-back Evaluation I.12 (p. 72): If the voltage applied on a capacitor is increased from V to 2V, choose the correct conclusion.',
    options: [
      {
        label: 'Q remains the same, C is doubled',
        explanation: 'Incorrect. Capacitance C depends on geometry/dielectric, not applied voltage V; Q = CV doubles when V doubles.',
        misconceptionId: 'misc-cap-depends-on-voltage',
      },
      {
        label: 'Q is doubled, C doubled',
        explanation: 'Incorrect. C stays constant because plate area, separation, and dielectric did not change.',
        misconceptionId: 'misc-cap-depends-on-voltage',
      },
      {
        label: 'C remains same, Q doubled',
        explanation: 'Correct (Book answer: 12 c). C = ε₀A/d is independent of V, while Q = CV doubles from CV to 2CV.',
      },
      {
        label: 'Both Q and C remain same',
        explanation: 'Incorrect. Charge Q stored on the plates is directly proportional to V.',
        misconceptionId: 'misc-cap-charge-constant-with-v',
      },
    ],
    correctIndex: 2,
    hint: 'Check C = ε₀A/d (does V appear?) and Q = CV.',
    misconceptionTags: ['misc-cap-depends-on-voltage', 'misc-cap-charge-constant-with-v'],
    provenance: 'textbook_book_back',
    modelOrOfficial: 'confirmed_book_item',
    confirmedMarks: 1,
    sourceRef: { printedPage: 72, pdfPage: 80, heading: 'Evaluation I MCQ #12' },
  },
  {
    id: 'ch1-q-1-9-connected-spheres',
    lessonId: 'ch1-1-9-1',
    sectionNumber: '1.9.1',
    stem: 'Two unequal conducting spheres of radii r₁ and r₂ (r₁ > r₂) are connected by a thin conducting wire and given total positive charge. Which sphere has higher surface charge density σ, and which holds more total charge q?',
    options: [
      {
        label: 'Smaller sphere (r₂) has higher surface charge density σ; larger sphere (r₁) holds more total charge q',
        explanation:
          'Correct. Equal potential gives q₁/r₁ = q₂/r₂ (so larger r₁ holds larger q) and σ₁r₁ = σ₂r₂ (so smaller r₂ has larger σ = constant/r).',
      },
      {
        label: 'Both spheres have equal charge q and equal surface charge density σ',
        explanation:
          'Incorrect. Equilibrium equalizes electrostatic potential V = kq/r, NOT charge q or charge density σ.',
        misconceptionId: 'misc-connected-conductors-equal-charge',
      },
      {
        label: 'Larger sphere has higher surface charge density σ because it has larger area',
        explanation:
          'Incorrect. Since q ∝ r and area ∝ r², σ = q/(4πr²) ∝ 1/r, which is larger on the smaller sphere.',
        misconceptionId: 'misc-sigma-increases-with-r',
      },
    ],
    correctIndex: 0,
    hint: 'Equate V₁ = V₂: kq₁/r₁ = kq₂/r₂, and substitute q = 4πr²σ.',
    misconceptionTags: ['misc-connected-conductors-equal-charge', 'misc-sigma-increases-with-r'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 63, printedPageEnd: 64, pdfPage: 71, pdfPageEnd: 72, heading: '1.9.1 & Example 1.23' },
  },
  {
    id: 'ch1-q-1-9-vdg',
    lessonId: 'ch1-1-9-4',
    sectionNumber: '1.9.4',
    stem: 'What are the two fundamental electrostatic principles on which the Van de Graaff generator works, and why is it sometimes enclosed in a high-pressure gas-filled steel chamber?',
    options: [
      {
        label: 'Electrostatic induction and action at points (corona discharge); high-pressure gas prevents charge leakage by air ionization',
        explanation:
          'Correct. Comb D sprays charge via action at points, comb E induces charge onto the outer dome, and high-pressure gas raises breakdown strength to limit leakage beyond ~10⁷ V.',
      },
      {
        label: 'Electromagnetic induction and Lorentz magnetic force; steel chamber blocks Earth’s gravity',
        explanation:
          'Incorrect. Van de Graaff is an electrostatic machine (no changing magnetic flux); steel chamber prevents air breakdown leakage.',
        misconceptionId: 'misc-vdg-uses-emi',
      },
    ],
    correctIndex: 0,
    hint: 'Check the first paragraph and final paragraph of Section 1.9.4 (printed pp. 66–67).',
    misconceptionTags: ['misc-vdg-uses-emi'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 66, printedPageEnd: 67, pdfPage: 74, pdfPageEnd: 75, heading: '1.9.4 Van de Graaff Generator' },
  },
];
