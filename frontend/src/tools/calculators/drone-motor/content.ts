import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dm-weigh', label: 'How much does your drone weigh?' },
  { id: 'dm-tw', label: 'Drone thrust to weight ratio' },
  { id: 'dm-example', label: 'Calculating the motor thrust: an example' },
  { id: 'dm-build', label: 'Final step: build your drone' },
  { id: 'dm-faq', label: 'FAQs' },
];

export const DM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is drone motor thrust?',
    answer:
      'Thrust is the upward force a motor–propeller combination produces. Required thrust for hover is at least the vehicle weight; design targets usually use a multiple (T/W ratio).',
  },
  {
    question: 'What is thrust-to-weight ratio?',
    answer:
      'Total available thrust divided by total weight. A 2:1 ratio means total thrust equals twice the AUW—room for maneuvering beyond hover.',
  },
  {
    question: 'Why does battery weight matter?',
    answer:
      'The pack is often a large fraction of AUW. Heavier packs raise required thrust and may need larger motors or props.',
  },
  {
    question: 'How many motors does a quadcopter need?',
    answer:
      'Four by definition. Hexacopters use six; octocopters eight. This calculator divides total required thrust by your motor count.',
  },
  {
    question: 'How much thrust does each drone motor need?',
    answer:
      'Per-motor thrust ≈ (AUW × T/W ratio) ÷ motor count. Example: 700 g × 2 ÷ 4 = 350 g per motor at the design target.',
  },
  {
    question: 'How does payload affect motor selection?',
    answer:
      'Payload raises AUW, which raises total and per-motor thrust targets. Re-run the calculator after adding cameras or cargo.',
  },
  {
    question:
      'Why is maximum thrust different from recommended operating thrust?',
    answer:
      'Peak thrust is a short-duration rating. Sustained hover and climb should stay below continuous limits for heat and battery current.',
  },
  {
    question: 'How do propellers influence thrust?',
    answer:
      'Diameter, pitch, and RPM (via KV and battery) dominate thrust and current. Always match motors with tested prop data.',
  },
  {
    question: 'Why should a safety margin be maintained?',
    answer:
      'Wind, voltage sag, altitude, and aging reduce real thrust. Designing above hover (e.g. 2:1+) leaves headroom.',
  },
];
