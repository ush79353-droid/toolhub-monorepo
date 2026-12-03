import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BCT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'quick-guide',
    label: 'Calculating battery charge time: a quick guide',
  },
  {
    id: 'car-battery-example',
    label: 'How long does it take to charge a car battery?',
  },
  {
    id: 'how-to-use',
    label: 'How to use battery charge time calculator',
  },
  {
    id: 'factors',
    label: 'Factors affecting battery charging time',
  },
];

export const BCT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a battery charger?',
    answer:
      'A battery charger supplies controlled electrical energy to restore a battery’s stored charge, typically limiting voltage and current according to chemistry and the battery management system.',
  },
  {
    question: 'How can I calculate battery charge time?',
    answer:
      'Under a simplified model: remaining Ah = capacity × (1 − SOC/100); effective current = charger current × assumed efficiency; time (hours) = remaining Ah ÷ effective current. Real CC/CV profiles and taper can lengthen the last portion of the charge.',
  },
  {
    question: 'How long does it take to fully charge a 2500 mAh battery?',
    answer:
      'It depends on charging current, starting SOC, and efficiency. Example: 2500 mAh (2.5 Ah) from 0% at 500 mA (0.5 A) with 90% efficiency → 2.5 ÷ 0.45 ≈ 5.56 hours. Manufacturer limits may require a slower rate.',
  },
  {
    question: 'How can I charge a lithium-ion battery?',
    answer:
      'Use a charger and cable rated for the cell/pack, respect manufacturer voltage/current limits, keep temperatures within the specified range, and rely on the BMS for protection. Do not improvise with mismatched lead-acid chargers.',
  },
  {
    question: 'Is charging to 100% bad for the battery?',
    answer:
      'It depends on chemistry and use. Some lithium packs last longer with partial cycles; lead-acid often needs regular full charges. Follow the manufacturer’s guidance rather than a universal rule.',
  },
];
