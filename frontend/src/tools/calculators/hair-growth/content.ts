import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Hair Growth Calculator?' },
  { id: 'how-fast', label: 'How Fast Does Hair Grow?' },
  { id: 'per-day', label: 'Average Growth Per Day' },
  { id: 'per-week', label: 'Average Growth Per Week' },
  { id: 'per-month', label: 'Average Growth Per Month' },
  { id: 'per-year', label: 'Average Growth Per Year' },
  { id: 'cycle', label: 'Understanding the Hair Growth Cycle' },
  { id: 'anagen', label: 'Anagen — Growth Phase' },
  { id: 'catagen', label: 'Catagen — Transition Phase' },
  { id: 'telogen', label: 'Telogen — Resting Phase' },
  { id: 'exogen', label: 'Exogen — Shedding' },
  { id: 'factors', label: 'Factors That Influence Growth' },
  { id: 'genetics', label: 'Genetics and Hair Growth' },
  { id: 'age', label: 'Age and Hair Growth' },
  { id: 'nutrition', label: 'Nutrition and Hair Health' },
  { id: 'hormones', label: 'Hormones and Hair Growth' },
  { id: 'retention', label: 'Growth vs Length Retention' },
  { id: 'measure-length', label: 'How to Measure Hair Length' },
  { id: 'measure-rate', label: 'How to Measure Growth Rate' },
  { id: 'future', label: 'Estimate Future Hair Length' },
  { id: 'time-target', label: 'Time to a Target Length' },
  { id: 'units', label: 'Hair Growth Measurement Units' },
  { id: 'formula', label: 'Hair Growth Formula' },
  { id: 'examples', label: 'Calculation Examples' },
  { id: 'vary', label: 'Why Estimates Vary' },
  { id: 'haircuts', label: 'Haircut Planning and Retention' },
  { id: 'breakage', label: 'Understanding Hair Breakage' },
  { id: 'myths', label: 'Common Hair Growth Myths' },
  { id: 'tips', label: 'Tips for Healthy Hair' },
  { id: 'limits', label: 'Limitations of Calculators' },
  { id: 'hg-faq', label: 'Frequently Asked Questions' },
];

export const HG_FAQS: readonly FAQItem[] = [
  {
    question: 'How fast does human hair grow?',
    answer:
      'Many educational sources cite roughly ~1 cm (about 0.5 in) per month as a rough average for scalp hair—individual rates vary widely. Use your measured rate when possible.',
  },
  {
    question: 'How much does hair grow in one day?',
    answer:
      'At 1 cm/month: ≈ 1 / 30.436875 ≈ 0.033 cm/day (~0.33 mm/day). This is an average-month convention, not a guarantee.',
  },
  {
    question: 'How much does hair grow in one week?',
    answer:
      'At 1 cm/month: ≈ 7 × (1 / 30.436875) ≈ 0.23 cm/week.',
  },
  {
    question: 'How much does hair grow in one month?',
    answer:
      'Enter your monthly rate directly (default illustrative 1 cm/month) or convert from another unit.',
  },
  {
    question: 'How much does hair grow in six months?',
    answer:
      'G = R × T. At 1 cm/month × 6 months ≈ 6 cm before breakage or cuts.',
  },
  {
    question: 'How much does hair grow in one year?',
    answer:
      'At 1 cm/month ≈ 12 cm/year under a constant-rate model—or use cm/year as the rate unit.',
  },
  {
    question: 'How long does it take to grow 1 inch of hair?',
    answer:
      '1 inch ≈ 2.54 cm. At 1 cm/month ≈ 2.54 months (~77 average days).',
  },
  {
    question: 'How long does it take to grow 5 cm of hair?',
    answer: 'At 1 cm/month ≈ 5 months. Scale with your rate: T = 5 / R_month.',
  },
  {
    question: 'How long does it take to grow 10 cm of hair?',
    answer: 'At 1 cm/month ≈ 10 months; at 1.25 cm/month ≈ 8 months.',
  },
  {
    question: 'How long does it take to grow 12 inches of hair?',
    answer:
      '12 in ≈ 30.48 cm. At 1 cm/month ≈ 30.5 months (~2.5 years) ignoring breakage.',
  },
  {
    question: 'Can hair grow faster than average?',
    answer:
      'Yes—genetics and other factors mean some people grow faster or slower than illustrative averages.',
  },
  {
    question: 'Does hair growth slow with age?',
    answer:
      'Hair characteristics can change with age. This tool does not model age curves; adjust your rate from measurements.',
  },
  {
    question: 'Does hair grow faster in summer?',
    answer:
      'Seasonal effects are sometimes discussed in research and anecdotes; evidence varies. Do not assume a fixed seasonal boost here.',
  },
  {
    question: 'Does cutting hair make it grow faster?',
    answer:
      'Cutting does not change follicle growth rate. Trims can reduce split ends, which may improve length retention.',
  },
  {
    question: 'Does trimming hair improve growth?',
    answer:
      'Trimming may help retain length by limiting breakage; it does not speed biological growth from the follicle.',
  },
  {
    question: 'What is the average monthly hair growth rate?',
    answer:
      'A commonly cited illustrative figure is ~1 cm/month. Treat it as a starting estimate, not a personal constant.',
  },
  {
    question: 'How do I measure my hair growth rate?',
    answer:
      'Mark or photograph length against a fixed reference over several weeks/months, then divide length change by elapsed time.',
  },
  {
    question: 'How do I calculate my future hair length?',
    answer: 'L_f = L_c + (R × T) in matching units—optionally subtract planned haircut removals.',
  },
  {
    question: 'How long will it take to grow shoulder-length hair?',
    answer:
      'Measure current and target lengths, then T = (L_t − L_c) / R. “Shoulder length” differs by person—use centimeters or inches you measure.',
  },
  {
    question: 'How long will it take to grow waist-length hair?',
    answer:
      'Same formula with your measured target. Long goals often take years and depend heavily on retention.',
  },
  {
    question: 'Why does my hair seem to grow slowly?',
    answer:
      'Breakage, styling, density perception, or a truly lower growth rate can all reduce visible length gain.',
  },
  {
    question: 'Does curly hair grow at the same rate as straight hair?',
    answer:
      'Follicle growth rates can be similar while curl pattern makes length look shorter; measure along the hair shaft when comparing.',
  },
  {
    question: 'How does hair breakage affect length?',
    answer:
      'Breakage removes length you already grew, so retained length lags growth. Calculators that ignore breakage overestimate length goals.',
  },
  {
    question: 'What factors influence hair growth?',
    answer:
      'Genetics, age, hormones, nutrition, medical conditions, medications, and scalp health can all play roles. See a clinician for personal medical concerns.',
  },
  {
    question: 'Can nutrition affect hair health?',
    answer:
      'Adequate nutrition supports overall hair health; deficiencies may contribute to shedding in some people. This calculator does not prescribe diets.',
  },
  {
    question: 'Does stress affect hair growth?',
    answer:
      'Significant stress can be associated with shedding patterns (e.g., telogen effluvium) in some cases. Seek medical advice for sudden shedding.',
  },
  {
    question: 'Can I predict my exact hair growth?',
    answer:
      'No. Constant-rate models are estimates. Measure periodically to refine your personal rate.',
  },
  {
    question: 'What is the anagen phase?',
    answer:
      'The active growth phase of the hair cycle, when the follicle produces the hair shaft.',
  },
  {
    question: 'What is the telogen phase?',
    answer:
      'A resting phase after growth; hairs may later shed (exogen). Cycle timing varies by follicle.',
  },
  {
    question: 'How accurate is a hair growth calculator?',
    answer:
      'It is only as good as the rate and assumptions you enter. It cannot account for breakage, illness, or cycle changes automatically.',
  },
];
