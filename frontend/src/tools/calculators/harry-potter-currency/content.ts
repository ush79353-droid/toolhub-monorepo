import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HARRY_POTTER_CURRENCY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Harry Potter Currency Calculator?' },
  { id: 'how-works', label: 'How Does Wizarding Currency Work?' },
  { id: 'coins', label: 'What Are Galleons, Sickles, and Knuts?' },
  { id: 'sickles-per-galleon', label: 'How Many Sickles Are in a Galleon?' },
  { id: 'knuts-per-sickle', label: 'How Many Knuts Are in a Sickle?' },
  { id: 'knuts-per-galleon', label: 'How Many Knuts Are in a Galleon?' },
  { id: 'g-to-s', label: 'How to Convert Galleons to Sickles' },
  { id: 's-to-k', label: 'How to Convert Sickles to Knuts' },
  { id: 'k-to-g', label: 'How to Convert Knuts to Galleons' },
  { id: 'mixed', label: 'How to Convert Mixed Wizarding Money' },
  { id: 'table', label: 'Wizarding Currency Conversion Table' },
  { id: 'how-to', label: 'How to Use the Harry Potter Currency Calculator' },
  { id: 'examples', label: 'Wizarding Currency Examples' },
  { id: 'gringotts', label: 'The Role of Gringotts Wizarding Bank' },
  { id: 'trivia', label: 'Interesting Wizarding Currency Trivia' },
  { id: 'hp-faq', label: 'Frequently Asked Questions' },
];

export const HARRY_POTTER_CURRENCY_FAQS: readonly FAQItem[] = [
  {
    question: 'How many Sickles are in one Galleon?',
    answer:
      'Exactly 17 Sickles equal one Galleon in the fictional British wizarding currency system used by this calculator.',
  },
  {
    question: 'How many Knuts are in one Sickle?',
    answer: 'Exactly 29 Knuts equal one Sickle.',
  },
  {
    question: 'How many Knuts are in one Galleon?',
    answer:
      'Exactly 493 Knuts equal one Galleon, because 17 Sickles × 29 Knuts = 493 Knuts.',
  },
  {
    question: 'What are the three wizarding currencies?',
    answer:
      'Galleons (gold), Sickles (silver), and Knuts (bronze) are the three coin denominations commonly referenced in the Harry Potter books.',
  },
  {
    question: 'Which Harry Potter currency is the most valuable?',
    answer:
      'The Galleon is the highest-value coin among the three, followed by the Sickle, then the Knut.',
  },
  {
    question: 'Which wizarding currency is the smallest?',
    answer:
      'The Knut is the smallest-value denomination. This calculator uses Knuts as the exact integer base unit.',
  },
  {
    question: 'How do I convert Galleons to Knuts?',
    answer:
      'Multiply Galleons by 493. Example: 2 Galleons = 986 Knuts.',
  },
  {
    question: 'How do I convert Sickles to Galleons?',
    answer:
      'Divide Sickles by 17 for an exact rational Galleon amount, or convert Sickles to Knuts (×29) and normalize into whole Galleons, Sickles, and Knuts.',
  },
  {
    question: 'How do I convert Knuts to Sickles?',
    answer:
      'Divide Knuts by 29 for an exact rational Sickle total, or normalize into whole coins with remainders.',
  },
  {
    question: 'What is 5 Galleons in Knuts?',
    answer: '5 × 493 = 2,465 Knuts.',
  },
  {
    question: 'What is 10 Galleons in Sickles?',
    answer: '10 × 17 = 170 Sickles.',
  },
  {
    question: 'How many Galleons are in 986 Knuts?',
    answer:
      '986 ÷ 493 = 2 Galleons exactly (0 Sickles and 0 Knuts remaining).',
  },
  {
    question: 'How do I normalize wizarding money?',
    answer:
      'Convert everything to Knuts, then take Galleons = floor(total/493), Sickles = floor(remainder/29), and Knuts = remainder mod 29. Normalized Sickles stay below 17 and Knuts below 29.',
  },
  {
    question: 'Can I enter Galleons, Sickles, and Knuts together?',
    answer:
      'Yes. Mixed mode totals all three inputs in Knuts, then shows totals and a normalized coin purse.',
  },
  {
    question: 'What happens if I enter more than 29 Knuts?',
    answer:
      'The calculator keeps your total value and normalizes the purse so Knuts wrap into Sickles (and then Galleons) automatically.',
  },
  {
    question: 'What happens if I enter more than 17 Sickles?',
    answer:
      'Extra Sickles convert into Galleons during normalization. For example, 18 Sickles become 1 Galleon and 1 Sickle.',
  },
  {
    question: 'Where is wizarding currency used?',
    answer:
      'In the fictional wizarding world of the Harry Potter series—shops, banks, and transactions described in the books—not as legal tender in the real world.',
  },
  {
    question: 'What is Gringotts Wizarding Bank?',
    answer:
      'In the stories, Gringotts is the wizarding bank that stores vaults and handles wizarding money. This calculator is an independent fan tool and is not affiliated with the franchise.',
  },
  {
    question: 'Is wizarding currency based on British money?',
    answer:
      'The novels present it as the British wizarding world’s coin system. The awkward 17 and 29 ratios are intentional worldbuilding, not a map of modern pounds and pence.',
  },
  {
    question: 'Can Galleons be converted to real-world money?',
    answer:
      'Not with an official fixed FX rate. Fan estimates vary and are outside this tool’s scope. We only convert among Galleons, Sickles, and Knuts.',
  },
  {
    question: 'Why are there 17 Sickles in a Galleon?',
    answer:
      'That is the established fictional ratio from the books. This calculator follows that canon number exactly.',
  },
  {
    question: 'Why are there 29 Knuts in a Sickle?',
    answer:
      'Also established fiction: 29 Knuts per Sickle. Combined with 17 Sickles per Galleon, one Galleon equals 493 Knuts.',
  },
  {
    question: 'Are the conversion ratios exact?',
    answer:
      'Yes for whole-coin math. Fractional Galleon or Sickle totals are shown as exact rationals (and optional rounded decimals for display only).',
  },
  {
    question: 'Can I use this calculator for large amounts?',
    answer:
      'Yes within practical digit limits. The engine uses bigint integer arithmetic so totals stay exact for very large whole-coin counts.',
  },
  {
    question: 'Is this an official Harry Potter calculator?',
    answer:
      'No. Omega Calculators provides an independent fan-oriented fictional converter. It is not an official franchise product and claims no endorsement.',
  },
];
