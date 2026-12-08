import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SLEEP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sleep-intro', label: 'Sleep' },
  { id: 'sleep-cycles', label: 'Sleep cycles' },
  { id: 'sleep-rem', label: 'REM and non-REM sleep' },
  { id: 'sleep-quality', label: 'Sleep quality' },
  { id: 'sleep-need', label: 'How much sleep do I need?' },
  { id: 'sleep-related', label: 'Related calculators' },
  { id: 'sleep-faq', label: 'FAQs' },
];

export const SLEEP_DURATION_ROWS: readonly {
  age: string;
  hours: string;
}[] = [
  { age: '0–3 months', hours: '14–17 hours' },
  {
    age: '4–12 months',
    hours: '12–16 hours per 24 hours, including naps',
  },
  {
    age: '1–2 years',
    hours: '11–14 hours per 24 hours, including naps',
  },
  {
    age: '3–5 years',
    hours: '10–13 hours per 24 hours, including naps',
  },
  { age: '6–12 years', hours: '9–12 hours' },
  { age: '13–18 years', hours: '8–10 hours' },
  { age: '18–60 years', hours: '7 or more hours per night' },
  { age: '61–64 years', hours: '7–9 hours' },
  { age: '65 years and older', hours: '7–8 hours' },
];

export const SLEEP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a sleep cycle?',
    answer:
      'A sleep cycle is a repeating sequence of non-REM and REM stages. Many planners use about 90 minutes as an average, but real cycles vary by person and across the night.',
  },
  {
    question: 'Why subtract time to fall asleep?',
    answer:
      'Clock time in bed is not the same as time asleep. Latency is the delay before sleep onset; the cycle calculator adds or subtracts that delay so suggestions line up with estimated sleep, not just lights-out.',
  },
  {
    question: 'Should I always aim for six cycles?',
    answer:
      'Not necessarily. Four to six average cycles are common planning targets. Prefer the suggestion that fits your schedule and how rested you feel—settings let you change cycle length and count range.',
  },
  {
    question: 'Is this medical advice?',
    answer:
      'No. The tools are educational timing helpers. Persistent insomnia, loud snoring, or daytime sleepiness warrants professional care.',
  },
];
