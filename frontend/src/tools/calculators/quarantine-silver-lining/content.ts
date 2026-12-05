import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUARANTINE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Quarantine Silver Lining Calculator?' },
  { id: 'how-works', label: 'How Does the Calculator Work?' },
  { id: 'time', label: 'How to Calculate Commuting Time Avoided' },
  { id: 'money', label: 'How to Estimate Transportation Cost Savings' },
  { id: 'fuel', label: 'How to Calculate Potential Fuel Savings' },
  { id: 'co2', label: 'How to Estimate CO₂ Emissions Avoided' },
  { id: 'remote', label: 'Remote Work and Reduced Commuting' },
  { id: 'time-home', label: 'Why Working From Home May Save Time' },
  { id: 'home-costs', label: 'Possible Additional Costs of Working From Home' },
  { id: 'env', label: 'Potential Environmental Benefits' },
  { id: 'limits-em', label: 'Limitations of Emissions Estimates' },
  { id: 'activities', label: 'Healthy Ways to Spend Free Time at Home' },
  { id: 'learning', label: 'Remote Learning Opportunities' },
  { id: 'social', label: 'Maintaining Social Connections' },
  { id: 'exercise', label: 'Exercise and Physical Well-Being' },
  { id: 'mental', label: 'Mental Health Considerations During Isolation' },
  { id: 'history', label: 'Historical Context of Pandemic Lockdowns' },
  { id: 'differ', label: 'Why Lockdown Effects Differ Between Individuals' },
  { id: 'terms', label: 'Quarantine, Isolation, and Remote Work' },
  { id: 'limits', label: 'Limitations of This Calculator' },
  { id: 'q-faq', label: 'Frequently Asked Questions' },
];

export const QUARANTINE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a quarantine silver lining calculator?',
    answer:
      'A planning tool that estimates commute time, costs, and emissions that might be avoided during remote work or a historical lockdown period—while acknowledging many people also faced serious harms.',
  },
  {
    question: 'How does the calculator work?',
    answer:
      'It converts your period to days, estimates avoided commute days as duration × days/week ÷ 7, then multiplies time, distance, and daily costs accordingly.',
  },
  {
    question: 'How much commuting time can working from home save?',
    answer:
      'Roughly round-trip minutes × avoided commute days. Results depend on your schedule and are averages, not guaranteed free hours.',
  },
  {
    question: 'How do I calculate time saved by not commuting?',
    answer:
      'Avoided days ≈ period days × commute days per week / 7; multiply by daily round-trip minutes.',
  },
  {
    question: 'How can reduced commuting save money?',
    answer:
      'By avoiding fuel, parking, tolls, tickets, and other commute costs—minus any extra home-working costs you enter.',
  },
  {
    question: 'How much fuel can I save by working remotely?',
    answer:
      'If you provide fuel consumption, fuel ≈ avoided km × L/100 km (with an optional congestion multiplier). Otherwise fuel stays blank.',
  },
  {
    question: 'How do I calculate CO₂ emissions avoided?',
    answer:
      'Preferred: avoided km × g CO₂/km ÷ 1000. Alternatively, fuel liters × an approximate kg CO₂/L factor when no custom g/km is given.',
  },
  {
    question: 'Does remote work always reduce emissions?',
    answer:
      'Not always. Home energy use, delivery travel, or longer leisure trips can offset commute savings. This tool only models the commute slice you enter.',
  },
  {
    question: 'What is the environmental impact of commuting?',
    answer:
      'It varies by mode, occupancy, electricity mix, and distance. Figures here are simplified transport estimates.',
  },
  {
    question: 'How much does commuting cost per month?',
    answer:
      'Sum your typical daily commute costs × commute days in the month. This calculator scales daily costs by modeled avoided days.',
  },
  {
    question: 'How do I estimate fuel expenses?',
    answer:
      'Enter consumption and a fuel price per liter; savings ≈ liters avoided × price.',
  },
  {
    question: 'Can I calculate public transport savings?',
    answer:
      'Yes—enter daily ticket costs and choose a transit type for approximate passenger-km CO₂ factors.',
  },
  {
    question: 'Does congestion affect fuel consumption?',
    answer:
      'Real congestion can raise fuel use. This tool applies only a labeled illustrative multiplier when fuel data is present.',
  },
  {
    question: 'How can working from home reduce travel expenses?',
    answer:
      'By cutting parking, tolls, tickets, and fuel on days you do not commute—subject to your actual employer policy and hybrid schedule.',
  },
  {
    question: 'How many hours are saved by avoiding a daily commute?',
    answer:
      'Daily round-trip hours × avoided commute days over the period.',
  },
  {
    question: 'What is the difference between quarantine and isolation?',
    answer:
      'Quarantine often refers to restricting movement after potential exposure; isolation usually means separating someone who is ill. Exact legal definitions vary by jurisdiction.',
  },
  {
    question: 'What is the difference between remote work and lockdown?',
    answer:
      'Remote work is a workplace arrangement. Lockdowns are broader public-health or emergency restrictions. They can overlap but are not the same.',
  },
  {
    question: 'Can reduced commuting improve work-life balance?',
    answer:
      'Some people gain time; others face blurred boundaries, care duties, or inadequate workspace. Outcomes differ widely.',
  },
  {
    question: 'What are the disadvantages of remote work?',
    answer:
      'Isolation, ergonomics issues, higher home utility costs, unequal housing, and uneven access to reliable internet are common challenges.',
  },
  {
    question: 'Does working from home increase electricity costs?',
    answer:
      'It can. Enter additional daily home costs to see net financial estimates.',
  },
  {
    question: 'Can I calculate additional home-working expenses?',
    answer:
      'Yes—additional daily home costs are multiplied by calendar days in the period and subtracted from gross commute savings.',
  },
  {
    question: 'How accurate are estimated CO₂ savings?',
    answer:
      'Approximate. Real-world factors include occupancy, driving style, cold starts, and electricity generation for EVs.',
  },
  {
    question: 'What are the limitations of this calculator?',
    answer:
      'It does not measure health outcomes, mental health, education loss, business closures, or unequal impacts—only the commute-related inputs you provide.',
  },
  {
    question: 'Can I use this calculator for hybrid work?',
    answer:
      'Yes—set commuting days per week below 5 to model hybrid patterns.',
  },
  {
    question: 'Can I use it for historical lockdown periods?',
    answer:
      'Yes, as a retrospective estimate. It is not an official historical dataset.',
  },
  {
    question: 'How do I calculate avoided commuting distance?',
    answer:
      'One-way distance × 2 × avoided commute days.',
  },
  {
    question: 'What if I normally walk or cycle?',
    answer:
      'Time and some cost fields still apply; direct fuel/tailpipe CO₂ are modeled as zero for those modes.',
  },
  {
    question: 'Can I change the currency?',
    answer:
      'Yes—currency labels amounts only; values are not converted between currencies.',
  },
  {
    question: 'Does this calculator provide medical advice?',
    answer: 'No. It is not a medical, public-health, or legal advisory tool.',
  },
  {
    question: 'Are the calculated savings guaranteed?',
    answer:
      'No. They are planning estimates based on your inputs and documented assumptions.',
  },
];
