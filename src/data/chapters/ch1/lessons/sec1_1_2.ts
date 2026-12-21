import type { Lesson } from '../../../../types/curriculum';

export const LESSON_1_1_2: Lesson = {
  id: 'ch1-1-1-2',
  sectionId: 'ch1-1-1-2',
  chapterId: 'ch1',
  sectionNumber: '1.1.2',
  title: 'Basic Properties of Charges',
  type: 'numerical',
  usesVisualStage: true,
  purpose:
    'Master the three fundamental properties of electric charge—intrinsic nature (SI unit coulomb), conservation of total charge, and quantisation (q = ne)—and solve Textbook Example 1.1 from first principles.',
  prerequisites: [
    {
      id: 'pre-integer',
      title: 'What is an integer?',
      plainExplanation:
        'An integer is a whole number with no fractions or decimals—such as 0, +1, −1, +2, −2, and so on. You can have 3 electrons or 4 electrons, never 3.5 electrons.',
      formalTerm: 'Integer n ∈ {0, ±1, ±2, ±3, ...}',
    },
    {
      id: 'pre-sci-notation',
      title: 'Powers of 10 (Scientific Notation)',
      plainExplanation:
        '10⁻¹⁹ is a shortcut for dividing by 10 nineteen times (a tiny number: 0.0000000000000000001). Dividing by 10⁻¹⁹ is the same as multiplying by 10⁺¹⁹.',
      formalTerm: '1 / 10⁻¹⁹ = 10¹⁹',
    },
  ],
  learningOutcomes: [
    'Identify electric charge as an intrinsic property of particles with SI unit coulomb (C).',
    'State and apply the law of conservation of electric charge (Δq_net = 0).',
    'State quantisation of electric charge (q = ne), cite Millikan’s value e = 1.6 × 10⁻¹⁹ C, and explain why macroscopic charges appear continuous.',
    'Solve Textbook Example 1.1 step by step with unit verification.',
  ],
  assumptions: [
    'Free observable charges in electrostatics occur only in integer multiples of e = 1.6 × 10⁻¹⁹ C.',
  ],
  sourceRefs: [
    {
      printedPage: 3,
      printedPageEnd: 4,
      pdfPage: 11,
      pdfPageEnd: 12,
      heading: '1.1.2 Basic properties of charges & Example 1.1',
      exampleNumbers: ['1.1'],
    },
  ],
  steps: [
    {
      id: 'ch1-1-1-2-s1',
      role: 'purpose',
      title: '(i) Electric Charge as a Fundamental Property',
      plainLanguageFirst:
        'Just as every proton or electron naturally carries mass, it also naturally carries electric charge—not as something painted onto it, but as part of what the particle is.',
      explanation:
        'Atoms consist of protons, neutrons, and electrons. Like mass, electric charge is an intrinsic and fundamental property of particles, revealed through 19th- and 20th-century experiments. The SI unit of electric charge is the coulomb (symbol C).',
      examEssential: 'Electric charge is an intrinsic fundamental property of particles; its SI unit is coulomb (C).',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'conservation-before-after',
      altText: 'Comparison showing conservation of electric charge during transfer between glass and silk.',
    },
    {
      id: 'ch1-1-1-2-s2',
      role: 'theory',
      title: '(ii) Conservation of Electric Charges',
      plainLanguageFirst:
        'Suppose you move 3 coins from your left pocket to your right pocket. The total number of coins you own has not changed by a single coin!',
      explanation:
        'Benjamin Franklin reasoned that before rubbing, both glass rod and silk cloth are neutral. Rubbing only transfers negative charge from glass to silk—leaving glass positive and silk equally negative. More generally: the total electric charge in the universe is constant, and charge can neither be created nor be destroyed. In any physical process, the net change in charge is always zero.',
      examEssential: 'Total electric charge in the universe is constant; charge can neither be created nor be destroyed (net change = 0).',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'conservation-before-after',
      labels: ['Before: total = 0', 'After: (+3e) + (−3e) = 0'],
      altText: 'Closed balance diagram: 0 net charge before rubbing equals (+3e) + (−3e) = 0 after rubbing.',
    },
    {
      id: 'ch1-1-1-2-s3',
      role: 'check',
      title: 'Concept Check: Conservation During Rubbing',
      explanation: 'Verify conservation of charge in a glass-and-silk rubbing process.',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'conservation-before-after',
      altText: 'Glass and silk conservation diagram.',
      checkId: 'ch1-q-1-1-2-conservation',
    },
    {
      id: 'ch1-1-1-2-s4',
      role: 'math',
      title: '(iii) Quantisation of Charge (Equation 1.1)',
      plainLanguageFirst:
        'Think of electric charge as coming in identical standard packets of size e—you can add or remove 1 packet, 2 packets, or 100 packets, never half a packet.',
      explanation:
        'Experiments show an electron carries charge −e and a proton carries +e, where e is the fundamental unit of charge. Robert Millikan measured e = 1.6 × 10⁻¹⁹ C. Therefore any observable charge q on an object is an integral multiple of e: q = ne, where n is any integer (0, ±1, ±2, ±3, ...).',
      mathLatex: 'q = n e \\quad (n = 0, \\pm 1, \\pm 2, \\pm 3, \\dots), \\qquad e = 1.6 \\times 10^{-19}\\text{ C}',
      symbolIntroductions: [
        { symbol: 'q', meaning: 'Net electric charge on the object', unit: 'C (coulomb)' },
        { symbol: 'n', meaning: 'Integer count of excess (+) or deficit (−) elementary charges', unit: 'dimensionless integer' },
        { symbol: 'e', meaning: 'Fundamental unit of charge (Millikan’s value)', unit: '1.6 × 10⁻¹⁹ C' },
      ],
      prerequisiteRefs: ['pre-integer'],
      examEssential: 'Equation (1.1): q = ne, where n = 0, ±1, ±2, ... and e = 1.6 × 10⁻¹⁹ C (Millikan).',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'quantisation-ladder',
      labels: ['Allowed rungs (n ∈ Z)', 'Forbidden gap (1.5e)'],
      altText: 'Discrete energy-like rung ladder showing allowed integer multiples of e and forbidden fractional charge 1.5e.',
    },
    {
      id: 'ch1-1-1-2-s5',
      role: 'check',
      title: 'Concept Check: Allowed vs Impossible Charges',
      explanation: 'Test whether a given charge value obeys q = ne.',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'quantisation-ladder',
      altText: 'Quantisation ladder showing allowed integer steps of e.',
      checkId: 'ch1-q-1-1-2-quantisation',
    },
    {
      id: 'ch1-1-1-2-s6',
      role: 'why',
      title: 'Why Macroscopic Charge Looks Continuous',
      plainLanguageFirst:
        'If charge really comes in steps, why don’t we notice jumps when charging a glass rod?',
      explanation:
        'When a glass rod is rubbed with silk cloth, typically around 10¹⁰ charges are transferred. Compared to 10¹⁰, a single step of 1 electron is one part in ten billion—far too tiny to notice macroscopically, so charge is treated as continuous on large scales while quantisation is vital at the microscopic scale.',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'micro-vs-macro',
      labels: ['Microscopic (few e)', 'Macroscopic (~10¹⁰ e)'],
      altText: 'Side-by-side comparison of discrete microscopic charge steps versus smooth macroscopic scale at 10^10 charges.',
    },
    {
      id: 'ch1-1-1-2-s7',
      role: 'check',
      title: 'Example 1.1 — Step 1: Decode & Select Formula',
      plainLanguageFirst:
        'Textbook Example 1.1 asks: "Calculate the number of electrons in one coulomb of negative charge." Given |q| = 1 C and e = 1.6 × 10⁻¹⁹ C; unknown is n.',
      explanation:
        'First choose the exact formula that connects total charge q, elementary charge e, and electron count n.',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'example-1-1-visual',
      altText: 'Example 1.1 problem setup showing q = 1 C and e = 1.6 × 10^-19 C.',
      checkId: 'ch1-q-1-1-2-ex1-1-formula',
    },
    {
      id: 'ch1-1-1-2-s8',
      role: 'math',
      title: 'Example 1.1 — Step 2: Exact Calculation & Physical Meaning',
      plainLanguageFirst:
        'Notice why the exponent flips from −19 to +18: dividing by a tiny number produces a huge count!',
      explanation:
        'Substitute |q| = 1 C and e = 1.6 × 10⁻¹⁹ C into n = |q|/e. Why is this valid? Because both numerator and denominator are in coulombs (C), the unit cancels cleanly leaving a pure dimensionless number: 1 / 1.6 = 0.625, and 1 / 10⁻¹⁹ = 10¹⁹, so 0.625 × 10¹⁹ = 6.25 × 10¹⁸ electrons. (Using signed quantities q = −1 C and electron charge q_e = −1.6 × 10⁻¹⁹ C gives the same positive count n = 6.25 × 10¹⁸). Reasonableness: 1 C is an enormous number of electrons, explaining why everyday electrostatics uses μC or nC.',
      mathLatex:
        '\\begin{aligned} n &= \\frac{|q|}{e} = \\frac{1\\text{ C}}{1.6 \\times 10^{-19}\\text{ C}} \\\\[4pt] &= 0.625 \\times 10^{19} = 6.25 \\times 10^{18}\\text{ electrons} \\end{aligned}',
      prerequisiteRefs: ['pre-sci-notation'],
      examEssential: '1 C of charge corresponds to 6.25 × 10¹⁸ electrons (Textbook Example 1.1).',
      sceneId: 'scene-ch1-1-1-2',
      sceneStateId: 'example-1-1-visual',
      labels: ['q = 1 C', 'e = 1.6 × 10⁻¹⁹ C', 'n = 6.25 × 10¹⁸'],
      altText: 'Completed Example 1.1 calculation showing 1 C divided by 1.6 × 10^-19 C equals 6.25 × 10^18 electrons.',
    },
  ],
  formulaIds: ['ch1-f-quantisation'],
  derivationIds: [],
  quizIds: ['ch1-q-1-1-2-conservation', 'ch1-q-1-1-2-quantisation', 'ch1-q-1-1-2-ex1-1-formula'],
  textbookExcerpts: [
    {
      id: 'tb-1-1-2-a',
      heading: '1.1.2 (i) Electric charge & (ii) Conservation of charges',
      printedPage: 3,
      pdfPage: 11,
      verbatimExcerpt:
        '(i) Electric charge\nMost objects in the universe are made up of atoms, which in turn are made up of protons, neutrons and electrons. These particles have mass, an inherent property of particles. Similarly, the electric charge is another intrinsic and fundamental property of particles. The nature of charges is understood through various experiments performed in the 19th and 20th century. The SI unit of charge is coulomb.\n\n(ii) Conservation of charges\nBenjamin Franklin argued that when one object is rubbed with another object, charges get transferred from one to the other. Before rubbing, both objects are electrically neutral and rubbing simply transfers the charges from one object to the other. (For example, when a glass rod is rubbed against silk cloth, some negative charge are transferred from glass to silk. As a result, the glass rod is positively charged and silk cloth becomes negatively charged).\nFrom these observations, he concluded that charges are neither created nor destroyed but can only be transferred from one object to other. This is called conservation of total charges and is one of the fundamental conservation laws in physics. It is stated more generally in the following way.\nThe total electric charge in the universe is constant and charge can neither be created nor be destroyed. In any physical process, the net change in charge will always be zero.',
      keyPhrases: [
        'SI unit of charge is coulomb',
        'total electric charge in the universe is constant',
        'neither be created nor be destroyed',
        'net change in charge will always be zero',
      ],
    },
    {
      id: 'tb-1-1-2-b',
      heading: '1.1.2 (iii) Quantisation of charges & Example 1.1',
      printedPage: 4,
      pdfPage: 12,
      verbatimExcerpt:
        '(iii) Quantisation of charges\nWhat is the smallest amount of charge that can be found in nature? Experiments show that the charge on an electron is −e and the charge on the proton is +e. Here, e denotes the fundamental unit of charge. The charge q on any object is equal to an integral multiple of this fundamental unit of charge e.\nq = ne    (1.1)\nHere n is any integer (0, ±1, ±2, ±3, ±4………..). This is called quantisation of electric charge.\nRobert Millikan in his famous experiment found that the value of e = 1.6 × 10⁻¹⁹ C. The charge of an electron is −1.6 × 10⁻¹⁹ C and the charge of the proton is +1.6 × 10⁻¹⁹ C.\nWhen a glass rod is rubbed with silk cloth, the number of charges transferred is usually very large, typically of the order of 10¹⁰. So the charge quantisation is not appreciable at the macroscopic level. Hence the charges are treated to be continuous (not discrete). But at the microscopic level, quantisation of charge plays a vital role.\n\nEXAMPLE 1.1\nCalculate the number of electrons in one coulomb of negative charge.\nSolution\nAccording to the quantisation of charge, q = ne\nHere q = 1C. So the number of electrons in 1 coulomb of charge is\nn = q / e = (1 C) / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons',
      keyPhrases: [
        'q = ne',
        'e = 1.6 × 10⁻¹⁹ C',
        'quantisation of electric charge',
        '6.25 × 10¹⁸ electrons',
      ],
      suggestedExamGuide: {
        label: 'Suggested exam-writing guide (authored study aid, not an official marking scheme)',
        points: [
          'For "State conservation of charge": quote the full statement—total electric charge in the universe is constant; charge can neither be created nor destroyed; net change in any physical process is zero.',
          'For "What is quantisation of charge?": write q = ne, define n as any integer (0, ±1, ±2, ...), and write e = 1.6 × 10⁻¹⁹ C.',
          'For numericals like Example 1.1: always write Formula (q = ne), Substitution with units, and Final Answer with unit ("electrons").',
        ],
      },
    },
  ],
  misconceptionIds: [
    'misc-rubbing-creates-charge',
    'misc-cloth-stays-neutral',
    'misc-quantisation-arithmetic',
    'misc-quantisation-negative-invalid',
    'misc-zero-charge-not-allowed',
    'misc-algebra-rearrangement-multiply',
    'misc-inverted-ratio',
  ],
  validationStatus: 'source_checked_ai_reasoned_pending_human_review',
  validationNotes:
    'Verified against supplied PDF pages 11–12 (printed pp. 3–4), Eq. (1.1), and Example 1.1. Pending independent human physics review.',
};
