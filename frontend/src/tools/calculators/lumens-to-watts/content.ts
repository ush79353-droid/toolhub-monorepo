import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LUMENS_TO_WATTS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Lumens to Watts Calculator?' },
  { id: 'lumens', label: 'What Are Lumens?' },
  { id: 'watts', label: 'What Are Watts?' },
  { id: 'efficacy', label: 'What Is Luminous Efficacy?' },
  { id: 'lm-vs-w', label: 'Difference Between Lumens and Watts' },
  { id: 'lm-to-w', label: 'How to Convert Lumens to Watts' },
  { id: 'lm-to-w-formula', label: 'Lumens to Watts Formula' },
  { id: 'w-to-lm', label: 'How to Convert Watts to Lumens' },
  { id: 'w-to-lm-formula', label: 'Watts to Lumens Formula' },
  { id: 'calc-efficacy', label: 'How to Calculate Luminous Efficacy' },
  { id: 'lm-per-w', label: 'What Is a Lumen per Watt?' },
  { id: 'led-inc', label: 'LED vs Incandescent Bulbs' },
  { id: 'led-hal', label: 'LED vs Halogen Bulbs' },
  { id: 'led-cfl', label: 'LED vs CFL Bulbs' },
  { id: 'efficiency', label: 'Lighting Efficiency Comparison' },
  { id: '10w-led', label: 'How Many Lumens Does a 10-Watt LED Produce?' },
  { id: '800-lm', label: 'How Many Watts Are Needed for 800 Lumens?' },
  { id: '1000-lm', label: 'How Many Watts Are Needed for 1,000 Lumens?' },
  { id: 'compare', label: 'How to Compare Light Bulb Brightness' },
  { id: 'choose', label: 'How to Choose Energy-Efficient Bulbs' },
  { id: 'energy', label: 'How to Calculate Lighting Electricity Consumption' },
  { id: 'led-cost', label: 'How to Estimate LED Electricity Costs' },
  { id: 'savings', label: 'How to Calculate LED Energy Savings' },
  { id: 'examples', label: 'Practical Lumens-to-Watts Examples' },
  { id: 'mistakes', label: 'Common Conversion Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'l2w-faq', label: 'Frequently Asked Questions' },
];

export const LUMENS_TO_WATTS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert lumens to watts?',
    answer:
      'Divide luminous flux by luminous efficacy: watts = lumens ÷ (lm/W). Example: 1,000 lm ÷ 100 lm/W = 10 W.',
  },
  {
    question: 'How do I convert watts to lumens?',
    answer:
      'Multiply power by efficacy: lumens = watts × (lm/W). Example: 12 W × 100 lm/W = 1,200 lm.',
  },
  {
    question: 'How many watts are 500 lumens?',
    answer:
      'Depends on efficacy. At 100 lm/W → 5 W; at 15 lm/W → about 33.3 W.',
  },
  {
    question: 'How many watts are 800 lumens?',
    answer:
      'At 100 lm/W an LED needs about 8 W; at 15 lm/W an incandescent needs about 53 W for the same brightness.',
  },
  {
    question: 'How many watts are 1,000 lumens?',
    answer:
      'At 100 lm/W → 10 W; at 80 lm/W → 12.5 W; at 15 lm/W → about 66.7 W.',
  },
  {
    question: 'How many watts are 1,500 lumens?',
    answer:
      'At 100 lm/W → 15 W. Lower efficacy raises the wattage for the same lumen target.',
  },
  {
    question: 'How many lumens does a 10-watt LED produce?',
    answer:
      'Lumens = watts × efficacy. At 100 lm/W → 1,000 lm; at 120 lm/W → 1,200 lm.',
  },
  {
    question: 'How many lumens does a 12-watt LED produce?',
    answer:
      'At 100 lm/W → 1,200 lm. Always check the package lumen rating for the actual product.',
  },
  {
    question: 'What is luminous efficacy?',
    answer:
      'How many lumens a lamp produces per watt of electrical power, measured in lm/W.',
  },
  {
    question: 'What does lm/W mean?',
    answer:
      'Lumens per watt—the standard unit of luminous efficacy for lighting products.',
  },
  {
    question: 'What is the difference between lumens and watts?',
    answer:
      'Lumens measure brightness (visible light output). Watts measure electrical power draw. They connect only through efficacy.',
  },
  {
    question: 'Are LED bulbs more efficient than incandescent bulbs?',
    answer:
      'Typically yes. Planning examples often use ~100 lm/W for LED vs ~15 lm/W for incandescent—several times less power for equal lumens.',
  },
  {
    question: 'How do I compare the brightness of different bulbs?',
    answer:
      'Compare lumen ratings at equal target brightness, then estimate watts with each technology’s efficacy.',
  },
  {
    question: 'How many watts are needed for 2,000 lumens?',
    answer:
      'At 100 lm/W → 20 W; at 150 lm/W high-efficiency LED → about 13.3 W.',
  },
  {
    question: 'Can watts determine bulb brightness?',
    answer:
      'Not alone. The same watts can yield very different lumens across technologies. Prefer lumen ratings.',
  },
  {
    question: 'How much electricity does an LED bulb consume?',
    answer:
      'Energy (kWh) = (watts × hours) / 1000. A 10 W LED for 6 hours uses 0.06 kWh per day.',
  },
  {
    question: 'How much money can LED lighting save?',
    answer:
      'Compare wattages at equal lumens, then apply hours and tariff. Example: 60 W vs 9 W saves 51 W—about 85% energy reduction.',
  },
  {
    question: 'Why do bulbs have different lumen outputs at the same wattage?',
    answer:
      'Different luminous efficacies and optical losses mean watts alone do not fix brightness.',
  },
  {
    question: 'What does 100 lm/W mean?',
    answer:
      'Each watt of electricity produces about 100 lumens of visible light under the stated test conditions.',
  },
  {
    question: 'Can I calculate lumens without knowing the bulb’s efficacy?',
    answer:
      'Not from watts alone. You need a lumen rating, an efficacy assumption, or measured data.',
  },
];
