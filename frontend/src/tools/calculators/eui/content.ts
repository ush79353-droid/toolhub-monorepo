import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EUI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'EUI Calculator – Energy Use Intensity' },
  { id: 'what', label: 'What Is EUI?' },
  { id: 'meaning', label: 'What Does Energy Use Intensity Mean?' },
  { id: 'how-calc', label: 'How to Calculate EUI' },
  { id: 'formula', label: 'EUI Formula' },
  { id: 'annual', label: 'Measuring Annual Building Energy Consumption' },
  { id: 'area', label: 'Determining Total Floor Area' },
  { id: 'units', label: 'EUI Units Explained' },
  { id: 'kwh-vs-kbtu', label: 'kWh/m²/year vs. kBtu/ft²/year' },
  { id: 'convert', label: 'How to Convert EUI Units' },
  { id: 'good', label: 'What Is a Good EUI?' },
  { id: 'high', label: 'What Is Considered a High EUI?' },
  { id: 'factors', label: 'What Factors Affect Building EUI?' },
  { id: 'residential', label: 'EUI for Residential Buildings' },
  { id: 'commercial', label: 'EUI for Commercial Buildings' },
  { id: 'office', label: 'EUI for Office Buildings' },
  { id: 'schools', label: 'EUI for Schools and Hospitals' },
  { id: 'compare', label: 'How to Compare EUI Between Buildings' },
  { id: 'reduce', label: 'How to Reduce Building EUI' },
  { id: 'vs-eff', label: 'EUI vs. Energy Efficiency' },
  { id: 'vs-cons', label: 'EUI vs. Energy Consumption' },
  { id: 'site-source', label: 'Site EUI vs. Source EUI' },
  { id: 'weather', label: 'Weather-Normalized EUI' },
  { id: 'examples', label: 'EUI Calculation Examples' },
  { id: 'how-to-use', label: 'How to Use the EUI Calculator' },
  { id: 'limits', label: 'Limitations of EUI Analysis' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'eui-faq', label: 'Frequently Asked Questions' },
];

export const EUI_FAQS: readonly FAQItem[] = [
  {
    question: 'What does EUI stand for?',
    answer: 'Energy Use Intensity — annual building energy use divided by floor area.',
  },
  {
    question: 'What is Energy Use Intensity?',
    answer:
      'A normalized metric of how much energy a building uses per unit of floor area each year, often in kWh/m²/year or kBtu/ft²/year.',
  },
  {
    question: 'How do I calculate EUI?',
    answer: 'EUI = annual energy consumption ÷ total floor area, with matching units.',
  },
  {
    question: 'What is the EUI formula?',
    answer: 'EUI = E / A. Reverse: E = EUI × A and A = E / EUI when EUI > 0.',
  },
  {
    question: 'What units are used for EUI?',
    answer:
      'Common units include kWh/m²/year, kBtu/ft²/year, MJ/m²/year, and related variants. Always state the unit.',
  },
  {
    question: 'Is lower EUI always better?',
    answer:
      'Not automatically. Lower intensity means less energy per area, but climate, use type, hours, and measurement boundaries matter for fairness.',
  },
  {
    question: 'What is a good EUI for an office building?',
    answer:
      'There is no universal “good” number. Use regional benchmarks with documented sources for your climate and office type.',
  },
  {
    question: 'What is a good EUI for a residential building?',
    answer:
      'Targets vary by climate zone, fuel mix, and standard. Compare against verified local datasets rather than a single global value.',
  },
  {
    question: 'How do I convert kWh/m²/year to kBtu/ft²/year?',
    answer:
      'Convert energy and area consistently (or use this calculator’s EUI conversion). Roughly, 100 kWh/m²/year ≈ 31.7 kBtu/ft²/year.',
  },
  {
    question: 'How do I calculate annual energy consumption from EUI?',
    answer: 'E = EUI × floor area after converting EUI and area into compatible units.',
  },
  {
    question: 'How do I calculate floor area from EUI?',
    answer: 'A = E / EUI when EUI is greater than zero.',
  },
  {
    question: 'What is the difference between site EUI and source EUI?',
    answer:
      'Site EUI uses energy delivered to the building. Source EUI scales fuels by upstream generation and delivery factors.',
  },
  {
    question: 'How does climate affect EUI?',
    answer:
      'Heating- and cooling-dominated climates change loads; weather-normalized EUI adjusts for atypical weather years.',
  },
  {
    question: 'How does building occupancy affect EUI?',
    answer:
      'Longer hours, denser occupancy, and process loads raise energy use even at similar envelope performance.',
  },
  {
    question: 'Can EUI be used to compare different buildings?',
    answer:
      'Yes when buildings share similar use, climate, operating hours, and accounting boundaries; otherwise comparisons mislead.',
  },
  {
    question: 'How often should EUI be calculated?',
    answer:
      'Typically annually, aligned with a full year of utility data. Some programs also track monthly intensity.',
  },
  {
    question: 'Does EUI include renewable energy?',
    answer:
      'It depends on the standard—site EUI may net on-site generation differently than source EUI. Follow your reporting rules.',
  },
  {
    question: "How can I reduce my building's EUI?",
    answer:
      'Cut loads, improve envelope and HVAC efficiency, optimize schedules, and verify with metered data after upgrades.',
  },
  {
    question: 'What is weather-normalized EUI?',
    answer:
      'An EUI adjusted so atypical weather years do not distort year-to-year performance comparisons.',
  },
  {
    question: 'Why is floor area important in EUI calculations?',
    answer:
      'Area normalizes absolute energy use. Using inconsistent area definitions (gross vs. conditioned) changes EUI.',
  },
];
