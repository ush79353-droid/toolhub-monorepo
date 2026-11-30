import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GENERATOR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Generator Wattage Calculator?' },
  { id: 'running', label: 'What Are Running Watts?' },
  { id: 'surge', label: 'What Are Starting or Surge Watts?' },
  { id: 'difference', label: 'Running Watts vs Surge Watts' },
  { id: 'why', label: 'Why Generator Sizing Matters' },
  { id: 'calc-running', label: 'How to Calculate Total Running Wattage' },
  { id: 'calc-start', label: 'How to Estimate Starting Wattage' },
  { id: 'calc-gen', label: 'How to Calculate Generator Wattage' },
  { id: 'choose', label: 'How to Choose the Right Generator Size' },
  { id: 'home', label: 'Generator Wattage for Home Appliances' },
  { id: 'fridge', label: 'Generator Wattage for Refrigerators' },
  { id: 'ac', label: 'Generator Wattage for Air Conditioners' },
  { id: 'pump', label: 'Generator Wattage for Water Pumps' },
  { id: 'tools', label: 'Generator Wattage for Power Tools' },
  { id: 'simultaneous', label: 'Simultaneous Appliance Load' },
  { id: 'margin', label: 'What Is a Generator Safety Margin?' },
  { id: 'capacity', label: 'Running Capacity vs Surge Capacity' },
  { id: 'pf', label: 'Understanding Power Factor' },
  { id: 'units', label: 'Watts vs Kilowatts vs kVA' },
  { id: 'overload', label: 'Generator Overloading Risks' },
  { id: 'mistakes', label: 'Common Generator Sizing Mistakes' },
  { id: 'backup', label: 'Generator Sizing for Home Backup Power' },
  { id: 'portable', label: 'Portable vs Standby Generators' },
  { id: 'labels', label: 'How to Read Appliance Power Labels' },
  { id: 'how-to-use', label: 'How to Use the Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'generator-faq', label: 'Frequently Asked Questions' },
];

export const GENERATOR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate generator wattage?',
    answer:
      'Sum the running watts of appliances you will run at once, estimate peak demand by adding the largest additional startup surge (or a startup group total), then apply a safety margin. Size continuous and surge ratings separately.',
  },
  {
    question: 'What size generator do I need for my house?',
    answer:
      'It depends on which circuits you back up. A few essentials may need a few kilowatts; whole-house standby systems are larger. List simultaneous loads, include motor starting, and leave margin—do not guess from house square footage alone.',
  },
  {
    question: 'What is the difference between running and starting watts?',
    answer:
      'Running watts are continuous operating power. Starting (surge) watts are the higher short-duration demand when motors start. Enter starting watts as total startup demand; extra surge = max(0, start − run).',
  },
  {
    question: 'How many watts does a refrigerator need?',
    answer:
      'Many household refrigerators run roughly hundreds of watts with higher start surges, but labels vary widely. Use the nameplate or a measured value—preset 700/1,200 W is only illustrative.',
  },
  {
    question: 'How many watts does an air conditioner need?',
    answer:
      'Window and central units differ enormously. Check rated cooling watts or amps × volts, and expect a large motor start unless soft-start hardware is present.',
  },
  {
    question: 'How many watts does a water pump require?',
    answer:
      'Pumps are often motor-driven with substantial surge. Illustrative presets exist in this tool, but well depth, horsepower, and start method dominate—use manufacturer data.',
  },
  {
    question: 'Can a 3,000-watt generator run a refrigerator?',
    answer:
      'Often yes for a typical fridge alone if surge capacity covers the compressor start, but adding other loads can exceed the rating. Model your exact simultaneous list.',
  },
  {
    question: 'Is a 5,000-watt generator enough for a house?',
    answer:
      'It can cover selected essentials for many homes, but not automatically whole-house HVAC plus all appliances. Run the load list with margins.',
  },
  {
    question: 'How many appliances can a 10 kW generator run?',
    answer:
      'There is no fixed count—only total watts matter. Ten small LED lights may fit easily; one large heat pump may not. Size by power, not by number of devices.',
  },
  {
    question: 'How do I calculate total appliance wattage?',
    answer:
      'For each appliance, convert to watts, multiply by quantity, and sum only those marked as running together. That sum is your simultaneous running load.',
  },
  {
    question: 'Should I add all starting watts together?',
    answer:
      'Usually no. If motors start at different times, use running load plus the largest additional surge. If several start together, sum extras for that startup group. Blindly summing every start overstates demand.',
  },
  {
    question: 'What is a good safety margin for generator sizing?',
    answer:
      'Common planning margins are about 10–30% (this tool defaults to 20%). Margin is not a substitute for manufacturer derating, altitude, or temperature limits.',
  },
  {
    question: 'What happens if a generator is overloaded?',
    answer:
      'Voltage can sag, breakers may trip, engines can stall, and connected electronics can be damaged. Chronic overload shortens equipment life.',
  },
  {
    question: 'What is the difference between watts and kVA?',
    answer:
      'Watts (or kW) measure real power. kVA is apparent power. For an assumed power factor PF, kVA ≈ kW / PF. Generators are often rated in both.',
  },
  {
    question: 'Does generator power factor matter?',
    answer:
      'Yes for apparent-power (kVA) sizing and for matching generator ratings. When PF is unknown, 0.8 is a common illustrative assumption—prefer the manufacturer value.',
  },
  {
    question: 'Can a generator power an air conditioner and refrigerator together?',
    answer:
      'Possibly if continuous and surge ratings cover both running loads plus the worst-case start scenario. Model both as enabled and check peak surge.',
  },
  {
    question: 'How much startup power does a motor need?',
    answer:
      'Often several times running watts for a fraction of a second to a few seconds. Soft starters and inverter drives can reduce surge dramatically.',
  },
  {
    question: 'Is it better to oversize a generator?',
    answer:
      'Some headroom is wise, but extreme oversizing wastes fuel and money and can run inefficiently at very light loads. Match the modeled load with a modest margin.',
  },
  {
    question: 'How do I choose a generator for emergency backup?',
    answer:
      'Prioritize critical loads, size for running and surge, plan fuel and runtime, and use a proper transfer arrangement. Never run portable units indoors or near openings (CO hazard).',
  },
  {
    question: 'Can I use appliance nameplate wattages for generator sizing?',
    answer:
      'Yes—nameplate or measured values are preferred over generic tables. Presets here are only starting points and may not match your equipment.',
  },
];
