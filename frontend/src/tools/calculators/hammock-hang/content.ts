import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HAMMOCK_HANG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Hammock Hang Calculator?' },
  { id: 'how-hang', label: 'How to Hang a Hammock' },
  { id: 'angle', label: 'What Is a Hammock Hang Angle?' },
  { id: 'thirty', label: 'Why Is a 30-Degree Hang Angle Commonly Recommended?' },
  { id: 'spacing', label: 'How Far Apart Should Hammock Anchors Be?' },
  { id: 'strap-height', label: 'How High Should Hammock Straps Be?' },
  { id: 'suspension-len', label: 'How to Calculate Hammock Suspension Length' },
  { id: 'anchor-height', label: 'How to Calculate Hammock Anchor Height' },
  { id: 'tension', label: 'How to Calculate Hammock Tension' },
  { id: 'sag', label: 'What Is Hammock Sag?' },
  { id: 'ridgeline', label: 'What Is a Hammock Ridgeline?' },
  { id: 'measure', label: 'How to Measure Hammock Length' },
  { id: 'sit-height', label: 'How to Determine Sitting Height' },
  { id: 'trees', label: 'Hammock Setup Between Two Trees' },
  { id: 'posts', label: 'Hammock Setup Between Posts' },
  { id: 'units', label: 'Metric vs. Imperial Hammock Measurements' },
  { id: 'safety', label: 'Hammock Installation Safety' },
  { id: 'mistakes', label: 'Common Hammock Hanging Mistakes' },
  { id: 'tips', label: 'Tips for a Comfortable Hammock Setup' },
  { id: 'how-to', label: 'How to Use the Hammock Hang Calculator' },
  { id: 'hh-faq', label: 'Frequently Asked Questions' },
];

export const HAMMOCK_HANG_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the ideal hammock hanging angle?',
    answer:
      'Many campers start near 30° from horizontal for comfort, but ideal angle depends on hammock, ridgeline, and preference—not a universal law.',
  },
  {
    question: 'How far apart should two trees be for a hammock?',
    answer:
      'Farther than your ridgeline length so suspension can reach at a workable angle. Typical backyard spreads are often in the mid-teens of feet for ~10 ft hammocks—measure your gear.',
  },
  {
    question: 'How high should hammock straps be?',
    answer:
      'High enough that after sag and suspension drop, your sit height clears the ground with margin. This calculator estimates that height under a simplified model.',
  },
  {
    question: 'What is the 30-degree hammock rule?',
    answer:
      'A popular rule of thumb for suspension angle from horizontal. Useful as a starting point, not a certified safety standard.',
  },
  {
    question: 'How do I calculate hammock hanging height?',
    answer:
      'Estimate sit height + fabric sag below the ridgeline + vertical drop from the hang angle: H ≈ sit + sag + horizontal·tan(θ).',
  },
  {
    question: 'How do I calculate hammock suspension length?',
    answer:
      'For each side: L = horizontal_distance / cos(θ), where horizontal_distance = (anchor_spacing − ridgeline) / 2.',
  },
  {
    question: 'How much weight can a hammock hold?',
    answer:
      'Follow the manufacturer rating for hammock, straps, and hardware. This tool estimates line tension, not product capacity.',
  },
  {
    question: 'Does hammock angle affect tension?',
    answer:
      'Yes in the static model: shallower angles increase T = W/(2·sin θ).',
  },
  {
    question: 'Why is a flat hammock suspension risky?',
    answer:
      'Near-zero angles drive theoretical tension very high and may overload straps or anchors. Avoid “banjo-string” hangs.',
  },
  {
    question: 'How much sag should a hammock have?',
    answer:
      'Enough for a diagonal lie and comfort. This model estimates geometric sag from hammock vs ridgeline lengths.',
  },
  {
    question: 'What is a hammock ridgeline?',
    answer:
      'A fixed-length line between hammock ends that sets the gathered length and helps consistency between hangs.',
  },
  {
    question: 'How long should a hammock ridgeline be?',
    answer:
      'Often around 80–85% of fabric length for many gathered-end hammocks—check your maker’s guidance.',
  },
  {
    question: 'Can I hang a hammock between posts?',
    answer:
      'Yes if posts and hardware are adequately strong and installed for the load. Strength is outside this calculator’s scope.',
  },
  {
    question: 'How do I calculate hammock anchor spacing?',
    answer:
      'Choose spacing greater than ridgeline length, then solve for the angle and strap reach you want—or enter spacing here to see results.',
  },
  {
    question: 'What is a comfortable hammock sitting height?',
    answer:
      'Often roughly knee-to-mid-thigh height so you can sit and stand safely—personal and site-dependent.',
  },
  {
    question: 'How do I measure hammock length?',
    answer:
      'Usually gathered end to gathered end along the fabric (or maker’s listed length). Use the same convention consistently.',
  },
  {
    question: 'Can a hammock be hung too tightly?',
    answer:
      'Yes—excess tension stresses gear and can feel unstable. Prefer a moderate angle and proper sag.',
  },
  {
    question: 'What happens if hammock anchors are uneven?',
    answer:
      'Loads and angles become asymmetric. This version assumes equal anchors; uneven hangs need a different analysis.',
  },
  {
    question: 'How do I hang a hammock without damaging trees?',
    answer:
      'Use wide tree straps, avoid rope that girdles bark, and pick healthy trees of suitable diameter.',
  },
  {
    question: 'Is a hammock hang calculator accurate?',
    answer:
      'It is as accurate as its assumptions. Treat outputs as planning estimates, then verify on site.',
  },
  {
    question: 'Can I use metric measurements?',
    answer: 'Yes—switch units on each field; quantities are converted, not reinterpreted.',
  },
  {
    question: 'What affects hammock suspension tension?',
    answer:
      'Occupant weight, hang angle, dynamics (sitting hard, bouncing), and how load shares between sides.',
  },
  {
    question: 'Does body weight change anchor height?',
    answer:
      'Weight mainly affects tension and stretch. Anchor height here is driven by sit height, sag geometry, and angle.',
  },
  {
    question: 'How do I calculate hammock clearance from the ground?',
    answer:
      'Set your preferred sit height (lowest point). Ensure the site is clear for swing and for getting in/out.',
  },
  {
    question: 'Can I use this calculator for camping hammocks?',
    answer:
      'Yes for approximate camping or backyard setups using the symmetrical model and your measured lengths.',
  },
];
