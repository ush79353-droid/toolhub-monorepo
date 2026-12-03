import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TVS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a TV Series Duration Calculator?' },
  { id: 'how-calc', label: 'How to Calculate Series Duration' },
  { id: 'episode-length', label: 'How Episode Duration Affects Runtime' },
  { id: 'eps-season', label: 'Episodes Per Season' },
  { id: 'seasons', label: 'How Seasons Affect Duration' },
  { id: 'total-eps', label: 'Total Episodes Formula' },
  { id: 'total-time', label: 'Total Watching Time Formula' },
  { id: 'min-hours', label: 'Converting Minutes to Hours' },
  { id: 'hours-days', label: 'Converting Hours to Days' },
  { id: 'continuous', label: 'Continuous Watching Time' },
  { id: 'calendar', label: 'Calendar Completion Time' },
  { id: 'binge', label: 'Binge-Watching Time' },
  { id: 'finish-date', label: 'Estimating a Finish Date' },
  { id: 'weekly', label: 'Weekly Watching Schedule' },
  { id: 'one-ep', label: 'One Episode Per Day' },
  { id: 'two-ep', label: 'Two Episodes Per Day' },
  { id: 'weekends', label: 'Weekends Only' },
  { id: 'variable', label: 'Different Episode Lengths' },
  { id: 'specials', label: 'Special Episodes' },
  { id: 'skip-intro', label: 'Skipping Intros' },
  { id: 'skip-credits', label: 'Skipping Credits' },
  { id: 'progress', label: 'Tracking Completed Episodes' },
  { id: 'remaining', label: 'Remaining Watching Time' },
  { id: 'compare', label: 'Comparing Series Lengths' },
  { id: 'limits', label: 'Assumptions and Limitations' },
  { id: 'tvs-faq', label: 'Frequently Asked Questions' },
];

export const TVS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the total duration of a TV series?',
    answer:
      'Convert average episode length to minutes, multiply by episodes per season and number of seasons (or sum season-by-season totals).',
  },
  {
    question: 'How many hours does it take to watch a series?',
    answer:
      'Total minutes ÷ 60. Example: 4,000 minutes ≈ 66.67 hours of continuous watching.',
  },
  {
    question: 'How do I calculate the total number of episodes?',
    answer:
      'Episodes per season × seasons in average mode, or the sum of each season’s episode counts.',
  },
  {
    question: 'How many days will it take to finish a TV series?',
    answer:
      'Continuous days = total hours ÷ 24. Calendar days depend on how many episodes or hours you watch on which weekdays.',
  },
  {
    question: 'How many episodes can I watch in one day?',
    answer:
      'That is a schedule choice. Enter episodes per day (or hours per day) and selected watching weekdays to estimate finish date.',
  },
  {
    question: 'How long does it take to watch 10 episodes?',
    answer:
      'About 10 × average episode minutes. At 50 minutes each: 500 minutes ≈ 8 hours 20 minutes continuous.',
  },
  {
    question: 'How long does it take to watch 50 episodes?',
    answer: '50 × average episode minutes. At 50 minutes: 2,500 minutes ≈ 41 hours 40 minutes.',
  },
  {
    question: 'How long does it take to watch 100 episodes?',
    answer: '100 × average minutes. At 50 minutes: 5,000 minutes ≈ 83 hours 20 minutes.',
  },
  {
    question: 'How long does it take to watch 200 episodes?',
    answer: '200 × average minutes. At 45 minutes: 9,000 minutes = 150 hours continuous.',
  },
  {
    question: 'How do I calculate the runtime of multiple seasons?',
    answer:
      'Use season-by-season mode and enter each season’s episode count and average length, then sum.',
  },
  {
    question: 'What if episodes have different lengths?',
    answer:
      'Use season averages, or raise/lower a season’s average to reflect finales and specials.',
  },
  {
    question: 'How do I account for longer season finales?',
    answer:
      'Bump that season’s average minutes slightly, or treat a finale as extra minutes in the season total.',
  },
  {
    question: 'Can I calculate the duration of an entire TV franchise?',
    answer:
      'Yes—add seasons across shows as separate season rows, or run each series separately and compare totals.',
  },
  {
    question: 'How much time can I save by skipping intros?',
    answer:
      'Intro minutes × episodes (when subtracting from full runtime). Example: 2 × 80 = 160 minutes saved.',
  },
  {
    question: 'How much time can I save by skipping credits?',
    answer:
      'Credits minutes × episodes under the same skip rules. Avoid double-counting if credits were never in your base duration.',
  },
  {
    question: 'Do recaps count toward episode duration?',
    answer:
      'If your listed runtime includes the recap, use full-runtime mode and skip the recap. If you entered content-only length, add recaps only when you watch them.',
  },
  {
    question: 'How do I calculate a binge-watching schedule?',
    answer:
      'Set episodes per session and sessions per week. Sessions needed = ceil(remaining episodes ÷ episodes per session).',
  },
  {
    question: 'How many episodes should I watch per day?',
    answer:
      'Whatever fits your life. One or two per day is a common steady pace; binge sessions pack more into fewer calendar days.',
  },
  {
    question: 'Can I calculate my TV series finish date?',
    answer:
      'Yes—provide a start date, watching weekdays, and episodes or hours per day. The tool walks actual selected weekdays.',
  },
  {
    question: 'What if I watch only on weekends?',
    answer:
      'Select Saturday and Sunday only. Finish date skips weekdays even if continuous hours look short.',
  },
  {
    question: 'How do I calculate remaining episodes?',
    answer: 'Total episodes − episodes already watched (cannot exceed total).',
  },
  {
    question: 'How do I track my progress?',
    answer:
      'Enter completed episodes and optional minutes into the current episode. The dashboard shows percent complete and remaining time.',
  },
  {
    question: 'How do I convert total minutes into hours?',
    answer: 'Divide by 60. Display unit controls how the dashboard labels the same total.',
  },
  {
    question: 'How do I convert watching hours into days?',
    answer:
      'Continuous days = hours ÷ 24. That is not the same as calendar days on a weekday schedule.',
  },
  {
    question: 'What is the difference between runtime and completion time?',
    answer:
      'Runtime is continuous play length. Completion time is how many calendar watching days your habit needs.',
  },
  {
    question: 'How long would it take to watch a series with eight seasons?',
    answer:
      'Depends on episode count and length. Example: 10 × 8 × 50 minutes = 80 episodes and 4,000 minutes.',
  },
  {
    question: 'How accurate are average episode duration estimates?',
    answer:
      'Averages smooth specials and credits. Official runtimes and your skip habits can shift totals by hours on long shows.',
  },
  {
    question: 'Can I include breaks between episodes?',
    answer:
      'Enter break minutes per binge session for session planning notes. Calendar finish still follows your day/week schedule.',
  },
  {
    question: 'Can I compare different watching schedules?',
    answer:
      'Change episodes/hours per day or week and compare required viewing days and finish dates side by side in successive runs.',
  },
  {
    question: 'Can I use this calculator for anime or streaming series?',
    answer:
      'Yes—any episodic show with a known or average episode length works the same way.',
  },
];
