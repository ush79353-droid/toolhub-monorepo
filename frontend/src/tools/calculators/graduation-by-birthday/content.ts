import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRAD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'teaching-stages', label: 'Teaching Stages and Graduation' },
  { id: 'how-to', label: 'How to Use the Graduation Calculator by Birthday' },
  { id: 'examples', label: 'Graduation-Year Examples' },
  { id: 'grad-faq', label: 'FAQs' },
];

export const GRAD_FAQS: readonly FAQItem[] = [
  {
    question: 'When did the class of 2026 start high school?',
    answer:
      'Under a standard four-year high school progression, students in the graduating class of 2026 typically entered Grade 9 in the 2022–2023 academic year. Individual enrollment, mid-year transfers, and school-calendar differences can change the actual start date.',
  },
  {
    question: 'If I graduated high school in 2024, when did I start?',
    answer:
      'Under a standard Grade 9–12 sequence, a 2024 graduate generally started Grade 9 in the 2020–2021 academic year.',
  },
  {
    question: 'When did I start school if I graduated in 2019?',
    answer:
      'Assuming uninterrupted US K–12 progression, kindergarten would typically have begun in fall 2006 (graduation year − 13). High school would generally have started in the 2015–2016 academic year (graduation year − 4).',
  },
  {
    question: 'What is the graduation year of people born in 2020?',
    answer:
      'There is no single graduation year for everyone born in 2020. The result depends on the exact birth date, the selected state or district kindergarten cutoff, and whether progression is uninterrupted. Use this calculator with a jurisdiction and full date of birth.',
  },
  {
    question: 'If I graduated in 2025, what year was I a freshman?',
    answer:
      'Under a standard four-year high school progression, a 2025 graduate generally started Grade 9 in the 2021–2022 academic year.',
  },
  {
    question: 'Do all US states have the same kindergarten cutoff date?',
    answer:
      'No. Entrance ages and cutoff dates vary by state. Some jurisdictions leave the cutoff to local school districts. This calculator uses Education Commission of the States June 2023 statute/regulation summaries and flags district-discretion states as estimates.',
  },
  {
    question: "Can a student's graduation year change?",
    answer:
      'Yes. Early or delayed enrollment, grade repetition, acceleration, transfers, and other educational circumstances can change the expected graduation year.',
  },
  {
    question: 'Is this graduation calculator accurate for every school district?',
    answer:
      'It applies available jurisdiction entrance rules and a standard K–12 progression. Confirm enrollment and graduation decisions with the student’s school or district—especially where districts set their own cutoffs.',
  },
];
