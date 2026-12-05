import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { classOfGradeInYear } from './calculation';
import { hsClassificationForIndex } from './types';

export const WGY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use this calculator — What grade was I in [year]?',
  },
  {
    id: 'how-many-hs-grades',
    label: 'How many grades are in high school?',
  },
  {
    id: 'sophomore-and-hs',
    label: 'What grade is sophomore year and other high school grades?',
  },
  {
    id: 'how-to-figure',
    label: 'How do I figure out what grade I was in?',
  },
  { id: 'what-grade-faq', label: 'FAQs' },
];

function classOfFaqAnswer(graduationYear: number): string {
  const now = new Date().getFullYear();
  // Treat “now” as the calendar year that labels the school year (same as calculator).
  const inNow = classOfGradeInYear(graduationYear, now);
  const next = classOfGradeInYear(graduationYear, now + 1);
  const parts = [
    `The class of ${graduationYear} follows a typical US four-year high school path ending in ${graduationYear}.`,
    'Using this calculator’s school-year model (12th Grade in the graduation year):',
  ];
  if (inNow) {
    const hs = hsClassificationForIndex(inNow.gradeIndex);
    parts.push(
      `In ${now}, that class is generally in ${inNow.label}${hs ? ` (${hs})` : ''}.`
    );
  } else if (now < graduationYear - 3) {
    parts.push(
      `In ${now}, students in that class are typically still before high school.`
    );
  } else if (now > graduationYear) {
    parts.push(
      `As of ${now}, that class has typically already graduated.`
    );
  }
  if (next && next.gradeIndex !== inNow?.gradeIndex) {
    const hs = hsClassificationForIndex(next.gradeIndex);
    parts.push(
      `In ${now + 1}, they would generally be in ${next.label}${hs ? ` (${hs})` : ''}.`
    );
  }
  parts.push(
    'District calendars and early/late graduation can shift this by a year.'
  );
  return parts.join(' ');
}

export function buildFaqs(nowYear = new Date().getFullYear()): FAQItem[] {
  void nowYear;
  return [
    {
      question: 'What grade is the class of 2029 in now?',
      answer: classOfFaqAnswer(2029),
    },
    {
      question: 'What grade is the class of 2028?',
      answer: classOfFaqAnswer(2028),
    },
    {
      question: 'What grade is senior year?',
      answer:
        'In the standard US high school system, senior year is 12th Grade—typically the final year before high school graduation.',
    },
  ];
}

export const WGY_FAQS: readonly FAQItem[] = buildFaqs();
