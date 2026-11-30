import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STANDING_DESK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Calculator?' },
  { id: 'how-works', label: 'How Does It Work?' },
  { id: 'calc-height', label: 'How to Calculate Standing Desk Height' },
  { id: 'measure-elbow', label: 'How to Measure Standing Elbow Height' },
  { id: 'formula', label: 'Standing Desk Height Formula' },
  { id: 'by-height', label: 'Height by Body Stature' },
  { id: 'adjust', label: 'How to Adjust Your Standing Desk' },
  { id: 'correct', label: 'What Is the Correct Height?' },
  { id: 'inches', label: 'Height in Inches' },
  { id: 'cm', label: 'Height in Centimeters' },
  { id: 'monitor', label: 'How to Position Your Monitor' },
  { id: 'keyboard', label: 'How to Position Your Keyboard' },
  { id: 'mouse', label: 'How to Position Your Mouse' },
  { id: 'sit-vs-stand', label: 'Sitting vs Standing Desk Height' },
  { id: 'workstation', label: 'Ergonomic Workstation Setup' },
  { id: 'posture', label: 'Recommended Standing Posture' },
  { id: 'how-long', label: 'How Long Should You Stand?' },
  { id: 'sit-or-stand', label: 'Sitting vs Standing Desk' },
  { id: 'benefits', label: 'Benefits and Limitations' },
  { id: 'calories', label: 'Calories Burned While Standing' },
  { id: 'calc-cal', label: 'How to Calculate Standing Calories' },
  { id: 'cal-compare', label: 'Standing vs Sitting Calories' },
  { id: 'alternate', label: 'Alternate Sitting and Standing' },
  { id: 'mistakes', label: 'Common Setup Mistakes' },
  { id: 'examples', label: 'Standing Desk Height Examples' },
  { id: 'tips', label: 'Adjustable Standing Desk Tips' },
  { id: 'sdh-faq', label: 'Frequently Asked Questions' },
];

export const STANDING_DESK_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the ideal standing desk height?',
    answer:
      'Usually near standing elbow height with relaxed shoulders and neutral wrists. Start with a measurement or estimate, then fine-tune.',
  },
  {
    question: 'How do I calculate my standing desk height?',
    answer:
      'Prefer measured standing elbow height. Otherwise this tool estimates elbow ≈ stature × 0.63, then adds your personal offset.',
  },
  {
    question: 'How tall should my standing desk be?',
    answer:
      'Tall enough that elbows bend ~90° with shoulders relaxed while typing. Exact cm/in vary by person.',
  },
  {
    question: 'What standing desk height is suitable for a 5\'5" person?',
    answer:
      'About 165 cm stature → ~104 cm starting estimate at ratio 0.63. Measure elbows to confirm.',
  },
  {
    question: 'What standing desk height is suitable for a 5\'8" person?',
    answer:
      'About 173 cm → ~109 cm starting estimate at 0.63. Adjust for comfort.',
  },
  {
    question: 'What standing desk height is suitable for a 5\'10" person?',
    answer:
      'About 178 cm → ~112 cm starting estimate at 0.63.',
  },
  {
    question: 'What standing desk height is suitable for a 6-foot person?',
    answer:
      'About 183 cm → ~115 cm starting estimate at 0.63.',
  },
  {
    question: 'Should my desk be at elbow height?',
    answer:
      'Keyboard/mouse near elbow height is a common starting rule—then adjust for wrist comfort.',
  },
  {
    question: 'Should I measure my height with shoes on?',
    answer:
      'Measure the way you usually work. If barefoot, add sole height once—do not double-count shoes.',
  },
  {
    question: 'How do I measure standing elbow height?',
    answer:
      'Stand naturally, arms relaxed at sides then bend elbows ~90°, measure floor to underside of elbow/forearm where the desk surface would meet.',
  },
  {
    question: 'How should my wrists be positioned while standing?',
    answer: 'Aim for a roughly straight, neutral wrist—not bent up or down.',
  },
  {
    question: 'How should my monitor be positioned?',
    answer:
      'About an arm’s length away with the top near or slightly below eye level so you look slightly down.',
  },
  {
    question: 'Can a standing desk be too high?',
    answer:
      'Yes—raised shoulders and shrugged posture usually mean it is too high.',
  },
  {
    question: 'Can a standing desk be too low?',
    answer:
      'Yes—hunched shoulders or bent wrists often mean it is too low.',
  },
  {
    question: 'How do I calculate sitting desk height?',
    answer:
      'Seat height from floor + seated elbow height above the seat (+ small personal offset).',
  },
  {
    question: 'What is the difference between sitting and standing desk height?',
    answer:
      'They use different postures and measurements; do not reuse the standing stature ratio for sitting.',
  },
  {
    question: 'Should I use an adjustable desk?',
    answer:
      'Sit-stand desks make alternating easier. Fixed desks need peripherals or risers matched to one posture.',
  },
  {
    question: 'How long should I stand at my desk?',
    answer:
      'There is no single medical quota. Many people start with short standing blocks and increase as comfortable.',
  },
  {
    question: 'Should I stand all day?',
    answer:
      'Usually no. Prolonged static standing can be fatiguing—alternate and move.',
  },
  {
    question: 'Is alternating sitting and standing useful?',
    answer:
      'Often helpful for comfort and movement variety; customize intervals to your body.',
  },
  {
    question: 'Does standing burn more calories than sitting?',
    answer:
      'Typically a little more at the same body weight and time, but totals are modest; do not equate standing with exercise.',
  },
  {
    question: 'How many calories do I burn standing for one hour?',
    answer:
      'Using 1.5 MET: ≈ 1.5 × weight(kg) kcal/hour (illustrative).',
  },
  {
    question: 'How many calories do I burn standing for three hours?',
    answer:
      'Example: 1.5 × 70 × 3 = 315 kcal total standing expenditure (not all “extra”).',
  },
  {
    question: 'How accurate is a standing calorie calculator?',
    answer:
      'MET estimates are population averages. Individual metabolism and fidgeting differ.',
  },
  {
    question: 'Does standing improve posture?',
    answer:
      'It can encourage movement, but poor standing setups still cause strain. Setup and breaks matter.',
  },
  {
    question: 'How can I reduce discomfort when using a standing desk?',
    answer:
      'Shift weight, use a mat, wear supportive shoes, and return to sitting when needed.',
  },
  {
    question: 'Do I need an anti-fatigue mat?',
    answer:
      'Many people find mats more comfortable for longer standing blocks; optional, not required.',
  },
  {
    question: 'Is standing better than sitting for office work?',
    answer:
      'Neither is universally superior. Movement and a good setup usually beat static extremes.',
  },
  {
    question: 'How can I adjust my desk for different shoes?',
    answer:
      'Recheck elbow height when sole thickness changes significantly, or add/remove the shoe offset once.',
  },
  {
    question: 'What are common ergonomic workstation mistakes?',
    answer:
      'Desk too high/low, monitor too far/high, standing all day, and ignoring wrist/shoulder discomfort.',
  },
];
