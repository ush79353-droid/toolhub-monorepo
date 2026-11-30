import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ENGLISH_LEARNING_TIME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an English Learning Time Calculator?' },
  { id: 'cefr', label: 'Understanding CEFR English Levels' },
  { id: 'a1', label: 'What Is A1 English?' },
  { id: 'a2', label: 'What Is A2 English?' },
  { id: 'b1', label: 'What Is B1 English?' },
  { id: 'b2', label: 'What Is B2 English?' },
  { id: 'c1', label: 'What Is C1 English?' },
  { id: 'c2', label: 'What Is C2 English?' },
  { id: 'how-long', label: 'How Long Does It Take to Learn English?' },
  { id: 'weekly', label: 'How to Calculate Weekly Study Hours' },
  { id: 'lessons', label: 'How Many Lessons Should You Take Per Week?' },
  { id: 'to-a2', label: 'How Long Does It Take to Reach A2?' },
  { id: 'to-b1', label: 'How Long Does It Take to Reach B1?' },
  { id: 'to-b2', label: 'How Long Does It Take to Reach B2?' },
  { id: 'to-c1', label: 'How Long Does It Take to Reach C1?' },
  { id: 'to-c2', label: 'How Long Does It Take to Reach C2?' },
  { id: 'beginner-pro', label: 'Beginner to Proficient Study Hours' },
  { id: 'schedule', label: 'How to Create an English Study Schedule' },
  { id: 'daily', label: 'How Many Hours Should You Study Daily?' },
  { id: 'intensity', label: 'Intensive vs Part-Time Learning' },
  { id: 'consistency', label: 'The Importance of Consistency' },
  { id: 'listening', label: 'English Listening Practice' },
  { id: 'speaking', label: 'Speaking Practice' },
  { id: 'grammar-vocab', label: 'Grammar and Vocabulary Learning' },
  { id: 'rw', label: 'Reading and Writing Practice' },
  { id: 'work', label: 'Learning English for Work' },
  { id: 'exams', label: 'Preparing for Proficiency Exams' },
  { id: 'ielts', label: 'Understanding CEFR vs IELTS' },
  { id: 'cambridge', label: 'CEFR vs Cambridge Qualifications' },
  { id: 'vary', label: 'Why Learning Timelines Vary' },
  { id: 'limits', label: 'Limitations of Study-Hour Estimates' },
  { id: 'elt-faq', label: 'Frequently Asked Questions' },
];

export const ENGLISH_LEARNING_TIME_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does it take to learn English?',
    answer:
      'It depends on starting level, weekly hours, and exposure. This calculator estimates hours and weeks from an illustrative CEFR hour model—not a guarantee.',
  },
  {
    question: 'How many hours does it take to reach A1?',
    answer:
      'Under the default typical profile, about 95 cumulative guided-learning hours from absolute beginner (range ≈90–100). Editable assumptions.',
  },
  {
    question: 'How many hours does it take to reach A2?',
    answer:
      'Typical cumulative ≈190 hours from zero (range ≈180–200). A1→A2 is the difference from A1 cumulative.',
  },
  {
    question: 'How many hours does it take to reach B1?',
    answer: 'Typical cumulative ≈375 hours from zero (range ≈350–400).',
  },
  {
    question: 'How many hours does it take to reach B2?',
    answer: 'Typical cumulative ≈550 hours from zero (range ≈500–600).',
  },
  {
    question: 'How many hours does it take to reach C1?',
    answer: 'Typical cumulative ≈750 hours from zero (range ≈700–800).',
  },
  {
    question: 'How many hours does it take to reach C2?',
    answer: 'Typical cumulative ≈1,100 hours from zero (range ≈1,000–1,200).',
  },
  {
    question: 'Can I learn English in six months?',
    answer:
      'Possible for modest gains with high weekly hours; unlikely for large CEFR jumps. Use the intensity comparison with your remaining hours.',
  },
  {
    question: 'Can I reach B2 English in one year?',
    answer:
      'Sometimes, from a mid-level start with consistent study. From absolute beginner it usually needs more total hours than a light schedule provides.',
  },
  {
    question: 'Is B2 English considered fluent?',
    answer:
      'B2 is often described as upper-intermediate independent use—not the same as native-like fluency (closer to C levels).',
  },
  {
    question: 'Is C2 better than C1?',
    answer:
      'C2 indicates a higher proficiency band than C1 on the CEFR scale.',
  },
  {
    question: 'What is the highest CEFR English level?',
    answer: 'C2 is the highest CEFR level.',
  },
  {
    question: 'How many hours should I study English each day?',
    answer:
      'Divide weekly hours by study days. Example: 12 h/week over 6 days → 2 h/day.',
  },
  {
    question: 'How many English lessons should I take per week?',
    answer:
      'Common plans use 2–5 lessons plus self-study. Four 1.5-hour lessons = 6 lesson hours/week in the default example.',
  },
  {
    question: 'How long does it take to go from A1 to B2?',
    answer:
      'Under typical hours: 550 − 95 = 455 hours. At 6 h/week ≈ 76 weeks (ceil).',
  },
  {
    question: 'How long does it take to go from B1 to B2?',
    answer:
      'Typical: 550 − 375 = 175 hours. At 6 h/week ≈ 30 weeks (ceil 30).',
  },
  {
    question: 'How long does it take to go from B2 to C1?',
    answer: 'Typical: 750 − 550 = 200 hours. At 6 h/week ≈ 34 weeks (ceil).',
  },
  {
    question: 'How can I improve my English faster?',
    answer:
      'Increase deliberate practice hours, add speaking/listening exposure, and stay consistent—hours alone do not guarantee outcomes.',
  },
  {
    question: 'Does watching English movies help?',
    answer:
      'It can support listening if active (notes, subtitles strategy). Count only deliberate practice in the self-study fields.',
  },
  {
    question: 'How much speaking practice do I need?',
    answer:
      'No single number fits everyone. Use the allocation panel to reserve weekly speaking hours.',
  },
  {
    question: 'Is IELTS equivalent to CEFR?',
    answer:
      'IELTS scores can be mapped approximately to CEFR bands; they are different systems. Check official concordance tables.',
  },
  {
    question: 'What is the difference between CEFR and Cambridge qualifications?',
    answer:
      'CEFR describes levels; Cambridge exams (Key, Preliminary, First, Advanced, Proficiency) are assessments often aligned to CEFR bands.',
  },
  {
    question: 'Can self-study hours count toward learning time?',
    answer:
      'Yes—add them in Independent study. Avoid double-counting the same activity as a lesson and as self-study.',
  },
  {
    question: 'How accurate are English learning time estimates?',
    answer:
      'They are rough planning tools. Prior languages, quality, motivation, and exposure can change timelines substantially.',
  },
  {
    question: 'Can I learn English without attending classes?',
    answer:
      'Yes for many learners. Set lessons to zero and use self-study/conversation/practice hours instead.',
  },
];
