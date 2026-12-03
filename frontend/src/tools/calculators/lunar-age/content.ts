import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-means', label: 'What does lunar age mean?' },
  { id: 'how-to-use', label: 'Lunar age calculator' },
  { id: 'basis', label: 'The basis of how to calculate lunar age' },
  { id: 'what-is-mine', label: 'What is my lunar age?' },
  { id: 'chinese-lunar', label: 'What is my Chinese lunar age?' },
  { id: 'lunar-age-faq', label: 'FAQs' },
];

export const LA_FAQS: readonly FAQItem[] = [
  {
    question: "I'm 28, how old am I in the Chinese calendar?",
    answer:
      'Under the simplified convention: 29 if Chinese New Year has already occurred this Gregorian year, or 30 if it has not. For a precise traditional age, use date of birth so Chinese New Year boundaries are applied.',
  },
  {
    question: 'What is my Hijri lunar age?',
    answer:
      'Enter your Gregorian date of birth (and as-of date). The calculator converts both dates with the Umm al-Qura Hijri calendar and reports completed Hijri years.',
  },
  {
    question: 'What is the lunar age of my mother?',
    answer:
      'You need her current Gregorian age (Chinese simplified mode) or her date of birth (Chinese birth-date or Hijri mode). The calculator cannot infer a relative’s age without that input.',
  },
  {
    question: 'How can I determine my lunar age?',
    answer:
      'Select Chinese or Hijri, enter current age or date of birth as prompted, set the Chinese New Year checkbox when using simplified Chinese mode, then read the result.',
  },
  {
    question: 'Is lunar age the same as Chinese age?',
    answer:
      'Not always. Traditional Chinese age is one lunar-calendar convention. “Lunar age” can also mean Hijri age or other systems—this tool keeps Chinese and Hijri separate.',
  },
  {
    question: 'Why is my lunar age different from my Gregorian age?',
    answer:
      'Year lengths, New Year boundaries, and counting rules differ. Chinese traditional age often runs one or two years ahead of completed Gregorian years; Hijri years are shorter on average.',
  },
  {
    question: 'Does Chinese lunar age change on Chinese New Year?',
    answer:
      'Yes under the traditional convention—age increases at Chinese New Year, not on the Gregorian birthday.',
  },
  {
    question: 'Is Hijri age different from normal age?',
    answer:
      'Yes. A Hijri year is about 354–355 days, so completed Hijri years can diverge from Gregorian completed years.',
  },
  {
    question: 'What does the Chinese New Year checkbox do?',
    answer:
      'Only in simplified Chinese current-age mode: checked → age+1; unchecked → age+2. It is ignored for Hijri and for Chinese birth-date mode.',
  },
  {
    question: 'Current age 24, New Year occurred — Chinese age?',
    answer: '25 (simplified convention).',
  },
  {
    question: 'Current age 24, New Year not occurred — Chinese age?',
    answer: '26 (simplified convention).',
  },
  {
    question: 'Which Hijri calendar is used?',
    answer:
      'Umm al-Qura via the browser/ICU Intl calendar (`islamic-umalqura`). Local moon-sighting may differ.',
  },
  {
    question: 'Which Chinese calendar data is used?',
    answer:
      'ICU Chinese calendar through Intl (`en-u-ca-chinese`), using relatedYear for traditional age.',
  },
  {
    question: 'Supported date range?',
    answer: 'Gregorian years 1900–2100 for conversion modes.',
  },
  {
    question: 'Can I use Hijri with only my Western age?',
    answer:
      'No—Hijri age here requires a date of birth so month/day boundaries can be applied.',
  },
  {
    question: 'Is this legal age in China or for Islamic courts?',
    answer:
      'No. Results are educational. Use the age system required by the relevant authority.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'See Korean Age Calculator, Age Calculator, Chronological Age, and Birthday Calculator.',
  },
  {
    question: 'What is 虚岁?',
    answer:
      'A traditional East Asian nominal age style counting 1 at birth and increasing at the lunar New Year—similar in spirit to this tool’s Chinese traditional mode.',
  },
  {
    question: 'What is 周岁?',
    answer:
      'Completed Gregorian-style years (international age). This tool’s “Gregorian age” lines refer to that idea.',
  },
  {
    question: 'Does Reload reset the calendar choice?',
    answer:
      'Reload restores Chinese calendar, current-age mode, today’s date, and a CNY checkbox defaulted from today.',
  },
  {
    question: 'Does Clear keep my calendar selection?',
    answer:
      'Clear wipes entered values but keeps the selected calendar and Chinese input mode.',
  },
  {
    question: 'Are leap lunar months handled?',
    answer:
      'ICU Chinese conversion includes leap months in month numbering as provided by the calendar data; age uses relatedYear boundaries.',
  },
  {
    question: 'Why disclose Umm al-Qura?',
    answer:
      'Islamic dates can differ by convention. Naming Umm al-Qura avoids implying universal moon-sighting agreement.',
  },
  {
    question: 'Can birth date be in the future?',
    answer: 'No—future birth dates are rejected.',
  },
  {
    question: 'Decimal ages allowed?',
    answer: 'No—current age must be a whole number.',
  },
  {
    question: 'Negative ages allowed?',
    answer: 'No.',
  },
  {
    question: 'Do I need to select a calendar?',
    answer:
      'Yes—Chinese or Hijri. Only one system is active at a time.',
  },
  {
    question: 'Is Korean age the same as Chinese lunar age?',
    answer:
      'No. Korean traditional age (세) uses Gregorian calendar New Year. Use the Korean Age Calculator for that system.',
  },
  {
    question: 'Example Hijri conversion?',
    answer:
      '1 Jan 2000 Gregorian converts near 24 Ramadan 1420 AH on Umm al-Qura (exact day depends on the table).',
  },
  {
    question: 'Share Result contents?',
    answer:
      'Calendar, method, numeric age, secondary lines, explanation, and page URL—not unnecessary personal data beyond what you entered.',
  },
  {
    question: 'Why separate Chinese and Hijri engines?',
    answer:
      'They use different year lengths and New Year definitions; mixing formulas would produce incorrect ages.',
  },
  {
    question: 'Does Chinese birth-date mode use the +1/+2 shortcut?',
    answer:
      'No. Birth-date mode uses relatedYear differences so New Year boundaries are taken from the calendar, not the checkbox.',
  },
];
