import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIME_CARD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Time Card Calculator?' },
  { id: 'how-works', label: 'How Does a Time Card Calculator Work?' },
  { id: 'hours-worked', label: 'How to Calculate Hours Worked' },
  { id: 'daily', label: 'How to Calculate Daily Working Hours' },
  { id: 'weekly', label: 'How to Calculate Weekly Working Hours' },
  { id: 'breaks', label: 'How to Subtract Lunch Breaks' },
  { id: 'hm', label: 'How to Calculate Hours and Minutes' },
  { id: 'decimal', label: 'How to Convert Time to Decimal Hours' },
  { id: 'decimal-vs', label: 'Decimal Hours vs. Hours and Minutes' },
  { id: 'overnight', label: 'How to Calculate Overnight Shifts' },
  { id: 'overtime', label: 'How to Calculate Overtime' },
  { id: 'weekly-ot', label: 'Weekly Overtime Calculation' },
  { id: 'daily-ot', label: 'Daily Overtime Calculation' },
  { id: 'gross-pay', label: 'How to Calculate Gross Pay' },
  { id: 'hourly', label: 'How to Calculate Hourly Earnings' },
  { id: 'fill-out', label: 'How to Fill Out a Time Card' },
  { id: 'track', label: 'How to Track Employee Hours' },
  { id: 'examples', label: 'Weekly Timesheet Examples' },
  { id: 'biweekly', label: 'Biweekly Timesheet Calculation' },
  { id: 'mistakes', label: 'Common Time Card Mistakes' },
  { id: 'paid-unpaid', label: 'Paid vs. Unpaid Breaks' },
  { id: 'rounding', label: 'Time Card Rounding' },
  { id: 'payroll-ex', label: 'Payroll Calculation Examples' },
  { id: 'employees', label: 'Time Card Calculator for Employees' },
  { id: 'employers', label: 'Time Card Calculator for Employers' },
  { id: 'tc-faq', label: 'Time Card Calculator FAQs' },
];

export const TIME_CARD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a time card calculator?',
    answer:
      'A tool that turns daily clock-in and clock-out times into worked hours, subtracts unpaid breaks, totals a week (or biweekly period), and can estimate regular and overtime pay.',
  },
  {
    question: 'How do I calculate my work hours?',
    answer:
      'Convert start and end times to minutes from midnight, subtract start from end (add 24 hours if the shift crosses midnight), subtract unpaid break minutes, then convert remaining minutes back to hours.',
  },
  {
    question: 'How do I calculate time between two clock times?',
    answer:
      'Work in minutes. Example: 08:30 → 510 minutes, 17:15 → 1035 minutes; difference = 525 minutes = 8 hours 45 minutes.',
  },
  {
    question: 'How do I calculate hours worked per day?',
    answer:
      'Daily paid minutes = gross shift minutes − unpaid break minutes. Sum multiple shifts only when they do not overlap.',
  },
  {
    question: 'How do I calculate weekly working hours?',
    answer:
      'Add paid minutes for every enabled workday, then display hours and minutes or decimal hours from that total.',
  },
  {
    question: 'How do I subtract lunch breaks?',
    answer:
      'Enter the unpaid lunch length in minutes. Only unpaid breaks reduce paid hours; paid breaks stay in the paid total.',
  },
  {
    question: 'How do I calculate a 30-minute break?',
    answer:
      'If gross time is 8 hours (480 minutes) and the unpaid break is 30 minutes, paid time is 450 minutes = 7 hours 30 minutes = 7.50 decimal hours.',
  },
  {
    question: 'How do I calculate an overnight shift?',
    answer:
      'When end time is earlier than start time (or you mark Ends next day), add 24 hours before subtracting. Example: 22:00–06:00 = 8 hours before break.',
  },
  {
    question: 'How do I convert hours and minutes into decimals?',
    answer:
      'Decimal hours = total minutes ÷ 60. Round for display (this calculator uses two decimal places) but keep integer minutes for payroll math when possible.',
  },
  {
    question: 'What is 7 hours and 30 minutes in decimal format?',
    answer: '7.50 decimal hours (450 ÷ 60).',
  },
  {
    question: 'What is 8 hours and 45 minutes in decimal format?',
    answer: '8.75 decimal hours (525 ÷ 60).',
  },
  {
    question: 'What does 7.5 hours mean?',
    answer:
      '7.5 decimal hours means 7 hours and 30 minutes—not “7:50” on a clock face.',
  },
  {
    question: 'How do I calculate payroll hours?',
    answer:
      'Use paid (net) hours after unpaid breaks. Split into regular and overtime using your policy thresholds before multiplying by rates.',
  },
  {
    question: 'How do I calculate overtime?',
    answer:
      'Hours above a weekly and/or daily threshold are overtime. This tool lets you choose weekly, daily, or combined rules and avoids double-counting when both apply.',
  },
  {
    question: 'What is time-and-a-half?',
    answer:
      'An overtime multiplier of 1.5× the regular hourly rate. Example: $20 × 1.5 = $30 per overtime hour.',
  },
  {
    question: 'How do I calculate double-time?',
    answer:
      'Apply a second multiplier (often 2.0) to hours beyond a higher threshold you configure. Rules vary widely by contract and jurisdiction.',
  },
  {
    question: 'How many hours are in a standard workweek?',
    answer:
      'Many payroll setups use 40 hours as a weekly overtime threshold. That is a common default here—not a universal legal rule.',
  },
  {
    question: 'How do I calculate biweekly hours?',
    answer:
      'Sum two workweeks. This calculator can repeat one week twice and still apply overtime per week before combining pay.',
  },
  {
    question: 'Can I calculate weekend shifts?',
    answer:
      'Yes—enable working weekends or turn Saturday/Sunday on individually without discarding saved times.',
  },
  {
    question: 'Can I enter different breaks each day?',
    answer:
      'Yes. Choose “Varies throughout the week” and set unpaid break minutes on each day (or shift).',
  },
  {
    question: 'How do I calculate gross earnings?',
    answer:
      'Gross pay ≈ (regular hours × rate) + (overtime hours × rate × OT multiplier) + optional double-time. Taxes and deductions are not applied here.',
  },
  {
    question: 'How do I calculate wages from hours worked?',
    answer:
      'Enter an hourly rate in Pay & overtime details. Totals update from the timesheet’s paid minutes.',
  },
  {
    question: 'How do I track multiple shifts?',
    answer:
      'Open Advanced: multiple shifts, add intervals for the same day, and keep them non-overlapping so hours are not double-counted.',
  },
  {
    question: 'How do I calculate time cards manually?',
    answer:
      'List each day, convert times to minutes, subtract unpaid breaks, sum the week, then apply overtime and rates. The calculator automates those steps.',
  },
  {
    question: 'How does time card rounding work?',
    answer:
      'Some employers round punches to 5-, 6-, or 15-minute increments. This tool uses exact HH:MM entries without automatic punch rounding.',
  },
  {
    question: 'Are lunch breaks paid?',
    answer:
      'It depends on policy and local rules. Enter only unpaid breaks in the break field so paid rest time is not deducted.',
  },
  {
    question: 'What is the difference between gross and net working time?',
    answer:
      'Gross is clock-out minus clock-in. Net (paid) working time subtracts unpaid breaks from gross.',
  },
  {
    question: 'Can I use this calculator for employee timesheets?',
    answer:
      'Yes as an estimating and checking aid. Official payroll still needs your employer’s system, policies, and applicable law.',
  },
  {
    question: 'How do I calculate a workweek that crosses midnight?',
    answer:
      'Treat each overnight shift with Ends next day (or an end earlier than start). Totals stay on the day the shift starts unless your policy says otherwise.',
  },
  {
    question: 'How accurate is a time card calculator?',
    answer:
      'Accuracy matches your inputs and chosen OT rules. Minute-based math avoids decimal-hour drift; legal overtime entitlement still requires jurisdiction-specific review.',
  },
];
