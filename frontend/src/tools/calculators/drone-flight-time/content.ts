import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DFT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dft-formula', label: 'Drone flight time formula' },
  { id: 'dft-amp', label: 'How to calculate the amp draw' },
  { id: 'dft-quad', label: 'Quadcopter flight time calculation' },
  { id: 'dft-modes', label: 'Various flying modes' },
  { id: 'dft-faq', label: 'FAQs' },
];

export const DFT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate drone flight time?',
    answer:
      'Usable capacity (Ah) ÷ average current (A) gives hours; multiply by 60 for minutes. Usable capacity = pack Ah × discharge fraction (e.g. 0.8).',
  },
  {
    question: 'Why not discharge a LiPo to 0%?',
    answer:
      'Deep discharge shortens pack life and risks damage. Many operators plan around ~80% usable capacity and land with reserve.',
  },
  {
    question: 'What is all-up weight (AUW)?',
    answer:
      'The complete flying weight: airframe, battery, payload, and accessories. Higher AUW usually means more power and shorter endurance.',
  },
  {
    question: 'Is W/kg the same for every drone?',
    answer:
      'No. Power density depends on motors, props, efficiency, hover vs cruise, and wind. The default W/kg is only a disclosed planning assumption.',
  },
  {
    question: 'Should I use measured flight time or W/kg?',
    answer:
      'Measured flight time (with known usable Ah) backs out average current more reliably. Use W/kg only when you lack a measured duration.',
  },
  {
    question: 'What is the difference between Ah and Wh?',
    answer:
      'Ah is capacity (charge). Wh = Ah × V is stored energy. Endurance from Ah uses current; energy checks use Wh and power.',
  },
  {
    question: 'Does wind reduce flight time?',
    answer:
      'Often yes—motors work harder against wind, raising average current and shortening endurance versus calm hover estimates.',
  },
  {
    question: 'Can this calculator replace manufacturer specs?',
    answer:
      'No. Use it for planning. Always follow manufacturer guidance, telemetry, and a safety landing reserve.',
  },
];
