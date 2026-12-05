import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_UNTIL_FALL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-fall', label: 'What is fall?' },
  {
    id: 'how-many-days',
    label: 'How many days until fall starts? It depends!',
  },
  { id: 'when-does-fall-start', label: 'When does fall start?' },
  {
    id: 'related',
    label: 'Other seasonal countdown calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DAYS_UNTIL_FALL_FAQS: readonly FAQItem[] = [
  {
    question: 'In which month does fall begin?',
    answer:
      'In the Northern Hemisphere, astronomical autumn usually begins in September at the September equinox. In the Southern Hemisphere, autumn usually begins in March at the March equinox.',
  },
  {
    question: 'How do I calculate how many days are left until fall?',
    answer:
      'Choose a From date and a hemisphere. The calculator finds the next autumnal equinox for that hemisphere and converts the remaining time into days, hours, minutes, and seconds.',
  },
  {
    question: 'Does fall begin on the same date every year?',
    answer:
      'No. The equinox drifts by hours each year, so the local calendar date can be September 22 or 23 (Northern) or around March 20 or 21 (Southern), depending on the year and time zone.',
  },
  {
    question: 'Why does fall begin at different times in each hemisphere?',
    answer:
      'Earth’s tilt means seasons are opposite across the equator. When the Northern Hemisphere tilts toward shorter days after the September equinox, the Southern Hemisphere is entering spring—and vice versa after the March equinox.',
  },
  {
    question: 'What is the autumnal equinox?',
    answer:
      'The autumnal equinox is the instant when the Sun’s apparent path crosses the celestial equator moving from north to south (September) or the corresponding autumn start for the Southern Hemisphere (March). Day and night lengths are nearly equal worldwide near that moment.',
  },
  {
    question: 'Is autumn the same as fall?',
    answer:
      'Yes. Autumn and fall name the same season. “Fall” is more common in North American English; “autumn” is widely used elsewhere.',
  },
];
