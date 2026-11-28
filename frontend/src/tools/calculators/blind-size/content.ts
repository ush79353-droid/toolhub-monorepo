import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BLIND_SIZE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Blind Size Calculator' },
  { id: 'what', label: 'What Is a Blind Size Calculator?' },
  { id: 'what-blind', label: 'What Is a Window Blind?' },
  { id: 'types', label: 'Types of Window Blinds' },
  { id: 'mount', label: 'Inside Mount vs. Outside Mount' },
  { id: 'how-measure', label: 'How to Measure Windows for Blinds' },
  { id: 'measure-w', label: 'Measuring Window Width' },
  { id: 'measure-h', label: 'Measuring Window Height' },
  { id: 'multi', label: 'Why Multiple Measurements Matter' },
  { id: 'inside-calc', label: 'How to Calculate Inside-Mount Blind Size' },
  { id: 'outside-calc', label: 'How to Calculate Outside-Mount Blind Size' },
  { id: 'deduction', label: 'Blind Width Deduction Explained' },
  { id: 'mfr', label: 'Understanding Manufacturer Deductions' },
  { id: 'formulas', label: 'Blind Size Calculation Formulas' },
  { id: 'standard', label: 'Standard Blind Sizes' },
  { id: 'custom', label: 'Custom Blind Sizes' },
  { id: 'roller', label: 'How to Measure Roller Blinds' },
  { id: 'venetian', label: 'How to Measure Venetian Blinds' },
  { id: 'vertical', label: 'How to Measure Vertical Blinds' },
  { id: 'roman', label: 'How to Measure Roman Blinds' },
  { id: 'recess', label: 'Window Recess Depth' },
  { id: 'clearance', label: 'Minimum Mounting Clearance' },
  { id: 'gaps', label: 'Light Gaps and Blind Coverage' },
  { id: 'uneven', label: 'How to Measure Uneven Windows' },
  { id: 'square', label: 'How to Check Window Squareness' },
  { id: 'bay', label: 'Measuring for Bay Windows' },
  { id: 'bath', label: 'Measuring for Bathroom Blinds' },
  { id: 'kitchen', label: 'Measuring for Kitchen Blinds' },
  { id: 'blackout', label: 'Measuring for Bedroom Blackout Blinds' },
  { id: 'ready', label: 'Ready-Made vs. Custom Blinds' },
  { id: 'mistakes', label: 'Common Window Measurement Mistakes' },
  { id: 'prep', label: 'Blind Installation Preparation' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'blind-faq', label: 'Frequently Asked Questions' },
];

export const BLIND_SIZE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I measure a window for blinds?',
    answer:
      'For inside mounts, measure width at top, middle, and bottom and height at left, center, and right. Use the smallest width and (commonly) the largest height, then follow the manufacturer’s ordering sheet.',
  },
  {
    question: 'Should blinds be wider than the window?',
    answer:
      'Outside-mounted blinds usually are—overlaps on each side improve coverage. Inside-mounted blinds sit within the recess and are typically ordered from the measured opening, not wider than it.',
  },
  {
    question: 'How much smaller should inside-mount blinds be?',
    answer:
      'There is no universal deduction. Many manufacturers subtract clearance themselves when you order the measured recess width. Never apply a blanket 1/8–1/2 in cut without product instructions.',
  },
  {
    question: 'Who makes the inside-mount deduction?',
    answer:
      'Often the manufacturer. This calculator defaults to ordering the measured width and only applies a manual deduction when you explicitly choose that mode with a documented value.',
  },
  {
    question: 'How do I calculate blind width?',
    answer:
      'Inside: Wmin = min(top, middle, bottom). Outside: Wblind = opening + left overlap + right overlap.',
  },
  {
    question: 'How do I calculate blind height?',
    answer:
      'Inside: many systems use Hmax = max(left, center, right)—confirm for your product. Outside: Hblind = opening + top overlap + bottom overlap.',
  },
  {
    question: 'Should I use the smallest window width?',
    answer:
      'Yes for typical inside-mount width planning, so the blind can clear the narrowest part of the recess.',
  },
  {
    question: 'Should I use the longest window height?',
    answer:
      'Often yes for inside mounts so the blind reaches the sill at the tallest edge, but some products specify otherwise—check the brand guide.',
  },
  {
    question: 'What is an inside mount?',
    answer:
      'Blinds installed inside the window recess (reveal), flush or set back within the frame.',
  },
  {
    question: 'What is an outside mount?',
    answer:
      'Blinds mounted on the wall or trim around the opening, usually overlapping the window for coverage.',
  },
  {
    question: 'Can I install blinds outside the window recess?',
    answer:
      'Yes—outside mount is common when recess depth is insufficient or you want more light blocking.',
  },
  {
    question: 'How much overlap should outside-mounted blinds have?',
    answer:
      'Overlaps are preferences (often about 1–3 in per side). Adjust for trim, handles, and privacy needs—there is no single mandatory value.',
  },
  {
    question: 'What size blinds do I need for a 36-inch window?',
    answer:
      'For outside mount with 1.5 in overlaps each side: 36 + 1.5 + 1.5 = 39 in width. Height depends on opening height plus top/bottom overlaps.',
  },
  {
    question: 'How do I measure a window that is not square?',
    answer:
      'Take three widths and three heights, note ΔW and ΔH, and optionally compare diagonals. Follow manufacturer tolerances for out-of-square openings.',
  },
  {
    question: 'Do I need to measure the window in three places?',
    answer:
      'It is strongly recommended. Openings are often out of square; a single mid-point measurement can miss the narrowest width.',
  },
  {
    question: 'How deep does a window recess need to be?',
    answer:
      'It depends on the product’s bracket and headrail. Enter the manufacturer’s required depth—this calculator will not invent a minimum.',
  },
  {
    question: 'Can roller blinds be installed inside the recess?',
    answer:
      'Often yes if depth and side clearances meet the product spec. Confirm fabric width vs headrail and light-gap expectations.',
  },
  {
    question: 'Are ready-made blind sizes exact?',
    answer:
      'Nominal ready-made sizes can vary by brand and may allow limited trimming. Treat catalog sizes as approximate until verified.',
  },
  {
    question: 'Can blinds be trimmed to size?',
    answer:
      'Some can; many cannot without voiding warranties or damaging mechanisms. Never assume a blind is trimmable.',
  },
  {
    question: 'How much light gap is normal for roller blinds?',
    answer:
      'Small side gaps are common on inside mounts. Exact gaps depend on tube, brackets, and fabric width—see the product documentation.',
  },
  {
    question: 'How should I measure for blackout blinds?',
    answer:
      'Outside mounts with generous overlaps often reduce side light. For inside mounts, review cassette/side-channel options from the manufacturer.',
  },
  {
    question: 'What is the difference between blind width and fabric width?',
    answer:
      'Ordering/headrail width can be wider than the fabric on some roller systems. Always read which dimension the order form expects.',
  },
  {
    question: 'What is the difference between window width and ordering width?',
    answer:
      'Window width is what you measure. Ordering width is what you enter on the order form—sometimes identical to the measure, sometimes after a documented deduction.',
  },
  {
    question: 'How do I measure for Venetian blinds?',
    answer:
      'Use the same three-point width/height method; confirm slat stack height and recess depth for the chosen slat width.',
  },
  {
    question: 'How do I measure for vertical blinds?',
    answer:
      'Measure carefully for headrail length and drop; track systems may need extra clearance at the ends—follow the brand worksheet.',
  },
  {
    question: 'How do I convert blind measurements from inches to centimeters?',
    answer:
      'Multiply inches by 2.54. Example: 36 in = 91.44 cm = 914.4 mm.',
  },
  {
    question: 'What if my window is wider at the top than the bottom?',
    answer:
      'Use the smallest width for inside-mount planning and note the variation. Large ΔW may need specialty fitting advice.',
  },
  {
    question: 'Should I round blind measurements up or down?',
    answer:
      'For inside mounts, avoid rounding width up in a way that makes the blind too wide. Follow the manufacturer’s increment and rounding rules.',
  },
  {
    question: 'How do I measure for blinds without removing existing curtains?',
    answer:
      'Measure the recess or opening behind/around the existing treatment carefully; note that hung curtains can obstruct accurate tape placement.',
  },
  {
    question: 'Can one calculator work for every blind manufacturer?',
    answer:
      'No. This tool applies shared measurement logic and configurable deductions, but each brand’s worksheet remains authoritative.',
  },
];
