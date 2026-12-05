import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AJR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-ai-job-risk', label: 'What Is AI Job Risk?' },
  { id: 'how-ai-affects-jobs', label: 'How Does AI Affect Different Jobs?' },
  { id: 'how-to-use', label: 'How to Use the AI Job Risk Calculator' },
  { id: 'what-exposure-means', label: 'What Does AI Exposure Mean?' },
  {
    id: 'higher-exposure-tasks',
    label: 'Jobs and Tasks With Higher AI Exposure',
  },
  {
    id: 'human-involvement',
    label: 'Jobs and Tasks Requiring Human Involvement',
  },
  {
    id: 'prepare-for-ai',
    label: 'How to Prepare for AI in the Workplace',
  },
  {
    id: 'ai-as-tool',
    label: 'AI as a Tool Rather Than Just a Replacement',
  },
  { id: 'ai-job-risk-faq', label: 'FAQs' },
];

export const AJR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an AI job risk calculator?',
    answer:
      'It provides an indicative assessment of how AI could affect the job responsibilities you select. Omega’s model blends task exposures with work-style and industry context. It does not predict whether you will lose your job.',
  },
  {
    question: 'Does a high AI exposure score mean I will lose my job?',
    answer:
      'No. AI exposure is not the same as job replacement or unemployment probability. A higher score means a larger share of selected activities may be assisted or automated—not that the occupation disappears.',
  },
  {
    question: 'Which jobs are most affected by AI?',
    answer:
      'Exposure depends on the tasks inside a role more than the job title alone. Two people with the same title can score differently if their responsibilities differ.',
  },
  {
    question: 'Can AI replace creative jobs?',
    answer:
      'AI can assist creative workflows (drafts, variations, brainstorming). Human judgment, originality, brand context, and taste remain central. Creative tasks typically show moderate—not maximal—exposure in this model.',
  },
  {
    question: 'Are physical jobs safe from AI?',
    answer:
      'Physical work often faces different automation challenges, but robotics and software can still change scheduling, monitoring, and some operations. “Safe” is not guaranteed; exposure is usually lower than for routine digital work.',
  },
  {
    question: 'How accurate is the AI Job Risk Calculator?',
    answer:
      'It is a transparent Omega heuristic based on your inputs—not a validated labor-market forecast and not linked to an external occupational dataset. Treat scores as educational bands for discussion and planning.',
  },
  {
    question: 'How can I reduce my AI job risk?',
    answer:
      'Adaptability helps: build AI literacy, critical thinking, communication, domain expertise, and the ability to verify AI outputs. No skill guarantees job security.',
  },
  {
    question: 'Does AI exposure mean automation will happen immediately?',
    answer:
      'No. Technical feasibility, cost, regulation, culture, and oversight all affect whether and when tools are adopted.',
  },
  {
    question: 'Can AI create new job opportunities?',
    answer:
      'Yes. Technological change can create roles in AI operations, quality review, prompt design, integration, and new products—while reshaping existing work.',
  },
];
