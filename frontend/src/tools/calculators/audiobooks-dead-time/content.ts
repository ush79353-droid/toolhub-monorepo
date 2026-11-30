import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AUDIOBOOKS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Audiobooks Calculator?' },
  { id: 'dead-time', label: 'What Is Dead Time?' },
  { id: 'reclaim', label: 'How Can Audiobooks Help Reclaim Unused Time?' },
  { id: 'daily', label: 'How to Calculate Daily Dead Time' },
  { id: 'weekly', label: 'How to Calculate Weekly Dead Time' },
  { id: 'monthly', label: 'How to Calculate Monthly Dead Time' },
  { id: 'yearly', label: 'How to Calculate Yearly Dead Time' },
  { id: 'efficiency', label: 'How Audiobook Listening Efficiency Works' },
  { id: 'playback', label: 'What Is Audiobook Playback Speed?' },
  { id: 'duration', label: 'How to Calculate Audiobook Listening Duration' },
  { id: 'month-books', label: 'How Many Audiobooks in a Month?' },
  { id: 'year-books', label: 'How Many Audiobooks in a Year?' },
  { id: 'ten-hour', label: 'How Long for a 10-Hour Audiobook?' },
  { id: 'commute', label: 'Audiobooks During Commuting' },
  { id: 'chores', label: 'Audiobooks During Household Chores' },
  { id: 'exercise', label: 'Audiobooks During Exercise' },
  { id: 'benefits', label: 'The Benefits of Listening to Audiobooks' },
  { id: 'self-dev', label: 'Audiobooks for Personal Development' },
  { id: 'skills', label: 'Audiobooks for Learning New Skills' },
  { id: 'vs-reading', label: 'Audiobooks vs. Traditional Reading' },
  { id: 'habits', label: 'How to Improve Audiobook Listening Habits' },
  { id: 'choose-speed', label: 'How to Choose an Appropriate Listening Speed' },
  { id: 'comprehension', label: 'How to Improve Audiobook Comprehension' },
  { id: 'routine', label: 'How to Build an Audiobook Listening Routine' },
  { id: 'mistakes', label: 'Common Audiobook Listening Mistakes' },
  { id: 'goals', label: 'Estimating Audiobook Completion Goals' },
  { id: 'language', label: 'Using Audiobooks for Language Learning' },
  { id: 'track', label: 'How to Track Audiobook Progress' },
  { id: 'consistency', label: 'Why Listening Consistency Matters' },
  { id: 'examples', label: 'Audiobook Time Management Examples' },
  { id: 'ab-faq', label: 'Frequently Asked Questions' },
];

export const AUDIOBOOKS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an audiobook calculator?',
    answer:
      'A tool that estimates reclaimable listening time from daily activities and projects monthly/yearly audiobook capacity using efficiency and playback speed.',
  },
  {
    question: 'What is dead time?',
    answer:
      'Routine time that might support safe listening—commutes, chores, exercise—without assuming it is wasted or always suitable for headphones.',
  },
  {
    question: 'How can I reclaim unused time?',
    answer:
      'Add realistic daily minutes you could listen, set listening days, then review weekly/monthly/yearly capacity before committing to a book length.',
  },
  {
    question: 'How much time do I spend commuting each year?',
    answer:
      'Enter commute minutes/day and listening days/week. Yearly hours = (daily hours × days/week) × 52.',
  },
  {
    question: 'Can I listen to audiobooks while doing chores?',
    answer:
      'Often yes for low-risk chores. Skip listening when you need full attention for safety or quality.',
  },
  {
    question: 'Can I listen to audiobooks while exercising?',
    answer:
      'Many people do during steady cardio. Lower volume outdoors and stay aware of traffic and surroundings.',
  },
  {
    question: 'How many hours can I reclaim per day?',
    answer:
      'Sum traveling, chores, exercise, and other minutes. Example: 45+30+30+15 = 120 minutes (2 hours).',
  },
  {
    question: 'How do I calculate weekly dead time?',
    answer: 'Weekly hours = daily hours × listening days per week (1–7).',
  },
  {
    question: 'How do I calculate monthly dead time?',
    answer:
      'This calculator uses weekly × 52 ÷ 12 for an average calendar month under a 52-week year.',
  },
  {
    question: 'How do I calculate yearly dead time?',
    answer: 'Yearly hours = weekly hours × 52.',
  },
  {
    question: 'How many audiobooks can I finish in a month?',
    answer:
      'Equivalents = (monthly available hours × efficiency% ÷ 100 × playback speed) ÷ book length. Floor that for fully completed books.',
  },
  {
    question: 'How many audiobooks can I finish in a year?',
    answer:
      'Same formula with yearly hours. Example: 728 × 0.95 ÷ 10 ≈ 69.16 equivalents at 1.0×.',
  },
  {
    question: 'How long does it take to finish a 10-hour audiobook?',
    answer:
      'Listening days ≈ 10 ÷ (effective daily hours × speed). At 1.9 effective hours/day and 1.0× ≈ 5.3 listening days.',
  },
  {
    question: 'What is a good audiobook playback speed?',
    answer:
      'Start at 1.0× for dense material. Many listeners use 1.25×–1.5× once familiar with the narrator—comprehension first.',
  },
  {
    question: 'Is listening at 1.5× speed effective?',
    answer:
      'It shortens playback by one-third. Effectiveness depends on content complexity and your attention, not speed alone.',
  },
  {
    question: 'How does playback speed affect audiobook duration?',
    answer: 'Playback duration = original length ÷ speed. A 10-hour book at 1.25× takes 8 hours.',
  },
  {
    question: 'What is listening efficiency?',
    answer:
      'A simplified estimate of usable listening attention (50–100% presets). It is not a literal comprehension percentage.',
  },
  {
    question: 'How do I calculate effective listening time?',
    answer: 'Effective hours = available hours × (efficiency ÷ 100).',
  },
  {
    question: 'Can audiobooks help me learn new skills?',
    answer:
      'They can support learning when paired with practice and notes. Complex skills still need active application.',
  },
  {
    question: 'Are audiobooks useful for language learning?',
    answer:
      'Yes as listening practice—especially with transcripts. Slow speeds and repetition help beginners.',
  },
  {
    question: 'How can I improve audiobook comprehension?',
    answer:
      'Lower speed, take notes, rewind tough sections, and avoid multitasking that splits attention too thinly.',
  },
  {
    question: 'How many audiobooks can I finish with one hour daily?',
    answer:
      'At 7 days/week: 7 hours/week → 364 hours/year. At 95% and 10-hour books @ 1.0× ≈ 34.6 yearly equivalents.',
  },
  {
    question: 'Can I listen to audiobooks while driving?',
    answer:
      'Only if you can keep full attention on the road and follow local laws. Prefer low distraction and never use listening as an excuse to ignore traffic.',
  },
  {
    question: 'How can I create an audiobook listening schedule?',
    answer:
      'Pick reliable slots (commute, chores), set days/week, choose a realistic book length, and review the monthly capacity estimate.',
  },
  {
    question: 'Can audiobooks replace traditional reading?',
    answer:
      'They complement reading. Some people prefer print for dense study and audio for narrative or commute time.',
  },
  {
    question: 'How do I calculate audiobook completion time?',
    answer:
      'Divide original hours by effective daily hours × playback speed to get listening days.',
  },
  {
    question: 'How do I estimate yearly audiobook goals?',
    answer:
      'Use yearly equivalents from this calculator, then set a slightly lower personal goal to leave margin for busy weeks.',
  },
  {
    question: 'What happens if I listen only five days per week?',
    answer:
      'Weekly hours drop to daily × 5. Calendar days to finish a book stretch because listening days are fewer than calendar days.',
  },
  {
    question: 'How can I use audiobooks for self-development?',
    answer:
      'Choose a focused category, keep notes, and convert ideas into small weekly actions—listening alone rarely changes habits.',
  },
  {
    question: 'How accurate is an audiobook completion estimate?',
    answer:
      'It is as accurate as your time, efficiency, and speed assumptions. Real life vacations, fatigue, and book difficulty will change results.',
  },
];
