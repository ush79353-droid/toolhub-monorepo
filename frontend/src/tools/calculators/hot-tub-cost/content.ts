import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOT_TUB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Hot Tub Cost Calculator?' },
  { id: 'how-much', label: 'How Much Electricity Does a Hot Tub Use?' },
  { id: 'how-calc', label: 'How to Calculate Hot Tub Electricity Cost' },
  { id: 'daily', label: 'Hot Tub Running Cost Per Day' },
  { id: 'monthly', label: 'Hot Tub Running Cost Per Month' },
  { id: 'yearly', label: 'Hot Tub Running Cost Per Year' },
  { id: 'heater', label: 'Hot Tub Heater Power Consumption' },
  { id: 'factors', label: 'What Affects Hot Tub Electricity Consumption?' },
  { id: 'efficiency', label: 'Hot Tub Heater Efficiency Explained' },
  { id: 'water-heat', label: 'How to Calculate Water Heating Energy' },
  { id: 'heat-time', label: 'How Long Does It Take to Heat a Hot Tub?' },
  { id: 'pump', label: 'Hot Tub Circulation Pump Electricity' },
  { id: 'jets', label: 'Hot Tub Jets and Additional Equipment' },
  { id: 'standby', label: 'Standby Electricity Consumption' },
  { id: 'insulation', label: 'How Insulation Affects Running Costs' },
  { id: 'cover', label: 'Hot Tub Cover and Energy Savings' },
  { id: 'reduce', label: 'How to Reduce Hot Tub Running Costs' },
  { id: 'tou', label: 'Peak vs Off-Peak Electricity Rates' },
  { id: 'vs-total', label: 'Electricity Cost vs Total Operating Cost' },
  { id: 'maintenance', label: 'Hot Tub Maintenance Expenses' },
  { id: 'water', label: 'Hot Tub Water Replacement Expenses' },
  { id: 'examples', label: 'Hot Tub Cost Calculation Examples' },
  { id: 'mistakes', label: 'Common Mistakes in Hot Tub Estimates' },
  { id: 'how-to-use', label: 'How to Use the Hot Tub Cost Calculator' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'hot-tub-faq', label: 'Frequently Asked Questions' },
];

export const HOT_TUB_FAQS: readonly FAQItem[] = [
  {
    question: 'How much does it cost to run a hot tub per day?',
    answer:
      'Daily cost ≈ power (kW) × hours used × electricity rate. Example: 1 kW × 2 h × 0.12 = 0.24 per day. Actual costs vary with heaters, pumps, standby, and rates.',
  },
  {
    question: 'How much does a hot tub cost in electricity per month?',
    answer:
      'Project daily energy over 30 days for a simple month, or use 365.2425/12 for an average-year month. Multiply monthly kWh by your rate, then add fixed charges/tax if used.',
  },
  {
    question: 'How much electricity does a hot tub use?',
    answer:
      'It depends on heater size, setpoints, insulation, pump schedules, and climate. Prefer nameplate watts and measured kWh over generic averages.',
  },
  {
    question: 'How many watts does a hot tub heater use?',
    answer:
      'Residential electric heaters are often in the kilowatt range. Enter the manufacturer’s rated electrical input (W or kW)—do not invent a value from tub type alone.',
  },
  {
    question: 'How much does it cost to heat a hot tub?',
    answer:
      'Estimate thermal energy Q = m·cp·ΔT, convert to kWh, divide by heater efficiency for electrical energy, then multiply by your rate. This ignores ongoing heat loss.',
  },
  {
    question: 'How long does it take to heat hot tub water?',
    answer:
      'Approx. time = required electrical energy ÷ heater input power. Real times are longer when the tub loses heat to the surroundings.',
  },
  {
    question: 'Does a hot tub consume electricity when not in use?',
    answer:
      'Often yes—controls, filtration, and temperature maintenance can draw standby power. Enter measured standby W or kWh/day, and avoid double-counting with heater/pump lines.',
  },
  {
    question: 'How much power does a hot tub pump use?',
    answer:
      'Circulation pumps are typically far smaller than heaters but may run many hours. Cost = pump kW × hours × days × rate.',
  },
  {
    question: 'Is it cheaper to keep a hot tub heated continuously?',
    answer:
      'It depends on insulation, climate, and how often you use it. Continuous hold can cost more or less than reheating from cold—compare with your measured kWh, not a rule of thumb.',
  },
  {
    question: 'Does a hot tub cover reduce electricity consumption?',
    answer:
      'A well-fitting cover usually reduces heat loss. Model savings with a user-entered reduction percent or improved monthly kWh—do not invent product-specific savings here.',
  },
  {
    question: 'How can I reduce hot tub electricity costs?',
    answer:
      'Lower setpoints slightly, use a cover, shorten jet run times, run pumps efficiently, improve insulation, and shift flexible loads to cheaper off-peak hours when available.',
  },
  {
    question: 'What affects hot tub energy consumption?',
    answer:
      'Heater size, ΔT, ambient temperature, wind, insulation, cover quality, pump/jet schedules, and standby loads.',
  },
  {
    question: 'How do I calculate monthly hot tub running costs?',
    answer:
      'Sum monthly kWh from heater, pump, equipment, and standby (without double-counting), multiply by rate, then add water, chemicals, and maintenance you enter.',
  },
  {
    question: 'Can hot tub power consumption be negative?',
    answer:
      'No. Power, rates, and usage must be zero or positive. If target temperature is below the initial temperature, heat-up energy is zero—not negative.',
  },
  {
    question: 'How do peak electricity rates affect hot tub costs?',
    answer:
      'Allocate monthly energy between peak and off-peak percentages totaling 100%, then cost = E_peak×R_peak + E_off×R_off.',
  },
  {
    question: 'What is standby electricity consumption?',
    answer:
      'Energy used while the tub is not in active soak mode—often controls, light filtration, or heat maintenance. Measure it if possible.',
  },
  {
    question: 'How much does hot tub water heating cost?',
    answer:
      'Cost ≈ electrical heat-up energy × rate. Use volume, ΔT, and efficiency for an idealized fill heat-up; recurring hold needs separate hours or measured energy.',
  },
  {
    question: 'What is the difference between heater power and heating energy?',
    answer:
      'Power (kW) is the rate of electrical input. Energy (kWh) is power × time—or thermal energy converted through efficiency for a temperature rise.',
  },
  {
    question: 'How do I estimate yearly hot tub costs?',
    answer:
      'Multiply a representative monthly electricity (and other) cost by 12, or use daily × 365 / average-year days depending on the convention you choose.',
  },
  {
    question: 'How do I calculate the cost of operating hot tub jets?',
    answer:
      'Add jet pumps as equipment with rated watts and hours, then include their monthly kWh in the total before applying your electricity rate.',
  },
];
