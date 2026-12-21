import type { FormulaEntry } from '../../../types/curriculum';

export const CH1_FORMULAS_BATCH1_2: FormulaEntry[] = [
  {
    id: 'ch1-f-coulomb',
    chapterId: 'ch1',
    sectionNumber: '1.2',
    name: "Coulomb's Law (Vector Form)",
    latex: '\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0\\varepsilon_r} \\frac{q_1 q_2}{r^2} \\hat{r}_{12}',
    variables: [
      { symbol: 'F₂₁', meaning: 'Electrostatic force exerted on q₂ by q₁', unit: 'N' },
      { symbol: 'q₁, q₂', meaning: 'Two stationary point charges (signed for direction)', unit: 'C' },
      { symbol: 'r', meaning: 'Distance between the two point charges', unit: 'm' },
      { symbol: 'r̂₁₂', meaning: 'Unit vector pointing from q₁ toward q₂', unit: 'dimensionless' },
      { symbol: 'ε₀', meaning: 'Permittivity of free space (8.85 × 10⁻¹²)', unit: 'C² N⁻¹ m⁻²' },
      { symbol: 'ε_r', meaning: 'Relative permittivity of medium (1 for vacuum/air, >1 for media)', unit: 'dimensionless' },
    ],
    siUnit: 'newton (N)',
    baseSiUnit: 'kg · m · s⁻²',
    dimensionalFormula: '[M¹ L¹ T⁻²]',
    conditions: [
      'Valid strictly for stationary point charges (or spheres whose radii are much smaller than separation r).',
      'Force acts along the straight line joining the two charges and obeys Newton’s third law (F₁₂ = −F₂₁).',
    ],
    failureCases: [
      'Do not apply directly to finite extended charged plates/rods without integrating dq (see 1.3.3 / Gauss’s law).',
      'Do not forget ε_r in the denominator when charges are immersed in a medium like water (ε_r = 80).',
    ],
    recognitionCues: [
      'Two point charges at rest separated by distance r.',
      'Asked for force magnitude or vector force in vacuum or a medium of given ε_r.',
    ],
    distinctions: [
      'Unlike gravity F_G = G m₁m₂/r² (always attractive, medium-independent), Coulomb force can attract or repel and depends strongly on the medium.',
    ],
    relatedFormulaIds: ['ch1-f-electric-field'],
    sourceRef: { printedPage: 4, printedPageEnd: 6, pdfPage: 12, pdfPageEnd: 14, heading: "1.2 Coulomb's law" },
  },
  {
    id: 'ch1-f-electric-field',
    chapterId: 'ch1',
    sectionNumber: '1.3.1',
    name: 'Electric Field Due to a Point Charge',
    latex: '\\vec{E} = \\frac{\\vec{F}}{q_0} = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q}{r^2} \\hat{r}',
    variables: [
      { symbol: 'E', meaning: 'Electric field intensity at observation point P', unit: 'N C⁻¹' },
      { symbol: 'q', meaning: 'Source point charge producing the field', unit: 'C' },
      { symbol: 'q₀', meaning: 'Sufficiently small positive test charge', unit: 'C' },
      { symbol: 'r', meaning: 'Distance from source charge q to point P', unit: 'm' },
      { symbol: 'r̂', meaning: 'Unit vector pointing from source q toward point P', unit: 'dimensionless' },
    ],
    siUnit: 'N C⁻¹ (newton per coulomb)',
    baseSiUnit: 'kg · m · s⁻³ · A⁻¹',
    dimensionalFormula: '[M¹ L¹ T⁻³ A⁻¹]',
    conditions: [
      'Independent of the test charge q₀; depends only on source q and position r.',
      'Test charge q₀ must be sufficiently small so it does not disturb the source charge.',
    ],
    failureCases: [
      'Invalid as a single formula for continuous finite bodies unless far away or integrated (Appendix A1.1).',
      'Remember E points away from +q and toward −q.',
    ],
    recognitionCues: [
      'Asked for electric field strength/vector at a point P near one or more point charges.',
      'Given E and asked for force F = q₀E or acceleration a = qE/m on a placed particle.',
    ],
    distinctions: [
      'Force F = q₀E acts on a specific placed charge q₀; field E exists in space around q even before q₀ is placed.',
    ],
    relatedFormulaIds: ['ch1-f-coulomb', 'ch1-f-continuous-field'],
    sourceRef: { printedPage: 11, printedPageEnd: 12, pdfPage: 19, pdfPageEnd: 20, heading: '1.3.1 Electric Field' },
  },
  {
    id: 'ch1-f-continuous-field',
    chapterId: 'ch1',
    sectionNumber: '1.3.3',
    name: 'Continuous Charge Field Integral (Appendix A1.1)',
    latex: '\\vec{E} = \\frac{1}{4\\pi\\varepsilon_0} \\int \\frac{dq}{r^2} \\hat{r}, \\quad dq = \\lambda dl \\text{ or } \\sigma dA \\text{ or } \\rho dV',
    variables: [
      { symbol: 'λ', meaning: 'Linear charge density Q/L', unit: 'C m⁻¹' },
      { symbol: 'σ', meaning: 'Surface charge density Q/A', unit: 'C m⁻²' },
      { symbol: 'ρ', meaning: 'Volume charge density Q/V', unit: 'C m⁻³' },
      { symbol: 'dq', meaning: 'Infinitesimal charge element treated as a point charge', unit: 'C' },
    ],
    siUnit: 'N C⁻¹ (for E)',
    baseSiUnit: 'kg · m · s⁻³ · A⁻¹',
    dimensionalFormula: '[M¹ L¹ T⁻³ A⁻¹]',
    conditions: [
      'Used when charge is spread continuously over a wire, sheet, or volume rather than discrete point charges.',
    ],
    failureCases: [
      'Do not pull 1/r² r̂ outside the integral when r or direction r̂ varies across the charged body.',
    ],
    recognitionCues: [
      'Problem gives charge per unit length λ, area σ, or volume ρ.',
    ],
    distinctions: [
      'Replaces discrete summation Σ qᵢ/rᵢ² with continuous integration ∫ dq/r².',
    ],
    relatedFormulaIds: ['ch1-f-electric-field'],
    sourceRef: { printedPage: 16, printedPageEnd: 320, pdfPage: 24, pdfPageEnd: 328, heading: '1.3.3 & Appendix A1.1' },
  },
];
