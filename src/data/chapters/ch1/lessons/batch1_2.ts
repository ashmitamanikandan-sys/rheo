import type { Lesson } from '../../../../types/curriculum';

export const CH1_LESSONS_BATCH1_2: Lesson[] = [
  {
    id: 'ch1-1-2',
    sectionId: 'ch1-1-2',
    chapterId: 'ch1',
    sectionNumber: '1.2',
    title: "Coulomb's Law",
    type: 'law',
    usesVisualStage: true,
    purpose:
      'Quantify the exact electrostatic force (magnitude and vector direction) between two stationary point charges in vacuum and in dielectric media, prove Newton’s third law, and compare electrostatic force with gravity.',
    prerequisites: [
      {
        id: 'pre-unit-vector',
        title: 'What is a unit vector (r̂)?',
        plainExplanation:
          'A unit vector has length 1 and points purely to show direction—like a compass needle. Multiplying a force magnitude by r̂₁₂ attaches the direction "from charge 1 toward charge 2" without changing the number size.',
        formalTerm: 'Unit vector r̂₁₂ = r⃗₁₂ / |r⃗₁₂|',
      },
      {
        id: 'pre-inverse-square',
        title: 'Inverse-square law (1/r²)',
        plainExplanation:
          'If two charges move 2 times farther apart, the force does not drop to 1/2—it drops to 1/(2²) = 1/4. At 3 times the distance, it drops to 1/9.',
        formalTerm: 'F ∝ 1/r²',
      },
    ],
    learningOutcomes: [
      'Write Coulomb’s law in vector form (Eq. 1.2) and identify k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻² and ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².',
      'Explain medium dependence using ε and relative permittivity ε_r = ε/ε₀ (Example 1.2).',
      'Prove F₁₂ = −F₂₁ (Newton’s third law) and state point-charge validity conditions.',
      'Compare Coulomb’s law with Newton’s law of gravitation (Example 1.4 & Fig. 1.3).',
    ],
    assumptions: [
      'Charges q₁ and q₂ are stationary point charges (or spheres whose radii are much smaller than separation r).',
    ],
    sourceRefs: [
      {
        printedPage: 4,
        printedPageEnd: 9,
        pdfPage: 12,
        pdfPageEnd: 17,
        heading: "1.2 COULOMB'S LAW",
        figureNumbers: ['1.2', '1.3'],
        exampleNumbers: ['1.2', '1.3', '1.4'],
      },
    ],
    steps: [
      {
        id: 'ch1-1-2-s1',
        role: 'purpose',
        title: 'Measuring How Strongly Charges Push or Pull',
        plainLanguageFirst:
          'Section 1.1 showed that like charges repel and unlike charges attract. In 1786, Charles-Augustin de Coulomb measured exactly how strong that push or pull is.',
        explanation:
          'Coulomb used a torsion balance with small charged spheres to show that the electrostatic force between two stationary point charges grows with the product of their charges and shrinks with the square of their separation.',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'fig1-2-pair',
        altText: 'Figure 1.2 showing two positive point charges q1 and q2 separated by distance r.',
      },
      {
        id: 'ch1-1-2-s2',
        role: 'math',
        title: "Vector Form of Coulomb's Law (Equation 1.2)",
        plainLanguageFirst:
          'Notice how the arrow direction is built right into the formula using r̂₁₂, pointing from q₁ toward q₂.',
        explanation:
          'For two point charges q₁ and q₂ at rest in vacuum separated by r, the force exerted on q₂ by q₁ is F₂₁ = k(q₁q₂/r²)r̂₁₂. In SI units, k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻², where ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻² is the permittivity of free space.',
        mathLatex:
          '\\vec{F}_{21} = k\\frac{q_1 q_2}{r^2}\\hat{r}_{12} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{r}_{12}',
        symbolIntroductions: [
          { symbol: 'F₂₁', meaning: 'Force on charge q₂ exerted by q₁', unit: 'N' },
          { symbol: 'r̂₁₂', meaning: 'Unit vector directed from q₁ to q₂', unit: 'dimensionless' },
          { symbol: 'k', meaning: '1/(4πε₀) = 9 × 10⁹', unit: 'N m² C⁻²' },
          { symbol: 'ε₀', meaning: 'Permittivity of free space = 8.85 × 10⁻¹²', unit: 'C² N⁻¹ m⁻²' },
        ],
        prerequisiteRefs: ['pre-unit-vector', 'pre-inverse-square'],
        examEssential: 'State Eq. (1.2), define r̂₁₂, and memorize k = 9 × 10⁹ N m² C⁻² and ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'fig1-2-pair',
        altText: 'Vector force F21 directed along unit vector r_hat_12.',
        branchIds: ['b-12-simpler-coulomb', 'b-12-math-rhat', 'b-12-math-r2', 'b-12-term-eps0', 'b-12-example-water'],
      },
      {
        id: 'ch1-1-2-s3',
        role: 'check',
        title: 'Concept Check: Inverse-Square Distance Scaling',
        explanation: 'Test how doubling the separation changes the electrostatic force.',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'fig1-2-pair',
        altText: 'Two point charges separated by r.',
        checkId: 'ch1-q-1-2-distance-double',
      },
      {
        id: 'ch1-1-2-s4',
        role: 'theory',
        title: "Newton's Third Law & Point-Charge Validity",
        plainLanguageFirst:
          'Even if one charge is huge and the other is tiny, they still push each other with the exact same strength in opposite directions.',
        explanation:
          'Because r̂₂₁ = −r̂₁₂, swapping 1 and 2 gives F₁₂ = −F₂₁—electrostatic force strictly obeys Newton’s third law. Also, Coulomb’s law applies strictly to point charges, or spheres whose radii are much smaller than the distance between them (as in Coulomb’s torsion balance).',
        mathLatex: '\\vec{F}_{12} = \\frac{1}{4\\pi\\varepsilon}\\frac{q_1 q_2}{r^2}(-\\hat{r}_{12}) = -\\vec{F}_{21}',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'newton-third-pair',
        altText: 'Equal and opposite action-reaction forces F12 and F21.',
      },
      {
        id: 'ch1-1-2-s5',
        role: 'check',
        title: "Concept Check: Action–Reaction for Unequal Charges",
        explanation: 'Check whether a larger charge exerts a stronger force on a smaller charge.',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'newton-third-pair',
        altText: 'Action-reaction force pair.',
        checkId: 'ch1-q-1-2-newton3',
      },
      {
        id: 'ch1-1-2-s6',
        role: 'event',
        title: 'Effect of Medium (ε_r) & Example 1.2 (Water ε_r = 80)',
        plainLanguageFirst:
          'Put those same two charges underwater instead of empty air, and the surrounding water molecules weaken their pull dramatically.',
        explanation:
          'In a medium of permittivity ε, the denominator has ε instead of ε₀. Relative permittivity is ε_r = ε/ε₀ (1 for vacuum/air, >1 for all other media, and 80 for water). In Example 1.2, +2 μC and −3 μC at 1 m attract with 54 mN in vacuum, dropping 80× to 0.675 mN in water—explaining why water dissolves NaCl easily.',
        mathLatex: '\\varepsilon_r = \\frac{\\varepsilon}{\\varepsilon_0}, \\qquad \\vec{F}_{\\text{medium}} = \\frac{\\vec{F}_{\\text{vacuum}}}{\\varepsilon_r}',
        examEssential: 'Relative permittivity ε_r = ε/ε₀ reduces force in a medium by factor ε_r (for water ε_r = 80).',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'unlike-and-medium',
        altText: 'Comparison of 54 mN attraction in vacuum versus 0.675 mN in water.',
      },
      {
        id: 'ch1-1-2-s7',
        role: 'check',
        title: 'Concept Check: Medium Dependence vs Gravity',
        explanation: 'Check how medium permittivity affects Coulomb force.',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'unlike-and-medium',
        altText: 'Vacuum vs water Coulomb force.',
        checkId: 'ch1-q-1-2-medium',
      },
      {
        id: 'ch1-1-2-s8',
        role: 'summary',
        title: 'Comparison with Gravitation & Examples 1.3–1.4',
        plainLanguageFirst:
          'Both Coulomb’s law and gravity look like 1/r², yet electric forces crush gravity by ~10³⁹ times at the atomic scale!',
        explanation:
          'Three key differences from gravitation: (1) Gravity is always attractive; Coulomb force can attract or repel. (2) k = 9 × 10⁹ ≫ G = 6.67 × 10⁻¹¹, so for small bodies F_e ≫ F_G (in Example 1.4, inside hydrogen F_e/F_G = 2.41 × 10³⁹, and in Fig. 1.3 a charged comb lifts paper against Earth’s gravity). (3) Gravity is medium-independent, while Coulomb force depends on the medium. Also review Example 1.3 (pendulum equilibrium tanθ = F_e/mg → q = 80.1 nC) in Problem Lab.',
        sceneId: 'scene-ch1-1-2',
        sceneStateId: 'ex1-3-pendulum',
        altText: 'Example 1.3 two charged spheres in static equilibrium.',
      },
    ],
    formulaIds: ['ch1-f-coulomb'],
    derivationIds: ['ch1-drv-coulomb-newton3', 'ch1-drv-ex1-3-equilibrium'],
    quizIds: ['ch1-q-1-2-distance-double', 'ch1-q-1-2-newton3', 'ch1-q-1-2-medium'],
    textbookExcerpts: [
      {
        id: 'tb-1-2-a',
        heading: "1.2 Coulomb's Law & Important Aspects (i)–(viii)",
        printedPage: 4,
        pdfPage: 12,
        verbatimExcerpt:
          'In the year 1786, Coulomb deduced the expression for the force between two stationary point charges in vacuum or free space. Consider two point charges q₁ and q₂ at rest in vacuum, and separated by a distance of r as shown in Figure 1.2. According to Coulomb, the force on the point charge q₂ exerted by another point charge q₁ is\nF₂₁ = k (q₁q₂ / r²) r̂₁₂    (1.2)\nwhere r̂₁₂ is the unit vector directed from charge q₁ to charge q₂ and k is the proportionality constant.\n\nImportant aspects:\n• In SI units, k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻²; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².\n• Force between two 1 C charges 1 m apart is 9 × 10⁹ N (~weight of one million ton), so day-to-day charges are μC or nC.\n• Relative permittivity ε_r = ε/ε₀ (vacuum/air = 1, all other media > 1).\n• Differs from gravitation: attractive or repulsive, k ≫ G, medium-dependent.\n• Obeys Newton’s third law: F₁₂ = −F₂₁.\n• Valid for point charges (or spheres much smaller than separation).',
        keyPhrases: ['k = 1/(4πε₀)', 'ε_r = ε/ε₀', 'F₁₂ = −F₂₁', 'point charges'],
        suggestedExamGuide: {
          label: 'Suggested exam-writing guide (authored study aid, not an official marking scheme)',
          points: [
            'For 3-mark differences between Coulomb force and Gravitational force, give all three textbook points: (1) attractive/repulsive vs always attractive, (2) k ≫ G so much stronger, (3) medium-dependent vs medium-independent.',
            'Always state what r̂₁₂ means (unit vector from q₁ to q₂) when writing vector Coulomb law.',
          ],
        },
      },
    ],
    misconceptionIds: [
      'misc-coulomb-linear-r',
      'misc-coulomb-direct-r2',
      'misc-coulomb-distance-independent',
      'misc-bigger-charge-exerts-bigger-force',
      'misc-coulomb-medium-independent',
      'misc-permittivity-numerator',
    ],
    entryModes: {
      scratchStartStepId: 'ch1-1-2-s1',
      normalStartStepId: 'ch1-1-2-s2',
      scratchSummary: 'Starts from 1786 torsion balance intuition, unit vector r̂, and 1/r² scaling foundations.',
      normalSummary: 'Begins straight at Coulomb’s vector law Eq. (1.2) and proceeds through medium ε_r & gravitation comparison.',
    },
    extraPoints: [
      '1 C is an enormous everyday charge: two +1 C charges placed 1 m apart repel with 9 × 10⁹ N (~weight of a million tonnes!).',
      'Water’s huge relative permittivity ε_r = 80 lowers electrostatic attraction between Na⁺ and Cl⁻ ions by 80×, explaining why table salt dissolves readily in water.',
    ],
    branches: {
      'b-12-simpler-coulomb': {
        id: 'b-12-simpler-coulomb',
        kind: 'simpler',
        triggerLabel: 'Simpler: why q₁q₂ / r²?',
        title: 'Two Intuitive Rules Inside Coulomb’s Formula',
        explanation:
          'Bigger charges pull/push harder in proportion to q₁ × q₂, and moving farther apart weakens the push like light spreading over the surface of a sphere (area 4πr²), giving 1/r².',
        subBranchIds: ['b-12-math-r2'],
      },
      'b-12-math-rhat': {
        id: 'b-12-math-rhat',
        kind: 'math',
        triggerLabel: 'Math help: What is r̂₁₂?',
        title: 'Unit Vector r̂₁₂ Sets Direction Without Changing Size',
        explanation:
          'Take displacement vector r⃗₁₂ pointing from q₁ to q₂ and divide by its length r: |r̂₁₂| = 1. If q₁q₂ > 0 (like signs), F⃗₂₁ points along +r̂₁₂ (repulsion away from q₁). If q₁q₂ < 0 (unlike signs), the minus sign reverses F⃗₂₁ toward q₁ (attraction)!',
        mathLatex: '\\hat{r}_{12} = \\frac{\\vec{r}_{12}}{|\\vec{r}_{12}|}, \\qquad |\\hat{r}_{12}| = 1',
      },
      'b-12-math-r2': {
        id: 'b-12-math-r2',
        kind: 'math',
        triggerLabel: 'Math help: Distance doubling (1/r²)',
        title: 'Calculator-Free Inverse-Square Scaling',
        explanation:
          'If r becomes 2r, denominator becomes (2r)² = 4r², so F_new = F/4. If r is halved (r/2), denominator becomes (1/2)² r² = r²/4, so F multiplies by 4!',
        mathLatex: '\\frac{F_{\\text{new}}}{F_{\\text{old}}} = \\left(\\frac{r_{\\text{old}}}{r_{\\text{new}}}\\right)^2',
      },
      'b-12-term-eps0': {
        id: 'b-12-term-eps0',
        kind: 'term',
        triggerLabel: 'Unfamiliar term: Permittivity ε₀',
        title: 'Meaning of Permittivity ε₀ and Medium Permittivity ε',
        explanation:
          'ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻² measures how easily free space supports electric field lines. A material medium polarizes internally and opposes the field, increasing ε = ε₀ ε_r and weakening net force between immersed charges.',
        subBranchIds: ['b-12-example-water'],
      },
      'b-12-example-water': {
        id: 'b-12-example-water',
        kind: 'example',
        triggerLabel: 'Another example: Salt (NaCl) in water',
        title: 'Real-World Medium Effect (Example 1.2)',
        explanation:
          'In air (ε_r ≈ 1), +2 μC and −3 μC at 1 m attract with 54 mN. Immersed in water (ε_r = 80), attraction drops to 54 / 80 = 0.675 mN. The exact same 80× screening lets water break Na⁺Cl⁻ ionic bonds!',
        mathLatex: 'F_{\\text{water}} = \\frac{54\\text{ mN}}{80} = 0.675\\text{ mN}',
      },
    },
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF pp. 12–17 (printed pp. 4–9, Figs. 1.2–1.3, Examples 1.2–1.4). Pending independent human review.',
  },
  {
    id: 'ch1-1-2-1',
    sectionId: 'ch1-1-2-1',
    chapterId: 'ch1',
    sectionNumber: '1.2.1',
    title: 'Superposition Principle',
    type: 'law',
    usesVisualStage: true,
    purpose:
      'Find the net electrostatic force on one charge when multiple charges are present simultaneously by summing pairwise Coulomb vectors.',
    prerequisites: [
      {
        id: 'pre-vector-sum',
        title: 'Adding Vectors by Components (î, ĵ)',
        plainExplanation:
          'Forces pushing in different directions cannot just be added as plain numbers. Split each force into horizontal (x, along î) and vertical (y, along ĵ) parts, add x-parts together and y-parts together separately.',
        formalTerm: 'Vector resolution F⃗ = F_x î + F_y ĵ',
      },
    ],
    learningOutcomes: [
      'State the superposition principle for electrostatic forces (Eq. 1.3).',
      'Explain why Coulomb’s law and superposition are independent fundamental principles.',
      'Resolve symmetric multi-charge forces into components (Example 1.5).',
    ],
    assumptions: ['All charges are stationary point charges; pairwise force F₁ᵢ is unaffected by other nearby charges.'],
    sourceRefs: [{ printedPage: 9, printedPageEnd: 11, pdfPage: 17, pdfPageEnd: 19, heading: '1.2.1 Superposition principle', exampleNumbers: ['1.5'] }],
    steps: [
      {
        id: 'ch1-1-2-1-s1',
        role: 'purpose',
        title: 'When More Than Two Charges Interact',
        plainLanguageFirst:
          'Coulomb’s law handles two charges at a time. What if 4 or 10 charges are all pushing on charge q₁ at once?',
        explanation:
          'According to the superposition principle, the total force on a given charge equals the vector sum of the individual forces exerted on it by every other charge—and the pairwise force between any two charges is completely unaffected by the presence of other charges.',
        prerequisiteRefs: ['pre-vector-sum'],
        sceneId: 'scene-ch1-1-2-1',
        sceneStateId: 'circle-setup',
        altText: 'Example 1.5: four equal charges on a 1 m circle.',
      },
      {
        id: 'ch1-1-2-1-s2',
        role: 'math',
        title: 'Superposition Equation (1.3) & Example 1.5 Symmetry',
        plainLanguageFirst:
          'In Example 1.5, two side charges push upward-right and downward-right symmetrically—so their vertical pushes cancel out completely!',
        explanation:
          'Summing pairwise forces gives F₁ᵗᵒᵗ = k Σ (q₁qᵢ/rᵢ₁²) r̂ᵢ₁. In Example 1.5 (four +1 μC charges on a 1 m circle), r₂₁ = r₄₁ = √2 m gives F₁₂ = F₁₄ = 4.5 mN at ±45°, and r₃₁ = 2 m gives F₁₃ = 2.25 mN along +î. Vertical sin45° terms cancel, leaving F₁ᵗᵒᵗ = 8.61 × 10⁻³ î N.',
        mathLatex:
          '\\vec{F}_1^{\\text{tot}} = k\\left\\{\\frac{q_1 q_2}{r_{21}^2}\\hat{r}_{21} + \\frac{q_1 q_3}{r_{31}^2}\\hat{r}_{31} + \\dots + \\frac{q_1 q_n}{r_{n1}^2}\\hat{r}_{n1}\\right\\}',
        examEssential: 'State both: (1) net force = vector sum of individual forces; (2) Coulomb’s law and superposition are independent principles (neither derivable from the other).',
        sceneId: 'scene-ch1-1-2-1',
        sceneStateId: 'component-cancellation',
        altText: 'Component resolution showing vertical cancellation and resultant 8.61 mN along +x.',
      },
      {
        id: 'ch1-1-2-1-s3',
        role: 'check',
        title: 'Concept Check: Superposition & Independence',
        explanation: 'Verify vector addition and independence of pairwise interactions.',
        sceneId: 'scene-ch1-1-2-1',
        sceneStateId: 'component-cancellation',
        altText: 'Vector superposition resultant.',
        checkId: 'ch1-q-1-2-1-superposition',
      },
    ],
    formulaIds: ['ch1-f-coulomb'],
    derivationIds: [],
    quizIds: ['ch1-q-1-2-1-superposition'],
    textbookExcerpts: [
      {
        id: 'tb-1-2-1-a',
        heading: '1.2.1 Superposition principle & Note',
        printedPage: 9,
        pdfPage: 17,
        verbatimExcerpt:
          'According to this superposition principle, the total force acting on a given charge is equal to the vector sum of forces exerted on it by all the other charges.\nThe electrostatic force between two charges is not affected by the presence of other charges in the neighbourhood.\nNote (p. 10): Without the superposition principle, Coulomb’s law will be incomplete when applied to more than two charges. Both the superposition principle and Coulomb’s law form fundamental principles of electrostatics and explain all the phenomena in electrostatics. But they are not derivable from each other.',
        keyPhrases: ['vector sum of forces', 'not affected by the presence of other charges', 'not derivable from each other'],
      },
    ],
    misconceptionIds: ['misc-superposition-scalar-sum', 'misc-superposition-derived-from-coulomb'],
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF pp. 17–19 (printed pp. 9–11, Eq. 1.3, Example 1.5). Pending human review.',
  },
  {
    id: 'ch1-1-3',
    sectionId: 'ch1-1-3',
    chapterId: 'ch1',
    sectionNumber: '1.3',
    title: 'Electric Field and Electric Field Lines',
    type: 'concept',
    usesVisualStage: true,
    purpose:
      'Introduce Michael Faraday’s field concept to explain how charges interact across empty space without touching ("action at a distance").',
    prerequisites: [
      {
        id: 'pre-action-distance',
        title: 'Non-contact ("action at a distance") forces',
        plainExplanation:
          'Just as Earth pulls a falling apple without any invisible rope connecting them, two charges push or pull each other across empty space.',
        formalTerm: 'Field-mediated non-contact interaction',
      },
    ],
    learningOutcomes: [
      'Explain why Faraday introduced the electric field concept.',
      'Relate electric field and gravitational field as field descriptions of non-contact forces.',
    ],
    assumptions: ['Stationary source charges establish an electrostatic field in surrounding space.'],
    sourceRefs: [{ printedPage: 11, pdfPage: 19, heading: '1.3 ELECTRIC FIELD AND ELECTRIC FIELD LINES' }],
    steps: [
      {
        id: 'ch1-1-3-s1',
        role: 'purpose',
        title: 'How Does One Charge "Know" Another Charge Is Nearby?',
        plainLanguageFirst:
          'If charge q₁ sits here and charge q₂ sits across the room, nothing touches between them. How does q₂ feel q₁?',
        explanation:
          'To explain this "action at a distance", Michael Faraday introduced the field concept: every charge in the universe creates an electric field in the space around it. When another charge enters that space, it interacts locally with the electric field at that point and experiences a force.',
        prerequisiteRefs: ['pre-action-distance'],
        sceneId: 'scene-ch1-1-3-1',
        sceneStateId: 'fig1-4-polarity',
        altText: 'Radial electric field arrows surrounding positive and negative source charges.',
      },
      {
        id: 'ch1-1-3-s2',
        role: 'theory',
        title: 'Two-Step Picture: Source → Field → Force',
        explanation:
          'Instead of direct mysterious action across empty space, physics splits the interaction into two steps: (1) source charge q creates electric field E at every point P around it; (2) any placed test charge q₀ interacts with E right at point P to feel force F = q₀E (just as masses interact via a gravitational field).',
        examEssential: 'Every charge creates an electric field in surrounding space; another charge placed in that field interacts with it locally.',
        sceneId: 'scene-ch1-1-3-1',
        sceneStateId: 'fig1-5-test-charge',
        altText: 'Source charge field acting locally on positive and negative test charges.',
      },
    ],
    formulaIds: ['ch1-f-electric-field'],
    derivationIds: [],
    quizIds: [],
    textbookExcerpts: [
      {
        id: 'tb-1-3-a',
        heading: '1.3.1 Action at a distance & Faraday field concept',
        printedPage: 11,
        pdfPage: 19,
        verbatimExcerpt:
          'How does the second charge know about existence of the first charge which is located at some distance away from it? To answer this question, Michael Faraday introduced the concept of field. According to Faraday, every charge in the universe creates an electric field in the surrounding space, and if another charge is brought into its field, it will interact with the electric field at that point and will experience a force.',
        keyPhrases: ['action at a distance', 'Michael Faraday', 'creates an electric field in the surrounding space'],
      },
    ],
    misconceptionIds: [],
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF p. 19 (printed p. 11). Pending human review.',
  },
  {
    id: 'ch1-1-3-1',
    sectionId: 'ch1-1-3-1',
    chapterId: 'ch1',
    sectionNumber: '1.3.1',
    title: 'Electric Field Definition and Point Charge',
    type: 'law',
    usesVisualStage: true,
    purpose:
      'Define electric field intensity E = F/q₀, derive the point-charge field E = kq/r² r̂, distinguish uniform vs non-uniform fields, and understand test-charge limits.',
    prerequisites: [
      {
        id: 'pre-per-unit',
        title: 'Meaning of "force per unit positive charge"',
        plainExplanation:
          'If a +2 C test charge feels 10 N of force, then each 1 C feels 10 / 2 = 5 N. Dividing by the test charge reveals the strength of the field itself at that spot.',
        formalTerm: 'E = F / q₀ (in N C⁻¹)',
      },
    ],
    learningOutcomes: [
      'State Eq. (1.4) E = kq/r² r̂ and Eq. (1.5) F = q₀E with SI unit N C⁻¹.',
      'Determine field direction around +q (outward) and −q (inward), and force direction on +q₀ vs −q₀.',
      'Explain why q₀ must be sufficiently small and distinguish uniform vs non-uniform electric fields.',
    ],
    assumptions: ['Test charge q₀ is sufficiently small so it does not shift the source charge q.'],
    sourceRefs: [{ printedPage: 11, printedPageEnd: 14, pdfPage: 19, pdfPageEnd: 22, heading: '1.3.1 Electric Field', figureNumbers: ['1.4', '1.5', '1.6', '1.7'], exampleNumbers: ['1.6'] }],
    steps: [
      {
        id: 'ch1-1-3-1-s1',
        role: 'math',
        title: 'Definition & Point-Charge Formula (Equations 1.4 & 1.5)',
        plainLanguageFirst:
          'Place a tiny +q₀ probe at point P, divide the force it feels by q₀, and the probe size q₀ cancels out completely!',
        explanation:
          'Electric field E at distance r from point charge q is the force experienced by a unit positive charge at P: E = F/q₀ = (1/4πε₀)(q/r²) r̂ (Eq. 1.4), SI unit N C⁻¹. Conversely, any charge q₀ placed in field E feels force F = q₀E (Eq. 1.5).',
        mathLatex:
          '\\vec{E} = \\frac{\\vec{F}}{q_0} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\hat{r} \\quad (1.4), \\qquad \\vec{F} = q_0\\vec{E} \\quad (1.5)',
        symbolIntroductions: [
          { symbol: 'E', meaning: 'Electric field intensity at P', unit: 'N C⁻¹' },
          { symbol: 'q', meaning: 'Source point charge', unit: 'C' },
          { symbol: 'q₀', meaning: 'Sufficiently small test charge', unit: 'C' },
        ],
        prerequisiteRefs: ['pre-per-unit'],
        sceneId: 'scene-ch1-1-3-1',
        sceneStateId: 'fig1-4-polarity',
        altText: 'Figure 1.4 outward E from +q and inward E toward −q.',
      },
      {
        id: 'ch1-1-3-1-s2',
        role: 'event',
        title: 'Direction on +q₀ vs −q₀ & Test-Charge Condition (Fig. 1.5)',
        explanation:
          'Because E is defined using a positive test charge, F = q₀E points along E when q₀ > 0 and opposite to E when q₀ < 0. Also, E depends ONLY on source q and distance r—never on q₀—provided q₀ is small enough not to disturb the source charge.',
        sceneId: 'scene-ch1-1-3-1',
        sceneStateId: 'fig1-5-test-charge',
        altText: 'Figure 1.5 showing force F parallel to E for +q0 and opposite to E for -q0.',
      },
      {
        id: 'ch1-1-3-1-s3',
        role: 'check',
        title: 'Concept Check: Does E Depend on Test Charge q₀?',
        explanation: 'Verify independence of electric field from test charge magnitude.',
        sceneId: 'scene-ch1-1-3-1',
        sceneStateId: 'fig1-5-test-charge',
        altText: 'Force and electric field test charge diagram.',
        checkId: 'ch1-q-1-3-1-field-independence',
      },
      {
        id: 'ch1-1-3-1-s4',
        role: 'theory',
        title: 'Uniform vs Non-Uniform Fields (Figs. 1.6–1.7) & Example 1.6',
        explanation:
          'A uniform field has identical magnitude and direction everywhere (parallel equal-length arrows). A point charge creates a non-uniform field: direction varies radially and strength drops as 1/r² (|E_P| > |E_Q| > |E_R|). Review Example 1.6 in Problem Lab for exact signs/vectors around +1 μC and −2 μC.',
        sceneId: 'scene-ch1-1-3-1',
        sceneStateId: 'fig1-6-decay',
        altText: 'Figures 1.6 and 1.7 comparing 1/r^2 decay with uniform electric field.',
      },
    ],
    formulaIds: ['ch1-f-electric-field'],
    derivationIds: [],
    quizIds: ['ch1-q-1-3-1-field-independence'],
    textbookExcerpts: [
      {
        id: 'tb-1-3-1-a',
        heading: '1.3.1 Definition, Eq. (1.4)–(1.5), and Important Aspects (i)–(vii)',
        printedPage: 12,
        pdfPage: 20,
        verbatimExcerpt:
          'The electric field at the point P at a distance r from the point charge q is defined as the force that would be experienced by a unit positive charge placed at that point P and is given by E = F/q₀ = (1/4πε₀)(q/r²) r̂ (1.4). The electric field is a vector quantity and its SI unit is newton per coulomb (N C⁻¹).\nImportant aspects: (i) outward for +q, inward for −q; (ii) F = q₀E; (iii) independent of q₀; (iv) magnitude decreases as distance increases; (v) q₀ taken sufficiently small not to move source charge; (vi) continuous charges need Appendix A1.1 integration; (vii) uniform vs non-uniform fields.',
        keyPhrases: ['force that would be experienced by a unit positive charge', 'N C⁻¹', 'independent of the test charge q₀', 'sufficiently small'],
      },
    ],
    misconceptionIds: ['misc-field-depends-on-test-charge', 'misc-field-vs-force-confusion'],
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF pp. 19–22 (printed pp. 11–14, Figs. 1.4–1.7, Example 1.6). Pending human review.',
  },
  {
    id: 'ch1-1-3-2',
    sectionId: 'ch1-1-3-2',
    chapterId: 'ch1',
    sectionNumber: '1.3.2',
    title: 'Field from System of Point Charges',
    type: 'law',
    usesVisualStage: true,
    purpose:
      'Compute the total electric field at a point P produced by n discrete point charges using vector superposition.',
    prerequisites: [],
    learningOutcomes: [
      'Write the summation formula E_tot = (1/4πε₀) Σ (qᵢ/rᵢₚ²) r̂ᵢₚ (Eqs. 1.6–1.8).',
      'Solve multi-charge field and particle-acceleration problems (Example 1.7).',
    ],
    assumptions: ['Charges q₁...qₙ are discrete stationary point charges.'],
    sourceRefs: [{ printedPage: 15, printedPageEnd: 16, pdfPage: 23, pdfPageEnd: 24, heading: '1.3.2 Electric field due to the system of point charges', figureNumbers: ['1.8'], exampleNumbers: ['1.7'] }],
    steps: [
      {
        id: 'ch1-1-3-2-s1',
        role: 'math',
        title: 'Superposition of Electric Fields (Equations 1.6–1.8, Fig. 1.8)',
        explanation:
          'The net electric field at point P due to n point charges equals the vector sum of the electric fields created individually by each charge at P. Closer charges yield longer vectors.',
        mathLatex:
          '\\vec{E}_{\\text{tot}} = \\vec{E}_1 + \\vec{E}_2 + \\dots + \\vec{E}_n = \\frac{1}{4\\pi\\varepsilon_0} \\sum_{i=1}^{n} \\frac{q_i}{r_{iP}^2} \\hat{r}_{iP}',
        sceneId: 'scene-ch1-1-3-2',
        sceneStateId: 'fig1-8-sum',
        altText: 'Figure 1.8 vector sum of E1P, E2P, and E3P at point P.',
      },
      {
        id: 'ch1-1-3-2-s2',
        role: 'event',
        title: 'Example 1.7: Field at A & Electron Acceleration',
        explanation:
          'Two +1 μC charges at (2 mm, 0) and (0, 2 mm) yield E_A = 2.25 × 10⁹ (î + ĵ) N C⁻¹ along 45°. Placing an electron (−1.6 × 10⁻¹⁹ C, mass 9.1 × 10⁻³¹ kg) at A gives a_A = qE_A/m = −3.95 × 10²⁰ (î + ĵ) m s⁻² — opposite to E_A.',
        sceneId: 'scene-ch1-1-3-2',
        sceneStateId: 'ex1-7-electron',
        altText: 'Example 1.7 vector field at A and opposite acceleration of electron.',
      },
      {
        id: 'ch1-1-3-2-s3',
        role: 'check',
        title: 'Concept Check: Acceleration Direction of an Electron',
        explanation: 'Verify how negative charge flips acceleration direction relative to E.',
        sceneId: 'scene-ch1-1-3-2',
        sceneStateId: 'ex1-7-electron',
        altText: 'Electron accelerating opposite to E_A.',
        checkId: 'ch1-q-1-3-2-negative-accel',
      },
    ],
    formulaIds: ['ch1-f-electric-field'],
    derivationIds: [],
    quizIds: ['ch1-q-1-3-2-negative-accel'],
    textbookExcerpts: [
      {
        id: 'tb-1-3-2-a',
        heading: '1.3.2 Superposition of Electric Fields (Eqs. 1.6–1.8)',
        printedPage: 15,
        pdfPage: 23,
        verbatimExcerpt:
          'The electric field at an arbitrary point due to a collection of point charges is simply equal to the vector sum of the electric fields created by the individual point charges. This is called superposition of electric fields.\nE_tot = (1/4πε₀) Σ (qᵢ / r²ᵢₚ) r̂ᵢₚ  (1.8).',
        keyPhrases: ['vector sum of the electric fields', 'superposition of electric fields'],
      },
    ],
    misconceptionIds: ['misc-negative-charge-moves-with-field', 'misc-electric-force-perpendicular'],
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF pp. 23–24 (printed pp. 15–16, Fig. 1.8, Example 1.7). Pending human review.',
  },
  {
    id: 'ch1-1-3-3',
    sectionId: 'ch1-1-3-3',
    chapterId: 'ch1',
    sectionNumber: '1.3.3',
    title: 'Continuous Charge Distribution (with Appendix A1.1)',
    type: 'derivation',
    usesVisualStage: true,
    purpose:
      'Replace discrete summation with integration over continuous linear (λ), surface (σ), and volume (ρ) charge distributions (Appendix A1.1), and solve Example 1.8.',
    prerequisites: [
      {
        id: 'pre-integral-sum',
        title: 'Integration as adding infinitely many tiny pieces',
        plainExplanation:
          'When a charged wire has billions of electrons, summing them one by one is impossible. Instead, chop the wire into tiny segments dl holding charge dq = λ dl and let calculus add all tiny field arrows ∫ dE.',
        formalTerm: 'Continuum limit Σ Δqᵢ → ∫ dq',
      },
    ],
    learningOutcomes: [
      'Define linear (λ = Q/L, C m⁻¹), surface (σ = Q/A, C m⁻²), and volume (ρ = Q/V, C m⁻³) charge densities.',
      'Write the integral electric field formula E = (1/4πε₀) ∫ (dq/r²) r̂ (Appendix A1.1 Eq. A1.2).',
      'Solve Example 1.8 (block in equilibrium on a frictionless incline: E = mg sinθ/q = mgh/(qL)).',
    ],
    assumptions: ['Macroscopic charge on extended objects is treated as smooth/continuous (discrete quantisation ignored at large scale).'],
    sourceRefs: [
      { printedPage: 16, printedPageEnd: 17, pdfPage: 24, pdfPageEnd: 25, heading: '1.3.3 & Example 1.8', exampleNumbers: ['1.8'] },
      { printedPage: 319, printedPageEnd: 320, pdfPage: 327, pdfPageEnd: 328, heading: 'Appendix A1.1', figureNumbers: ['A1.1', 'A1.2'] },
    ],
    steps: [
      {
        id: 'ch1-1-3-3-s1',
        role: 'purpose',
        title: 'Why Point-Charge Formulas Need Calculus on Extended Bodies',
        explanation:
          'Equations (1.2)–(1.4) only work for point charges. For a charged wire, sheet, or sphere, counting individual electrons is impractical—so we model charge as continuously distributed and invoke calculus (Appendix A1.1).',
        prerequisiteRefs: ['pre-integral-sum'],
        sceneId: 'scene-ch1-1-3-3',
        sceneStateId: 'appendix-a1-elements',
        altText: 'Figure A1.2 continuous line, surface, and volume charge elements.',
      },
      {
        id: 'ch1-1-3-3-s2',
        role: 'math',
        title: 'Appendix A1.1: Charge Densities λ, σ, ρ and Integral Form',
        explanation:
          'Split the body into infinitesimal elements dq → 0: linear dq = λ dl (λ = Q/L, C m⁻¹), surface dq = σ dA (σ = Q/A, C m⁻²), volume dq = ρ dV (ρ = Q/V, C m⁻³). Integrating each point-like contribution gives Eq. (A1.2).',
        mathLatex:
          '\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0}\\int \\frac{dq}{r^2}\\hat{r}, \\quad dq = \\lambda\\,dl \\;(\\text{C m}^{-1}) \\mid \\sigma\\,dA \\;(\\text{C m}^{-2}) \\mid \\rho\\,dV \\;(\\text{C m}^{-3})',
        examEssential: 'Know all three charge density definitions and SI units: λ = Q/L (C m⁻¹), σ = Q/A (C m⁻²), ρ = Q/V (C m⁻³).',
        sceneId: 'scene-ch1-1-3-3',
        sceneStateId: 'appendix-a1-elements',
        altText: 'Linear, surface, and volume charge density elements.',
      },
      {
        id: 'ch1-1-3-3-s3',
        role: 'check',
        title: 'Concept Check: Selecting Charge Density & Units',
        explanation: 'Match a 2D sheet geometry to its density and SI unit.',
        sceneId: 'scene-ch1-1-3-3',
        sceneStateId: 'appendix-a1-elements',
        altText: 'Continuous charge densities diagram.',
        checkId: 'ch1-q-1-3-3-densities',
      },
      {
        id: 'ch1-1-3-3-s4',
        role: 'event',
        title: 'Example 1.8: Uniform Field Equilibrium on an Incline',
        explanation:
          'A charged mass m, +q rests on a frictionless incline of angle θ, height h, length L under parallel field E. Along the incline, qE − mg sinθ = 0, so E = (mg sinθ)/q = mgh/(qL).',
        mathLatex: 'E = \\frac{mg\\sin\\theta}{q} = \\frac{mgh}{qL}',
        sceneId: 'scene-ch1-1-3-3',
        sceneStateId: 'ex1-8-incline',
        altText: 'Free-body diagram of Example 1.8 charged block on inclined plane.',
      },
    ],
    formulaIds: ['ch1-f-continuous-field'],
    derivationIds: ['ch1-drv-continuous-field'],
    quizIds: ['ch1-q-1-3-3-densities'],
    textbookExcerpts: [
      {
        id: 'tb-1-3-3-a',
        heading: '1.3.3 & Appendix A1.1 Continuous Charge Distribution',
        printedPage: 319,
        pdfPage: 327,
        verbatimExcerpt:
          'In this limit Δq → 0 (= dq), the summation becomes an integration: E = (1/4πε₀) ∫ (dq / r²) r̂ (A1.2).\n(a) Linear charge density λ = Q/L (C m⁻¹), dq = λ dl.\n(b) Surface charge density σ = Q/A (C m⁻²), dq = σ dA.\n(c) Volume charge density ρ = Q/V (C m⁻³), dq = ρ dV.',
        keyPhrases: ['λ = Q/L', 'σ = Q/A', 'ρ = Q/V', 'dq = λ dl'],
      },
    ],
    misconceptionIds: ['misc-charge-density-dimension'],
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF pp. 24–25 (printed pp. 16–17) & Appendix A1.1 PDF pp. 327–328 (printed pp. 319–320). Pending human review.',
  },
  {
    id: 'ch1-1-3-4',
    sectionId: 'ch1-1-3-4',
    chapterId: 'ch1',
    sectionNumber: '1.3.4',
    title: 'Electric Field Lines',
    type: 'concept',
    usesVisualStage: true,
    purpose:
      'Master the visual language of electric field lines—origin/termination, tangent direction, density-strength relation, non-intersection, and charge-magnitude proportionality (Figs. 1.9–1.13 & Example 1.9).',
    prerequisites: [],
    learningOutcomes: [
      'State and justify all five textbook rules for drawing electric field lines.',
      'Explain physically why two electric field lines can never intersect (Fig. 1.12).',
      'Deduce charge signs, ratios, and relative field strengths from field-line drawings (Example 1.9).',
    ],
    assumptions: ['Electrostatic field lines represent static E(r) vectors; they are NOT particle trajectories.'],
    sourceRefs: [{ printedPage: 17, printedPageEnd: 20, pdfPage: 25, pdfPageEnd: 28, heading: '1.3.4 Electric field lines', figureNumbers: ['1.9', '1.10', '1.11', '1.12', '1.13'], exampleNumbers: ['1.9'] }],
    steps: [
      {
        id: 'ch1-1-3-4-s1',
        role: 'theory',
        title: 'Rules 1 & 2: Start/End & Tangent Direction (Figs. 1.9–1.10)',
        plainLanguageFirst:
          'Electric field lines act like invisible wind-direction maps in space—not actual tracks that particles must ride on.',
        explanation:
          'Rule 1: Field lines start on positive charges and end on negative charges (or at infinity for isolated charges). Rule 2: At any point P, the electric field vector E is tangent to the field line at P.',
        sceneId: 'scene-ch1-1-3-4',
        sceneStateId: 'fig1-9-10-radial',
        altText: 'Figures 1.9 and 1.10 showing start on +, end on -, and tangent E at P.',
      },
      {
        id: 'ch1-1-3-4-s2',
        role: 'why',
        title: 'Rules 3 & 4: Line Density & Why Lines Never Cross (Figs. 1.11–1.12)',
        explanation:
          'Rule 3: Field lines are denser where |E| is stronger (more lines cross closer area A than farther area B, since E ∝ 1/r²). Rule 4: Two electric field lines NEVER intersect—because at an intersection there would be two different tangent E directions at the same point, forcing a charge placed there to move in two directions simultaneously.',
        examEssential: 'Board favorite 2-mark question: Why do two electric field lines never intersect? Because E at a point has a unique direction; crossing implies two directions at one point.',
        sceneId: 'scene-ch1-1-3-4',
        sceneStateId: 'fig1-11-12-density',
        altText: 'Figures 1.11 and 1.12 illustrating line density and impossible line crossing.',
      },
      {
        id: 'ch1-1-3-4-s3',
        role: 'check',
        title: 'Concept Check: Non-Intersection of Field Lines',
        explanation: 'Verify why electric field lines never cross.',
        sceneId: 'scene-ch1-1-3-4',
        sceneStateId: 'fig1-11-12-density',
        altText: 'Impossible crossing of electric field lines.',
        checkId: 'ch1-q-1-3-4-no-cross',
      },
      {
        id: 'ch1-1-3-4-s4',
        role: 'event',
        title: 'Rule 5: Line Count ∝ |q| (Fig. 1.13 & Example 1.9)',
        explanation:
          'The number of field lines leaving +q or ending on −q is directly proportional to |q| (e.g., 8 lines from +q and 16 lines ending on −2q in Fig. 1.13). In Example 1.9, counting lines gives q₁/q₂ = 6/18 = 1/3, identifies null point C (zero lines → E = 0) between equal + charges, and finds q₁ = q₃ = +10 nC when q₂ = −20 nC.',
        sceneId: 'scene-ch1-1-3-4',
        sceneStateId: 'fig1-13-count',
        altText: 'Figure 1.13 showing 8 field lines from +q and 16 entering -2q.',
      },
    ],
    formulaIds: [],
    derivationIds: [],
    quizIds: ['ch1-q-1-3-4-no-cross'],
    textbookExcerpts: [
      {
        id: 'tb-1-3-4-a',
        heading: '1.3.4 Rules of Electric Field Lines (pp. 17–19)',
        printedPage: 17,
        pdfPage: 25,
        verbatimExcerpt:
          '• Electric field lines start from a positive charge and end at negative charges or at infinity.\n• The electric field vector at a point in space is tangential to the electric field line at that point.\n• Electric field lines are denser in a region where the electric field has larger magnitude.\n• No two electric field lines intersect each other.\n• The number of electric field lines that emanate from the positive charge or end at a negative charge is directly proportional to the magnitude of the charges.',
        keyPhrases: ['start from a positive charge', 'tangential', 'denser', 'never intersect', 'proportional to the magnitude'],
      },
    ],
    misconceptionIds: ['misc-field-lines-are-paths', 'misc-field-lines-always-straight'],
    validationStatus: 'source_checked_ai_reasoned_pending_human_review',
    validationNotes: 'Verified against PDF pp. 25–28 (printed pp. 17–20, Figs. 1.9–1.13, Example 1.9). Pending human review.',
  },
];
