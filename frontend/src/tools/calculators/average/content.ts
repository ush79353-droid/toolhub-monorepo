import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AVG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'avg-how-use', label: 'How to use this calculator' },
  { id: 'avg-how-calc', label: 'How to calculate an average' },
  { id: 'avg-similar', label: 'Similar concepts' },
  { id: 'avg-behind', label: 'Behind the scenes' },
  { id: 'avg-examples', label: 'Examples' },
  { id: 'avg-limits', label: 'When averages mislead' },
  { id: 'avg-faq', label: 'FAQs' },
];

export const AVG_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the 4 averages?',
    answer:
      'People often mention mean, median, mode, and range. Mean/median/mode are central-tendency measures; range measures spread, not an average.',
  },
  {
    question: 'Why do we calculate averages?',
    answer:
      'Averages summarize many numbers into one typical value for comparison and reporting.',
  },
  {
    question: 'Why are averages misleading?',
    answer:
      'Outliers and skewed data can pull the mean away from most values. Median may represent the center better then.',
  },
  {
    question: 'How do I calculate my grade average?',
    answer:
      'For equal weight: add grades and divide by how many there are. For unequal weights, use a weighted average.',
  },
  {
    question: 'How do I calculate a weighted average?',
    answer:
      'x̄_w = Σ(wᵢxᵢ) / Σwᵢ. Multiply each value by its weight, sum, then divide by total weight.',
  },
  {
    question: 'Is average better than mode?',
    answer:
      'It depends on the question. Mean describes the balance point; mode is the most common value.',
  },
  {
    question: 'What is better: average or median?',
    answer:
      'Use the mean for symmetric data; prefer the median when outliers distort the mean.',
  },
  {
    question: 'How do you calculate the average percentage in Excel?',
    answer: 'Use =AVERAGE(A1:A10) for a simple mean of the selected cells.',
  },
  {
    question: 'Can you average averages?',
    answer:
      'Only carefully. Averaging group means without group sizes can be wrong — use a weighted average when sizes differ.',
  },
  {
    question: 'Is the average of averages accurate?',
    answer:
      'It is accurate when groups are equal-sized (or properly weighted); otherwise it can mislead.',
  },
  {
    question: 'Can an average be a decimal?',
    answer: 'Yes. Means are often not whole numbers (for example 3.5).',
  },
  {
    question: 'Can you calculate an average with negative numbers?',
    answer: 'Yes. Negatives are valid inputs and can pull the mean toward or below zero.',
  },
];
