import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SNAP_SCORE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-adhd', label: 'What Is ADHD?' },
  { id: 'snap-iv', label: 'SNAP-IV rating scale' },
  { id: 'scoring', label: 'Scoring & interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const SNAP_SCORE_FAQS = [
  {
    question: 'What is the SNAP-IV?',
    answer:
      'The SNAP-IV 26-item scale is an abbreviated version of the Swanson, Nolan, and Pelham (SNAP) questionnaire. It lists DSM-IV ADHD inattention and hyperactivity/impulsivity symptoms plus oppositional defiant symptoms so teachers and parents can rate symptom severity in children and adolescents. It is a screening and severity tool, not a stand-alone diagnosis.',
  },
  {
    question: 'How are SNAP-IV items scored?',
    answer:
      'Each of the 26 items uses the same four-point scale: 0 (not at all), 1 (just a little), 2 (quite a bit), and 3 (very much). Subscale scores are the sum of item points within inattention (items 1–9), hyperactivity/impulsivity (items 10–18), and opposition/defiance (items 19–26).',
  },
  {
    question: 'What do the SNAP-IV severity bands mean?',
    answer:
      'On the instrument scoring guide, nine-item ADHD subscales (max 27) use: below 13 not clinically significant, 13–17 mild, 18–22 moderate, and 23–27 severe. The eight-item opposition subscale (max 24) uses: below 8 not clinically significant, 8–13 mild, 14–18 moderate, and 19–24 severe. These describe symptom burden on the scale, not a formal diagnosis.',
  },
  {
    question: 'How are ADHD symptom counts calculated?',
    answer:
      'Teaching materials such as the CADDRA SNAP-IV-26 guide count an item as present when it is rated 2 (quite a bit) or 3 (very much). ADHD is suggested when at least six of nine inattention items or six of nine hyperactivity items meet that rule; ODD is suggested when at least four of eight opposition items do. Subtype patterns depend on which domains meet the threshold.',
  },
  {
    question: 'Are my ratings saved or shared in the link?',
    answer:
      'No. Responses stay in your browser for this session. Share and copy actions include only the page URL and, after completion, summary subscale totals without your item-level answers.',
  },
] as const;