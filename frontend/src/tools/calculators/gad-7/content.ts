import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GAD7_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the GAD-7?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Severity & screening' },
  { id: 'faq', label: 'FAQ' },
];

export const GAD7_FAQS = [
  {
    question: 'What is the GAD-7?',
    answer:
      'The GAD-7 is a seven-item questionnaire that asks how often anxiety-related symptoms bothered you during the last two weeks. It is widely used as a brief screen for generalized anxiety disorder and to gauge anxiety symptom severity. It does not replace clinical assessment or diagnosis.',
  },
  {
    question: 'How is the GAD-7 scored?',
    answer:
      'Each item is rated 0 (not at all) through 3 (nearly every day). The total is the sum of all seven items, from 0 to 21. All items should be answered for a valid total.',
  },
  {
    question: 'What do the GAD-7 severity bands mean?',
    answer:
      'Commonly cited bands from Spitzer et al. (2006) are: 0–4 minimal anxiety, 5–9 mild, 10–14 moderate, and 15–21 severe. These describe symptom burden on the scale, not a formal diagnosis. A total of 10 or higher is also often used as a positive screen suggesting further evaluation.',
  },
  {
    question: 'Does a low GAD-7 score mean I do not have anxiety?',
    answer:
      'No. Screening cannot rule out clinically important anxiety or other conditions. Symptoms, duration, functional impact, and a clinician’s judgment matter beyond this seven-item tool.',
  },
  {
    question: 'Are my answers saved or shared in the link?',
    answer:
      'No. Responses stay in your browser for this session. Share and copy actions include only the page URL and, after completion, a summary total without your item-level answers.',
  },
] as const;