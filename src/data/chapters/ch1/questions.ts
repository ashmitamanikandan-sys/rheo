import type { Question } from '../../../types/curriculum';

export const CH1_QUESTIONS: Question[] = [
  {
    id: 'ch1-q-1-1-contact',
    lessonId: 'ch1-1-1',
    sectionNumber: '1.1',
    stem: 'You are standing still on a stone floor. Gravity pulls you downward, and the floor exerts an upward normal force on your feet. What is the fundamental physical origin of that upward normal force?',
    options: [
      {
        label: 'Electromagnetic interaction between the atoms on the Earth’s surface and the atoms in your feet',
        explanation:
          'Correct. Every everyday force we experience except gravity—including normal force, friction, and tension—arises from electromagnetic interactions between atoms.',
      },
      {
        label: 'A separate anti-gravity force generated inside your shoes whenever you stand',
        explanation:
          'Incorrect. Shoes do not generate an anti-gravity force; Newton’s independent contact forces are unified at the atomic level as electromagnetic interactions.',
        misconceptionId: 'misc-normal-is-antigravity',
      },
      {
        label: 'Pure gravitational repulsion between the mass of the floor and the mass of your feet',
        explanation:
          'Incorrect. Gravity between masses is strictly attractive, never repulsive. The upward support comes from atomic electromagnetic forces.',
        misconceptionId: 'misc-gravity-repels',
      },
      {
        label: 'Nuclear fusion occurring between the atoms of the floor and your feet',
        explanation:
          'Incorrect. Atoms do not fuse when touching; only their outer atomic regions interact via electromagnetic forces.',
        misconceptionId: 'misc-contact-nuclear',
      },
    ],
    correctIndex: 0,
    hint: 'Recall the textbook’s core claim on printed page 1: except gravity, what force family explains tension, normal force, and friction?',
    misconceptionTags: ['misc-normal-is-antigravity', 'misc-gravity-repels', 'misc-contact-nuclear'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 1, printedPageEnd: 2, pdfPage: 9, pdfPageEnd: 10, heading: '1.1 Introduction' },
    relatedStepId: 'ch1-1-1-s5',
  },
  {
    id: 'ch1-q-1-1-scope',
    lessonId: 'ch1-1-1',
    sectionNumber: '1.1',
    stem: 'Which physical situation belongs directly to Electrostatics as defined in Section 1.1?',
    options: [
      {
        label: 'Studying the forces and properties of electric charges that remain stationary (at rest)',
        explanation:
          'Correct. Electrostatics is defined in Section 1.1 as the branch of electricity that deals with stationary charges.',
      },
      {
        label: 'Measuring steady electric current flowing continuously through a copper household wire',
        explanation:
          'Incorrect. Continuous flow of charges is current electricity (Chapter 2), whereas electrostatics deals with charges at rest.',
        misconceptionId: 'misc-electrostatics-includes-steady-current',
      },
      {
        label: 'Calculating the orbital speed of planets around the Sun under gravity',
        explanation:
          'Incorrect. Planetary orbits are governed by gravity, not stationary electric charges.',
        misconceptionId: 'misc-gravity-vs-electrostatics',
      },
    ],
    correctIndex: 0,
    hint: 'Look at the two parts of the word "electro-statics" ("static" = stationary / at rest).',
    misconceptionTags: ['misc-electrostatics-includes-steady-current', 'misc-gravity-vs-electrostatics'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 2, pdfPage: 10, heading: '1.1 Introduction' },
    relatedStepId: 'ch1-1-1-s8',
  },
  {
    id: 'ch1-q-1-1-1-rods',
    lessonId: 'ch1-1-1-1',
    sectionNumber: '1.1.1',
    stem: 'In Figure 1.1, a rubber rod rubbed with fur hangs from a thread. When a glass rod rubbed with silk is brought near it, what happens and why?',
    options: [
      {
        label: 'They attract each other because the glass rod is positively charged (+) and the rubber rod is negatively charged (−).',
        explanation:
          'Correct. By Franklin’s convention, glass rubbed with silk is positive (+) and rubber rubbed with fur is negative (−), and unlike charges attract each other.',
      },
      {
        label: 'They repel each other because both rods gained charge by rubbing.',
        explanation:
          'Incorrect. Rubbing different material pairs produces opposite kinds of charge on glass/silk versus rubber/fur; only like charges repel.',
        misconceptionId: 'misc-all-rubbed-rods-same-charge',
      },
      {
        label: 'They attract each other because both rods carry positive (+) charge.',
        explanation:
          'Incorrect. Two positively charged objects carry like charges and therefore repel, not attract.',
        misconceptionId: 'misc-like-charges-attract',
      },
      {
        label: 'Nothing happens because rubber is an insulator and cannot hold electric charge.',
        explanation:
          'Incorrect. An insulator holds charge locally where it is rubbed (which is why amber and rubber rods stay charged when suspended by an insulating thread).',
        misconceptionId: 'misc-insulators-cannot-be-charged',
      },
    ],
    correctIndex: 0,
    hint: 'Check Benjamin Franklin’s sign convention for glass + silk vs rubber + fur, then apply the attraction/repulsion rule.',
    misconceptionTags: [
      'misc-all-rubbed-rods-same-charge',
      'misc-like-charges-attract',
      'misc-insulators-cannot-be-charged',
    ],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: {
      printedPage: 2,
      printedPageEnd: 3,
      pdfPage: 10,
      pdfPageEnd: 11,
      heading: '1.1.1 Historical background of electric charges',
      figureNumbers: ['1.1'],
    },
    relatedStepId: 'ch1-1-1-1-s6',
  },
  {
    id: 'ch1-q-1-1-2-conservation',
    lessonId: 'ch1-1-1-2',
    sectionNumber: '1.1.2',
    stem: 'When a neutral glass rod is rubbed with a neutral silk cloth, the glass rod gains a charge of +q. What must be the charge on the silk cloth, and why?',
    options: [
      {
        label: '−q, because rubbing only transferred negative charge from the glass to the silk while total charge stayed zero',
        explanation:
          'Correct. By conservation of charge, charges are neither created nor destroyed; (+q) + (−q) = 0, matching the initial neutral total.',
      },
      {
        label: '+q, because rubbing creates equal positive charge on both objects',
        explanation:
          'Incorrect. That would make total charge +2q starting from 0, violating conservation of electric charge.',
        misconceptionId: 'misc-rubbing-creates-charge',
      },
      {
        label: '0, because only the glass rod was charged while the silk cloth acted as a catalyst',
        explanation:
          'Incorrect. Negative charges moved from the glass onto the silk, leaving glass short of negative charge (+q) and silk with excess negative charge (−q).',
        misconceptionId: 'misc-cloth-stays-neutral',
      },
    ],
    correctIndex: 0,
    hint: 'Add the charge on glass and the charge on silk before rubbing (0 + 0 = 0). By conservation, the sum after rubbing must still equal zero.',
    misconceptionTags: ['misc-rubbing-creates-charge', 'misc-cloth-stays-neutral'],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 3, pdfPage: 11, heading: '1.1.2 (ii) Conservation of charges' },
    relatedStepId: 'ch1-1-1-2-s3',
  },
  {
    id: 'ch1-q-1-1-2-quantisation',
    lessonId: 'ch1-1-1-2',
    sectionNumber: '1.1.2',
    stem: 'Which of the following net charges CANNOT exist on an isolated physical object in nature? (Use e = 1.6 × 10⁻¹⁹ C)',
    options: [
      {
        label: '+2.4 × 10⁻¹⁹ C',
        explanation:
          'Correct (this charge cannot exist on an isolated body). Dividing by e = 1.6 × 10⁻¹⁹ C gives n = 2.4 / 1.6 = 1.5, which is NOT an integer, violating q = ne.',
      },
      {
        label: '+3.2 × 10⁻¹⁹ C',
        explanation:
          'Incorrect choice — this charge CAN exist because q/e = 3.2 / 1.6 = +2 (an exact integer).',
        misconceptionId: 'misc-quantisation-arithmetic',
      },
      {
        label: '−4.8 × 10⁻¹⁹ C',
        explanation:
          'Incorrect choice — this charge CAN exist because q/e = −4.8 / 1.6 = −3 (an exact integer).',
        misconceptionId: 'misc-quantisation-negative-invalid',
      },
      {
        label: '0 C',
        explanation:
          'Incorrect choice — 0 C corresponds to n = 0 (electrically neutral), which is explicitly allowed in q = ne.',
        misconceptionId: 'misc-zero-charge-not-allowed',
      },
    ],
    correctIndex: 0,
    hint: 'Divide each option by e = 1.6 × 10⁻¹⁹ C to find n = q/e. Quantisation requires n to be a whole integer (0, ±1, ±2, ...).',
    misconceptionTags: [
      'misc-quantisation-arithmetic',
      'misc-quantisation-negative-invalid',
      'misc-zero-charge-not-allowed',
    ],
    provenance: 'authored_concept_check',
    modelOrOfficial: 'authored_model',
    sourceRef: { printedPage: 4, pdfPage: 12, heading: '1.1.2 (iii) Quantisation of charges' },
    relatedStepId: 'ch1-1-1-2-s5',
  },
  {
    id: 'ch1-q-1-1-2-ex1-1-formula',
    lessonId: 'ch1-1-1-2',
    sectionNumber: '1.1.2',
    stem: 'Example 1.1: "Calculate the number of electrons in one coulomb of negative charge." Before substituting numbers, which relation correctly isolates the number of electrons n?',
    options: [
      {
        label: 'n = |q| / e',
        explanation:
          'Correct. Starting from q = ne (Equation 1.1), dividing both sides by e isolates n = q/e. Using magnitude 1 C / (1.6 × 10⁻¹⁹ C) gives the count of electrons.',
      },
      {
        label: 'n = q × e',
        explanation:
          'Incorrect. Multiplying C × C would give units of C² instead of a dimensionless count, and produces a tiny number (~10⁻¹⁹) instead of a huge electron count.',
        misconceptionId: 'misc-algebra-rearrangement-multiply',
      },
      {
        label: 'n = e / |q|',
        explanation:
          'Incorrect. Dividing e by q inverts the ratio, giving how many coulombs per electron (~1.6 × 10⁻¹⁹ C/electron) instead of electrons per coulomb.',
        misconceptionId: 'misc-inverted-ratio',
      },
    ],
    correctIndex: 0,
    hint: 'Start from q = n × e. To get n alone on one side, divide both sides by e — and check that the unit coulomb cancels!',
    misconceptionTags: ['misc-algebra-rearrangement-multiply', 'misc-inverted-ratio'],
    provenance: 'textbook_example',
    modelOrOfficial: 'confirmed_book_item',
    sourceRef: {
      printedPage: 4,
      pdfPage: 12,
      heading: 'Example 1.1',
      exampleNumbers: ['1.1'],
    },
    relatedStepId: 'ch1-1-1-2-s7',
  },
];
