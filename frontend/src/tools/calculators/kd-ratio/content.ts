import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const KD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'kd-how-use', label: 'How to use the KD calculator' },
  { id: 'kd-how-calc', label: 'How to calculate your KD ratio?' },
  { id: 'kd-what', label: 'What is a KD ratio?' },
  {
    id: 'kd-diff',
    label: "What's the difference between the KDA ratio and the KD ratio?",
  },
  { id: 'kd-faq', label: 'FAQs' },
];

export const KD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good KD ratio?',
    answer:
      'Above 1.00 means more kills than deaths. What counts as “good” depends on the game, mode, and matchmaking—there is no universal professional cutoff.',
  },
  {
    question: 'What is the KDA of 5 kills, 7 assists, and 6 deaths?',
    answer: 'KDA = (5 + 7) ÷ 6 = 12 ÷ 6 = 2.00. KD alone would be 5 ÷ 6 ≈ 0.83.',
  },
  {
    question: 'Does KD ratio matter?',
    answer:
      'KD helps summarize combat efficiency, but it ignores objectives, support, and teamwork. Use it as one signal among many.',
  },
  {
    question: 'How do you calculate the KDA ratio?',
    answer:
      'KDA = (Kills + Assists) ÷ Deaths. Enter whole-number kills, assists, and deaths; the calculator updates live.',
  },
  {
    question: 'Can a KD ratio be infinite?',
    answer:
      'Games often show ∞ when you have kills and zero deaths. Mathematically, division by zero is undefined; ∞ is conventional display only.',
  },
  {
    question: 'Is KDA always calculated the same way?',
    answer:
      'No. Some titles weight assists differently or use alternate formulas. Check your game’s scoreboard rules.',
  },
];
