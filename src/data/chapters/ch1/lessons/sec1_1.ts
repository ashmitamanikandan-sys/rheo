import type { Lesson } from '../../../../types/curriculum';

export const LESSON_1_1: Lesson = {
  id: 'ch1-1-1',
  sectionId: 'ch1-1-1',
  chapterId: 'ch1',
  sectionNumber: '1.1',
  title: 'Introduction to Electrostatics',
  type: 'concept',
  usesVisualStage: true,
  purpose:
    'Discover why everyday forces we treat as separate pushes and pulls (normal force, friction, tension) actually arise from electromagnetic interactions between atoms, and define what Electrostatics studies.',
  prerequisites: [
    {
      id: 'pre-force',
      title: 'What is a force?',
      plainExplanation:
        'A force is simply a push or a pull acting on an object that can start, stop, or bend its motion, or keep it balanced against another pull.',
      formalTerm: 'Force (F, measured in newton, N)',
    },
    {
      id: 'pre-atom',
      title: 'What are solid objects made of?',
      plainExplanation:
        'Every solid object—your hand, a wooden block, the floor—is built from unimaginably tiny building blocks called atoms. Each atom has a tiny center (+) wrapped by an outer electron cloud (−).',
      formalTerm: 'Atom (positively charged nucleus + negatively charged electrons)',
    },
    {
      id: 'pre-gravity',
      title: 'Gravitational pull',
      plainExplanation:
        'Earth pulls every object with mass downward toward its center. That downward pull is gravity (your weight).',
      formalTerm: 'Gravitational force',
    },
  ],
  learningOutcomes: [
    'Explain why pushing an object, standing on the ground (normal force), and friction are all electromagnetic at the atomic scale.',
    'Distinguish gravitational force from electromagnetic contact forces.',
    'Define Electrostatics accurately as the study of stationary charges.',
  ],
  assumptions: [
    'Everyday solid matter is composed of electrically neutral atoms whose outer electron clouds interact first when objects come near each other.',
  ],
  sourceRefs: [
    {
      printedPage: 1,
      printedPageEnd: 2,
      pdfPage: 9,
      pdfPageEnd: 10,
      heading: '1.1 INTRODUCTION',
    },
  ],
  steps: [
    {
      id: 'ch1-1-1-s1',
      role: 'purpose',
      title: 'Why Are Everyday Pushes Actually Electrical?',
      plainLanguageFirst:
        'In Class XI, pushes, friction, rope tension, and gravity felt like completely different forces. Yet almost every force you touch or feel in daily life shares one hidden origin.',
      explanation:
        'Newton treated gravitational force, tension, friction, and normal force as separate natural forces. Modern physics shows that except gravity, all everyday contact forces originate from electromagnetic forces acting between atoms.',
      examEssential: 'Except gravity, all everyday forces (tension, normal force, friction) are electromagnetic in nature.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'overview-unlabelled',
      altText: 'Three everyday scenes: a hand pushing a block, a person standing on Earth, and a block sliding with friction.',
      branchIds: ['b-11-simpler-all-forces', 'b-11-why-not-gravity', 'b-11-term-em', 'b-11-deep-atom'],
    },
    {
      id: 'ch1-1-1-s2',
      role: 'prerequisite',
      title: 'Inside the Surfaces That "Touch"',
      plainLanguageFirst:
        'Before looking at how objects push each other, zoom into what every object is made of: atoms.',
      explanation:
        'Matter is made of atoms. Each atom has a tiny positively charged center (nucleus) surrounded by negatively charged electrons on the outside. Because the negative electrons form the outer boundary of every atom, they meet first whenever two objects get close.',
      prerequisiteRefs: ['pre-atom', 'pre-force'],
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'atom-primer',
      labels: ['Nucleus (+)', 'Electron cloud (−)'],
      altText: 'Schematic cross-section of a neutral atom showing a central positive nucleus surrounded by an outer negative electron cloud.',
    },
    {
      id: 'ch1-1-1-s3',
      role: 'event',
      title: 'Example 1: Pushing an Object with Your Hand',
      plainLanguageFirst:
        'When your palm pushes a box, you feel a solid barrier—yet your atoms never actually fuse with the box’s atoms.',
      explanation:
        'As your hand approaches the object, the atoms in your hand interact electromagnetically with the atoms in the object. The outer electron clouds repel across a tiny atomic gap, transmitting the push.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'push-interaction',
      labels: ['Hand atoms', 'Object atoms', 'EM repulsion'],
      altText: 'Hand atoms and object atoms facing each other with opposing electromagnetic repulsion arrows.',
    },
    {
      id: 'ch1-1-1-s4',
      role: 'event',
      title: 'Example 2: Standing on Earth (Normal Force)',
      plainLanguageFirst:
        'Gravity pulls you straight down toward Earth’s center. Why don’t you sink right through the floor?',
      explanation:
        'Earth’s gravity pulls you downward, and the floor exerts an upward normal force to balance it. That upward normal force arises from the electromagnetic interaction between atoms on Earth’s surface and atoms in your feet.',
      prerequisiteRefs: ['pre-gravity'],
      examEssential: 'We stand on Earth without sinking because atomic electromagnetic forces create the upward normal force balancing gravity.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'normal-vs-gravity',
      labels: ['Gravity (down)', 'Normal force N (up)', 'Surface atoms'],
      altText: 'Free-body forces on a standing person: downward gravitational arrow balanced by upward normal force from atomic surface repulsion.',
    },
    {
      id: 'ch1-1-1-s5',
      role: 'event',
      title: 'Example 3: Static and Kinetic Friction',
      plainLanguageFirst:
        'Try sliding a heavy book across a table: something grips and resists the slide even before it moves, and keeps dragging while it slides.',
      explanation:
        'Both static friction (resisting start of motion) and kinetic friction (resisting ongoing sliding) arise from electromagnetic interactions between atoms of the moving object and atoms of the surface.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'friction-interaction',
      labels: ['Intended motion', 'Friction (EM origin)', 'Atomic contact peaks'],
      altText: 'Block pushed rightward over a surface showing leftward friction arising at atomic surface peaks.',
    },
    {
      id: 'ch1-1-1-s6',
      role: 'check',
      title: 'Concept Check: Origin of Normal Force',
      explanation: 'Verify that you can distinguish gravity from the electromagnetic origin of everyday contact forces before moving to the formal definition.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'normal-vs-gravity',
      altText: 'Standing person force diagram showing gravity downward and normal force upward.',
      checkId: 'ch1-q-1-1-contact',
    },
    {
      id: 'ch1-1-1-s7',
      role: 'theory',
      title: 'Defining Electrostatics',
      plainLanguageFirst:
        'Now that we see why electrical forces matter everywhere, where do we begin studying them? Start with the simplest case: charges that stay put.',
      explanation:
        'Volume I of Class XII Physics develops the principles of electromagnetism systematically. This first unit focuses on stationary charges—charges at rest—and related phenomena. This branch of electricity is called Electrostatics.',
      examEssential: 'Electrostatics is the branch of electricity that deals with stationary charges and related phenomena.',
      enrichmentNote:
        'Chapter 2 moves from stationary charges to moving charges (current electricity), and Chapters 3–5 connect electricity with magnetism and electromagnetic waves.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'overview-unlabelled',
      altText: 'Overview of everyday electromagnetic contact phenomena introducing Electrostatics.',
    },
    {
      id: 'ch1-1-1-s8',
      role: 'check',
      title: 'Concept Check: Scope of Electrostatics',
      explanation: 'Check what distinguishes electrostatics from later chapters.',
      sceneId: 'scene-ch1-1-1',
      sceneStateId: 'overview-unlabelled',
      altText: 'Overview of Electrostatics scope.',
      checkId: 'ch1-q-1-1-scope',
    },
  ],
  formulaIds: [],
  derivationIds: [],
  quizIds: ['ch1-q-1-1-contact', 'ch1-q-1-1-scope'],
  textbookExcerpts: [
    {
      id: 'tb-1-1-a',
      heading: 'Unit 1 Learning Objectives & 1.1 Introduction',
      printedPage: 1,
      pdfPage: 9,
      verbatimExcerpt:
        'Electromagnetism is one of the most important branches of physics. The technological developments of the modern 21st century are primarily due to our understanding of electromagnetism. The forces we experience in everyday life are electromagnetic in nature except gravity.\n\nIn standard XI, we studied about the gravitational force, tension, friction, normal force etc. Newton treated them to be independent of each other with each force being a separate natural force. But what is the origin of all these forces? It is now understood that except gravity, all forces which we experience in every day life (tension in the string, normal force from the surface, friction etc.) arise from electromagnetic forces within the atoms.',
      keyPhrases: [
        'electromagnetic in nature except gravity',
        'tension in the string, normal force from the surface, friction',
        'electromagnetic forces within the atoms',
      ],
    },
    {
      id: 'tb-1-1-b',
      heading: '1.1 Examples (i)–(iii) & Definition of Electrostatics',
      printedPage: 2,
      pdfPage: 10,
      verbatimExcerpt:
        '(i) When an object is pushed, the atoms in our hand interact with the atoms in the object and this interaction is basically electromagnetic in nature.\n(ii) When we stand on Earth\'s surface, the gravitational force on us acts downwards and the normal force acts upward to counter balance the gravitational force. What is the origin of this normal force? It arises due to the electromagnetic interaction of atoms on the surface of the Earth with the atoms present in the feet of the person.\n(iii) When an object is moved on a surface, static friction resists the motion of the object. This static friction arises due to electromagnetic interaction between the atoms present in the object and atoms on the surface. Kinetic friction also has similar origin.\n\nThis unit deals with the behaviour and other related phenomena of charges at rest. This branch of electricity which deals with stationary charges is called Electrostatics.',
      keyPhrases: ['branch of electricity which deals with stationary charges is called Electrostatics'],
      suggestedExamGuide: {
        label: 'Suggested exam-writing guide (authored study aid, not an official marking scheme)',
        points: [
          'Define electrostatics in one clean sentence: branch of electricity dealing with stationary charges.',
          'For 2/3-mark conceptual questions on everyday contact forces, state that except gravity, normal force, tension, and friction arise from electromagnetic interactions between atoms, and give 1–2 concrete textbook examples (standing on Earth / pushing an object).',
        ],
      },
    },
  ],
  misconceptionIds: [
    'misc-normal-is-antigravity',
    'misc-gravity-repels',
    'misc-contact-nuclear',
    'misc-electrostatics-includes-steady-current',
    'misc-gravity-vs-electrostatics',
  ],
  entryModes: {
    scratchStartStepId: 'ch1-1-1-s1',
    normalStartStepId: 'ch1-1-1-s3',
    scratchSummary: 'Begins with atoms, electrons, nuclei & what a force is before everyday contact examples.',
    normalSummary: 'Starts directly at the everyday contact-force examples (push, standing on Earth, friction).',
  },
  extraPoints: [
    'Only the four fundamental interactions exist in physics: gravitational, electromagnetic, strong nuclear, and weak nuclear.',
    'Because nuclear forces act over ~10⁻¹⁵ m and atoms measure ~10⁻¹⁰ m, ordinary macroscopic contact forces are purely electromagnetic.',
  ],
  branches: {
    'b-11-simpler-all-forces': {
      id: 'b-11-simpler-all-forces',
      kind: 'simpler',
      triggerLabel: 'Simpler: why are pushes electrical?',
      title: 'Why Every Touch Is an Electrical Push',
      explanation:
        'Imagine two balloons covered with tiny invisible minus-charge clouds on their outside. Before their hard centers ever touch, the two minus clouds push each other away. Your hand and a wooden box work the same way—outer electrons repel outer electrons!',
      analogy: 'Two soft magnetic/charge cushions meeting before wood or bone ever merges.',
      subBranchIds: ['b-11-deep-atom', 'b-11-another-rope'],
    },
    'b-11-why-not-gravity': {
      id: 'b-11-why-not-gravity',
      kind: 'why',
      triggerLabel: 'Why is gravity excluded?',
      title: 'Gravity vs Electromagnetic Contact Forces',
      explanation:
        'Gravity acts purely because objects have mass and pulls everything downward. By contrast, normal force, friction, and rope tension only appear when surface atoms squeeze close enough for outer electron shells to resist overlapping.',
      subBranchIds: ['b-11-another-rope'],
    },
    'b-11-term-em': {
      id: 'b-11-term-em',
      kind: 'term',
      triggerLabel: 'Unfamiliar term: Electromagnetic force',
      title: 'What Does "Electromagnetic" Mean Here?',
      explanation:
        'It combines electric forces (between stationary charges, covered in Unit 1) and magnetic forces (between moving charges, covered in Units 2–4). At rest between atomic electron clouds, the electrostatic push dominates.',
    },
    'b-11-deep-atom': {
      id: 'b-11-deep-atom',
      kind: 'prerequisite',
      triggerLabel: 'Deeper prerequisite: Neutral atom',
      title: 'If Atoms Are Neutral, Why Do They Repel?',
      explanation:
        'From far away, equal + protons inside and − electrons outside cancel out. When two surfaces come within ~10⁻¹⁰ m, the OUTER electron shells are much closer to each other than to the deep nuclei, so net repulsion wins sharply.',
    },
    'b-11-another-rope': {
      id: 'b-11-another-rope',
      kind: 'example',
      triggerLabel: 'Another example: Tension in a rope',
      title: 'How Tension in a String Is Also Electromagnetic',
      explanation:
        'When you pull a rope taut, adjacent molecules try to separate slightly; electromagnetic attraction between shared outer electrons and neighboring nuclei pulls them back together along the string.',
    },
  },
  validationStatus: 'source_checked_ai_reasoned_pending_human_review',
  validationNotes:
    'Verified against supplied PDF pages 9–10 (printed pp. 1–2). No independent human physics review recorded yet.',
};
