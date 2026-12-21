import type { WorkedExample } from '../../../types/curriculum';

export const CH1_EXAMPLES_BATCH1_2: WorkedExample[] = [
  {
    id: 'ch1-ex-1-2',
    chapterId: 'ch1',
    sectionNumber: '1.2',
    exampleNumber: 'Example 1.2',
    title: 'Force between two charges in vacuum and inside water',
    printedPage: 6,
    pdfPage: 14,
    statement:
      'Consider two point charges q₁ and q₂ separated by 1 m along the x-axis. Calculate the force experienced by the two charges for: (a) q₁ = +2 μC, q₂ = +3 μC in vacuum; (b) q₁ = +2 μC, q₂ = −3 μC in vacuum; (c) q₁ = +2 μC, q₂ = −3 μC kept in water (ε_r = 80).',
    stages: [
      {
        title: '1. Physical Setup & Givens',
        body: 'q₁ is on the left and q₂ is 1 m to its right, so the unit vector from q₁ to q₂ is r̂₁₂ = +î. Convert microcoulombs to coulombs: 1 μC = 10⁻⁶ C. Note k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻².',
      },
      {
        title: '2. Case (a): Like Charges (+2 μC and +3 μC in vacuum)',
        body: 'Both charges are positive, so they repel. Force on q₂ due to q₁ points along +î, and by Newton’s third law force on q₁ points along −î.',
        latex:
          '\\vec{F}_{21} = \\frac{9\\times 10^9 \\times (2\\times 10^{-6})(3\\times 10^{-6})}{1^2}\\hat{i} = 54\\times 10^{-3}\\hat{i}\\text{ N}, \\quad \\vec{F}_{12} = -54\\times 10^{-3}\\hat{i}\\text{ N}',
      },
      {
        title: '3. Case (b): Unlike Charges (+2 μC and −3 μC in vacuum)',
        body: 'Substituting signed q₂ = −3 × 10⁻⁶ C flips the direction of F₂₁ to −î (attraction toward q₁), while F₁₂ = −F₂₁ = +54 × 10⁻³ î N.',
        latex:
          '\\vec{F}_{21} = -54\\times 10^{-3}\\hat{i}\\text{ N}, \\qquad \\vec{F}_{12} = +54\\times 10^{-3}\\hat{i}\\text{ N}',
      },
      {
        title: '4. Case (c): Inside Water (ε_r = 80)',
        body: 'Because water has relative permittivity ε_r = 80, the medium reduces the electrostatic force by a factor of 80 (which is why water dissolves NaCl so effectively!).',
        latex:
          '\\vec{F}_{21}^{W} = \\frac{\\vec{F}_{21}}{\\varepsilon_r} = \\frac{-54\\times 10^{-3}\\hat{i}}{80} = -0.675\\times 10^{-3}\\hat{i}\\text{ N}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-3',
    chapterId: 'ch1',
    sectionNumber: '1.2',
    exampleNumber: 'Example 1.3',
    title: 'Equilibrium charge of two hanging 1 g spheres at 30°',
    printedPage: 7,
    pdfPage: 15,
    statement:
      'Two small-sized identical equally charged spheres, each having mass 1 g are hanging in equilibrium. The length of each string is 10 cm and the angle θ is 30° with the vertical. Calculate the magnitude of the charge in each sphere. (Take g = 10 m s⁻²).',
    stages: [
      {
        title: '1. Convert All Givens to SI Units',
        body: 'Mass m = 1 g = 10⁻³ kg, string length L = 10 cm = 0.1 m, angle θ = 30°, g = 10 m s⁻², k = 9 × 10⁹ N m² C⁻².',
      },
      {
        title: '2. Equilibrium & Geometry Relation',
        body: 'Balancing horizontal and vertical forces on one sphere eliminates tension T: tanθ = F_e / (mg). Separation between spheres is r = 2a = 2L sinθ.',
        latex: '\\tan\\theta = \\frac{k q^2}{mg(2L\\sin\\theta)^2}',
      },
      {
        title: '3. Solve for q & Substitute Numbers',
        body: 'Isolate q, then substitute m = 10⁻³ kg, g = 10 m s⁻², L = 0.1 m, θ = 30° (sin30° = 0.5, tan30° = 1/√3).',
        latex:
          'q = 2L\\sin\\theta\\sqrt{\\frac{mg\\tan\\theta}{k}} = 2(0.1)(0.5)\\sqrt{\\frac{10^{-3}\\times 10\\times \\tan 30^\\circ}{9\\times 10^9}} = 8.01\\times 10^{-8}\\text{ C} = 80.1\\text{ nC}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-4',
    chapterId: 'ch1',
    sectionNumber: '1.2',
    exampleNumber: 'Example 1.4',
    title: 'Electrostatic vs gravitational force in a hydrogen atom',
    printedPage: 8,
    pdfPage: 16,
    statement:
      'Calculate the electrostatic force and gravitational force between the proton and the electron in a hydrogen atom (r = 5.3 × 10⁻¹¹ m, e = 1.6 × 10⁻¹⁹ C, m_e = 9.1 × 10⁻³¹ kg, m_p = 1.6 × 10⁻²⁷ kg).',
    stages: [
      {
        title: '1. Electrostatic Attraction Magnitude',
        body: 'Apply Coulomb’s law magnitude with k = 9 × 10⁹ N m² C⁻², q₁ = q₂ = 1.6 × 10⁻¹⁹ C, and r = 5.3 × 10⁻¹¹ m.',
        latex:
          'F_e = \\frac{ke^2}{r^2} = \\frac{9\\times 10^9 \\times (1.6\\times 10^{-19})^2}{(5.3\\times 10^{-11})^2} = 8.2\\times 10^{-8}\\text{ N}',
      },
      {
        title: '2. Gravitational Attraction Magnitude',
        body: 'Apply Newton’s law of gravitation with G = 6.67 × 10⁻¹¹ N m² kg⁻².',
        latex:
          'F_G = \\frac{G m_e m_p}{r^2} = \\frac{6.67\\times 10^{-11}\\times 9.1\\times 10^{-31}\\times 1.6\\times 10^{-27}}{(5.3\\times 10^{-11})^2} = 3.4\\times 10^{-47}\\text{ N}',
      },
      {
        title: '3. Ratio & Physical Meaning',
        body: 'Divide F_e by F_G: electrostatic force is ~10³⁹ times stronger than gravity at the atomic scale, explaining why gravity is negligible inside atoms and why a charged comb lifts paper against Earth’s gravity.',
        latex: '\\frac{F_e}{F_G} = \\frac{8.2\\times 10^{-8}}{3.4\\times 10^{-47}} = 2.41\\times 10^{39}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-5',
    chapterId: 'ch1',
    sectionNumber: '1.2.1',
    exampleNumber: 'Example 1.5',
    title: 'Net force on one charge among four charges on a circle',
    printedPage: 10,
    pdfPage: 18,
    statement:
      'Four equal charges q₁ = q₂ = q₃ = q₄ = +1 μC are located at the top, left, bottom, and right points of a circle of radius 1 m. Calculate the total force acting on q₁ due to all the other charges.',
    stages: [
      {
        title: '1. Distances & Force Magnitudes',
        body: 'By circle geometry (radius 1 m), diagonal distances r₂₁ = r₄₁ = √(1² + 1²) = √2 m, while diameter distance r₃₁ = 2 m. Compute each magnitude.',
        latex:
          'F_{13} = \\frac{9\\times 10^9 \\times (10^{-6})^2}{2^2} = 2.25\\times 10^{-3}\\text{ N}, \\quad F_{12} = F_{14} = \\frac{9\\times 10^9 \\times 10^{-12}}{(\\sqrt{2})^2} = 4.5\\times 10^{-3}\\text{ N}',
      },
      {
        title: '2. Resolve into x and y Components (θ = 45°)',
        body: 'Because q₂ and q₄ sit symmetrically at ±45° above and below the x-axis, their vertical ĵ components are equal and opposite and cancel to zero.',
        latex:
          '\\vec{F}_1^{\\text{tot}} = (F_{12}\\cos 45^\\circ + F_{13} + F_{14}\\cos 45^\\circ)\\hat{i} + (-F_{12}\\sin 45^\\circ + F_{14}\\sin 45^\\circ)\\hat{j}',
      },
      {
        title: '3. Sum Remaining +x Terms',
        body: 'Substitute cos45° = 1/√2 so (4.5/√2 + 4.5/√2) = 4.5√2 ≈ 6.364 mN, plus 2.25 mN.',
        latex:
          '\\vec{F}_1^{\\text{tot}} = (4.5\\sqrt{2} + 2.25)\\times 10^{-3}\\hat{i} = 8.61\\times 10^{-3}\\hat{i}\\text{ N}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-6',
    chapterId: 'ch1',
    sectionNumber: '1.3.1',
    exampleNumber: 'Example 1.6',
    title: 'Electric field at points P and Q for +1 μC and −2 μC',
    printedPage: 13,
    pdfPage: 21,
    statement:
      'Calculate the electric field at points P and Q for: (a) +1 μC at origin with P(2 m, 0) and Q(0, 4 m); (b) −2 μC at origin with P(2 m, 0) and Q(−6 m, 0).',
    stages: [
      {
        title: '1. Case (a): Positive Charge +1 μC (Outward Field)',
        body: 'At P(2 m, 0), E points along +î; at Q(0, 4 m), E points along +ĵ.',
        latex:
          '\\vec{E}_P = \\frac{9\\times 10^9\\times 10^{-6}}{2^2}\\hat{i} = 2.25\\times 10^3\\hat{i}\\text{ N C}^{-1}, \\quad \\vec{E}_Q = \\frac{9\\times 10^9\\times 10^{-6}}{4^2}\\hat{j} = 0.56\\times 10^3\\hat{j}\\text{ N C}^{-1}',
      },
      {
        title: '2. Case (b): Negative Charge −2 μC (Inward Field)',
        body: 'Field always points toward a negative charge! So at P(+2 m, 0) it points along −î, and at Q(−6 m, 0) it points rightward toward the origin (+î).',
        latex:
          '\\vec{E}_P = -4.5\\times 10^3\\hat{i}\\text{ N C}^{-1}, \\qquad \\vec{E}_Q = +0.5\\times 10^3\\hat{i}\\text{ N C}^{-1}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-7',
    chapterId: 'ch1',
    sectionNumber: '1.3.2',
    exampleNumber: 'Example 1.7',
    title: 'Superposed field at A and electron acceleration',
    printedPage: 15,
    pdfPage: 23,
    statement:
      'Two +1 μC charges sit at (2 mm, 0) and (0, 2 mm). Calculate the electric field at A(2 mm, 2 mm) and the acceleration of an electron placed at A.',
    stages: [
      {
        title: '1. Vector Field at A by Superposition',
        body: 'q₁ at (2 mm, 0) pushes vertically (+ĵ) at distance 2 × 10⁻³ m; q₂ at (0, 2 mm) pushes horizontally (+î) at the same distance.',
        latex:
          '\\vec{E}_A = \\frac{9\\times 10^9\\times 10^{-6}}{(2\\times 10^{-3})^2}(\\hat{i}+\\hat{j}) = 2.25\\times 10^9(\\hat{i}+\\hat{j})\\text{ N C}^{-1}, \\quad |\\vec{E}_A| = 2.25\\sqrt{2}\\times 10^9\\text{ N C}^{-1}',
      },
      {
        title: '2. Acceleration of Electron Placed at A',
        body: 'Use a = qE_A / m with q = −1.6 × 10⁻¹⁹ C and m = 9.1 × 10⁻³¹ kg. The negative sign reverses acceleration opposite to E_A (Note: 1 N kg⁻¹ = 1 m s⁻²).',
        latex:
          '\\vec{a}_A = \\frac{(-1.6\\times 10^{-19})(2.25\\times 10^9)(\\hat{i}+\\hat{j})}{9.1\\times 10^{-31}} = -3.95\\times 10^{20}(\\hat{i}+\\hat{j})\\text{ m s}^{-2}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-8',
    chapterId: 'ch1',
    sectionNumber: '1.3.3',
    exampleNumber: 'Example 1.8',
    title: 'Electric field holding a charged block on an incline',
    printedPage: 16,
    pdfPage: 24,
    statement:
      'A block of mass m carrying positive charge q is at rest on an insulated frictionless inclined plane (angle θ, height h, slant length L) under a uniform electric field E parallel to the incline. Find E.',
    stages: [
      {
        title: '1. Free-Body Equilibrium Along the Incline',
        body: 'Align +x upslope along the incline. Downslope gravity component mg sinθ is balanced by upslope electric force qE.',
        latex: 'mg\\sin\\theta - qE = 0 \\implies E = \\frac{mg\\sin\\theta}{q}',
      },
      {
        title: '2. Express in Terms of Height h and Length L',
        body: 'From the incline right triangle, sinθ = h/L. Substituting gives E = mgh/(qL). Increasing mass requires larger E; increasing charge q requires smaller E.',
        latex: 'E = \\frac{mgh}{qL}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-9',
    chapterId: 'ch1',
    sectionNumber: '1.3.4',
    exampleNumber: 'Example 1.9',
    title: 'Decoding charges and field strengths from electric field line diagrams',
    printedPage: 19,
    pdfPage: 27,
    statement:
      'From three field-line diagrams: (i) find signs and ratio q₁/q₂ when 18 lines leave q₂ and 6 enter q₁; (ii) compare fields at A, B, and null point C between two equal positive charges; (iii) find q₁ and q₃ when 8 lines leave each and 16 lines enter q₂ = −20 nC.',
    stages: [
      {
        title: '1. Part (i): Signs & Charge Ratio',
        body: 'Lines start on q₂ (+) and end on q₁ (−). Since line count N ∝ |q|, q₁/q₂ = N₁/N₂ = 6/18 = 1/3 (so q₂ = 3q₁ in magnitude).',
      },
      {
        title: '2. Part (ii): Field Density & Null Point',
        body: 'Both charges have 18 outgoing lines (equal positive charges). Lines are denser at A than B, so |E_A| > |E_B|. Zero lines pass through midpoint C, meaning E_C = 0.',
      },
      {
        title: '3. Part (iii): Three-Charge Line Accounting',
        body: 'Lines start at q₁, q₃ (positive) and end at q₂ (−20 nC). Ratio q₁/q₂ = q₃/q₂ = 8/16 = 1/2, so q₁ = q₃ = +10 nC.',
      },
    ],
  },
];
