import type { MemoryBankEntry } from '../../../types/curriculum';

export const CH1_MEMORY: MemoryBankEntry[] = [
  {
    id: 'ch1-m-contact-forces',
    chapterId: 'ch1',
    sectionNumber: '1.1',
    title: 'Why Everyday Contact Forces Are Electromagnetic',
    analogy:
      'Think of two bristled brushes pushed together: the wooden backs never actually touch because the outer bristles push against each other first. Similarly, atoms have outer electron clouds that repel neighboring outer electron clouds before nuclei get close.',
    analogyLimit:
      'Atoms are not solid bristles—their repulsion comes from electromagnetic forces (and at deeper quantum levels, electron shells resisting overlap), not mechanical stiffness.',
    mnemonic: 'G-E: Gravity pulls down; Electromagnetism holds everything else up (Normal, Friction, Tension).',
    formulaRecognition: 'Qualitative foundation — no numerical formula in 1.1; sets up electrostatic forces.',
    examAnchor:
      'State clearly that except gravity, everyday mechanical contact forces (push, normal force, static/kinetic friction, string tension) originate from electromagnetic interactions between atoms.',
  },
  {
    id: 'ch1-m-glass-rubber',
    chapterId: 'ch1',
    sectionNumber: '1.1.1',
    title: 'Glass–Silk vs Rubber–Fur Charge Signs',
    analogy:
      'Like handing loose coins from one pocket to another: neither pocket creates new coins—the giver ends up positive (electron-deficient) and the taker ends up negative (electron-rich).',
    analogyLimit:
      'In metals/insulators, only electrons move during rubbing; positive nuclei stay fixed in the solid lattice.',
    mnemonic: 'Glass Gives electrons to silk → Glass (+) ; Rubber/Amber Receives electrons → Rubber (−).',
    formulaRecognition: 'Identify attraction (unlike) vs repulsion (like) and Franklin’s + / − convention.',
    examAnchor:
      'Define triboelectric charging, Franklin’s convention (glass with silk = positive, amber/rubber with fur = negative), and the rule: like charges repel, unlike charges attract.',
  },
  {
    id: 'ch1-m-quantisation',
    chapterId: 'ch1',
    sectionNumber: '1.1.2',
    title: 'Charge Conservation and Quantisation (q = ne)',
    analogy:
      'Buying eggs or standard 1-rupee coins: you can pay ₹5 or ₹6, never ₹5.37 in whole 1-rupee coins. Every observable charge packet is an exact whole-number multiple of e.',
    analogyLimit:
      'For huge totals like ~10¹⁸ charges (1 C), adding one electron is as unnoticeable as adding one grain of sand to a beach—so macroscopic charge looks smooth/continuous.',
    mnemonic: 'q = n e : integer count (n) × elementary packet (1.6 × 10⁻¹⁹ C).',
    formulaRecognition: 'Use n = q / e whenever counting electrons or checking if a charge value is physically possible.',
    examAnchor:
      'State both laws verbatim in spirit: total charge in the universe is constant (net Δq = 0), and q = ne with e = 1.6 × 10⁻¹⁹ C (Millikan); remember Example 1.1: 1 C = 6.25 × 10¹⁸ electrons.',
  },
  {
    id: 'ch1-m-dipole-axial-eq',
    chapterId: 'ch1',
    sectionNumber: '1.4.2',
    title: 'Axial (+2p) vs Equatorial (−p) Dipole Field',
    analogy:
      'Standing along a bar magnet/dipole axis pulls strongly WITH p⃗ (+2 factor), while standing perpendicular on the bisector gives a weaker field pointing AGAINST p⃗ (−1 factor).',
    analogyLimit:
      'The 2:1 ratio and 1/r³ falloff hold only in the far-field point-dipole limit r >> a.',
    mnemonic: 'A-2-P vs E-1-Opposite: Axial = +2p/(4πε₀r³), Equatorial = −p/(4πε₀r³).',
    formulaRecognition: 'Use r⁻³ when r >> a is stated or p is given in C m.',
    examAnchor:
      'Write both directions relative to p⃗ carefully and highlight |E_axial| = 2|E_eq| in 5-mark derivations.',
  },
  {
    id: 'ch1-m-dielectric-capacitor',
    chapterId: 'ch1',
    sectionNumber: '1.8.4',
    title: 'Dielectric Insertion: Isolated (Q fixed) vs Connected (V fixed)',
    analogy:
      'Think of Q as water in a sealed tank (battery disconnected: total Q trapped, level V drops when tank widens C) vs connected to a reservoir (battery connected: level V fixed, pump pushes extra Q in when C widens).',
    analogyLimit:
      'A dielectric widens capacitance by polarizing internally and reducing E for a given Q.',
    mnemonic: 'Disconnected = Q constant → V, E, U all ÷ ε_r. Connected = V constant → Q, U both × ε_r.',
    formulaRecognition: 'Always identify first whether the battery was disconnected BEFORE or kept connected DURING slab insertion.',
    examAnchor:
      'TN Board Table 1.2 (p. 59) comparison is one of the highest-frequency 3/5-mark questions in Unit 1.',
  },
  {
    id: 'ch1-m-curvature-action',
    chapterId: 'ch1',
    sectionNumber: '1.9.1',
    title: 'Action at Points (σ ∝ 1/r)',
    analogy:
      'Crowding equal-voltage charge onto a tiny marble vs a large basketball leaves the marble’s surface packed much tighter—sharp needle tips concentrate charge so fiercely that nearby air ionizes.',
    analogyLimit:
      'Requires connected conductors in electrostatic equilibrium sharing one potential V.',
    mnemonic: 'Sharp Radius → Sky-high σ (σ r = const) → Air Ionization (Corona).',
    formulaRecognition: 'Connected spheres: q₁/r₁ = q₂/r₂ and σ₁r₁ = σ₂r₂.',
    examAnchor:
      'Connects directly to 1.9.2 Corona discharge, 1.9.3 Lightning arrester ("diverts, does not stop"), and 1.9.4 Van de Graaff generator.',
  },
];
