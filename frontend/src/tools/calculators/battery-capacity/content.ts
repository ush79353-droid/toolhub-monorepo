import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'bc-ah', label: 'What are battery amp-hours?' },
  { id: 'bc-formula', label: 'Battery capacity formula' },
  { id: 'bc-how', label: 'How to calculate amp-hours?' },
  {
    id: 'bc-other',
    label: 'Battery capacity calculator — other battery parameters',
  },
  { id: 'bc-faq', label: 'FAQs' },
];

export const BC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the capacity of a battery?',
    answer:
      'Capacity is how much electric charge a battery can deliver, usually in amp-hours (Ah) or milliamp-hours (mAh). Stored energy in watt-hours is capacity times voltage: Wh = V × Ah.',
  },
  {
    question: 'How long does it take to fully charge a 200Ah battery?',
    answer:
      'It depends on charging current, starting SOC, and efficiency. Example: from 20% to 100% at 40 A with 90% efficiency → t = 200×0.8/(40×0.9) ≈ 4.44 hours. Real chargers taper near full, so plan extra time.',
  },
  {
    question: 'What factors affect battery capacity?',
    answer:
      'Chemistry, discharge rate (Peukert effect), temperature, age/cycle life, internal resistance, permitted depth of discharge, and operating conditions all change usable capacity versus the nameplate rating.',
  },
  {
    question: 'How can I measure battery capacity?',
    answer:
      'Discharge at a known current while logging time until a cutoff voltage, then Ah ≈ average current × hours. Manufacturer datasheets specify test rates and temperatures—match those for comparable results.',
  },
  {
    question: 'What is the C rating of a battery?',
    answer:
      'C-rate compares current to capacity: C-rate = I (A) / Q (Ah). At 1C a 100 Ah pack delivers 100 A; at 0.5C it delivers 50 A. Higher C-rates often reduce effective capacity.',
  },
  {
    question: 'How many watt-hours are in a 100Ah battery?',
    answer:
      'You need voltage. At 12 V: 100 Ah × 12 V = 1,200 Wh. At 48 V the same Ah rating stores 4,800 Wh.',
  },
  {
    question: 'How do I calculate battery runtime?',
    answer:
      'With a current load: t = usable Ah / load A. With a power load: t = usable Wh / load W. Usable capacity is often nominal capacity × permitted depth of discharge.',
  },
  {
    question: 'What is the difference between Ah and Wh?',
    answer:
      'Ah measures charge capacity (how many amp-hours you can draw). Wh measures energy (charge × voltage). Two 100 Ah packs at different voltages store different amounts of energy.',
  },
];
