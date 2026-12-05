import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'bl-runtime', label: 'How to calculate the battery runtime' },
  {
    id: 'bl-sleep',
    label: 'How long will a battery last: sleep mode',
  },
  { id: 'bl-faq', label: 'FAQs' },
];

export const BL_FAQS: readonly FAQItem[] = [
  {
    question: 'What does battery life mean?',
    answer:
      'Battery life is how long a battery can operate a device before recharge or replacement, given usable capacity and the device’s average consumption.',
  },
  {
    question: 'How do I calculate the life of a battery?',
    answer:
      '1) Note capacity (mAh or Ah). 2) Choose discharge safety. 3) Find average current (mA) or convert power via Wh = Ah × V. 4) Life = usable capacity ÷ average consumption.',
  },
  {
    question: 'How do I find the average amp draw of a device?',
    answer:
      'Use the datasheet average current, measure with a meter, or compute I = P / V from power and battery voltage. For awake/sleep devices, use a time-weighted average of the two currents.',
  },
  {
    question: 'How long does a 4500 mAh battery last?',
    answer:
      'It depends on load and safety reserve. Example: 4,500 mAh, 20% safety (3,600 mAh usable), 300 mA continuous → 12 hours. There is no universal runtime for a given mAh rating alone.',
  },
  {
    question: 'How does sleep mode affect battery life?',
    answer:
      'Lower current during sleep reduces the time-weighted average draw, so the same pack lasts longer than if it stayed awake continuously.',
  },
  {
    question: 'What is discharge safety?',
    answer:
      'A reserved fraction of nominal capacity (for cutoffs, aging, or design margin). Usable capacity = capacity × (1 − safety%). A 20% reserve on 5,000 mAh leaves 4,000 mAh usable.',
  },
  {
    question: 'Can I calculate battery life using watts?',
    answer:
      'Yes. Convert capacity to energy: Wh = Ah × V, apply discharge safety, then Life (h) = usable Wh / average W. Do not divide mAh by watts directly.',
  },
  {
    question: 'How accurate is the battery life calculator?',
    answer:
      'It is a planning estimate assuming steady average load and ideal capacity. Temperature, age, C-rate Peukert effects, BMS limits, and load spikes change real runtime.',
  },
];
