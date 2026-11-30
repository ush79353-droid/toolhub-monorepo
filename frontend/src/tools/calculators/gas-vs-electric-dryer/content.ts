import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DRYER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Gas vs Electric Dryer Calculator' },
  { id: 'difference', label: 'Gas vs. Electric Dryer: What’s the Difference?' },
  { id: 'how-electric', label: 'How Electric Dryers Work' },
  { id: 'how-gas', label: 'How Gas Dryers Work' },
  { id: 'calc-electric', label: 'How to Calculate Electric Dryer Operating Cost' },
  { id: 'calc-gas', label: 'How to Calculate Gas Dryer Operating Cost' },
  { id: 'elec-energy', label: 'Electric Dryer Energy Consumption' },
  { id: 'gas-energy', label: 'Gas Dryer Energy Consumption' },
  { id: 'gas-elec', label: 'How Much Electricity Does a Gas Dryer Use?' },
  { id: 'gas-fuel', label: 'How Much Natural Gas Does a Dryer Use?' },
  { id: 'wattage', label: 'Understanding Dryer Wattage' },
  { id: 'gas-prices', label: 'Understanding Natural Gas Prices' },
  { id: 'per-cycle', label: 'Cost Per Drying Cycle' },
  { id: 'weekly', label: 'Weekly Dryer Operating Costs' },
  { id: 'monthly', label: 'Monthly Dryer Operating Costs' },
  { id: 'annual', label: 'Annual Dryer Operating Costs' },
  { id: 'compare', label: 'Gas vs. Electric Dryer Cost Comparison' },
  { id: 'cheaper', label: 'Are Gas Dryers Cheaper to Operate?' },
  { id: 'purchase', label: 'Gas vs. Electric Dryer Purchase Costs' },
  { id: 'install', label: 'Installation Considerations' },
  { id: 'safety', label: 'Gas Dryer Safety and Ventilation' },
  { id: 'reduce', label: 'How to Reduce Dryer Energy Consumption' },
  { id: 'heat-pump', label: 'Heat Pump Dryers vs. Conventional Dryers' },
  { id: 'labels', label: 'Dryer Efficiency and Energy Labels' },
  { id: 'how-to-use', label: 'How to Use the Calculator' },
  { id: 'examples', label: 'Calculation Examples and Assumptions' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'dryer-faq', label: 'Frequently Asked Questions' },
];

export const DRYER_FAQS: readonly FAQItem[] = [
  {
    question: 'Are gas dryers cheaper than electric dryers?',
    answer:
      'Not always. Gas often costs less per unit of heat energy in many regions, but results depend on your electricity and gas tariffs, dryer wattage or gas input rating, cycle length, and how many loads you run. This calculator compares both under your inputs and does not assume gas wins.',
  },
  {
    question: 'How much does it cost to run an electric dryer?',
    answer:
      'Cost per load ≈ electricity used (kWh) × price per kWh. Example: 3 kWh × $0.12/kWh = $0.36 per load. Multiply by weekly loads and annualize for yearly cost.',
  },
  {
    question: 'How much does it cost to run a gas dryer?',
    answer:
      'Add electricity for the motor/controls to the natural-gas energy used for heat, each priced in matching units. Combined cost per load times annual loads gives annual operating cost.',
  },
  {
    question: 'How much electricity does a gas dryer use?',
    answer:
      'Usually far less than a fully electric dryer—often a few hundred watts for the drum, controls, and ignition—but it is not zero. Use the nameplate electrical rating or a measured kWh/load.',
  },
  {
    question: 'How much gas does a gas dryer consume?',
    answer:
      'Consumption depends on the burner’s heat input rating and cycle duration (or a measured therms/Btu/MJ per load). Convert gas energy and tariff into consistent units before costing.',
  },
  {
    question: 'How do I calculate dryer operating costs?',
    answer:
      'Estimate energy per load (power × time or measured energy), multiply by utility prices, then scale by loads per week × 365.2425/7 for annual costs. Compare electric and gas totals side by side.',
  },
  {
    question: 'How many kWh does an electric dryer use per load?',
    answer:
      'Roughly power in kW × cycle hours. A 3 kW dryer running 1 hour uses about 3 kWh/load. Real cycles vary with load size, fabric, and moisture sensors.',
  },
  {
    question: 'How many therms does a gas dryer use?',
    answer:
      'Convert gas energy per load to therms (1 therm = 100,000 Btu). If you know thermal kWh/load, convert with 1 kWh ≈ 3,412.14 Btu, then divide by 100,000.',
  },
  {
    question: 'What is the average wattage of an electric dryer?',
    answer:
      'Many household electric dryers fall roughly in the 2–6 kW range, but averages are not substitutes for your appliance label. Prefer nameplate or measured energy.',
  },
  {
    question: 'What is the difference between gas and electric dryers?',
    answer:
      'Electric dryers heat with electric elements; gas dryers burn natural gas (or propane) for heat while still using electricity for motors and controls. Fuel availability, venting, and install cost differ.',
  },
  {
    question: 'Which dryer is more energy efficient?',
    answer:
      '“Efficiency” depends on how you define it—site energy, cost, or moisture removal per unit energy. Heat-pump dryers can use far less electricity than conventional electric resistance dryers. Compare like with like.',
  },
  {
    question: 'Does a gas dryer require electricity?',
    answer:
      'Yes. The drum motor, controls, sensors, and often ignition need electricity even when heat comes from gas.',
  },
  {
    question: 'Is a gas dryer more expensive to install?',
    answer:
      'Often yes if a gas line, shutoff, and proper venting must be added. Include any extra installation cost in the optional purchase comparison.',
  },
  {
    question: 'How can I lower my dryer electricity bill?',
    answer:
      'Full (not overloaded) loads, clean lint filters and vents, use moisture sensors, air-dry when practical, and consider a heat-pump dryer if replacing the appliance.',
  },
  {
    question: 'What affects dryer operating costs?',
    answer:
      'Utility prices, cycle length, moisture level, load size, vent restrictions, appliance rating, and how many loads you run each week.',
  },
  {
    question: 'How do I compare annual drying expenses?',
    answer:
      'Compute cost per load for each dryer, multiply by annual loads (loads/week × 365.2425/7), then subtract. Use the same usage habits for both sides.',
  },
  {
    question: 'Is a heat pump dryer cheaper to operate?',
    answer:
      'Often yes on electricity alone because they recycle heat instead of dumping it outdoors, but purchase price, cycle time, and climate still matter. Model them as electric dryers with lower kWh/load.',
  },
  {
    question: 'How long does it take to recover the extra purchase cost of a gas dryer?',
    answer:
      'If gas has lower annual operating cost and a higher up-front cost, payback ≈ (extra initial cost) ÷ (annual operating savings). If savings are zero or negative, there is no operating-cost payback.',
  },
  {
    question: 'Can electricity prices make an electric dryer cheaper?',
    answer:
      'Yes. Very low electricity rates, expensive gas, short electric cycles, or efficient heat-pump units can make electric operating costs lower. Always run the numbers with local tariffs.',
  },
  {
    question: 'Are gas dryers safe to use?',
    answer:
      'When installed and vented to code with working detectors and regular lint/vent cleaning, gas dryers are widely used safely. Improper venting, leaks, or blocked ducts create serious hazards—follow manufacturer and local code guidance.',
  },
];
