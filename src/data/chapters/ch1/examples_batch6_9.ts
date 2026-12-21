import type { WorkedExample } from '../../../types/curriculum';

export const CH1_EXAMPLES_BATCH6_9: WorkedExample[] = [
  {
    id: 'ch1-ex-1-19',
    chapterId: 'ch1',
    sectionNumber: '1.7.3',
    exampleNumber: 'Example 1.19',
    title: 'Projectile motion of a charged ball in gravity + downward uniform E',
    printedPage: 50,
    pdfPage: 58,
    statement:
      'A small conducting ball of charge +q and mass m is thrown upward at angle θ with speed v₀ in a downward uniform electric field E along with gravity g. Calculate time of flight T, maximum height h_max, and range R.',
    stages: [
      {
        title: '1. Combined Constant Downward Acceleration',
        body: 'Both mg and +qE act downward (−ĵ), giving effective downward acceleration g_eff = g + qE/m (notice acceleration now depends on q/m!).',
        latex: '\\vec{a} = -\\left(g + \\frac{qE}{m}\\right)\\hat{j}',
      },
      {
        title: '2. Replace g with (g + qE/m) in Projectile Formulas',
        body: 'Because acceleration remains constant, the trajectory is still parabolic with smaller T, h_max, and R for +q (or larger if −q).',
        latex: 'T = \\frac{2v_0\\sin\\theta}{g + qE/m}, \\quad h_{\\max} = \\frac{v_0^2\\sin^2\\theta}{2(g + qE/m)}, \\quad R = \\frac{v_0^2\\sin 2\\theta}{g + qE/m}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-20',
    chapterId: 'ch1',
    sectionNumber: '1.8.1',
    exampleNumber: 'Example 1.20',
    title: 'Capacitance and charge of a 5 cm × 5 cm parallel-plate capacitor',
    printedPage: 55,
    pdfPage: 63,
    statement:
      'A parallel plate capacitor has square plates of side 5 cm separated by 1 mm. (a) Calculate capacitance. (b) If connected to a 10 V battery, find stored charge.',
    stages: [
      {
        title: '1. Convert to SI & Compute Capacitance',
        body: 'A = (5 × 10⁻² m)² = 25 × 10⁻⁴ m², d = 10⁻³ m, ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².',
        latex: 'C = \\frac{\\varepsilon_0 A}{d} = \\frac{8.85\\times 10^{-12}\\times 25\\times 10^{-4}}{10^{-3}} = 22.12\\times 10^{-12}\\text{ F} = 22.12\\text{ pF}',
      },
      {
        title: '2. Stored Charge at 10 V',
        body: 'Apply Q = CV.',
        latex: 'Q = CV = (22.12\\times 10^{-12}\\text{ F})(10\\text{ V}) = 221.2\\times 10^{-12}\\text{ C} = 221.2\\text{ pC}',
      },
    ],
  },
  {
    id: 'ch1-ex-1-21',
    chapterId: 'ch1',
    sectionNumber: '1.8.4',
    exampleNumber: 'Example 1.21',
    title: 'Removing mica dielectric (ε_r = 5) after disconnecting battery',
    printedPage: 60,
    pdfPage: 68,
    statement:
      'A parallel plate capacitor with mica (ε_r = 5, A = 6 cm², d = 6 mm) is charged by a 10 V battery. (a) Find C, Q, U. (b) Battery is disconnected and mica removed. Find new C₀, U, Q and explain energy increase.',
    stages: [
      {
        title: '1. Part (a): With Mica (ε_r = 5)',
        body: 'C = ε_r ε₀ A / d = 4.425 pF; Q = CV = 44.25 pC; U = ½CV² = 2.21 × 10⁻¹⁰ J.',
      },
      {
        title: '2. Part (b): Disconnected & Mica Removed',
        body: 'Q stays constant at 44.25 pC. Capacitance drops to C₀ = C / 5 = 0.885 pF, so energy increases 5× to U′ = ε_r U = 11.05 × 10⁻¹⁰ J. Extra ΔU = 8.84 × 10⁻¹⁰ J equals external mechanical work done pulling mica out against inward electrostatic attraction.',
      },
    ],
  },
  {
    id: 'ch1-ex-1-22',
    chapterId: 'ch1',
    sectionNumber: '1.8.5',
    exampleNumber: 'Example 1.22',
    title: 'Equivalent capacitance of series–parallel bridge network',
    printedPage: 62,
    pdfPage: 70,
    statement:
      'Find equivalent capacitance between P and Q: upper branch has (1 μF ∥ 3 μF) in series with 4 μF; lower branch has 8 μF in series with (6 μF ∥ 2 μF).',
    stages: [
      {
        title: '1. Reduce Parallel Pairs First',
        body: '1 μF + 3 μF = 4 μF (top left); 6 μF + 2 μF = 8 μF (bottom right).',
      },
      {
        title: '2. Reduce Series Branches & Final Parallel',
        body: 'Top branch: 4 μF series 4 μF → 2 μF. Bottom branch: 8 μF series 8 μF → 4 μF. Finally 2 μF ∥ 4 μF → C_eq = 2 + 4 = 6 μF.',
      },
    ],
  },
  {
    id: 'ch1-ex-1-23',
    chapterId: 'ch1',
    sectionNumber: '1.9.1',
    exampleNumber: 'Example 1.23',
    title: 'Charge, surface density, and potential on connected 8 cm & 2 cm spheres',
    printedPage: 64,
    pdfPage: 72,
    statement:
      'Two conducting spheres of radii r₁ = 8 cm and r₂ = 2 cm far apart are connected by a thin wire and given total charge Q = +100 nC. Find q₁, q₂, σ₁, σ₂, and common potential V.',
    stages: [
      {
        title: '1. Split Charge by Radius Ratio',
        body: 'Equal potential gives q₁/r₁ = q₂/r₂, so q₂ = Q r₂/(r₁+r₂) = 100 nC × (2/10) = 20 nC, and q₁ = 80 nC.',
      },
      {
        title: '2. Surface Densities & Common Potential',
        body: 'σ₁ = q₁/(4πr₁²) = 0.99 × 10⁻⁶ C m⁻²; σ₂ = q₂/(4πr₂²) = 3.9 × 10⁻⁶ C m⁻² (σ₂ ≈ 4σ₁ because r₁ = 4r₂). Common potential V = kq₁/r₁ = 9 kV.',
      },
    ],
  },
  {
    id: 'ch1-ex-1-24',
    chapterId: 'ch1',
    sectionNumber: '1.9.4',
    exampleNumber: 'Example 1.24',
    title: 'Maximum potential of a 0.5 m Van de Graaff dome in air',
    printedPage: 67,
    pdfPage: 75,
    statement:
      'Dielectric strength of air is E_max = 3 × 10⁶ V m⁻¹. If the hollow sphere of a Van de Graaff generator has radius R = 0.5 m, calculate the maximum potential difference it can reach.',
    stages: [
      {
        title: '1. Relate Surface Potential V and Surface Field E',
        body: 'On a sphere of radius R, E = Q/(4πε₀R²) and V = Q/(4πε₀R) = E·R.',
        latex: 'V_{\\max} = E_{\\max} R = (3\\times 10^6\\text{ V m}^{-1})(0.5\\text{ m}) = 1.5\\times 10^6\\text{ V} = 1.5\\text{ MV}',
      },
    ],
  },
];
