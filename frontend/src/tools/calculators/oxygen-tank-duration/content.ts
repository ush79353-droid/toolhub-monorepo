import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const O2_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'o2-what', label: 'What is oxygen tank duration?' },
  { id: 'o2-using', label: 'Using the oxygen tank duration calculator' },
  { id: 'o2-formula', label: 'Oxygen tank duration formula' },
  { id: 'o2-chart', label: 'Oxygen tank duration chart' },
  { id: 'o2-how', label: 'How to calculate oxygen tank duration' },
  { id: 'o2-faq', label: 'FAQs' },
];

export const O2_FAQS: readonly FAQItem[] = [
  {
    question: 'Is oxygen tank duration and flow the same thing?',
    answer:
      'No. Duration is the estimated time the cylinder’s oxygen supply will last. Flow rate is how many liters of oxygen are delivered each minute (LPM). Higher continuous flow shortens remaining duration for the same pressure and tank size.',
  },
  {
    question: 'How can I calculate the oxygen tank duration?',
    answer:
      'Use T = (P × CF) ÷ F, where P is gauge pressure in psi, CF is the tank conversion factor, and F is continuous flow in LPM. The result is an estimate in minutes. Convert to hours and minutes by dividing by 60.',
  },
  {
    question: 'How long will 680 liters of oxygen last?',
    answer:
      'It depends on flow rate. Illustratively, a theoretical 680 L supply at 2 LPM would last 680 ÷ 2 = 340 minutes. Real usable time also depends on residual pressure policy, regulator performance, and the cylinder’s actual fill—not only the nominal capacity label.',
  },
  {
    question: 'Is the tank size important for oxygen tank duration?',
    answer:
      'Yes. Larger cylinders store more oxygen at the same pressure, so they use higher conversion factors. Capacity, current pressure, and conversion factor must be considered together with the prescribed flow rate.',
  },
];
