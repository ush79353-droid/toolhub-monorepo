import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DESK_HEIGHT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Desk Height Calculator?' },
  { id: 'how-calc', label: 'How to Calculate Desk Height' },
  { id: 'sitting', label: 'Recommended Desk Height for Sitting' },
  { id: 'standing', label: 'Recommended Desk Height for Standing' },
  { id: 'elbow', label: 'How to Measure Your Elbow Height' },
  { id: 'chair', label: 'How to Determine Correct Chair Height' },
  { id: 'monitor', label: 'Monitor Height and Eye Position' },
  { id: 'keyboard', label: 'Correct Keyboard and Mouse Position' },
  { id: 'sit-vs-stand', label: 'Sitting vs Standing Desk Ergonomics' },
  { id: 'setup', label: 'How to Set Up an Ergonomic Workstation' },
  { id: 'standard', label: 'Standard vs Adjustable Desk Height' },
  { id: 'tall', label: 'Desk Height for Tall People' },
  { id: 'short', label: 'Desk Height for Shorter People' },
  { id: 'footrest', label: 'Desk Height and Footrests' },
  { id: 'kids', label: 'Desk Height for Children and Teenagers' },
  { id: 'choose', label: 'How to Choose a Height-Adjustable Desk' },
  { id: 'chart', label: 'Desk Height Conversion Chart' },
  { id: 'mistakes', label: 'Common Desk Setup Mistakes' },
  { id: 'standing-limits', label: 'Benefits and Limitations of Standing Desks' },
  { id: 'checklist', label: 'Practical Workstation Adjustment Checklist' },
  { id: 'dh-faq', label: 'Frequently Asked Questions' },
];

export const DESK_HEIGHT_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the correct desk height for my height?',
    answer:
      'There is no single correct height. This tool offers starting ranges from stature ratios or your measured elbow height; comfort and neutral posture decide the final setting.',
  },
  {
    question: 'How do I calculate desk height?',
    answer:
      'Prefer desk ≈ elbow height above floor − keyboard thickness. Without a measurement, we estimate elbow height as about 0.42× stature (sitting) or 0.63× stature (standing).',
  },
  {
    question: 'What is a standard desk height?',
    answer:
      'Many fixed office desks are roughly 72–76 cm (about 28–30 in). That suits some people and is too high or low for others—hence adjustable desks.',
  },
  {
    question: 'How high should my desk be when sitting?',
    answer:
      'Near seated elbow height so shoulders stay relaxed and wrists remain close to neutral. Use the sitting mode estimate, then fine-tune.',
  },
  {
    question: 'How high should my standing desk be?',
    answer:
      'Near standing elbow height for the keyboard surface. Fine-tune so shoulders stay relaxed.',
  },
  {
    question: 'What desk height should I use at 5 feet 5 inches?',
    answer:
      'About 165 cm stature. Sitting desk midpoints often land near the low-to-mid 60s cm with a thin keyboard; standing near ~100 cm—verify with elbow measurement.',
  },
  {
    question: 'What desk height should I use at 5 feet 10 inches?',
    answer:
      'About 178 cm. Sitting estimates often fall near ~73 cm desk mid (with ~2 cm keyboard); standing near ~110 cm—measure elbows when possible.',
  },
  {
    question: 'What desk height should I use at 6 feet?',
    answer:
      'About 183 cm. Sitting desk midpoints commonly approach the mid-70s cm; standing near ~115 cm with the default model—still adjust for comfort.',
  },
  {
    question: 'How do I determine my chair height?',
    answer:
      'Feet supported, thighs comfortable. Use lower-leg (popliteal) height if measured, or the ~0.25× stature starting range, then adjust for shoes and cushion compression.',
  },
  {
    question: 'Should my elbows be above or below my desk?',
    answer:
      'Aim for elbows roughly level with the keyboard surface—slightly above or below can still feel fine if shoulders and wrists stay comfortable.',
  },
  {
    question: 'What is the ideal keyboard height?',
    answer:
      'Generally at or near relaxed elbow height. Keyboard thickness is subtracted from elbow height when estimating the supporting desk surface.',
  },
  {
    question: 'What is the correct monitor height?',
    answer:
      'Often the top of the visible area near eye level or slightly below. Bifocals, multi-monitor layouts, and visual needs may require different placements.',
  },
  {
    question: 'How far should I sit from my monitor?',
    answer:
      'A common starting point is about an arm’s length, adjusted so text is readable without leaning or squinting.',
  },
  {
    question: 'Should I use a footrest?',
    answer:
      'Yes if your feet do not rest comfortably on the floor after setting chair and desk heights—especially with taller desks.',
  },
  {
    question: 'Is a standing desk better than a sitting desk?',
    answer:
      'Neither is universally better. Alternating positions and avoiding long static postures often matters more than standing all day.',
  },
  {
    question: 'Can an adjustable desk accommodate different users?',
    answer:
      'Often yes if its min/max span covers each user’s sitting and standing elbow-based heights. Use the desk-fit checker with your estimates.',
  },
  {
    question: 'How do I measure my standing elbow height?',
    answer:
      'Stand relaxed, arms at sides then bent ~90° as if typing; measure from floor to underside of elbow/forearm resting height.',
  },
  {
    question: 'Can children use this desk height calculator?',
    answer:
      'Yes within the supported stature range, but supervise setups and prefer measured elbow/seat heights over adult ratio heuristics.',
  },
  {
    question: 'How often should I change working positions?',
    answer:
      'Change posture periodically—many people prefer short standing bouts mixed with sitting rather than hours locked in one pose.',
  },
  {
    question: 'Why does a height-based recommendation differ from my actual comfortable desk height?',
    answer:
      'Body proportions, footwear, chair design, keyboard style, and personal comfort vary. Ratios are averages; measured elbows and live adjustment win.',
  },
];
