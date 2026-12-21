import type { Lesson } from '../../../../types/curriculum';

export const LESSON_1_1_1: Lesson = {
  id: 'ch1-1-1-1',
  sectionId: 'ch1-1-1-1',
  chapterId: 'ch1',
  sectionNumber: '1.1.1',
  title: 'Historical Background of Electric Charges',
  type: 'history',
  usesVisualStage: true,
  purpose:
    'Understand how rubbing experiments with amber, glass, silk, and rubber led to discovering two distinct kinds of electric charge, the attraction–repulsion rule, Franklin’s (+) and (−) names, and triboelectric charging.',
  prerequisites: [
    {
      id: 'pre-neutral',
      title: 'What does "electrically neutral" mean?',
      plainExplanation:
        'Being neutral does NOT mean an object has zero charges inside it. It means the positive and negative charges inside it balance out equally, giving a net charge of zero.',
      formalTerm: 'Electrically neutral object (net charge = 0)',
    },
    {
      id: 'pre-insulator-holder',
      title: 'Why hang a rod on a thread?',
      plainExplanation:
        'A hanging thread lets the rod swing freely to show tiny pushes or pulls, and an insulating thread prevents the charge from leaking away into the stand.',
      formalTerm: 'Low-friction suspension + electrical insulation',
    },
  ],
  learningOutcomes: [
    'State the historical observations with amber/fur and glass/silk.',
    'Interpret Figure 1.1: like charges repel each other; unlike charges attract each other.',
    'Apply Benjamin Franklin’s sign convention (glass with silk = +, rubber/amber with fur = −).',
    'Explain triboelectric charging using the modern atomic picture (electrons, protons, neutrons).',
  ],
  assumptions: [
    'Rods are suspended by an insulating thread so transferred charge remains on the rod during testing.',
  ],
  sourceRefs: [
    {
      printedPage: 2,
      printedPageEnd: 3,
      pdfPage: 10,
      pdfPageEnd: 11,
      heading: '1.1.1 Historical background of electric charges',
      figureNumbers: ['1.1'],
    },
  ],
  steps: [
    {
      id: 'ch1-1-1-1-s1',
      role: 'purpose',
      title: 'Two Thousand Years Ago: Amber and Silk',
      plainLanguageFirst:
        'Long before batteries or wires existed, people noticed a strange trick: rubbing certain materials made them pull tiny bits of leaves, dust, or paper without touching them.',
      explanation:
        'Two millenniums ago, Greeks observed that amber (a translucent fossilized tree resin) rubbed with animal fur attracted small leaves and dust. Later, people found that a glass rod rubbed with silk cloth also attracts paper bits—both are said to be "charged".',
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'apparatus-unlabelled',
      altText: 'Unlabelled hanging rod setup ready to test electric attraction and repulsion.',
    },
    {
      id: 'ch1-1-1-1-s2',
      role: 'prerequisite',
      title: 'Neutral Does Not Mean Empty of Charge',
      plainLanguageFirst:
        'Why do two ordinary rods do nothing at all until you rub them?',
      explanation:
        'Normal objects are made of atoms that are electrically neutral overall—their positive and negative charges balance to zero. Rubbing disturbs that balance at the surface.',
      prerequisiteRefs: ['pre-neutral'],
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'apparatus-unlabelled',
      altText: 'Unlabelled hanging neutral rod suspended from a support.',
    },
    {
      id: 'ch1-1-1-1-s3',
      role: 'component',
      title: 'Reveal the Experimental Setup (Figure 1.1)',
      plainLanguageFirst:
        'To test how charged rods push or pull each other, we need a setup that lets one rod move freely while keeping its charge trapped.',
      explanation:
        'A charged rubber rod hangs horizontally from a thread. The thread allows free horizontal swinging, and because it is non-conducting, charge does not drain away. Without the thread suspension, friction with a table would hide weak electrostatic forces.',
      prerequisiteRefs: ['pre-insulator-holder'],
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'components-revealed',
      labels: ['Insulating thread', 'Suspended rubber rod (−)', 'Approaching test rod'],
      altText: 'Labelled experimental arrangement showing insulating thread, suspended rubber rod, and approaching test rod.',
    },
    {
      id: 'ch1-1-1-1-s4',
      role: 'event',
      title: 'Event 1 — Figure 1.1(a): Glass Near Rubber',
      plainLanguageFirst:
        'Now bring a silk-rubbed glass rod close to the hanging fur-rubbed rubber rod—without touching.',
      explanation:
        'The hanging charged rubber rod swings toward the charged glass rod: they attract each other. This proves the charge on the glass rod is NOT the same kind as the charge on the rubber rod.',
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'unlike-attract',
      labels: ['Glass (+)', 'Rubber (−)', 'Force F (attraction)'],
      altText: 'Figure 1.1(a): positively charged glass rod attracting negatively charged hanging rubber rod with inward force arrows F.',
    },
    {
      id: 'ch1-1-1-1-s5',
      role: 'event',
      title: 'Event 2 — Figure 1.1(b): Rubber Near Rubber',
      plainLanguageFirst:
        'What happens if we bring a second fur-rubbed rubber rod near the hanging rubber rod instead?',
      explanation:
        'The two charged rubber rods push each other apart—they repel! Likewise, bringing a second charged glass rod near a charged glass rod also produces repulsion. So identical kinds of charge push away from each other.',
      examEssential: 'Inferences from Figure 1.1: (1) Two kinds of charge exist; (2) Like charges repel each other; (3) Unlike charges attract each other.',
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'like-repel',
      labels: ['Rubber (−)', 'Rubber (−)', 'Force F (repulsion)'],
      altText: 'Figure 1.1(b): two negatively charged rubber rods repelling each other with outward force arrows F.',
    },
    {
      id: 'ch1-1-1-1-s6',
      role: 'check',
      title: 'Concept Check: Interpreting Figure 1.1',
      explanation: 'Check your understanding of Figure 1.1 and Franklin’s convention.',
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'unlike-attract',
      altText: 'Figure 1.1(a) attraction between charged glass rod and charged rubber rod.',
      checkId: 'ch1-q-1-1-1-rods',
    },
    {
      id: 'ch1-1-1-1-s7',
      role: 'theory',
      title: 'Franklin’s Convention & Triboelectric Charging',
      plainLanguageFirst:
        'Benjamin Franklin gave the two kinds of charge simple mathematical names—plus (+) and minus (−)—long before anyone knew about electrons.',
      explanation:
        'In the 18th century, Benjamin Franklin named one type positive (+) and the other negative (−): glass rubbed with silk is positive (+), while rubber and amber rubbed with fur are negative (−). Later, J. J. Thomson and E. Rutherford showed neutral atoms contain negative electrons, positive protons, and zero-charge neutrons. Charging objects by rubbing is called triboelectric charging: friction transfers electrons from one surface to the other.',
      examEssential:
        'Triboelectric charging: charging objects by rubbing (friction transfers charge between surfaces). Franklin’s convention: glass (+) with silk; rubber/amber (−) with fur.',
      sceneId: 'scene-ch1-1-1-1',
      sceneStateId: 'triboelectric-transfer',
      labels: ['Glass (+ net)', 'Silk (− net)', 'Electron transfer'],
      altText: 'Triboelectric charging diagram showing electrons transferring from glass rod to silk cloth, leaving net + on glass and net − on silk.',
    },
  ],
  formulaIds: [],
  derivationIds: [],
  quizIds: ['ch1-q-1-1-1-rods'],
  textbookExcerpts: [
    {
      id: 'tb-1-1-1-a',
      heading: '1.1.1 Historical background of electric charges',
      printedPage: 2,
      pdfPage: 10,
      verbatimExcerpt:
        'Two millenniums ago, Greeks noticed that amber (a solid, translucent material formed from the resin of a fossilized tree) after rubbing with animal fur attracted small pieces of leaves and dust. The amber possessing this property is said to be ‘charged’.\n\nFrom these observations, the following inferences are made\n(i) The charging of rubber rod and that of glass rod are different from one another.\n(ii) The charged rubber rod repels another charged rubber rod, which implies that ‘like charges repel each other’. We can also arrive at the same inference by observing that a charged glass rod repels another charged glass rod.\n(iii) The charged rubber rod attracts the charged glass rod, implying that the charge in the glass rod is not the same kind of charge present in the rubber. Thus unlike charges attract each other.\n\nTherefore, two kinds of charges exist in the universe. In the 18th century, Benjamin Franklin called one type of charge as positive (+) and another type of charge as negative (–). Based on Franklin’s convention, rubber and amber rods are negatively charged while the glass rod is positively charged. If the net charge is zero in the object, it is said to be electrically neutral.',
      keyPhrases: [
        'like charges repel each other',
        'unlike charges attract each other',
        'rubber and amber rods are negatively charged while the glass rod is positively charged',
        'electrically neutral',
      ],
    },
    {
      id: 'tb-1-1-1-b',
      heading: 'Figure 1.1 & Triboelectric charging',
      printedPage: 3,
      pdfPage: 11,
      verbatimExcerpt:
        'Figure 1.1 (a) Unlike charges attract each other (b) Like charges repel each other\n\nFollowing the pioneering work of J. J. Thomson and E. Rutherford, in the late 19th century and in the beginning of 20th century, we now understand that the atom is electrically neutral and is made up of the negatively charged electrons, positively charged protons, and neutrons which have zero charge. The material objects made up of atoms are neutral in general. When an object is rubbed with another object (for example rubber with silk cloth), some amount of charge is transferred from one object to another due to the friction between them and the object is then said to be electrically charged. Charging the objects through rubbing is called triboelectric charging.',
      keyPhrases: ['negatively charged electrons, positively charged protons, and neutrons which have zero charge', 'triboelectric charging'],
      suggestedExamGuide: {
        label: 'Suggested exam-writing guide (authored study aid, not an official marking scheme)',
        points: [
          'For "What is triboelectric charging?": state that charging objects through rubbing (friction transferring charge from one object to another) is called triboelectric charging, and give an example (glass rubbed with silk / rubber rubbed with fur).',
          'When sketching Figure 1.1, always mark the signs (+ / −) on the rods and draw inward arrows F for unlike charges and outward arrows F for like charges.',
        ],
      },
    },
  ],
  misconceptionIds: [
    'misc-all-rubbed-rods-same-charge',
    'misc-like-charges-attract',
    'misc-insulators-cannot-be-charged',
  ],
  validationStatus: 'source_checked_ai_reasoned_pending_human_review',
  validationNotes:
    'Verified against supplied PDF pages 10–11 (printed pp. 2–3, Figure 1.1). Pending independent human physics review.',
};
