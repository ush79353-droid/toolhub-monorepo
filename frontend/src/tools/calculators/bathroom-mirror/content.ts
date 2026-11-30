import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BATHROOM_MIRROR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Bathroom Mirror Size Calculator' },
  { id: 'what', label: 'What Is a Bathroom Mirror Size Calculator?' },
  { id: 'why', label: 'Why Bathroom Mirror Size Matters' },
  { id: 'choose', label: 'How to Choose the Right Bathroom Mirror' },
  { id: 'how-wide', label: 'How Wide Should a Bathroom Mirror Be?' },
  { id: 'wider', label: 'Should a Mirror Be Wider Than the Vanity?' },
  { id: 'how-tall', label: 'How High Should a Bathroom Mirror Be?' },
  { id: 'above', label: 'How High Above the Vanity Should a Mirror Hang?' },
  { id: 'from-floor', label: 'Bathroom Mirror Height from the Floor' },
  { id: 'single', label: 'Bathroom Mirror Size for a Single Vanity' },
  { id: 'double', label: 'Bathroom Mirror Size for a Double Vanity' },
  { id: 'round-rect', label: 'Round vs. Rectangular Bathroom Mirrors' },
  { id: 'measure-w', label: 'How to Measure Bathroom Vanity Width' },
  { id: 'measure-c', label: 'How to Measure Bathroom Ceiling Height' },
  { id: 'calc-w', label: 'How to Calculate Mirror Width' },
  { id: 'calc-h', label: 'How to Calculate Mirror Height' },
  { id: 'calc-d', label: 'How to Calculate Circular Mirror Diameter' },
  { id: 'calc-gap', label: 'How to Calculate Double-Mirror Spacing' },
  { id: 'proportions', label: 'Bathroom Mirror Proportions' },
  { id: 'clearance', label: 'Mirror Clearance Above a Vanity' },
  { id: 'placement', label: 'Bathroom Mirror Placement' },
  { id: 'small', label: 'Choosing Mirror Size for Small Bathrooms' },
  { id: 'large', label: 'Choosing Mirrors for Large Bathrooms' },
  { id: 'frame', label: 'Frameless vs. Framed Mirrors' },
  { id: 'lighting', label: 'Mirror Placement with Vanity Lighting' },
  { id: 'fixtures', label: 'Mirror Placement Near Wall Fixtures' },
  { id: 'mistakes', label: 'Common Bathroom Mirror Sizing Mistakes' },
  { id: 'install', label: 'Installation Considerations' },
  { id: 'before-buy', label: 'Measuring Before Purchasing a Mirror' },
  { id: 'example', label: 'Bathroom Mirror Size Calculation Example' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'bm-faq', label: 'Frequently Asked Questions' },
];

export const BATHROOM_MIRROR_FAQS: readonly FAQItem[] = [
  {
    question: 'What size mirror should I buy for a 24-inch vanity?',
    answer:
      'With 2-inch side margins, a starting width guideline is about 20 inches (24 − 4). Height depends on ceiling, gap above the vanity, and preferred proportions.',
  },
  {
    question: 'What size mirror should I buy for a 30-inch vanity?',
    answer:
      'A common guideline is about 26 inches wide with 2-inch margins each side. Confirm vertical fit with your ceiling height and faucet clearance.',
  },
  {
    question: 'What size mirror should I buy for a 36-inch vanity?',
    answer:
      'Default example: 36 − 2×2 = 32 inches wide. With a 1.2 height-to-width preference and typical 96-inch ceilings, height may be about 38.4 inches if space allows.',
  },
  {
    question: 'What size mirror should I buy for a 48-inch vanity?',
    answer:
      'Single mirror ≈ 44 inches wide with 2-inch margins, or use double mode to split into two mirrors with a center gap.',
  },
  {
    question: 'What size mirror should I buy for a 60-inch vanity?',
    answer:
      'Single ≈ 56 inches wide with 2-inch margins, or two mirrors sharing width after outer margins and the gap between them.',
  },
  {
    question: 'What size mirror should I buy for a 72-inch vanity?',
    answer:
      'Often better as a double layout. Each width ≈ (72 − 2M − gap)/2. Enter your margins and gap in advanced settings.',
  },
  {
    question: 'How wide should a bathroom mirror be?',
    answer:
      'A frequent guideline is vanity width minus about 2–4 inches total (1–2 inches per side). Adjust margins to taste and wall constraints.',
  },
  {
    question: 'Should a bathroom mirror be wider than the sink?',
    answer:
      'Mirrors are usually sized to the vanity cabinet width, not only the basin. Centering over the sink is a separate placement choice.',
  },
  {
    question: 'Should a mirror be narrower than the vanity?',
    answer:
      'Many designs leave small side margins so the mirror looks balanced and leaves wall space for sconces. Wider-than-vanity mirrors are a style choice, not required.',
  },
  {
    question: 'How tall should a bathroom mirror be?',
    answer:
      'This tool suggests preferred height = aspect × width, capped by available height between the vanity gap and desired ceiling clearance.',
  },
  {
    question: 'How high should I hang a bathroom mirror?',
    answer:
      'Bottom height = vanity height + gap above vanity. Defaults use a 6-inch illustrative gap—raise it for tall faucets or backsplashes.',
  },
  {
    question: 'How far above the vanity should a mirror start?',
    answer:
      'Often several inches above the backsplash/faucet. Enter your gap in advanced settings; the calculator uses Bm = Hv + G.',
  },
  {
    question: 'How much space should be between the mirror and ceiling?',
    answer:
      'Enter a desired clearance (default 8 inches illustrative). Actual clearance is ceiling height minus mirror top.',
  },
  {
    question: 'How big should a round mirror be?',
    answer:
      'Diameter = min(vanity width − 2×margin, available vertical height). Height often limits large circles on short walls.',
  },
  {
    question: 'Is a round mirror better than a rectangular mirror?',
    answer:
      'Neither is universally better—round softens a room; rectangular covers more vertical reflection. Choose based on style and space.',
  },
  {
    question: 'How do I size a mirror for a double vanity?',
    answer:
      'Use double mode: each width = (vanity − 2×outer margin − gap between mirrors)/2, then apply height or diameter rules.',
  },
  {
    question: 'Should a double vanity have one or two mirrors?',
    answer:
      'Both work. Two mirrors define each sink; one wide mirror simplifies mounting. This calculator supports both single and double modes.',
  },
  {
    question: 'How much space should be between two bathroom mirrors?',
    answer:
      'Default illustrative gap is 4 inches. Increase for sconces between mirrors; decrease for a tighter look—ensure each mirror stays positive width.',
  },
  {
    question: 'How do I calculate mirror mounting height?',
    answer:
      'Bottom = vanity height + gap. Top = bottom + mirror height (or diameter). Center = bottom + half the mirror extent.',
  },
  {
    question: 'How do I choose a mirror for a small bathroom?',
    answer:
      'Keep margins modest, watch ceiling clearance, and consider a taller aspect only if Hmax allows. Avoid oversizing that crowds lighting.',
  },
  {
    question: 'Can a bathroom mirror touch the backsplash?',
    answer:
      'Some installs do; others leave a gap for cleaning and faucet clearance. Set gap above vanity to match your preference and fixtures.',
  },
  {
    question: 'What is a standard bathroom mirror size?',
    answer:
      'There is no single standard. Common retail sizes align to popular vanity widths; always measure your vanity, faucet, and ceiling.',
  },
  {
    question: 'Does ceiling height affect mirror size?',
    answer:
      'Yes. Available height = ceiling − bottom − desired clearance. Short ceilings reduce maximum height or diameter.',
  },
  {
    question: 'How do I measure bathroom vanity width?',
    answer:
      'Measure the cabinet (or counter) left-to-right outer edge. Use that as vanity width in the calculator.',
  },
  {
    question: 'Should a mirror be centered over the sink or vanity?',
    answer:
      'Single vanities often center on the cabinet; double vanities often center each mirror on a sink. Optional sink-center fractions document your plan.',
  },
  {
    question: 'How do I choose a mirror with vanity lights?',
    answer:
      'Leave side margins or a center gap for sconces. Reduce mirror width or increase the double-mirror gap accordingly.',
  },
  {
    question: 'What is the best mirror shape for a narrow vanity?',
    answer:
      'A round or taller rectangle can look proportional. Keep diameter/width within vanity − 2×margin and available height.',
  },
  {
    question: 'How do I calculate a circular mirror\'s diameter?',
    answer:
      'D = min(Wv − 2M, Hmax). The limiting factor is shown in the warnings when height caps the circle.',
  },
  {
    question: 'Can I install a mirror above a tall faucet?',
    answer:
      'Yes—increase the gap above vanity so the mirror clears the faucet and any backsplash.',
  },
  {
    question: 'What should I check before installing a bathroom mirror?',
    answer:
      'Confirm studs or proper anchors, electrical clearances for lights/outlets, faucet height, and that the finished size matches your measured layout.',
  },
];
