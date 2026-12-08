import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DEW_POINT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dp-humidity', label: 'What is humidity?' },
  { id: 'dp-what', label: 'What is dew point?' },
  { id: 'dp-how', label: 'How to Calculate Dew Point' },
  { id: 'dp-levels', label: 'Understanding Dew Point Levels' },
  { id: 'dp-uses', label: 'Where is Dew Point Used?' },
  { id: 'dp-vs', label: 'Dew Point vs Relative Humidity' },
  { id: 'dp-faq', label: 'FAQs' },
];

export const DEW_POINT_COMFORT: readonly {
  range: string;
  description: string;
  comfort: string;
}[] = [
  { range: 'Below 10°C', description: 'Dry air', comfort: 'Generally comfortable' },
  {
    range: '10–13°C',
    description: 'Slightly humid',
    comfort: 'Comfortable for many people',
  },
  {
    range: '13–16°C',
    description: 'Moderately humid',
    comfort: 'Some people notice humidity',
  },
  {
    range: '16–18°C',
    description: 'Humid',
    comfort: 'Can feel uncomfortable',
  },
  {
    range: '18–21°C',
    description: 'Very humid',
    comfort: 'Often uncomfortable',
  },
  {
    range: 'Above 21°C',
    description: 'Extremely humid',
    comfort: 'Oppressive conditions may occur',
  },
];

export const DEW_POINT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a dew point?',
    answer:
      'The temperature at which air becomes saturated with water vapor so condensation (dew) can begin when cooled at constant moisture content.',
  },
  {
    question: 'How do I calculate dew point?',
    answer:
      'Enter air temperature and relative humidity (leave dew point empty). This tool uses the Magnus approximation with a = 17.625 and b = 243.04 °C.',
  },
  {
    question: 'What is a comfortable dew point?',
    answer:
      'Many people find dew points below about 13–16 °C more comfortable; higher values often feel muggy. Comfort also depends on air temperature and activity.',
  },
  {
    question: 'What happens when dew point equals temperature?',
    answer:
      'The air is near saturation and relative humidity is about 100%. Further cooling favors condensation or fog.',
  },
  {
    question: 'Can dew point be higher than air temperature?',
    answer:
      'Not for the same air mass in equilibrium. This calculator rejects dew point above air temperature.',
  },
  {
    question: 'What is the difference between dew point and humidity?',
    answer:
      'Dew point expresses moisture as a temperature; relative humidity compares current vapor to saturation at the current air temperature.',
  },
  {
    question: 'Does dew point change throughout the day?',
    answer:
      'Yes, when atmospheric moisture changes from weather, advection, or local evaporation.',
  },
  {
    question: 'What does a high dew point mean?',
    answer:
      'More atmospheric moisture. In warm weather it often feels sticky because sweat evaporates less efficiently.',
  },
  {
    question: 'What does a low dew point mean?',
    answer:
      'Drier air. Skin and respiratory comfort often feel better, though very dry air can dry mucous membranes.',
  },
  {
    question: 'Can dew point be negative?',
    answer:
      'Yes. Below 0 °C, frost may form on surfaces that cool to that temperature instead of liquid dew.',
  },
  {
    question: 'Is dew point the same as wet-bulb temperature?',
    answer:
      'No. Wet-bulb is reached by evaporative cooling of a wetted thermometer; dew point is the saturation temperature at constant moisture.',
  },
  {
    question: 'How is dew point used in air conditioning?',
    answer:
      'HVAC design uses dew point (or related humidity measures) to control moisture, prevent condensation, and improve comfort.',
  },
];
