import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIZZA_TIP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pt-tip-def', label: 'Tip definition' },
  { id: 'pt-how-much', label: 'How much to tip pizza delivery?' },
  { id: 'pt-how-use', label: 'How to use our pizza tip calculator' },
  { id: 'pt-concerning', label: 'Concerning pizza' },
];

export const PIZZA_TIP_FAQS: readonly FAQItem[] = [
  {
    question: 'How much should I tip for pizza delivery?',
    answer:
      'This tool suggests a service-quality base tip (10–20%) plus 3 percentage points when the order is delivered. Treat the figure as a guideline—local customs and distance can justify more or less.',
  },
  {
    question: 'Does delivery change the recommended tip?',
    answer:
      'Yes. Selecting delivery adds a documented +3 percentage-point boost on top of the service base so drivers are recognized separately from pickup or dine-in service quality.',
  },
  {
    question: 'Can I enter my own tip percentage?',
    answer:
      'Choose “Sure!” under Leave a custom tip?, then edit the tip percentage. Switching back to “Nah” restores the recommended percentage from the current service and delivery settings.',
  },
];
