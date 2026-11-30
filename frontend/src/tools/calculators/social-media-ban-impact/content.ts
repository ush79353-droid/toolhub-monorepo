import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOCIAL_MEDIA_BAN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Calculator?' },
  { id: 'measured', label: 'How Usage Is Measured' },
  { id: 'daily', label: 'Estimate Daily Screen Time' },
  { id: 'annual', label: 'Calculate Annual Usage' },
  { id: 'savings', label: 'Potential Time Savings' },
  { id: 'reduced', label: 'When Usage Is Reduced' },
  { id: 'partial', label: 'Complete vs Partial Reductions' },
  { id: 'teens', label: 'Usage Among Teenagers' },
  { id: 'school', label: 'Screen Time and School' },
  { id: 'attention', label: 'Social Media and Attention' },
  { id: 'sleep', label: 'Social Media and Sleep' },
  { id: 'productivity', label: 'Social Media and Productivity' },
  { id: 'wellbeing', label: 'Mental Well-Being' },
  { id: 'benefits', label: 'Potential Benefits of Reduction' },
  { id: 'drawbacks', label: 'Potential Drawbacks of Restrictions' },
  { id: 'connection', label: 'Online Communities' },
  { id: 'literacy', label: 'Digital Literacy' },
  { id: 'parents', label: 'Parents and Screen Time' },
  { id: 'not-wasted', label: 'Not All Time Is Wasted' },
  { id: 'econ', label: 'Economic Value of Time' },
  { id: 'income', label: 'Time Value vs Income' },
  { id: 'goals', label: 'Realistic Screen-Time Goals' },
  { id: 'alts', label: 'Alternatives to Social Media' },
  { id: 'assumptions', label: 'Calculator Assumptions' },
  { id: 'limits', label: 'Limitations' },
  { id: 'how-to-use', label: 'How to Use the Calculator' },
  { id: 'examples', label: 'Practical Examples' },
  { id: 'sm-faq', label: 'Frequently Asked Questions' },
];

export const SOCIAL_MEDIA_BAN_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a social media ban impact calculator?',
    answer:
      'A tool that estimates current social media hours and how much time might be freed under a stated reduction percentage—without claiming automatic income or growth.',
  },
  {
    question: 'How do I calculate my daily social media usage?',
    answer:
      'Use device screen-time reports or a personal log. Enter a single daily total or per-platform hours, avoiding double-counted overlapping sessions.',
  },
  {
    question: 'How do I estimate annual screen time?',
    answer:
      'This calculator uses daily hours × days/week × (365/7) for a documented 365-day reference year.',
  },
  {
    question: 'How much time could I save by reducing social media?',
    answer:
      'Recoverable hours = period usage × reduction%/100. Example: 1,095 h/year × 60% = 657 hours.',
  },
  {
    question: 'How many days per year do people spend on social media?',
    answer:
      'It varies widely. Convert your hours to 24-hour days with hours ÷ 24 for a personal figure—population averages are not invented here.',
  },
  {
    question: 'What happens if I stop using social media for a month?',
    answer:
      'Use the month period (annual ÷ 12) or a custom day count with 100% reduction to estimate hours that would not be spent on those apps under steady habits.',
  },
  {
    question: 'How much time could a 50% reduction save?',
    answer:
      'Half of your projected period usage. At 4 h/day × 7 days/week, annual usage is 1,460 h; 50% recovers 730 h.',
  },
  {
    question: 'Does reducing social media automatically improve productivity?',
    answer:
      'No. Free hours only help if reallocated intentionally. The calculator does not assume productivity gains.',
  },
  {
    question: 'Can social media affect sleep?',
    answer:
      'Late-night use is often linked with disrupted sleep for some people. Individual effects vary; this tool does not diagnose sleep issues.',
  },
  {
    question: 'Can social media affect concentration?',
    answer:
      'Interruptions and notifications can fragment attention for many users. Treat that as a habit factor, not a fixed rule for everyone.',
  },
  {
    question: 'Is all social media usage unproductive?',
    answer:
      'No. Learning, community, creativity, and news are legitimate uses. Use “reducible usage %” for the portion you consider optional.',
  },
  {
    question: 'Should teenagers be banned from social media?',
    answer:
      'That is a family, school, and policy choice. The calculator models time scenarios; it does not prescribe bans.',
  },
  {
    question: 'How can parents set reasonable screen-time limits?',
    answer:
      'Agree on goals, track honestly, allow beneficial uses, and review limits together. Avoid collecting a child’s identity in tools like this.',
  },
  {
    question: 'How can I reduce social media without deleting my accounts?',
    answer:
      'Try app limits, notification batching, grayscale modes, scheduled windows, and removing apps from the home screen.',
  },
  {
    question: 'What is the difference between screen time and social media time?',
    answer:
      'Screen time includes all device use; social media time is only social apps/sites. Totals are not interchangeable.',
  },
  {
    question: 'Can I track multiple social media platforms?',
    answer: 'Yes—enable per-platform entry and add rows for each app.',
  },
  {
    question: 'Does YouTube count as social media?',
    answer:
      'People disagree. Include it if it matches how you want to measure your habits.',
  },
  {
    question: 'How can I avoid double-counting screen time?',
    answer:
      'If you multitask across apps in one sitting, count the session once in the total—or assign non-overlapping shares that sum to the real session length.',
  },
  {
    question: 'Can recovered time be converted into money?',
    answer:
      'Only as a hypothetical: valued hours × your own hourly figure. It is not predicted earnings.',
  },
  {
    question: 'Does saving time mean earning more money?',
    answer: 'Not automatically. Income requires paid work or other value creation.',
  },
  {
    question: 'How do I calculate hypothetical economic value?',
    answer:
      'Valued hours = recoverable hours × reallocation%. Then multiply by your entered hourly value (denomination only; No FX).',
  },
  {
    question: 'What are the limitations of the calculator?',
    answer:
      'It assumes steady habits, cannot detect substitutions to other apps, and does not model wellbeing or income outcomes.',
  },
  {
    question: 'How accurate are screen-time estimates?',
    answer:
      'Only as accurate as your inputs and device reports. Overlaps and shared devices introduce error.',
  },
  {
    question: 'Can social media also have positive benefits?',
    answer:
      'Yes—connection, learning, creativity, and civic information for many users.',
  },
  {
    question: 'What are alternatives to spending time on social media?',
    answer:
      'Reading, exercise, hobbies, offline social time, sleep, study, and creative work are common swaps.',
  },
  {
    question: 'How does partial reduction compare with a complete ban?',
    answer:
      'Partial cuts free a share of hours; 100% assumes those apps are unused for the period. Neither guarantees better outcomes.',
  },
  {
    question: 'How can a school estimate group screen-time reduction?',
    answer:
      'Use group mode with average daily hours, days/week, reduction %, and headcount. Report hours, not invented economic output.',
  },
  {
    question: 'What is digital well-being?',
    answer:
      'Habits and settings that help people use technology in ways that support their goals and health.',
  },
  {
    question: 'How can I build healthier online habits?',
    answer:
      'Set limits, curate feeds, schedule offline blocks, and review progress weekly.',
  },
  {
    question: 'How do I interpret the calculator results?',
    answer:
      'Treat recoverable hours as a scenario under your assumptions—not a promise of free time or money.',
  },
];
