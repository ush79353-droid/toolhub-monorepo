import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SLACK_TIME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Slack Time?' },
  { id: 'why', label: 'Why Is Slack Time Important?' },
  { id: 'formula', label: 'Slack Time Formula' },
  { id: 'est', label: 'Earliest Start Time Explained' },
  { id: 'lst', label: 'Latest Start Time Explained' },
  { id: 'how-calc', label: 'How to Calculate Slack Time' },
  { id: 'positive', label: 'Positive Slack Explained' },
  { id: 'zero', label: 'Zero Slack Explained' },
  { id: 'negative', label: 'Negative Slack Explained' },
  { id: 'vs-float', label: 'Slack Time vs. Float' },
  { id: 'total-free', label: 'Total Float vs. Free Float' },
  { id: 'cpm', label: 'Slack and the Critical Path' },
  { id: 'construction', label: 'Slack in Construction' },
  { id: 'software', label: 'Slack in Software Development' },
  { id: 'manufacturing', label: 'Slack in Manufacturing' },
  { id: 'scheduling', label: 'Slack in Project Scheduling' },
  { id: 'dates', label: 'Calculate Using Dates' },
  { id: 'hours', label: 'Calculate Using Hours' },
  { id: 'working', label: 'Working Days vs. Calendar Days' },
  { id: 'mistakes', label: 'Common Scheduling Mistakes' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'examples', label: 'Practical Scheduling Examples' },
  { id: 'limits', label: 'Calculation Limitations' },
  { id: 'slack-faq', label: 'Frequently Asked Questions' },
];

export const SLACK_TIME_FAQS: readonly FAQItem[] = [
  {
    question: 'What is slack time?',
    answer:
      'Slack time is the scheduling flexibility between earliest and latest allowable start times for an activity: S = LST − EST.',
  },
  {
    question: 'What is slack time in project management?',
    answer:
      'It is commonly called total float: how long an activity’s start can slip without delaying the project finish under the network schedule’s assumptions.',
  },
  {
    question: 'What is the slack time formula?',
    answer: 'Slack = Latest Start − Earliest Start (and equivalently LF − EF when conventions match).',
  },
  {
    question: 'How do I calculate slack time?',
    answer:
      'Enter EST and LST as dates or as durations in the same unit, then subtract. Optionally count working days instead of calendar days.',
  },
  {
    question: 'What does positive slack mean?',
    answer:
      'LST is after EST, so the activity has a start buffer under the supplied schedule assumptions.',
  },
  {
    question: 'What does zero slack mean?',
    answer:
      'EST equals LST: no start flexibility. In a complete CPM model this often marks a critical activity, but two dates alone cannot prove critical-path membership.',
  },
  {
    question: 'What does negative slack mean?',
    answer:
      'LST is before EST. That usually signals a conflict, imposed deadline, or infeasible schedule that needs review—not a normal buffer.',
  },
  {
    question: 'Can slack time be negative?',
    answer:
      'Yes. This calculator shows the signed difference and does not force negatives to zero.',
  },
  {
    question: 'Is slack time the same as float?',
    answer:
      'In practice “slack” and “total float” are often used interchangeably for LS − ES. Free float is a different measure.',
  },
  {
    question: 'What is the difference between total float and free float?',
    answer:
      'Total float concerns the project finish. Free float concerns not delaying successors’ earliest starts. This date tool does not compute free float without successor data.',
  },
  {
    question: 'What is earliest start time?',
    answer:
      'The earliest an activity may start given predecessors and schedule constraints (ES/EST).',
  },
  {
    question: 'What is latest start time?',
    answer:
      'The latest an activity may start without violating the relevant project finish (LS/LST).',
  },
  {
    question: 'How is slack time related to the critical path?',
    answer:
      'Activities with zero total float typically lie on a critical path in a valid network. This calculator does not enumerate paths.',
  },
  {
    question: 'Does zero slack mean an activity is critical?',
    answer:
      'Often yes in a full CPM schedule, but you still need the network logic—not just two dates—to confirm.',
  },
  {
    question: 'How do I calculate slack time in days?',
    answer:
      'Use date mode with calendar or working days, or duration mode with the Days unit.',
  },
  {
    question: 'How do I calculate slack time in hours?',
    answer:
      'Switch to duration mode, choose Hours, enter earliest and latest start values, and read Latest − Earliest.',
  },
  {
    question: 'Should weekends count toward slack time?',
    answer:
      'Only if your schedule uses calendar days. Enable working-day mode to skip Saturdays and Sundays by default.',
  },
  {
    question: 'How do holidays affect slack time?',
    answer:
      'In working-day mode, list holiday dates to exclude them. No national holiday set is assumed.',
  },
  {
    question: 'Why is slack time important for project managers?',
    answer:
      'It highlights where delay is absorbable and where slippage immediately threatens the finish date.',
  },
  {
    question: 'How does slack time help prevent project delays?',
    answer:
      'Knowing buffers helps prioritize monitoring of near-zero-float activities and protect the finish date.',
  },
  {
    question: 'Can a project have activities with negative float?',
    answer:
      'Yes—often after imposed dates or logic errors. Negative float is a signal to replan, not a usable buffer.',
  },
  {
    question: 'What happens if slack time is exceeded?',
    answer:
      'Consuming more delay than total float typically pushes the project finish later under CPM assumptions.',
  },
  {
    question: 'How do I reduce scheduling conflicts?',
    answer:
      'Revisit logic, durations, calendars, and imposed dates; resolve negative slack before treating the plan as feasible.',
  },
  {
    question: 'Can slack time be calculated without a network diagram?',
    answer:
      'You can subtract supplied EST/LST values, but those values themselves usually come from a network or schedule model.',
  },
  {
    question: 'What is the difference between slack time and lead time?',
    answer:
      'Slack/float is scheduling flexibility. Lead time is how long a process or supply chain takes end-to-end—a different metric.',
  },
];
