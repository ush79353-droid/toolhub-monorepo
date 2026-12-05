import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pev-what', label: 'What is EV in poker?' },
  { id: 'pev-how', label: 'How do I calculate the EV in poker?' },
  { id: 'pev-dice', label: 'An example using dice' },
  { id: 'pev-poker', label: 'Back to poker' },
  { id: 'pev-faq', label: 'FAQs' },
];

export const PEV_FAQS: readonly FAQItem[] = [
  {
    question: 'Can EV in poker be negative?',
    answer:
      'Yes. When probability-weighted expected losses exceed expected gains, EV is negative. That means the decision loses money on average under those assumptions—even if some individual hands win.',
  },
  {
    question: 'What is equity vs. EV in poker?',
    answer:
      'Equity is a player’s estimated share of the pot based on hand vs. range outcomes. EV is the expected financial value of a specific decision (call, fold, raise, etc.). They are related but not the same number.',
  },
  {
    question: 'Why must win and lose chances total 100%?',
    answer:
      'This calculator uses a simple two-outcome model. If you need ties, multiway pots, or more branches, those probabilities must be modeled explicitly—this tool does not silently renormalize incomplete inputs.',
  },
];
