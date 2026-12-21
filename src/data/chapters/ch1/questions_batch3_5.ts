import type { Question } from '../../../types/curriculum';

export const CH1_QUESTIONS_BATCH3_5: Question[] = [
  {
    id: 'ch1-q-1-4-dipole-direction',
    lessonId: 'ch1-1-4-1',
    sectionNumber: '1.4.1',
    stem: 'What is the direction of the electric dipole moment vector p⃗, and how does the equatorial electric field compare with p⃗ at large distance (r ≫ a)?',
    options: [
      {
        label: 'p⃗ points from −q to +q; the far-field equatorial electric field points opposite to p⃗ (along −p⃗)',
        explanation:
          'Correct. By convention p⃗ points from −q to +q; on the axial line E points along +p⃗ (2kp/r³), while on the equatorial plane E points opposite to p⃗ (−kp/r³).',
      },
      {
        label: 'p⃗ points from +q to −q, and equatorial E also points from +q to −q',
        explanation:
          'Incorrect. Electric field lines run from +q to −q outside, which is why p⃗ (−q to +q) and equatorial E (+q to −q) point in opposite directions.',
        misconceptionId: 'misc-dipole-moment-reversed',
      },
      {
        label: 'The far-field dipole formula 2kp/r³ applies accurately even at r = a/2 right between the charges',
        explanation:
          'Incorrect. 2kp/r³ is strictly a far-field (r ≫ a) approximation; at near distances you must use the exact expression with (r² − a²)².',
        misconceptionId: 'misc-dipole-farfield-used-near',
      },
    ],
    correctIndex: 0,
    hint: 'Remember: p⃗ goes −q → +q, while at the equatorial plane E goes from +q toward −q.',
    misconceptionTags: ['misc-dipole-moment-reversed', 'misc-dipole-farfield-used-near'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 20, printedPageEnd: 23, pdfPage: 28, pdfPageEnd: 31, heading: '1.4.1–1.4.2' },
  },
  {
    id: 'ch1-q-1-4-3-torque',
    lessonId: 'ch1-1-4-3',
    sectionNumber: '1.4.3',
    stem: 'An electric dipole is placed in a uniform electric field E⃗. Which statement is ALWAYS true?',
    options: [
      {
        label: 'Net translational force is zero, while torque is τ⃗ = p⃗ × E⃗ (maximum when θ = 90°)',
        explanation:
          'Correct. Equal and opposite forces +qE and −qE cancel in a uniform field (net F = 0) and form a couple τ = pE sinθ.',
      },
      {
        label: 'Torque is maximum when p⃗ is aligned parallel to E⃗ (θ = 0°)',
        explanation:
          'Incorrect. At θ = 0°, sin0° = 0 so torque is zero (aligned equilibrium).',
        misconceptionId: 'misc-torque-max-at-zero',
      },
      {
        label: 'Both net force and torque are zero even in a non-uniform electric field',
        explanation:
          'Incorrect. In a non-uniform field, +q and −q sit in different field strengths, producing a nonzero net force as well as torque (Fig. 1.19).',
        misconceptionId: 'misc-nonuniform-dipole-zero-force',
      },
    ],
    correctIndex: 0,
    hint: 'Check τ = pE sinθ at θ = 0° vs θ = 90°, and compare Fig. 1.18 (uniform) with Fig. 1.19 (non-uniform).',
    misconceptionTags: ['misc-torque-max-at-zero', 'misc-nonuniform-dipole-zero-force'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 24, printedPageEnd: 25, pdfPage: 32, pdfPageEnd: 33, heading: '1.4.3 Torque on dipole' },
  },
  {
    id: 'ch1-q-1-5-equipotential',
    lessonId: 'ch1-1-5-4',
    sectionNumber: '1.5.4',
    stem: 'On the equatorial plane of an electric dipole, the electric potential is V = 0 everywhere. What can you conclude about the electric field E on that plane?',
    options: [
      {
        label: 'V = 0 does NOT mean E = 0; E is nonzero (pointing along −p⃗) and perpendicular to the equatorial equipotential plane',
        explanation:
          'Correct. E depends on the spatial rate of change (−dV/dr), not on the value of V at a single surface; on the equatorial plane E = −kp/(r²+a²)^(3/2) ≠ 0.',
      },
      {
        label: 'Since V = 0 everywhere on the plane, E must also be 0 everywhere on that plane',
        explanation:
          'Incorrect. Moving off the plane along the dipole axis immediately changes V from 0 to ± values, so the gradient perpendicular to the plane is nonzero.',
        misconceptionId: 'misc-zero-potential-means-zero-field',
      },
      {
        label: 'Moving a charge +q from one point to another along the equatorial plane requires positive work W = qE',
        explanation:
          'Incorrect. Because the whole plane is an equipotential surface (V_A = V_B = 0), work W = q(V_B − V_A) = 0.',
        misconceptionId: 'misc-work-nonzero-on-equipotential',
      },
    ],
    correctIndex: 0,
    hint: 'Compare 1.5.3 Case (iii) (V = 0 on equatorial plane) with 1.4.2 Case (ii) (E_eq ≠ 0)!',
    misconceptionTags: ['misc-zero-potential-means-zero-field', 'misc-work-nonzero-on-equipotential'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 31, printedPageEnd: 32, pdfPage: 39, pdfPageEnd: 40, heading: '1.5.3–1.5.4' },
  },
  {
    id: 'ch1-q-1-6-gauss-zero-flux',
    lessonId: 'ch1-1-6-3',
    sectionNumber: '1.6.3',
    stem: 'The net electric flux through a closed Gaussian surface is found to be zero (Φ_E = 0). Which conclusion is guaranteed by Gauss’s law?',
    options: [
      {
        label: 'The net enclosed charge inside the surface is zero (Q_encl = 0), though E at points on the surface may still be nonzero due to external charges',
        explanation:
          'Correct. By Gauss’s law Φ_E = Q_encl/ε₀, zero net flux guarantees Q_encl = 0 (entering flux equals leaving flux), NOT that E = 0 everywhere on the surface.',
      },
      {
        label: 'The electric field E must be zero at every point on the closed surface',
        explanation:
          'Incorrect. An external charge (like −10q outside the cube in Example 1.18) creates nonzero E on the surface, with incoming flux canceling outgoing flux.',
        misconceptionId: 'misc-zero-flux-means-zero-field',
      },
      {
        label: 'There cannot be any positive or negative charges inside the surface, not even equal +q and −q together',
        explanation:
          'Incorrect. Equal +q and −q inside give Q_encl = +q − q = 0, which also produces zero net flux.',
        misconceptionId: 'misc-zero-net-charge-means-no-charges',
      },
    ],
    correctIndex: 0,
    hint: 'Recall Gauss’s law discussion point (iv) and Example 1.18 on printed page 41.',
    misconceptionTags: ['misc-zero-flux-means-zero-field', 'misc-zero-net-charge-means-no-charges'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 40, printedPageEnd: 41, pdfPage: 48, pdfPageEnd: 49, heading: '1.6.3 Gauss law' },
  },
];
