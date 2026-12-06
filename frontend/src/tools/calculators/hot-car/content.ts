import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOT_CAR_TOC: readonly TableOfContentsItem[] = [
  { id: 'greenhouse', label: 'Why cars heat up' },
  { id: 'sources', label: 'Sources and formulas' },
  { id: 'safety', label: 'Safety message' },
  { id: 'faq', label: 'FAQ' },
];

export const HOT_CAR_FAQS = [
  {
    question: 'Is any temperature safe for leaving a child in a parked car?',
    answer:
      'No. Educational models and hospital guidance agree: children should never be left unattended in a vehicle. Heat illness can progress quickly, and partly open windows do not make a parked car safe.',
  },
  {
    question: 'Where do the cabin temperature numbers come from?',
    answer:
      'Average rise-over-time curves come from McLaren, Null & Quinn (Pediatrics 2005) and Null’s enclosed-vehicle observations (dark sedan, clear sun). Light-color and cracked-window points come from the same Null datasets. Cloud cover scales heating using a linear solar surrogate described by Grundstein et al. (Int J Biometeorol 2009).',
  },
  {
    question: 'What does the child body temperature curve mean?',
    answer:
      'It scales published core-temperature increments for a 13.4 kg toddler (Foster/Grundstein pediatric heat-balance work) with how hot the cabin illustration is relative to a reference scenario. It is not a prediction for your child.',
  },
  {
    question: 'Do light cars or cracked windows make it safe?',
    answer:
      'No. Null’s data show lighter paint and ~1.5-inch window openings only modestly slow heating; McLaren et al. found cracked windows did not significantly lower peak cabin temperature. Risk remains lethal on mild days.',
  },
] as const;