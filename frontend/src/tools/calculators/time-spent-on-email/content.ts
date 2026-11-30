import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIME_SPENT_ON_EMAIL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Time Spent on Email Calculator?' },
  { id: 'why-track', label: 'Why Track Email Time?' },
  { id: 'daily', label: 'How to Calculate Daily Email Time' },
  { id: 'employees', label: 'How Much Time Do Employees Spend on Email?' },
  { id: 'weekly', label: 'How to Calculate Weekly Email Time' },
  { id: 'annual', label: 'How to Calculate Annual Email Time' },
  { id: 'lifetime', label: 'How to Estimate Lifetime Email Usage' },
  { id: 'reading', label: 'Understanding Email Reading Time' },
  { id: 'writing', label: 'Understanding Email Writing Time' },
  { id: 'checking', label: 'Email Checking vs Email Reading' },
  { id: 'context', label: 'The Productivity Cost of Context Switching' },
  { id: 'reduce-checks', label: 'How to Reduce Email Checking Frequency' },
  { id: 'batching', label: 'Email Batching Techniques' },
  { id: 'templates', label: 'Using Email Templates' },
  { id: 'folders', label: 'Organizing Inbox Folders' },
  { id: 'automation', label: 'Email Automation' },
  { id: 'boundaries', label: 'Setting Email Boundaries' },
  { id: 'savings', label: 'Understanding Email Time Savings' },
  { id: 'money', label: 'Estimating the Monetary Value of Time' },
  { id: 'remote', label: 'Email Productivity for Remote Workers' },
  { id: 'students', label: 'Email Productivity for Students' },
  { id: 'freelancers', label: 'Email Productivity for Freelancers' },
  { id: 'habits', label: 'Current vs Improved Email Habits' },
  { id: 'use-time', label: 'How to Use Saved Time Effectively' },
  { id: 'limits', label: 'Limitations of Email Time Estimates' },
  { id: 'tse-faq', label: 'Frequently Asked Questions' },
];

export const TIME_SPENT_ON_EMAIL_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate time spent on email?',
    answer:
      'Sum reading (emails read × time), replies, new messages, and inbox-check overhead. Convert everything to the same unit first.',
  },
  {
    question: 'How many hours per day do people spend on email?',
    answer:
      'It varies widely by role. This calculator estimates from your inputs—we do not invent a universal average.',
  },
  {
    question: 'How do I calculate email reading time?',
    answer:
      'Emails read × average reading time. Emails read can be received × percent read.',
  },
  {
    question: 'How do I calculate email writing time?',
    answer:
      'Add (replies × reply time) + (new emails × new-email time).',
  },
  {
    question: 'Does checking email count as working time?',
    answer:
      'Inbox checks add overhead (opening, scanning, switching). Keep that separate from reading/writing so you do not double-count.',
  },
  {
    question: 'How much time do I spend on email each year?',
    answer:
      'Daily hours × working days/week × working weeks/year. Example fixture: 2.5 h × 5 × 48 = 600 h/year.',
  },
  {
    question: 'How much time might I spend emailing during my career?',
    answer:
      'Annual hours × max(0, retirement age − current age), labeled as a projection if habits stay constant.',
  },
  {
    question: 'How can I reduce the time I spend on email?',
    answer:
      'Fewer checks, shorter reads, fewer low-value threads, templates, filters, and clearer norms—then model savings here.',
  },
  {
    question: 'What is email batching?',
    answer:
      'Checking and processing email in scheduled blocks instead of continuous interruption.',
  },
  {
    question: 'Can checking email less often save time?',
    answer:
      'Often it reduces overhead and context switching. Use the “checks → 5/day” scenario to estimate.',
  },
  {
    question: 'How can I calculate email productivity?',
    answer:
      'Compare email hours to workday length (workday %). Lower percent is not automatically “better”—context matters.',
  },
  {
    question: 'How much money is my email time worth?',
    answer:
      'Optional: annual email hours × hourly value (denomination only; No FX). This is estimated time value, not guaranteed cash.',
  },
  {
    question: 'How do I calculate annual email hours?',
    answer:
      'Weekly email hours × working weeks per year.',
  },
  {
    question: 'Can email templates improve productivity?',
    answer:
      'They can shorten writing time for repeated replies. Model with the templates scenario reduction percent.',
  },
  {
    question: 'What is the difference between emails received and emails read?',
    answer:
      'Received is inbox volume; read is what you actually open. Use percent read so you do not treat every arrival as reading time.',
  },
  {
    question: 'How do I calculate inbox-checking overhead?',
    answer:
      'Checks/day × additional seconds/minutes per check (scan/open/switch cost only).',
  },
  {
    question: 'How can I estimate email-related time savings?',
    answer:
      'Apply a percent cut, daily minutes saved, or weekly hours saved to your current daily total.',
  },
  {
    question: 'Can I compare email time with other activities?',
    answer:
      'Yes—optional comparisons map annual savings hours into books, exercise, courses, or media equivalents.',
  },
  {
    question: 'Are lifetime email estimates accurate?',
    answer:
      'No. They extrapolate current assumptions. Enter ages explicitly; we do not invent life expectancy from demographics.',
  },
  {
    question: 'Does reducing email time always improve productivity?',
    answer:
      'Not always—some email is high-value coordination. Focus on cutting low-value volume and interruption cost.',
  },
];
