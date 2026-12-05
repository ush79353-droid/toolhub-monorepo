import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { SHAPE_OPTIONS } from './types';

export const AQ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'aquarium-shapes', label: 'Aquarium Shapes' },
  {
    id: 'formulas',
    label: 'Formulas Behind the Fish Tank Calculator',
  },
  {
    id: 'how-to-use',
    label: 'How to Use This Tool as an Aquarium Gallon Calculator',
  },
  {
    id: '75-gallon',
    label: 'Have a Look at Another Example: How Big Is a 75-Gallon Aquarium?',
  },
  {
    id: 'practical-considerations',
    label: 'Practical Aquarium Volume Considerations',
  },
  { id: 'aquarium-faq', label: 'FAQs' },
];

export const AQ_SHAPE_TABLE = SHAPE_OPTIONS;

export const AQ_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the volume of an aquarium?',
    answer:
      'Use the tank’s shape and internal dimensions. For a rectangular tank, V = length × width × height. Convert cubic centimeters to liters by dividing by 1,000. Curved tanks use π-based footprints as shown in this calculator.',
  },
  {
    question: 'Does the shape of the aquarium impact its volume?',
    answer:
      'Yes. The same height and “width” can yield very different volumes for a box, cylinder, bow-front, or corner tank because the footprint areas differ.',
  },
  {
    question: 'How many fish can I put in my aquarium?',
    answer:
      'Stocking depends on species, adult size, filtration, oxygenation, water quality, maintenance, and compatibility—not volume alone. There is no universal fish-per-gallon rule that is scientifically reliable for every setup.',
  },
  {
    question: 'How many liters are in one US gallon?',
    answer: '1 US gallon = 3.785411784 liters.',
  },
  {
    question: 'How do I convert aquarium liters into gallons?',
    answer:
      'US gallons = liters ÷ 3.785411784. Imperial (UK) gallons = liters ÷ 4.54609.',
  },
  {
    question: 'What is the difference between US and Imperial gallons?',
    answer:
      'A US gallon is 3.785411784 L. An Imperial gallon is larger at 4.54609 L. Always check which gallon a manufacturer or guide means.',
  },
  {
    question: 'Does aquarium glass thickness affect volume?',
    answer:
      'Yes. External outer dimensions overstate water capacity. Internal length, width, and fill height give a better geometric estimate.',
  },
  {
    question: 'Is the calculator result the actual water capacity?',
    answer:
      'No. It is a geometric estimate. Substrate, rocks, décor, equipment, and a fill line below the rim reduce usable water volume.',
  },
  {
    question: 'Can I calculate the volume of a cylindrical aquarium?',
    answer:
      'Yes. Select Cylinder and enter radius and height. V = π × r² × h. Half and quarter cylinders divide that volume by 2 or 4.',
  },
  {
    question: 'How do I calculate a bow-front aquarium?',
    answer:
      'Enter length, overall width (depth), height, and bow depth (how far the curved front bulges past the flat chord). Volume = (rectangular area behind the chord + circular-segment area) × height—not a plain box of overall width.',
  },
];
