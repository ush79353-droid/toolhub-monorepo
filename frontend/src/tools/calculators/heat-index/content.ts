import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HEAT_INDEX_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hi-what', label: 'What is Heat Index?' },
  { id: 'hi-how', label: 'How to Calculate Heat Index?' },
  { id: 'hi-chart', label: 'Heat Index Chart' },
  { id: 'hi-effects', label: 'Potential Effects of Heat Index' },
  { id: 'hi-table', label: 'Effects of the Heat Index' },
  { id: 'hi-faq', label: 'FAQs' },
];

export const HEAT_INDEX_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a heat index?',
    answer:
      'Heat index estimates how hot the air feels when temperature and relative humidity are combined—often called apparent or feels-like temperature.',
  },
  {
    question: 'How is heat index calculated?',
    answer:
      'This tool follows NOAA/NWS guidance: a Steadman check for cooler values, then the Rothfusz regression with low- and high-humidity adjustments when applicable.',
  },
  {
    question: 'What is a comfortable heat index?',
    answer:
      'Comfort varies by person. Heat-related risk generally rises as the index climbs into Caution and higher NWS categories.',
  },
  {
    question: 'What is the difference between heat index and temperature?',
    answer:
      'Air temperature is the thermometer reading. Heat index is a perceived temperature that also accounts for humidity’s effect on cooling by evaporation.',
  },
  {
    question: 'How does humidity affect heat index?',
    answer:
      'High humidity slows sweat evaporation, so the same air temperature can feel much hotter.',
  },
  {
    question: 'Can heat index be higher than actual temperature?',
    answer:
      'Yes. In humid conditions the feels-like value is often several degrees above the measured air temperature.',
  },
  {
    question: 'What is the danger zone for heat index?',
    answer:
      'NWS-style bands used here place Danger near 103–124 °F and Extreme Danger at 125 °F and above (approximate).',
  },
  {
    question: 'What is the relationship between dew point and heat index?',
    answer:
      'Dew point indicates moisture. With air temperature, it estimates relative humidity (Magnus), which then feeds the same heat-index equation.',
  },
  {
    question: 'Does wind affect heat index?',
    answer:
      'The standard estimate assumes shade and light wind. Strong wind or direct sun can change actual heat stress.',
  },
  {
    question: 'Is heat index the same as feels-like temperature?',
    answer:
      '“Feels like” is a broader label; heat index is the humidity-based NWS apparent temperature for warm conditions.',
  },
  {
    question: 'What should I do during extreme heat?',
    answer:
      'Hydrate, rest in cool or shaded areas, limit strenuous work, wear light clothing, and never leave people or pets in parked vehicles. Heat stroke needs emergency care.',
  },
  {
    question: 'Is heat index accurate in direct sunlight?',
    answer:
      'Standard heat index assumes shade. Direct sun can make exposure substantially hotter than the calculated index.',
  },
];
