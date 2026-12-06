export const AFT_TOC_ITEMS = [
  { id: 'how-to-use', label: 'How to use this AFT calculator' },
  { id: 'faqs', label: 'FAQs' },
] as const;

export const AFT_FAQS = [
  {
    question: 'What is the Army Fitness Test (AFT)?',
    answer:
      'The AFT replaced the ACFT as the Army test of record on 1 June 2025. It has five events: 3RM deadlift, hand-release push-ups, sprint-drag-carry, plank, and two-mile run (or an authorized alternate aerobic event).',
  },
  {
    question: 'What are the General and Combat pass scores?',
    answer:
      'Each event needs at least 60 points. General (combat-enabling) Soldiers need 300 total. Designated combat MOS Soldiers use sex-neutral M|C standards and need 350 total. Always confirm current policy on army.mil/aft.',
  },
  {
    question: 'Does sex matter for Combat scoring?',
    answer:
      'No. Combat specialties use the sex-neutral Male|Combat column for the selected age band. Sex only changes thresholds under the General standard.',
  },
] as const;
