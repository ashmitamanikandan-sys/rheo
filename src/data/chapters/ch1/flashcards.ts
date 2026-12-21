import type { Flashcard } from '../../../types/curriculum';

export const CH1_FLASHCARDS: Flashcard[] = [
  {
    id: 'ch1-fc-1',
    chapterId: 'ch1',
    sectionNumber: '1.1',
    prompt: 'What is the fundamental origin of everyday contact forces such as normal force, tension, and friction?',
    answer:
      'Electromagnetic interactions between the atoms of the objects in contact (every everyday force we experience except gravity is electromagnetic in nature).',
    sourceRef: { printedPage: 1, pdfPage: 9, heading: '1.1 Introduction' },
  },
  {
    id: 'ch1-fc-2',
    chapterId: 'ch1',
    sectionNumber: '1.1',
    prompt: 'Define Electrostatics.',
    answer: 'The branch of electricity which deals with stationary charges (charges at rest) and related phenomena.',
    sourceRef: { printedPage: 2, pdfPage: 10, heading: '1.1 Introduction' },
  },
  {
    id: 'ch1-fc-3',
    chapterId: 'ch1',
    sectionNumber: '1.1.1',
    prompt: 'What is triboelectric charging? Give Benjamin Franklin’s sign convention for glass rubbed with silk and rubber/amber rubbed with fur.',
    answer:
      'Charging objects through rubbing (friction transferring charge between objects). By Franklin’s convention, a glass rod rubbed with silk becomes positively charged (+), while amber or a rubber rod rubbed with fur becomes negatively charged (−).',
    sourceRef: { printedPage: 2, pdfPage: 10, heading: '1.1.1 Historical background of electric charges' },
  },
  {
    id: 'ch1-fc-4',
    chapterId: 'ch1',
    sectionNumber: '1.1.2',
    prompt: 'State the law of conservation of total electric charge.',
    answer:
      'The total electric charge in the universe is constant and charge can neither be created nor be destroyed. In any physical process, the net change in charge is always zero.',
    sourceRef: { printedPage: 3, pdfPage: 11, heading: '1.1.2 (ii) Conservation of charges' },
  },
  {
    id: 'ch1-fc-5',
    chapterId: 'ch1',
    sectionNumber: '1.1.2',
    prompt: 'State quantisation of electric charge, the value of e (Millikan), and how many electrons make 1 C.',
    answer:
      'q = ne, where n is any integer (0, ±1, ±2, ...) and e = 1.6 × 10⁻¹⁹ C (Millikan). In 1 C of negative charge, n = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.',
    sourceRef: { printedPage: 4, pdfPage: 12, heading: '1.1.2 (iii) Quantisation of charges & Example 1.1' },
  },
  {
    id: 'ch1-fc-6',
    chapterId: 'ch1',
    sectionNumber: '1.2',
    prompt: 'State Coulomb’s law in vector form and give the numerical value of ε₀ and 1/(4πε₀).',
    answer: 'F⃗₂₁ = [1/(4πε₀)] (q₁q₂/r²) r̂₁₂, with ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻² and 1/(4πε₀) = 9 × 10⁹ N m² C⁻².',
    sourceRef: { printedPage: 5, pdfPage: 13, heading: '1.2 Coulomb’s Law' },
  },
  {
    id: 'ch1-fc-7',
    chapterId: 'ch1',
    sectionNumber: '1.4.2',
    prompt: 'Compare the electric field due to a dipole on its axial line vs equatorial plane for r >> a.',
    answer: 'E⃗_axial = 2p⃗/(4πε₀r³) (parallel to p⃗), whereas E⃗_eq = −p⃗/(4πε₀r³) (antiparallel to p⃗). Magnitude ratio |E_axial| : |E_eq| = 2 : 1.',
    sourceRef: { printedPage: 22, pdfPage: 30, heading: '1.4.2 Electric field due to a dipole' },
  },
  {
    id: 'ch1-fc-8',
    chapterId: 'ch1',
    sectionNumber: '1.5.2',
    prompt: 'How are electric field and electrostatic potential related in 1D and 3D?',
    answer: 'E_x = −dV/dx in 1D; in 3D, E⃗ = −(∂V/∂x î + ∂V/∂y ĵ + ∂V/∂z k̂). Potential decreases in the direction of E⃗.',
    sourceRef: { printedPage: 30, pdfPage: 38, heading: '1.5.2 Relation between electric field and potential' },
  },
  {
    id: 'ch1-fc-9',
    chapterId: 'ch1',
    sectionNumber: '1.6.4',
    prompt: 'List the three classic Gauss’s law electric fields: infinite wire (λ), infinite sheet (σ), and spherical shell (Q, radius R).',
    answer: 'Line: λ/(2πε₀r); Sheet: σ/(2ε₀) (uniform!); Shell: Q/(4πε₀r²) outside (r ≥ R), and 0 everywhere inside (r < R).',
    sourceRef: { printedPage: 41, pdfPage: 49, heading: '1.6.4 Applications of Gauss Law' },
  },
  {
    id: 'ch1-fc-10',
    chapterId: 'ch1',
    sectionNumber: '1.7.1',
    prompt: 'Contrast E inside a conductor vs inside a dielectric in an external field E_ext.',
    answer: 'Conductor: free electrons cancel E_ext completely so E_inside = 0. Dielectric: bound dipole charges produce weaker E_int, so net field is E = E_ext / ε_r ≠ 0.',
    sourceRef: { printedPage: 46, pdfPage: 54, heading: '1.7.1 & 1.7.5 Conductors vs Dielectrics' },
  },
  {
    id: 'ch1-fc-11',
    chapterId: 'ch1',
    sectionNumber: '1.8.4',
    prompt: 'What happens to C, Q, V, E, and U when a dielectric slab (ε_r) fills a capacitor (a) isolated (battery disconnected) vs (b) battery connected?',
    answer: 'Isolated (Q const): C↑ ε_r×, V↓ 1/ε_r, E↓ 1/ε_r, U↓ 1/ε_r. Connected (V const): C↑ ε_r×, Q↑ ε_r×, E const, U↑ ε_r×.',
    sourceRef: { printedPage: 57, pdfPage: 65, heading: '1.8.4 Effect of Dielectrics in Capacitors' },
  },
  {
    id: 'ch1-fc-12',
    chapterId: 'ch1',
    sectionNumber: '1.9.4',
    prompt: 'State the two working principles and maximum potential scale of a Van de Graaff generator.',
    answer: 'Electrostatic induction and action at points (corona discharge); produces ~10⁷ V (10 MV), enclosed in high-pressure gas chamber to minimize leakage.',
    sourceRef: { printedPage: 66, pdfPage: 74, heading: '1.9.4 Van de Graaff Generator' },
  },
];
