import type { Question } from '../../../types/curriculum';

export const CH1_QUESTIONS_BATCH1_2: Question[] = [
  {
    id: 'ch1-q-1-2-distance-double',
    lessonId: 'ch1-1-2',
    sectionNumber: '1.2',
    stem: 'Two stationary point charges q₁ and q₂ exert an electrostatic force of magnitude 36 mN on each other in vacuum. If the distance between them is doubled while keeping both charges unchanged, what is the new force magnitude?',
    options: [
      {
        label: '9 mN',
        explanation:
          'Correct. By Coulomb’s inverse-square law F ∝ 1/r², doubling distance (2r)² = 4r² reduces the force by a factor of 4: 36 mN / 4 = 9 mN.',
      },
      {
        label: '18 mN',
        explanation:
          'Incorrect. Dividing by 2 assumes inverse-linear scaling (1/r), not inverse-square scaling (1/r²).',
        misconceptionId: 'misc-coulomb-linear-r',
      },
      {
        label: '144 mN',
        explanation:
          'Incorrect. Increasing distance weakens electrostatic force; 144 mN would occur if distance were halved.',
        misconceptionId: 'misc-coulomb-direct-r2',
      },
      {
        label: '36 mN',
        explanation:
          'Incorrect. Electrostatic force depends strongly on separation r.',
        misconceptionId: 'misc-coulomb-distance-independent',
      },
    ],
    correctIndex: 0,
    hint: 'Check the denominator of Coulomb’s law: r is squared (r²). If r becomes 2r, what does (2r)² equal?',
    misconceptionTags: ['misc-coulomb-linear-r', 'misc-coulomb-direct-r2', 'misc-coulomb-distance-independent'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 4, printedPageEnd: 5, pdfPage: 12, pdfPageEnd: 13, heading: "1.2 Coulomb's law" },
  },
  {
    id: 'ch1-q-1-2-newton3',
    lessonId: 'ch1-1-2',
    sectionNumber: '1.2',
    stem: 'Charge q₁ = +1 μC and charge q₂ = +100 μC are at rest 1 m apart. Compare the magnitudes of the force F₂₁ (on q₂ by q₁) and F₁₂ (on q₁ by q₂).',
    options: [
      {
        label: '|F₁₂| = |F₂₁|, and their directions are exactly opposite (F₁₂ = −F₂₁)',
        explanation:
          'Correct. Both forces depend on the product q₁q₂, so even though q₂ is 100 times larger than q₁, Coulomb’s law obeys Newton’s third law: equal magnitude, opposite direction.',
      },
      {
        label: 'F₁₂ is 100 times larger than F₂₁ because q₂ is 100 times larger',
        explanation:
          'Incorrect. The force depends on the product q₁ × q₂ for both charges equally; Newton’s third law holds.',
        misconceptionId: 'misc-bigger-charge-exerts-bigger-force',
      },
      {
        label: 'F₂₁ is 100 times larger than F₁₂',
        explanation:
          'Incorrect. Pairwise electrostatic forces always have equal magnitude.',
        misconceptionId: 'misc-bigger-charge-exerts-bigger-force',
      },
    ],
    correctIndex: 0,
    hint: 'Compute the numerator of Coulomb’s force for F₁₂ and for F₂₁—does swapping q₁ and q₂ change q₁q₂?',
    misconceptionTags: ['misc-bigger-charge-exerts-bigger-force'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 5, printedPageEnd: 6, pdfPage: 13, pdfPageEnd: 14, heading: "1.2 Important aspects (vii)" },
  },
  {
    id: 'ch1-q-1-2-medium',
    lessonId: 'ch1-1-2',
    sectionNumber: '1.2',
    stem: 'Two charges exert an attractive force F in vacuum. When placed at the same separation inside water (ε_r = 80), what happens to the electrostatic force between them?',
    options: [
      {
        label: 'It decreases to F / 80 because water has relative permittivity ε_r = 80',
        explanation:
          'Correct. In a medium of permittivity ε = ε₀ε_r, the force is reduced by factor ε_r, explaining why water weakens Na⁺–Cl⁻ attraction and dissolves common salt.',
      },
      {
        label: 'It stays equal to F, just like gravitational force in water',
        explanation:
          'Incorrect. Gravitational force is independent of the medium, whereas electrostatic force depends directly on the medium’s permittivity.',
        misconceptionId: 'misc-coulomb-medium-independent',
      },
      {
        label: 'It increases to 80 F',
        explanation:
          'Incorrect. ε_r appears in the denominator of Coulomb’s law, so higher ε_r reduces the force.',
        misconceptionId: 'misc-permittivity-numerator',
      },
    ],
    correctIndex: 0,
    hint: 'Recall the key difference between Coulomb’s law and Newton’s gravitation on printed page 5 & Example 1.2(c).',
    misconceptionTags: ['misc-coulomb-medium-independent', 'misc-permittivity-numerator'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 5, printedPageEnd: 7, pdfPage: 13, pdfPageEnd: 15, heading: '1.2 (v)–(vi) & Example 1.2' },
  },
  {
    id: 'ch1-q-1-2-1-superposition',
    lessonId: 'ch1-1-2-1',
    sectionNumber: '1.2.1',
    stem: 'Suppose q₁ and q₂ exert force F₁₂ on each other. If a third charge q₃ is brought nearby, what happens to the individual force F₁₂ exerted on q₁ by q₂, and how do we find the total force on q₁?',
    options: [
      {
        label: 'F₁₂ remains unchanged; the total force on q₁ is the vector sum F₁₂ + F₁₃',
        explanation:
          'Correct. By the superposition principle, the pairwise interaction between two charges is unaffected by neighboring charges, and the net force is the vector sum of individual forces.',
      },
      {
        label: 'F₁₂ is blocked by q₃, and we add the scalar magnitudes |F₁₂| + |F₁₃|',
        explanation:
          'Incorrect. Pairwise forces are not blocked by other charges, and forces are vectors that must be added vectorially (taking directions into account).',
        misconceptionId: 'misc-superposition-scalar-sum',
      },
      {
        label: 'The superposition principle is derived directly from Coulomb’s law',
        explanation:
          'Incorrect. As the textbook Note on p. 10 stresses, Coulomb’s law and superposition are independent fundamental principles—neither is derivable from the other.',
        misconceptionId: 'misc-superposition-derived-from-coulomb',
      },
    ],
    correctIndex: 0,
    hint: 'Check both parts of Section 1.2.1 (p. 9–10): does q₃ alter F₁₂, and how are forces combined?',
    misconceptionTags: ['misc-superposition-scalar-sum', 'misc-superposition-derived-from-coulomb'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 9, printedPageEnd: 10, pdfPage: 17, pdfPageEnd: 18, heading: '1.2.1 Superposition principle' },
  },
  {
    id: 'ch1-q-1-3-1-field-independence',
    lessonId: 'ch1-1-3-1',
    sectionNumber: '1.3.1',
    stem: 'At a point P near a source charge +q, a test charge +q₀ experiences a force F, giving electric field E = F/q₀. If q₀ is replaced by +2q₀ at the same point P, what happens to E at point P?',
    options: [
      {
        label: 'E stays the same because both F and q₀ double, and E depends only on the source charge q and distance r',
        explanation:
          'Correct. E = kq/r² r̂ is independent of the test charge q₀; doubling q₀ doubles F = q₀E so the ratio F/q₀ remains identical.',
      },
      {
        label: 'E becomes half as large because q₀ is in the denominator of E = F/q₀',
        explanation:
          'Incorrect. When q₀ doubles, the electrostatic force F on it also doubles, canceling out the factor of 2.',
        misconceptionId: 'misc-field-depends-on-test-charge',
      },
      {
        label: 'E doubles because the test charge doubled',
        explanation:
          'Incorrect. The force F doubles, not the electric field E created by the source charge q.',
        misconceptionId: 'misc-field-vs-force-confusion',
      },
    ],
    correctIndex: 0,
    hint: 'Look at Equation (1.4): E = (1/4πε₀)(q/r²)r̂. Does q₀ appear on the right-hand side?',
    misconceptionTags: ['misc-field-depends-on-test-charge', 'misc-field-vs-force-confusion'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 12, pdfPage: 20, heading: '1.3.1 Important aspects (iii)' },
  },
  {
    id: 'ch1-q-1-3-2-negative-accel',
    lessonId: 'ch1-1-3-2',
    sectionNumber: '1.3.2',
    stem: 'At point A, the net electric field E_A points along +(î + ĵ)/√2. If an electron (charge −e) is placed at A, in which direction does it accelerate?',
    options: [
      {
        label: 'Opposite to E_A, along −(î + ĵ)',
        explanation:
          'Correct. Because F = qE and q = −e is negative, the force and acceleration a = (−e/m)E_A point opposite to the electric field direction.',
      },
      {
        label: 'In the same direction as E_A, along +(î + ĵ)',
        explanation:
          'Incorrect. Only a positive charge accelerates along E_A; a negative charge accelerates opposite to E_A.',
        misconceptionId: 'misc-negative-charge-moves-with-field',
      },
      {
        label: 'Perpendicular to E_A',
        explanation:
          'Incorrect. Electric force qE always lies parallel or antiparallel to E, never perpendicular.',
        misconceptionId: 'misc-electric-force-perpendicular',
      },
    ],
    correctIndex: 0,
    hint: 'Use F = qE with a negative sign q = −e (see Figure 1.5 and Example 1.7).',
    misconceptionTags: ['misc-negative-charge-moves-with-field', 'misc-electric-force-perpendicular'],
    provenance: 'textbook_example',
    modelOrOfficial: 'confirmed_book_item',
    sourceRef: { printedPage: 15, printedPageEnd: 16, pdfPage: 23, pdfPageEnd: 24, heading: 'Example 1.7' },
  },
  {
    id: 'ch1-q-1-3-3-densities',
    lessonId: 'ch1-1-3-3',
    sectionNumber: '1.3.3',
    stem: 'A total charge Q is spread uniformly over a thin flat sheet of surface area A. Which charge density and infinitesimal charge element dq represent this distribution?',
    options: [
      {
        label: 'Surface charge density σ = Q / A (C m⁻²) and dq = σ dA',
        explanation:
          'Correct. A 2D surface uses surface charge density σ = Q/A with SI unit C m⁻² and charge element dq = σ dA (Appendix A1.1).',
      },
      {
        label: 'Linear charge density λ = Q / L (C m⁻¹) and dq = λ dl',
        explanation:
          'Incorrect. λ applies to 1D wires/lines of length L, not a 2D surface area A.',
        misconceptionId: 'misc-charge-density-dimension',
      },
      {
        label: 'Volume charge density ρ = Q / V (C m⁻³) and dq = ρ dV',
        explanation:
          'Incorrect. ρ applies to 3D volumes V, not a 2D sheet.',
        misconceptionId: 'misc-charge-density-dimension',
      },
    ],
    correctIndex: 0,
    hint: 'Match the geometry: length → λ, surface area → σ, volume → ρ.',
    misconceptionTags: ['misc-charge-density-dimension'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 319, printedPageEnd: 320, pdfPage: 327, pdfPageEnd: 328, heading: 'Appendix A1.1' },
  },
  {
    id: 'ch1-q-1-3-4-no-cross',
    lessonId: 'ch1-1-3-4',
    sectionNumber: '1.3.4',
    stem: 'Why can two electric field lines NEVER intersect each other at any point in space?',
    options: [
      {
        label: 'At an intersection point there would be two different tangents (two different E directions), forcing a test charge to move in two directions at once, which is impossible',
        explanation:
          'Correct. Electric field is a unique vector at each point in space; crossing field lines would imply two distinct field directions at a single point.',
      },
      {
        label: 'Because field lines are literal solid wires that collide and bounce off each other',
        explanation:
          'Incorrect. Field lines are visual representations of the vector field, not physical objects or particle paths.',
        misconceptionId: 'misc-field-lines-are-paths',
      },
      {
        label: 'Because electric field lines only exist along straight lines and never bend',
        explanation:
          'Incorrect. Field lines around dipoles and multiple charges curve smoothly; they just cannot cross.',
        misconceptionId: 'misc-field-lines-always-straight',
      },
    ],
    correctIndex: 0,
    hint: 'Recall rule 2 (E is tangent to the field line) and Figure 1.12 on printed page 18.',
    misconceptionTags: ['misc-field-lines-are-paths', 'misc-field-lines-always-straight'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 18, printedPageEnd: 19, pdfPage: 26, pdfPageEnd: 27, heading: '1.3.4 Electric field lines' },
  },
];
