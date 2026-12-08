import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BTU_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'btu-what', label: 'What is a BTU?' },
  { id: 'btu-size', label: 'Size and Ceiling Height' },
  { id: 'btu-insulation', label: 'Insulation Condition' },
  {
    id: 'btu-temp',
    label: 'Desired Temperature Increase or Decrease',
  },
  { id: 'btu-other', label: 'Other Factors' },
  { id: 'btu-faq', label: 'FAQs' },
];

export const BTU_CAPACITY_TABLE: readonly {
  area: string;
  btu: string;
}[] = [
  { area: '100–150', btu: '5,000' },
  { area: '150–250', btu: '6,000' },
  { area: '250–300', btu: '7,000' },
  { area: '300–350', btu: '8,000' },
  { area: '350–400', btu: '9,000' },
  { area: '400–450', btu: '10,000' },
  { area: '450–550', btu: '12,000' },
  { area: '550–700', btu: '14,000' },
  { area: '700–1,000', btu: '18,000' },
  { area: '1,000–1,200', btu: '21,000' },
  { area: '1,200–1,400', btu: '23,000' },
  { area: '1,400–1,500', btu: '24,000' },
  { area: '1,500–2,000', btu: '30,000' },
  { area: '2,000–2,500', btu: '34,000' },
];

export const BTU_FAQS: readonly FAQItem[] = [
  {
    question: 'What does BTU stand for?',
    answer:
      'BTU means British Thermal Unit, a traditional energy unit used when describing heating and cooling capacity.',
  },
  {
    question: 'How many BTUs do I need for my room?',
    answer:
      'Required BTU/hr depends on floor area, ceiling height, insulation, climate, occupancy, windows, and other heat sources. Use the AC estimator as a starting point.',
  },
  {
    question: 'Is a higher BTU air conditioner better?',
    answer:
      'Not automatically. Oversized equipment can short-cycle and control humidity poorly. Match capacity to the estimated load.',
  },
  {
    question: 'How many BTUs are needed for a 12 × 12 room?',
    answer:
      'A 12×12 room is 144 sq ft. Rough charts often start near 5,000 BTU/hr, then adjust for height, people, sun, and kitchen loads.',
  },
  {
    question: 'How many square feet can a 12,000 BTU air conditioner cool?',
    answer:
      'Rough charts often place ~12,000 BTU/hr near 450–550 sq ft, but insulation, climate, sun, and occupancy can move that range.',
  },
  {
    question: 'What is the difference between BTU and BTU per hour?',
    answer:
      'BTU measures energy. BTU/hr measures how fast energy is transferred—the rate used to rate heaters and air conditioners.',
  },
  {
    question: 'How do I calculate BTU for heating?',
    answer:
      'The general calculator uses room volume × temperature difference × an insulation coefficient, then converts watts to BTU/hr. Detailed heat-loss methods are more complete.',
  },
  {
    question: 'Does ceiling height affect BTU requirements?',
    answer:
      'Yes. Greater volume usually increases heating and cooling demand. The AC tool scales the base estimate by ceiling height ÷ 8 ft.',
  },
  {
    question: 'Does insulation affect BTU requirements?',
    answer:
      'Yes. Better insulation generally lowers the load factors used in both estimators.',
  },
  {
    question: 'How do I convert watts to BTU/hr?',
    answer: 'BTU/hr = watts × 3.412142.',
  },
  {
    question: 'What size air conditioner do I need?',
    answer:
      'Start with a room estimate, then confirm with windows, orientation, and local climate—or a Manual J / HVAC professional for final sizing.',
  },
  {
    question: 'Can I use this calculator for heating and cooling?',
    answer:
      'Yes. The AC section targets cooling capacity; the general section estimates heating or cooling from volume and temperature difference. Both are simplified guides.',
  },
];
