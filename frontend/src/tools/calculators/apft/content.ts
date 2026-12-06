export const APFT_TOC_ITEMS = [
  { id: 'how-to-use', label: 'How to use this APFT calculator' },
  { id: 'faqs', label: 'FAQs' },
] as const;

export const APFT_FAQS = [
  {
    question: 'Is the APFT still the Army fitness test?',
    answer:
      'No. The APFT was the standard three-event test for decades but was succeeded by the ACFT and later the Army Fitness Test (AFT). This calculator scores legacy APFT results using DA Form 705 tables for record-keeping and comparison only.',
  },
  {
    question: 'What is a passing APFT score?',
    answer:
      'At least 60 points on push-ups, sit-ups, and the 2-mile run, for at least 180 points total. Basic training historically used 50 per event (150 total); this tool applies the standard 60-point rule.',
  },
  {
    question: 'How does age affect APFT scoring?',
    answer:
      'DA Form 705 uses ten age bands from 17–21 through 62 and over. Enter your age in years; the calculator maps you to the correct band and applies the published push-up, sit-up, and run rows for your sex.',
  },
] as const;