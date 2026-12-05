import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOCIAL_MEDIA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Social Media Time Alternatives Calculator?' },
  { id: 'how-works', label: 'How Does the Calculator Work?' },
  { id: 'calc-usage', label: 'How to Calculate Social Media Usage' },
  { id: 'how-much', label: 'How Much Time Do People Spend on Social Media?' },
  { id: 'screen', label: 'Understanding Screen Time' },
  { id: 'checkins', label: 'Social Media Check-Ins and Daily Habits' },
  { id: 'measure', label: 'How to Measure Actual Screen Time' },
  { id: 'goals', label: 'How to Set Realistic Reduction Goals' },
  { id: 'intentional', label: 'Benefits of Intentional Social Media Use' },
  { id: 'downsides', label: 'Potential Downsides of Excessive Screen Time' },
  { id: 'not-waste', label: 'Is Social Media Always a Waste of Time?' },
  { id: 'reduce', label: 'How to Reduce Unnecessary Scrolling' },
  { id: 'habits', label: 'How to Build Healthier Digital Habits' },
  { id: 'reading', label: 'Reading Instead of Scrolling' },
  { id: 'exercise', label: 'Using Extra Time for Exercise' },
  { id: 'language', label: 'Learning Another Language' },
  { id: 'music', label: 'Practicing Music' },
  { id: 'projects', label: 'Working on Personal Projects' },
  { id: 'family', label: 'Spending More Time with Family' },
  { id: 'skills', label: 'Developing New Skills' },
  { id: 'wellbeing', label: 'Digital Well-Being and Balanced Screen Time' },
  { id: 'expectations', label: 'How to Avoid Unrealistic Productivity Expectations' },
  { id: 'opportunity', label: 'Understanding Opportunity Cost' },
  { id: 'routine', label: 'How to Create a Sustainable Digital Routine' },
  { id: 'limits', label: 'Calculator Assumptions and Limitations' },
  { id: 'sm-faq', label: 'Frequently Asked Questions' },
];

export const SOCIAL_MEDIA_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a Social Media Time Alternatives Calculator?',
    answer:
      'A planning tool that estimates how social media time adds up over a period and explores hypothetical alternatives if you redirect some of that time.',
  },
  {
    question: 'How do I calculate my daily social media usage?',
    answer:
      'Multiply checks per day by average minutes per check, or enter daily minutes directly from a screen-time report.',
  },
  {
    question: 'How much time do I spend on social media each week?',
    answer:
      'Daily minutes × 7, then convert to hours. The results panel shows hours per week from your inputs.',
  },
  {
    question: 'How much social media time adds up in a year?',
    answer:
      'Daily minutes × ~365.2425 days. Small daily habits can become many hours over a year.',
  },
  {
    question: 'How can I reduce social media time?',
    answer:
      'Common tactics include app limits, removing home-screen icons, batching checks, and replacing scrolling with a planned alternative. This tool only models the numbers.',
  },
  {
    question: 'How much time could I save by reducing scrolling?',
    answer:
      'Reclaimed minutes = total social media minutes × reduction % / 100. Actual savings depend on sticking with the change.',
  },
  {
    question: 'How can I measure my screen time accurately?',
    answer:
      'Use built-in phone or desktop screen-time reports, and separate social apps from total screen time when possible.',
  },
  {
    question: 'Does checking social media frequently increase usage?',
    answer:
      'Often yes—many short checks can exceed a few longer sessions. The check-in mode highlights that pattern.',
  },
  {
    question: 'How do I set a realistic social media time goal?',
    answer:
      'Start with a modest reduction (for example 10–25%), keep valued uses, and review after a week before aiming higher.',
  },
  {
    question: 'Is all social media time wasted?',
    answer:
      'No. People use social platforms for connection, news, learning, community, and work. The calculator explores opportunity cost, not moral judgment.',
  },
  {
    question: 'What can I do instead of scrolling?',
    answer:
      'Anything you choose—reading, exercise, language study, music practice, projects, family time, rest, or a custom activity you define.',
  },
  {
    question: 'How many books could I read instead?',
    answer:
      'Allocate reading time from reclaimed minutes, then words ≈ minutes × WPM, pages ≈ words ÷ words/page, books ≈ pages ÷ pages/book. Speeds vary widely.',
  },
  {
    question: 'How can I calculate reading time?',
    answer:
      'Decide an allocation percentage of reclaimed time, convert to minutes, and apply your reading-speed assumptions.',
  },
  {
    question: 'How much time could I spend learning a language?',
    answer:
      'Language hours = allocated minutes / 60. Progress % compares those hours to your study-hour goal—not fluency.',
  },
  {
    question: 'Can I learn guitar with reclaimed time?',
    answer:
      'You can estimate practice hours and sessions. Skill still depends on deliberate practice quality and consistency.',
  },
  {
    question: 'How can reclaimed time support exercise?',
    answer:
      'Allocate fitness minutes, divide by session length for sessions, and optionally estimate calories with MET × kg × hours.',
  },
  {
    question: 'Can I calculate exercise calories?',
    answer:
      'Yes, as an approximate MET-based estimate. It is not medical advice and does not predict weight loss.',
  },
  {
    question: 'How do I allocate time among different activities?',
    answer:
      'Enter percentage shares of reclaimed time. Totals may stay under 100%; over 100% shows an error so time is not double-counted.',
  },
  {
    question: 'Can I create a custom alternative activity?',
    answer:
      'Yes—name an activity, set session length, and assign an allocation percentage to see hours and sessions.',
  },
  {
    question: 'How do I calculate remaining social media time?',
    answer:
      'Remaining = total − reclaimed, based on your reduction percentage.',
  },
  {
    question: 'What is a healthy amount of social media use?',
    answer:
      'There is no single number for everyone. Balance, sleep, mood, responsibilities, and personal goals matter more than a universal cap.',
  },
  {
    question: 'How can I improve my digital habits?',
    answer:
      'Track usage honestly, set friction for mindless opens, schedule intentional use, and protect focus blocks—then reassess.',
  },
  {
    question: 'Should I quit social media completely?',
    answer:
      'Not necessarily. Some people prefer limits or curated feeds. Quitting is a personal choice, not a requirement of this tool.',
  },
  {
    question: 'Can screen time tools help me reduce usage?',
    answer:
      'Yes—system limits, grayscale modes, and notification controls often help. Pair them with a clear alternative plan.',
  },
  {
    question: 'How accurate is this calculator?',
    answer:
      'Arithmetic is exact for the inputs you provide. Real life varies with weekends, binge days, and overlapping activities.',
  },
  {
    question: 'Can I use the calculator for a month?',
    answer:
      'Yes—set the period to days, weeks, or average months (365.2425/12 days).',
  },
  {
    question: 'Can I use it for a full year?',
    answer:
      'Yes—use years with the average year length 365.2425 days, or enter 365 days explicitly.',
  },
  {
    question: 'What is the difference between screen time and social media time?',
    answer:
      'Screen time covers all device use; social media time is only social apps or sites. This calculator focuses on the social-media slice you enter.',
  },
  {
    question: 'Can social media have positive benefits?',
    answer:
      'Yes—community, creativity, learning, mutual support, and professional networking are common positive uses.',
  },
  {
    question: 'How can I make my new habits sustainable?',
    answer:
      'Prefer small durable changes over extreme bans, track what you replace scrolling with, and expect imperfect weeks without abandoning the plan.',
  },
];
