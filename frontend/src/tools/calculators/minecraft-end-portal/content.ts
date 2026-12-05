import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'ep-basic',
    label: 'How to find the End Portal in Minecraft?',
  },
  { id: 'ep-eyes', label: 'Where do you get Eyes of Ender?' },
  {
    id: 'ep-coords',
    label: 'Introduction to the Minecraft coordinate system',
  },
  {
    id: 'ep-walkthrough',
    label: 'How to find the End Portal walkthrough tutorial',
  },
  {
    id: 'ep-accuracy',
    label: 'Minecraft End Portal finder: precision and accuracy',
  },
  {
    id: 'ep-formula',
    label: 'Triangulation formula for the End Portal location',
  },
  { id: 'ep-faq', label: 'FAQs' },
];

export const EP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you find an End Portal in Minecraft?',
    answer:
      'Craft Eyes of Ender, throw them to find the direction of a stronghold, triangulate from two or more observations, travel to the estimate, then dig and explore until you find the portal room and activate empty frames.',
  },
  {
    question: 'How many Eyes of Ender do I need?',
    answer:
      'It varies. Plan for several throws while searching, plus up to twelve to fill a portal frame (fewer if some frames already have eyes). Bring extras for failed throws and exploration.',
  },
  {
    question: 'Can you find a stronghold with two Eyes of Ender?',
    answer:
      'Two distinct directional observations can estimate a stronghold via ray intersection, but angle errors matter. A wider baseline or a third throw improves confidence.',
  },
  {
    question: 'Why are my stronghold coordinates inaccurate?',
    answer:
      'Throw directions are hard to read precisely, nearly parallel rays amplify error, and the portal room sits somewhere inside the stronghold—not exactly at the triangulated point.',
  },
  {
    question: 'What coordinates are needed to find a stronghold?',
    answer:
      'Horizontal X and Z at each throw, plus the throw direction. Y (height) is not used in this triangulation.',
  },
  {
    question: 'Can I use this calculator in Minecraft Bedrock and Java Edition?',
    answer:
      'Yes for the geometric method: both editions expose X/Z and Eyes of Ender that fly toward strongholds. Stronghold placement rules differ by edition/version—treat the result as an estimate and explore nearby.',
  },
  {
    question: 'Does the calculator find the exact End Portal room?',
    answer:
      'No. It estimates the stronghold area from your throws. Locating the portal room still requires in-game searching underground.',
  },
];
