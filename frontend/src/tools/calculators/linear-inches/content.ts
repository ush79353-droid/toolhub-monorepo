import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calculate', label: 'How to calculate linear inches' },
  { id: 'how-to-use', label: 'How to use the linear inches calculator' },
  {
    id: 'sixty-two',
    label: 'What does the 62 linear inches limit for luggage mean?',
  },
  {
    id: 'airlines',
    label: 'What is the purpose of linear inches in airlines?',
  },
  { id: 'li-faq', label: 'Frequently Asked Questions' },
];

export const LI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a 62 linear inch luggage size?',
    answer:
      'It usually means the sum of the bag’s external length, width, and height equals 62 inches—not that any single side is 62 inches.',
  },
  {
    question: 'How do I calculate linear inches?',
    answer:
      'Convert length, width, and height to the same unit (inches), then add them: LI = L + W + H.',
  },
  {
    question: 'What are linear inches?',
    answer:
      'A combined dimensional measure: the total of the three outer sides of an object such as a suitcase.',
  },
  {
    question: 'What are the linear inches of a 30 × 18 × 14 luggage?',
    answer:
      '30 + 18 + 14 = 62 linear inches. Airline acceptance still depends on that carrier’s current policy.',
  },
  {
    question: 'Do wheels and handles count?',
    answer:
      'Many airlines measure the bag’s outermost dimensions, which can include wheels, handles, and other protrusions. Measure as your carrier instructs.',
  },
  {
    question: 'Is 62 linear inches a universal airline rule?',
    answer:
      'No. It is a common checked-baggage reference. Limits vary by airline, fare, cabin, route, and bag type.',
  },
  {
    question: 'Can I mix centimeters and inches?',
    answer:
      'Yes. This calculator converts each side to inches before summing.',
  },
  {
    question: 'How many centimeters is 62 linear inches?',
    answer: '62 × 2.54 = 157.48 cm (exact international inch).',
  },
  {
    question: 'What if my bag is under 62 linear inches?',
    answer:
      'It may meet a common size reference, but weight limits and airline rules still apply. Verify before you travel.',
  },
  {
    question: 'What if my bag is over 62 linear inches?',
    answer:
      'Some airlines charge oversize fees or refuse the bag. Check your ticket rules and measure carefully.',
  },
  {
    question: 'Does carry-on use the same linear-inch limit?',
    answer:
      'Carry-on limits are usually smaller and often listed as three separate dimensions, not a 62-inch total.',
  },
  {
    question: 'Should I measure inside or outside?',
    answer:
      'For airline size checks, use exterior measurements unless the airline says otherwise.',
  },
  {
    question: 'How precise do measurements need to be?',
    answer:
      'Use a tape measure and include protrusions. Rounding can matter near a hard cutoff.',
  },
  {
    question: 'Can soft-sided bags compress under the limit?',
    answer:
      'Sometimes, but gate agents may measure the bag as packed. Do not rely on compression alone.',
  },
  {
    question: 'What units does this calculator support?',
    answer: 'Inches, feet, centimeters, millimeters, and meters.',
  },
  {
    question: 'What happens when I change a unit?',
    answer:
      'The numeric field is re-expressed to keep the same physical length, then the total recalculates.',
  },
  {
    question: 'Are linear inches the same as volume?',
    answer:
      'No. Linear inches are a sum of sides. Volume (L×W×H) is a different quantity.',
  },
  {
    question: 'Is dimensional weight the same as linear inches?',
    answer:
      'No. Dimensional (volumetric) weight uses a volume formula and a carrier divisor; linear inches are a simple sum.',
  },
  {
    question: 'Can I use this for boxes and shipping?',
    answer:
      'You can sum three sides for a quick size check, but shipping carriers often use different rules and dim-weight formulas.',
  },
  {
    question: 'Why convert everything to inches first?',
    answer:
      'Adding mixed units without conversion is incorrect. Inches are the conventional unit for “linear inches.”',
  },
  {
    question: 'How many inches are in a foot?',
    answer: 'Exactly 12 inches.',
  },
  {
    question: 'How many centimeters are in an inch?',
    answer: 'Exactly 2.54 centimeters.',
  },
  {
    question: 'Can dimensions be zero?',
    answer:
      'Zero is allowed mathematically but usually means a missing measurement for a real bag.',
  },
  {
    question: 'Are negative sizes allowed?',
    answer: 'No. Measurements cannot be negative.',
  },
  {
    question: 'Does this tool check airline weight limits?',
    answer: 'No. It only sums length, width, and height after unit conversion.',
  },
  {
    question: 'How do I share my result?',
    answer:
      'Use Share result to copy a text summary with converted sides and the total.',
  },
  {
    question: 'What does Reload do?',
    answer: 'Reload recalculates from the current field values.',
  },
  {
    question: 'What does Clear All Changes do?',
    answer: 'It clears the three dimensions so you can start a new measurement.',
  },
  {
    question: 'Why show a comparison to 62 inches?',
    answer:
      'It is a widely cited checked-bag reference. The note is informational—not a guarantee of acceptance.',
  },
  {
    question: 'Where should I confirm the real limit?',
    answer:
      'Your airline’s baggage page, ticket conditions, or customer service for that itinerary.',
  },
];
