import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NINETY_MINUTE_SLEEP_CYCLE_TOC_ITEMS: readonly TableOfContentsItem[] =
  [
    { id: 'what-is', label: 'What This Calculator Does' },
    { id: 'cycles', label: 'What Are 90-Minute Sleep Blocks?' },
    { id: 'how-much', label: 'How Many Hours of Sleep Do I Need?' },
    { id: 'how-to', label: 'How to Use' },
    { id: 'risks', label: 'Risks of Sleep Deprivation' },
    { id: 'faq', label: 'FAQ' },
  ];

export const NINETY_MINUTE_SLEEP_CYCLE_FAQS = [
  {
    question: 'How many sleep cycles do you need per night?',
    answer:
      'Many adults feel restored after about five complete ~90-minute cycles (roughly 7.5 hours of sleep after falling asleep), though needs vary. Use the suggestions as schedule helpers, not a diagnosis of sleep quality.',
  },
  {
    question: 'Does a 90-minute cycle precisely match my REM and deep sleep?',
    answer:
      'No. Ninety minutes is a population average. Real cycle length often falls between about 80 and 120 minutes and changes across the night and with age.',
  },
  {
    question: 'What does the mortality percentage mean?',
    answer:
      'It restates published relative risks for average nighttime sleep duration versus 7 hours/night from Shen et al. (Scientific Reports, 2016). It is an educational population association — not a personal risk prediction and not computed from your cycle schedule.',
  },
] as const;
