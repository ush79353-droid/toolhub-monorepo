import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mb-what', label: 'What is matched betting?' },
  {
    id: 'mb-how',
    label: 'Matched betting calculator — how to calculate matched betting',
  },
  {
    id: 'mb-risk',
    label: 'What is no-risk matched betting? Is it risk-free?',
  },
  { id: 'mb-faq', label: 'FAQs' },
];

export const MB_FAQS: readonly FAQItem[] = [
  {
    question: 'What are bookmaker bets?',
    answer:
      'A bookmaker back bet is a wager that a selected outcome will occur. Your potential return depends on the stake and the decimal odds.',
  },
  {
    question: 'What are lay bets?',
    answer:
      'A lay bet is a wager that a selected outcome will not occur, usually placed on a betting exchange. You are effectively acting as the bookmaker for that selection.',
  },
  {
    question: 'What are bookmaker stakes and back odds?',
    answer:
      'The stake is the amount risked (or free-bet face value). Decimal odds greater than 1.00 determine the potential bookmaker return if the selection wins.',
  },
  {
    question: 'What are lay odds and lay odds liability?',
    answer:
      'Lay odds are the exchange price for laying the selection. Liability = Lay stake × (Lay odds − 1), the amount you must cover if the selection wins.',
  },
  {
    question: 'Can matched betting generate guaranteed profit?',
    answer:
      'No. Matching can offset exposure for given odds and commission, but odds moves, unmatched lays, voids, settlement differences, and account limits remain risks.',
  },
  {
    question: 'Which is the optimal lay stake for qualifying bets and free bets?',
    answer:
      'Qualifying and SR use LS = S×B/(L−c). SNR uses LS = S×(B−1)/(L−c). Always check both outcome P/Ls after applying commission to net exchange winnings.',
  },
  {
    question: 'How can I calculate the optimal lay stake?',
    answer:
      'Choose the mode, enter stake, back odds, lay odds, and commission, apply the matching formula, then verify the back-wins and back-loses results are approximately equal.',
  },
];
