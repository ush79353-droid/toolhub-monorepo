import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an 8-Hour Shift Calculator?' },
  { id: 'how-works', label: 'How Does an 8-Hour Shift Work?' },
  { id: 'end-time', label: 'How to Calculate Shift End Time' },
  { id: 'working-hours', label: 'How to Calculate Working Hours' },
  { id: 'paid-vs-elapsed', label: 'Paid vs Elapsed Hours' },
  { id: 'breaks-affect', label: 'How Breaks Affect End Time' },
  { id: '30-min', label: '8 Hours With a 30-Minute Break' },
  { id: '1-hour', label: '8 Hours With a 1-Hour Break' },
  { id: '8am', label: 'What Time Does an 8 AM Shift End?' },
  { id: '9am', label: 'What Time Does a 9 AM Shift End?' },
  { id: '10am', label: 'What Time Does a 10 AM Shift End?' },
  { id: '11pm', label: 'What Time Does an 11 PM Shift End?' },
  { id: 'overnight', label: 'How to Calculate Overnight Shifts' },
  { id: 'multiple-breaks', label: 'How to Calculate Multiple Breaks' },
  { id: 'paid-unpaid', label: 'Paid Breaks vs Unpaid Breaks' },
  { id: 'weekly', label: 'How to Calculate Weekly Working Hours' },
  { id: 'monthly', label: 'How to Calculate Monthly Working Hours' },
  { id: 'duration', label: 'How to Calculate Shift Duration' },
  { id: 'midnight', label: 'How to Calculate Time Across Midnight' },
  { id: 'planner', label: 'How to Plan a Weekly Work Schedule' },
  { id: 'mistakes', label: 'Common Shift Calculation Mistakes' },
  { id: 'lengths', label: 'Understanding Different Shift Lengths' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'limits', label: 'Assumptions and Limitations' },
  { id: 'sh-faq', label: 'Frequently Asked Questions' },
];

export const SH_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my 8-hour shift?',
    answer:
      'Enter start time and 8 hours. In paid-working-hours mode, add unpaid breaks to get the finish clock: end = start + 8h + unpaid breaks.',
  },
  {
    question: 'What time does an 8-hour shift end?',
    answer:
      'Without unpaid breaks, eight hours after start (e.g., 9:00 AM → 5:00 PM). Unpaid breaks push the finish later.',
  },
  {
    question: 'What time does an 8 AM shift end?',
    answer: 'With no unpaid break: 4:00 PM. With 30 unpaid minutes: 4:30 PM.',
  },
  {
    question: 'What time does a 9 AM shift end?',
    answer: 'No unpaid break: 5:00 PM. With 30 unpaid minutes: 5:30 PM.',
  },
  {
    question: 'What time does a 7 AM shift end?',
    answer: 'No unpaid break: 3:00 PM. With a 1-hour unpaid break: 4:00 PM.',
  },
  {
    question: 'What time does an 8-hour shift end with a 30-minute break?',
    answer:
      'If the break is unpaid and duration is paid work: finish is 8h 30m after start (9:00 AM → 5:30 PM).',
  },
  {
    question: 'What time does an 8-hour shift end with a 1-hour break?',
    answer: 'Unpaid lunch of 60 minutes → finish 9 hours after start (9:00 AM → 6:00 PM).',
  },
  {
    question: 'Does an unpaid break count toward an 8-hour shift?',
    answer:
      'In paid-working-hours mode, the 8 hours are paid work; unpaid breaks are extra elapsed clock time, not part of the 8 paid hours.',
  },
  {
    question: 'Do paid breaks count as working hours?',
    answer:
      'Yes in this model—paid breaks sit inside paid working time and do not extend the finish clock beyond unpaid breaks.',
  },
  {
    question: 'How many hours do I work with a 30-minute break?',
    answer:
      'If you are on site 8.5 hours with 30 unpaid minutes, paid work is 8 hours. If elapsed is entered as 8 hours including that break, paid work is 7.5 hours.',
  },
  {
    question: 'How long is an 8-hour shift with a 45-minute break?',
    answer: 'Paid-hours mode: 8h 45m elapsed. Elapsed mode with 8h total: 7h 15m paid.',
  },
  {
    question: 'How long is an 8-hour shift with two breaks?',
    answer:
      'Sum unpaid break minutes and add them to paid work for the finish time; paid breaks do not add extra clock time in paid-hours mode.',
  },
  {
    question: 'How do I calculate my shift end time?',
    answer:
      'Convert start to minutes past midnight, add elapsed minutes, then format with day offset for overnight ends.',
  },
  {
    question: 'How do I calculate working hours between two times?',
    answer:
      'This tool focuses on start + duration → end. For two timestamps, subtract start from end (adding 24h if overnight) then remove unpaid breaks if needed.',
  },
  {
    question: 'How do I calculate a shift that crosses midnight?',
    answer:
      'Same math—minutes can exceed 1440. Display uses mod 1440 and shows a +N day offset (e.g., 10 PM + 8.5h → 6:30 AM next day).',
  },
  {
    question: 'How many working hours are in a five-day week?',
    answer:
      'If each day is 8 paid hours: 40. Enable weekly estimate with 5 workdays or use the weekday planner.',
  },
  {
    question: 'How many hours are in a 40-hour workweek?',
    answer: 'Typically 5 × 8 paid hours. Not every job uses that pattern—adjust workdays and duration.',
  },
  {
    question: 'Can I calculate a 10-hour shift?',
    answer: 'Yes—change the duration from the 8-hour default.',
  },
  {
    question: 'Can I calculate a 12-hour shift?',
    answer: 'Yes—enter 12 hours (and breaks) the same way.',
  },
  {
    question: 'How do I calculate multiple breaks?',
    answer:
      'Enable multiple breaks and list each as paid or unpaid. Only unpaid minutes extend the end in paid-hours mode.',
  },
  {
    question: 'What is the difference between shift duration and working hours?',
    answer:
      'Elapsed duration is clock time on site. Paid working hours exclude unpaid breaks (and may include paid breaks).',
  },
  {
    question: 'How do I calculate weekly working hours?',
    answer:
      'Simple: paid minutes × workdays. Or open the weekday planner for different daily starts/durations.',
  },
  {
    question: 'How do I calculate monthly working hours?',
    answer:
      'This tool estimates monthly paid minutes as weekly × 52 ÷ 12—an illustration, not a payroll calendar.',
  },
  {
    question: 'How do I calculate overnight shift duration?',
    answer:
      'Add elapsed minutes to the start; if the total crosses midnight, the end shows the next-day clock and day offset.',
  },
  {
    question: 'Can I use a 24-hour time format?',
    answer: 'Yes—switch Time format to 24-hour.',
  },
  {
    question: 'What happens when my shift ends the next day?',
    answer:
      'Results show the end clock plus a day offset, and an end date if you entered a start date.',
  },
  {
    question: 'Are lunch breaks included in shift duration?',
    answer:
      'Only if you model them that way. Unpaid lunch usually extends elapsed time beyond paid hours.',
  },
  {
    question: 'How do I calculate paid and unpaid breaks?',
    answer:
      'Tag each break. Unpaid minutes extend finish (paid-hours mode) or reduce paid work (elapsed mode).',
  },
  {
    question: 'How do I calculate a rotating work schedule?',
    answer:
      'Use the weekday planner for each day you work; leave rest days disabled. This is a planner, not a union roster system.',
  },
  {
    question: 'Are break requirements the same everywhere?',
    answer:
      'No. Meal and rest rules vary by jurisdiction. Use official labor guidance for compliance—not this calculator alone.',
  },
];
