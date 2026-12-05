import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RPD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Introduction' },
  { id: 'step-screening', label: 'Step 1 — Screening' },
  { id: 'step-interviews', label: 'Step 2 — Interviews' },
  { id: 'step-offer', label: 'Step 3 — Offer Discussion' },
  {
    id: 'how-to-use',
    label: 'How to Use This Recruitment Process Duration Calculator',
  },
  { id: 'recruitment-faq', label: 'FAQs' },
];

export const RPD_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does a typical recruitment process take?',
    answer:
      'It varies by role complexity, applicant volume, interview rounds, and organizational process. This calculator estimates recruiter/interviewer time investment—not calendar days to fill a role.',
  },
  {
    question: 'How do I calculate CV screening time?',
    answer:
      'CV screening time = time per CV × number of CVs screened. Convert minutes to hours by dividing by 60.',
  },
  {
    question: 'How do I calculate total interview time?',
    answer:
      'For each round, multiply duration per candidate by interviews in that round, then sum all rounds.',
  },
  {
    question: 'How many interview rounds should a recruitment process have?',
    answer:
      'It depends on the role and company. Configure one to five rounds here; durations can differ by round.',
  },
  {
    question: 'How do I calculate hours required per recruiter?',
    answer:
      'Divide that stage’s total hours by the number of people assigned to the stage. Screening recruiters, interviewers, and offer recruiters are tracked separately.',
  },
  {
    question: 'What is included in recruitment process duration?',
    answer:
      'This tool covers three workload stages: screening (skill/CV/phone/other), interviews (1–5 rounds), and offer discussion (reference checks + discussions).',
  },
  {
    question: 'Does the calculator support multiple screening methods?',
    answer:
      'Yes—skill, CV, phone, and other methods each have their own time × applicant count.',
  },
  {
    question: 'Can I use different time units?',
    answer:
      'Yes. Enter minutes or hours per field; values are normalized to minutes before summing.',
  },
  {
    question: 'Can I calculate recruitment workload for multiple interview rounds?',
    answer:
      'Yes. Choose the number of rounds; only the selected rounds appear and contribute to totals.',
  },
  {
    question: 'Why is recruiter workload important?',
    answer:
      'Workload estimates help allocate people, plan hiring capacity, and avoid underestimating screening or interview effort.',
  },
];
