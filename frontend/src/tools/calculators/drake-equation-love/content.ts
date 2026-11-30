import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DRAKE_LOVE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Drake Equation for Love?' },
  { id: 'how-works', label: 'How Does the Drake Equation for Love Work?' },
  { id: 'original', label: 'The Original Drake Equation' },
  { id: 'differs', label: 'How the Love Equation Differs from the Original' },
  { id: 'formula', label: 'Drake Equation for Love Formula' },
  { id: 'variables', label: 'Understanding Each Formula Variable' },
  { id: 'estimate', label: 'How to Estimate Potential Partners' },
  { id: 'age', label: 'How Age Preferences Affect the Dating Pool' },
  { id: 'location', label: 'How Location Affects the Dating Pool' },
  { id: 'gender', label: 'Gender Preferences and Mutual Attraction' },
  { id: 'availability', label: 'Relationship Availability' },
  { id: 'lifestyle', label: 'Lifestyle Compatibility' },
  { id: 'values', label: 'Shared Values and Relationship Goals' },
  { id: 'how-to', label: 'How to Use the Calculator' },
  { id: 'example', label: 'Step-by-Step Calculation Example' },
  { id: 'probability', label: 'Finding Love Using Probability Models' },
  { id: 'meeting', label: 'What Is the Probability of Meeting a Compatible Person?' },
  { id: 'interpret', label: 'How to Interpret Your Results' },
  { id: 'not-prediction', label: 'Why the Estimate Is Not a Prediction' },
  { id: 'limits', label: 'Statistical Limitations of the Model' },
  { id: 'independence', label: 'Independence Assumptions and Correlated Factors' },
  { id: 'data', label: 'Population Data and Data Quality' },
  { id: 'more-than-numbers', label: 'Why Compatibility Is More Than Numbers' },
  { id: 'vs-real', label: 'Drake Equation for Love vs. Real-Life Dating' },
  { id: 'explore', label: 'Using the Calculator for Educational Exploration' },
  { id: 'dl-faq', label: 'Frequently Asked Questions' },
];

export const DRAKE_LOVE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the Drake Equation for Love?',
    answer:
      'A playful multiplicative model that estimates how many people might remain after applying user-chosen compatibility filters to a population.',
  },
  {
    question: 'How is the love equation calculated?',
    answer:
      'N = P × A × G × R × M × L × V × C — population times successive fractions between 0 and 1.',
  },
  {
    question: 'Is the Drake Equation for Love scientifically accurate?',
    answer:
      'No. It is an educational analogy. Real dating markets involve correlated traits, social networks, and behavior this model does not capture.',
  },
  {
    question: 'Can mathematics predict love?',
    answer:
      'Mathematics can organize assumptions. It cannot guarantee romantic outcomes or measure someone’s worth.',
  },
  {
    question: 'How many compatible partners might exist in my city?',
    answer:
      'Only as many as your population and fractions imply. Enter a population you trust; we do not invent city statistics.',
  },
  {
    question: 'Can I estimate my dating pool?',
    answer:
      'Yes as an illustrative expected count under explicit assumptions — not as a roster of real people.',
  },
  {
    question: 'How does age affect the calculation?',
    answer:
      'Through the age-eligibility fraction you supply. Partner age min/max are preferences; they do not auto-compute local age shares.',
  },
  {
    question: 'How does location affect the result?',
    answer:
      'Primarily via the population you enter for that area. A label alone does not change the math.',
  },
  {
    question: 'What is the compatibility percentage?',
    answer:
      'Estimated partners divided by population × 100 — the product of your factors, not a measured match rate.',
  },
  {
    question: 'What does mutual attraction mean in the model?',
    answer:
      'A user-defined fraction for mutual romantic interest. Demographics alone cannot supply that number.',
  },
  {
    question: 'Why does the estimated number change so much?',
    answer:
      'Products of several fractions shrink quickly. Small changes in mid-funnel factors can move N a lot.',
  },
  {
    question: 'Can I enter my own demographic statistics?',
    answer:
      'Yes — that is the intended use. Prefer census or survey sources when you have them.',
  },
  {
    question: 'How are relationship availability percentages estimated?',
    answer:
      'You enter them. Defaults are illustrative only and are not claimed local statistics.',
  },
  {
    question: 'What is the difference between potential partners and actual matches?',
    answer:
      'Potential partners are a modeled remainder. Actual matches require meetings, consent, timing, and chemistry.',
  },
  {
    question: 'Can I calculate my probability of meeting someone?',
    answer:
      'Optionally, using 1 − (1 − q)ⁿ under i.i.d. encounters. That is not a probability of love or marriage.',
  },
  {
    question: 'Does a larger population guarantee more compatible people?',
    answer:
      'Only if fractions stay similar. Preference changes or data quality can offset a larger P.',
  },
  {
    question: 'What happens if a compatibility factor is zero?',
    answer: 'The estimated pool becomes zero under this product model.',
  },
  {
    question: 'Can two compatibility factors overlap?',
    answer:
      'Yes in reality. Multiplying overlapping traits can double-count constraints; treat results as approximate.',
  },
  {
    question: 'What are independent probabilities?',
    answer:
      'Events whose joint probability equals the product of marginals. Age and relationship status often are not independent.',
  },
  {
    question: 'How reliable are the results?',
    answer:
      'As reliable as your inputs and the independence story you accept — useful for exploration, not forecasting.',
  },
  {
    question: 'Can the model account for shared values?',
    answer:
      'Only via the values fraction you set. It does not score real value systems.',
  },
  {
    question: 'Can I compare different dating scenarios?',
    answer:
      'Yes with Scenario A vs B. Do not treat a higher count as pressure to compromise boundaries.',
  },
  {
    question: 'Can the equation predict marriage?',
    answer: 'No. Marriage outcomes are outside this toy model.',
  },
  {
    question: 'What is the original Drake equation?',
    answer:
      'Frank Drake’s product estimating communicative civilizations in the galaxy — an astronomy teaching tool, not a dating formula.',
  },
  {
    question: 'Is the calculator free to use?',
    answer:
      'Yes on Omega Calculators for browser-side exploration with no account required for basic use.',
  },
];
