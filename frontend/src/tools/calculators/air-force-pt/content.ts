export const AFPT_TOC_ITEMS = [
  { id: 'how-to-use', label: 'How to use this legacy AF PT calculator' },
  { id: 'faqs', label: 'FAQs' },
] as const;

export const AFPT_FAQS = [
  {
    question: 'Is this the current Air Force fitness test?',
    answer:
      'No. This tool scores the legacy Fitness Assessment with abdominal circumference (20), push-ups (10), sit-ups (10), and 1.5-mile run (60). Current DAF standards have changed; see af.mil/Fitness.',
  },
  {
    question: 'What is a passing score?',
    answer:
      'On the legacy charts, members needed at least 75 composite points and the minimum points in every component. Excellent was ≥90 with all minima met.',
  },
  {
    question: 'Why does Walk ask for weight and heart rate?',
    answer:
      'Official AFI 36-2905 alternate aerobic scoring uses a 1.0-mile walk and estimated VO₂ from time, weight, age, sex, and post-walk heart rate—not a simple 2 km time gate.',
  },
] as const;
