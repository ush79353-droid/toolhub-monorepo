import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-is-fuel-mileage',
    label: 'What is fuel mileage and how to calculate it?',
  },
  {
    id: 'how-to-use',
    label: 'How to use this calculator',
  },
  { id: 'related-calculators', label: 'Other related calculators' },
  {
    id: 'how-to-calculate-fuel-mileage',
    label: 'How do I calculate fuel mileage?',
  },
  { id: 'fuel-mileage-faq', label: 'FAQs' },
];

export const FM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good fuel mileage?',
    answer:
      'It depends on vehicle type, engine size, weight, road and weather conditions, maintenance, and driving habits. Many passenger cars often fall near roughly 29–33 miles per US gallon as an illustrative range—not a universal benchmark. Hybrids, electrics, compact cars, and larger vehicles have very different efficiency profiles.',
  },
  {
    question: 'How far can I travel with 1 liter of fuel?',
    answer:
      'That equals your km/L rating. A vehicle rated 15 km/L travels about 15 km on one liter under the assumed conditions.',
  },
  {
    question: 'How do I calculate fuel mileage?',
    answer:
      'Divide distance traveled by fuel used in compatible units. Example: 420 km ÷ 30 L = 14 km/L. This calculator normalizes to km and liters first.',
  },
  {
    question: 'What is the difference between MPG and km/L?',
    answer:
      'MPG is miles per gallon; km/L is kilometers per liter. Both measure distance per unit of fuel. US and Imperial gallons also differ in size.',
  },
  {
    question: 'How do I convert km/L into MPG?',
    answer:
      'Approximately: US mpg ≈ km/L × 2.35214583; Imperial mpg ≈ km/L × 2.82480936. Switch the Fuel mileage unit selector to convert instantly.',
  },
  {
    question: 'What is the difference between US MPG and Imperial MPG?',
    answer:
      'Different gallon sizes (~3.785 L US vs ~4.546 L Imperial). The same metric efficiency maps to different MPG numbers.',
  },
  {
    question: 'Is higher MPG better?',
    answer:
      'Yes for distance-per-fuel units (MPG, km/L, mi/L). For L/100 km, lower is better—that unit measures fuel used per distance.',
  },
  {
    question: 'What is the difference between fuel mileage and fuel consumption?',
    answer:
      'Fuel mileage is distance per fuel (e.g. km/L, MPG). Fuel consumption is fuel per distance (e.g. L/100 km). They describe the same efficiency inversely.',
  },
  {
    question: 'How much fuel is needed for 100 km?',
    answer:
      'Fuel (L) = L/100 km rate. At 15 km/L, L/100 km = 100÷15 ≈ 6.67 L for 100 km.',
  },
  {
    question: 'How do I calculate fuel cost?',
    answer:
      'Expand Fuel cost and consumption, enter price per liter or gallon, then total cost = liters × price per liter.',
  },
  {
    question: 'Why does fuel mileage change with driving conditions?',
    answer:
      'Speed, acceleration, hills, load, temperature, tire pressure, and traffic all change real-world fuel use versus a steady lab or tank average.',
  },
];
