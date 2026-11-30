import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LIGHTING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Lighting Calculator?' },
  { id: 'how-works', label: 'How Does a Lighting Calculator Work?' },
  { id: 'how-much', label: 'How Much Light Does a Room Need?' },
  { id: 'lumens', label: 'What Are Lumens?' },
  { id: 'lux', label: 'What Is Lux?' },
  { id: 'fc', label: 'What Are Foot-Candles?' },
  { id: 'lm-vs-lux', label: 'Lumens vs Lux' },
  { id: 'lux-vs-fc', label: 'Lux vs Foot-Candles' },
  { id: 'area', label: 'How to Calculate Room Area' },
  { id: 'req-lm', label: 'How to Calculate Required Lumens' },
  { id: 'formula', label: 'Lighting Calculator Formula' },
  { id: 'bulbs', label: 'How to Calculate the Number of Bulbs' },
  { id: 'led', label: 'How to Choose LED Bulbs' },
  { id: 'efficacy', label: 'Understanding Luminous Efficacy' },
  { id: 'lm-sqft', label: 'How Many Lumens Per Square Foot?' },
  { id: 'bedroom', label: 'Recommended Lighting for Bedrooms' },
  { id: 'living', label: 'Recommended Lighting for Living Rooms' },
  { id: 'kitchen', label: 'Recommended Lighting for Kitchens' },
  { id: 'bath', label: 'Recommended Lighting for Bathrooms' },
  { id: 'office', label: 'Recommended Lighting for Offices' },
  { id: 'workshop', label: 'Recommended Lighting for Workshops' },
  { id: 'energy', label: 'How to Estimate Lighting Energy Consumption' },
  { id: 'cost', label: 'How to Calculate Lighting Electricity Costs' },
  { id: 'placement', label: 'How to Plan Bulb Placement' },
  { id: 'how-to-use', label: 'How to Use the Lighting Calculator' },
  { id: 'example', label: 'Lighting Calculator Practical Example' },
  { id: 'mistakes', label: 'Common Lighting Calculation Mistakes' },
  { id: 'basic-adv', label: 'Basic vs Advanced Lighting Design' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'lighting-faq', label: 'Frequently Asked Questions' },
];

export const LIGHTING_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate lighting for a room?',
    answer:
      'Find area in m², choose a target lux, compute required lumens = lux × area, then divide by lumens per bulb and round up. Optionally divide by UF×MF for losses.',
  },
  {
    question: 'How many lumens do I need per square foot?',
    answer:
      'Roughly target lux × 0.0929 for lm/ft², or convert ft² to m² first. Example planning bands often fall near 10–50+ lm/ft² depending on the task.',
  },
  {
    question: 'How many lumens do I need for a bedroom?',
    answer:
      'Ambient bedroom planning often uses ~100–200 lux. For 12 m² at 150 lux → about 1,800 lm before UF/MF adjustments.',
  },
  {
    question: 'How many lumens does a living room need?',
    answer:
      'Common planning ranges are ~100–300 lux. Multiply by your room area in m² for total area lumens.',
  },
  {
    question: 'How many lux are recommended for a kitchen?',
    answer:
      'General kitchen lighting is often planned around 200–300 lux; counters may aim higher (≈300–500 lux) as task lighting.',
  },
  {
    question: 'How many lux are needed for reading?',
    answer:
      'Reading/task zones are frequently planned near 300–500 lux. Use local standards when compliance matters.',
  },
  {
    question: 'What is the difference between lumens and lux?',
    answer:
      'Lumens measure total light output. Lux is lumens per square meter on a surface (illuminance).',
  },
  {
    question: 'What is the difference between lux and foot-candles?',
    answer:
      '1 fc = 10.7639104167 lux. Foot-candles are lumens per square foot.',
  },
  {
    question: 'How many lumens does a 10-watt LED provide?',
    answer:
      'It depends on efficacy. At 100 lm/W → 1,000 lm. Always prefer the product’s rated lumens.',
  },
  {
    question: 'How many LED bulbs do I need for a 20 m² room?',
    answer:
      'At 300 lux → 6,000 lm. With 800 lm bulbs → ⌈6000/800⌉ = 8 bulbs (UF=MF=1).',
  },
  {
    question: 'How do I calculate the number of light fixtures?',
    answer:
      'Bulbs = ⌈required lamp lumens / lumens per fixture⌉. Never use fractional fixtures.',
  },
  {
    question: 'What is luminous efficacy?',
    answer:
      'Efficacy = lumens ÷ watts (lm/W). Higher efficacy means more light per watt of power.',
  },
  {
    question: 'How do I calculate lumens from watts?',
    answer:
      'Lumens ≈ watts × efficacy (lm/W). Or enter rated lumens directly.',
  },
  {
    question: 'How do I calculate electricity usage from lighting?',
    answer:
      'Daily kWh = (total watts × hours/day) / 1000. Multiply by your rate for cost.',
  },
  {
    question: 'How much does it cost to run LED lights?',
    answer:
      'Example: 8 × 10 W for 5 h/day at 30 /kWh → 0.4 kWh/day → 12 /day.',
  },
  {
    question: 'What is the utilization factor in lighting?',
    answer:
      'UF accounts for how much lamp light reaches the working plane. Values are 0–1; lower UF raises required lamp lumens.',
  },
  {
    question: 'What is the maintenance factor in lighting?',
    answer:
      'MF accounts for dirt and lumen depreciation over time. Also 0–1 in this simplified model.',
  },
  {
    question: 'How do I estimate average illumination?',
    answer:
      'Estimated lux ≈ (bulbs × lm/bulb × UF × MF) / area. It is an average estimate, not a point-by-point measurement.',
  },
  {
    question: 'How should lights be distributed across a room?',
    answer:
      'This tool suggests a simple aspect-ratio grid for planning. Real uniformity needs photometric design.',
  },
  {
    question: 'Can a lighting calculator replace professional lighting design?',
    answer:
      'No. It is a lumen-method planning aid. Critical spaces should use standards, photometrics, and qualified design.',
  },
];
