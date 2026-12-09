import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sp-intro', label: 'Introduction' },
  { id: 'sp-how', label: 'How do I calculate slope percentage?' },
  { id: 'sp-degrees', label: 'Converting slope percentage to degrees' },
  { id: 'sp-use', label: 'How to use this calculator' },
  { id: 'sp-faq', label: 'FAQs' },
];

export const SP_FAQS: readonly FAQItem[] = [
  {
    question: 'Can slope percentage be negative?',
    answer:
      'Yes. A positive slope means the terrain rises; a negative slope means it falls. The greater the absolute value, the steeper the rise or fall.',
  },
  {
    question: 'Can slope percentage be over 100%?',
    answer:
      'Yes. 100% corresponds to 45°. Slopes above 100% are steeper than 45°. For example, 500% is about 78.69°.',
  },
  {
    question: 'How long is a ramp with rise 1 m and slope 5%?',
    answer:
      'The run is 20 m. Rearranging slope % = (rise ÷ run) × 100 gives run = (rise × 100) ÷ slope % → (1 × 100) ÷ 5 = 20 m.',
  },
  {
    question: 'Is a road with 5% slope steep?',
    answer:
      'Not really. A 5% slope rises 5 m over 100 m of run — about 2.86° above horizontal. Steepness still depends on road conditions and use.',
  },
  {
    question: 'What is the difference between slope percentage and slope angle?',
    answer:
      'Slope percentage is (rise ÷ run) × 100. Slope angle is the inclination in degrees: θ = arctan(rise ÷ run).',
  },
  {
    question: 'What is a 10% slope in degrees?',
    answer: 'θ = arctan(0.10) ≈ 5.71°.',
  },
  {
    question: 'What is a 50% slope in degrees?',
    answer: 'θ = arctan(0.50) ≈ 26.57°.',
  },
  {
    question: 'Can I calculate slope percentage from an angle?',
    answer: 'Yes. Slope % = tan(θ) × 100 (convert degrees to radians in code).',
  },
  {
    question: 'What happens when the run is zero?',
    answer:
      'Slope percentage is undefined — the formula divides by run, so a zero run cannot be used.',
  },
];
