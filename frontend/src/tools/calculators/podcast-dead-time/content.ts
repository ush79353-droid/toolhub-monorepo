import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PODCAST_DEAD_TIME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Podcast Calculator?' },
  { id: 'routine', label: 'How to Fit Podcasts Into Your Daily Routine' },
  { id: 'how-much', label: 'How Much Time Can You Spend Listening?' },
  { id: 'how-works', label: 'How Does the Podcast Calculator Work?' },
  { id: 'playback', label: 'How Does Playback Speed Affect Listening?' },
  { id: 'episodes', label: 'How Many Podcast Episodes Can You Finish?' },
  { id: 'horizons', label: 'Weekly, Monthly, and Yearly Listening' },
  { id: 'commute', label: 'Podcast Listening During Commuting' },
  { id: 'chores', label: 'Podcast Listening During Household Activities' },
  { id: 'learn', label: 'Podcasts for Learning and Entertainment' },
  { id: 'habits', label: 'How to Improve Podcast Listening Habits' },
  { id: 'vs-audio', label: 'Podcasts vs. Audiobooks' },
  { id: 'limits', label: 'Limitations of Podcast Time Estimates' },
  { id: 'safety', label: 'Listening Safety' },
  { id: 'pod-faq', label: 'Frequently Asked Questions' },
];

export const PODCAST_DEAD_TIME_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a podcast calculator?',
    answer:
      'A planning tool that estimates how much routine time might support podcast listening and how many episode-equivalents that could cover at your efficiency and playback speed.',
  },
  {
    question: 'How does a podcast calculator work?',
    answer:
      'It sums available activity minutes, applies listening efficiency, scales by listening days/week, multiplies by playback speed for content duration, then divides by episode length.',
  },
  {
    question: 'How much time can I spend listening to podcasts?',
    answer:
      'Only as much as you assign from safe, suitable activities—minus attention you still need for the task. This tool estimates opportunity, not a prescription.',
  },
  {
    question: 'How many podcasts can I listen to in one day?',
    answer:
      'Divide effective daily listening minutes × playback speed by your average episode length. Partial episodes count as fractional equivalents.',
  },
  {
    question: 'How many podcast episodes can I finish in a week?',
    answer:
      'Use weekly content minutes ÷ episode length. “Complete episodes” are the floor of that quotient.',
  },
  {
    question: 'How many podcasts can I finish in a month?',
    answer:
      'Monthly figures use yearly ÷ 12 after expanding weekly listening with a 365.2425-day year model.',
  },
  {
    question: 'How many podcast episodes can I complete in a year?',
    answer:
      'Yearly listening = weekly listening × 365.2425 / 7, then convert to content and episode equivalents the same way.',
  },
  {
    question: 'What is the average podcast episode length?',
    answer:
      'There is no single average. Many shows land near 30–60 minutes; this tool defaults to 45 minutes and lets you edit.',
  },
  {
    question: 'How does playback speed affect podcast duration?',
    answer:
      'Content consumed ≈ listening clock time × speed. At 1.5× you hear 90 minutes of content in 60 minutes of listening.',
  },
  {
    question: 'How long does a 60-minute podcast take at 1.5× speed?',
    answer: 'About 40 minutes of clock time (60 ÷ 1.5).',
  },
  {
    question: 'How long does a podcast take at 2× speed?',
    answer: 'Half the original runtime—60 minutes of content needs about 30 minutes of listening.',
  },
  {
    question: 'How much time can faster playback save?',
    answer:
      'Saved clock time ≈ content minutes − content/speed. Speeds below 1× increase clock time instead of saving it.',
  },
  {
    question: 'What is listening efficiency?',
    answer:
      'An assumption about how much of available activity time is suitable for meaningful listening—not a lab measure of comprehension.',
  },
  {
    question: 'Can I listen to podcasts while commuting?',
    answer:
      'Only when it does not reduce safety or legal awareness. Never prioritize audio over road or transit safety.',
  },
  {
    question: 'Can I listen to podcasts while exercising?',
    answer:
      'Often yes for steady cardio if volume and awareness stay safe. Skip audio when form or surroundings need full attention.',
  },
  {
    question: 'Can I listen to podcasts while cleaning?',
    answer:
      'Many people do for routine chores. Pause for tasks that need concentration or hazardous tools.',
  },
  {
    question: 'How do I calculate weekly podcast listening time?',
    answer:
      'Effective minutes per listening day × listening days per week. Do not multiply daily averages by 7 and by days again.',
  },
  {
    question: 'How do I calculate monthly podcast listening time?',
    answer:
      'This tool uses yearly listening ÷ 12 after expanding weekly with 365.2425/7.',
  },
  {
    question: 'How do I calculate yearly podcast listening time?',
    answer: 'Weekly listening minutes × 365.2425 / 7.',
  },
  {
    question: 'Can podcasts help me learn new things?',
    answer:
      'They can support learning for some topics, but retention varies. This calculator does not measure learning outcomes.',
  },
  {
    question: 'Are podcasts better than audiobooks?',
    answer:
      'Neither is universally better. Podcasts are often episodic; audiobooks are usually long-form titles. Choose by goal and format.',
  },
  {
    question: 'How many hours of podcasts should I listen to?',
    answer:
      'There is no universal target. Balance enjoyment, sleep, and attention with the rest of your day.',
  },
  {
    question: 'Is it possible to listen to podcasts every day?',
    answer:
      'Yes if your schedule and attention allow. Use listening days/week to model fewer days.',
  },
  {
    question: 'What is considered a long podcast episode?',
    answer:
      'Subjective—many listeners call 90+ minutes long. Enter your typical length for accurate episode counts.',
  },
  {
    question: 'How do I listen to more podcasts?',
    answer:
      'Raise suitable available minutes, listening days, efficiency, or playback speed—without sacrificing safety or sleep.',
  },
  {
    question: 'Can I customize my listening efficiency?',
    answer: 'Yes—choose Custom percentage in preferences (1–100%).',
  },
  {
    question: 'Can I change playback speed?',
    answer: 'Yes—presets from 0.75× to 2×, or a custom speed up to 4×.',
  },
  {
    question: 'What happens if I listen at 0.75× speed?',
    answer:
      'You need more clock time for the same content; the “savings” metric becomes negative (extra time).',
  },
  {
    question: 'Does the calculator count partially completed episodes?',
    answer:
      'Equivalents include fractions; “complete episodes” use floor() so partials are not labeled finished.',
  },
  {
    question: 'Does listening to podcasts actually save time?',
    answer:
      'Combining listening with other tasks can reduce separate listening sessions, but it does not create free hours out of nowhere. Treat results as planning estimates.',
  },
];
