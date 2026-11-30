import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BED_SIZE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Bed Size Calculator' },
  { id: 'what', label: 'What Is a Bed Size Calculator?' },
  { id: 'choose', label: 'How to Choose the Right Bed Size' },
  { id: 'guide', label: 'Bed Size Guide' },
  { id: 'frame', label: 'Mattress Size vs. Bed Frame Size' },
  { id: 'standard', label: 'Standard Bed Dimensions' },
  { id: 'na', label: 'North American Bed Sizes' },
  { id: 'uk', label: 'UK Bed Sizes' },
  { id: 'eu', label: 'European Bed Sizes' },
  { id: 'au', label: 'Australian Bed Sizes' },
  { id: 'single', label: 'Single Bed Dimensions' },
  { id: 'twin', label: 'Twin Bed Dimensions' },
  { id: 'twin-xl', label: 'Twin XL Dimensions' },
  { id: 'full', label: 'Full vs. Double Bed' },
  { id: 'queen', label: 'Queen Bed Dimensions' },
  { id: 'king', label: 'King Bed Dimensions' },
  { id: 'cal-king', label: 'California King Dimensions' },
  { id: 'super-king', label: 'Super King Bed Dimensions' },
  { id: 'min-length', label: 'How to Calculate Minimum Bed Length' },
  { id: 'tall', label: 'Bed Sizes for Tall People' },
  { id: 'couples', label: 'Best Bed Sizes for Couples' },
  { id: 'width-pp', label: 'Bed Width Per Sleeper' },
  { id: 'measure-room', label: 'How to Measure Your Bedroom' },
  { id: 'frame-measure', label: 'Bed Frame Measurements' },
  { id: 'compare', label: 'Mattress Size Comparison' },
  { id: 'king-queen', label: 'King vs. Queen Mattress' },
  { id: 'queen-full', label: 'Queen vs. Full Mattress' },
  { id: 'us-uk', label: 'US vs. UK Bed Sizes' },
  { id: 'us-eu', label: 'US vs. European Mattress Sizes' },
  { id: 'small-room', label: 'Choosing a Mattress for a Small Room' },
  { id: 'mistakes', label: 'Common Bed Sizing Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'bed-faq', label: 'Frequently Asked Questions' },
];

export const BED_SIZE_FAQS: readonly FAQItem[] = [
  {
    question: 'What bed size do I need for my height?',
    answer:
      'Add preferred legroom to your height (Lmin = H + C). Then pick a regional mattress whose length is at least Lmin. Width and room fit still matter.',
  },
  {
    question: 'How do I calculate the right bed length?',
    answer:
      'Use the taller sleeper’s height plus a comfort clearance (often about 10–20 cm). Match any standard size with length ≥ that minimum.',
  },
  {
    question: 'How much longer than my height should a bed be?',
    answer:
      'There is no universal rule. Many people target roughly 10–20 cm beyond standing height; some prefer more or less.',
  },
  {
    question: 'What bed size is suitable for a 6-foot person?',
    answer:
      'Six feet is about 183 cm. With 15 cm legroom, Lmin ≈ 198 cm, so US Twin XL / Queen / King lengths (80 in ≈ 203 cm) often qualify; Twin/Full at 75 in often do not.',
  },
  {
    question: 'What bed size should a 6-foot-4-inch person choose?',
    answer:
      'About 193 cm tall. With 20 cm clearance, Lmin ≈ 213 cm. An 80-inch mattress (~203 cm) is shorter than that; a California King (84 in) or a long European size may fit better.',
  },
  {
    question: 'What is the standard single bed size?',
    answer:
      'It depends on the region: UK Single is commonly 90 × 190 cm; Australian Single about 92 × 188 cm; US Twin about 38 × 75 in.',
  },
  {
    question: 'What is the difference between Twin and Twin XL?',
    answer:
      'Both are about 38 in wide. Twin is typically 75 in long; Twin XL is 80 in long—often preferred by taller sleepers.',
  },
  {
    question: 'What is the size of a Full bed?',
    answer:
      'A US Full/Double is commonly about 54 × 75 in (≈ 137 × 191 cm). Full XL is a specialty 54 × 80 in size.',
  },
  {
    question: 'What is the size of a Queen bed?',
    answer:
      'A US Queen is typically 60 × 80 in (152.4 × 203.2 cm). Australian Queen is about 153 × 203 cm.',
  },
  {
    question: 'What is the size of a King bed?',
    answer:
      'A US King is typically 76 × 80 in (193.04 × 203.2 cm). UK King is 150 × 200 cm—different naming and dimensions.',
  },
  {
    question: 'What is the size of a California King bed?',
    answer:
      'About 72 × 84 in (182.88 × 213.36 cm): narrower than a US King but longer.',
  },
  {
    question: 'Is a Queen bed big enough for two people?',
    answer:
      'Many couples use a Queen. Width per sleeper is about 76 cm on a US Queen—comfortable for some, tight for others who prefer more personal space.',
  },
  {
    question: 'Is a Double bed suitable for a couple?',
    answer:
      'A Double/Full can work for two people but offers less individual width than a Queen or King. Suitability is personal preference, not a hard rule.',
  },
  {
    question: 'What bed size is best for tall couples?',
    answer:
      'Prioritize length first (use the taller height + legroom), then width. California King, long European sizes, or King/Super King variants are common options.',
  },
  {
    question: 'How much mattress width does each sleeper get?',
    answer:
      'Divide mattress width by the number of sleepers (Wperson = Wmattress / N). This is a comparison metric, not guaranteed usable sleeping area.',
  },
  {
    question: 'What is the difference between Queen and King?',
    answer:
      'On US charts, both are usually 80 in long; King is wider (76 vs 60 in), adding about 1280 in² of surface area.',
  },
  {
    question: 'Is a King bed wider than a California King?',
    answer:
      'Yes in the US: King ≈ 76 in wide × 80 in long; California King ≈ 72 in wide × 84 in long.',
  },
  {
    question: 'What are standard European bed sizes?',
    answer:
      'Continental sizes are often sold by centimeters (for example 90×200, 140×200, 160×200, 180×200). Naming varies by country; use dimensions.',
  },
  {
    question: 'What is a UK King size mattress?',
    answer:
      'A UK King is commonly 150 × 200 cm—not the same as a US King.',
  },
  {
    question: 'Are US and UK mattress sizes the same?',
    answer:
      'No. Names overlap (King, Double) but dimensions differ. Always compare centimeters or inches, not labels alone.',
  },
  {
    question: 'What are Australian bed sizes?',
    answer:
      'Common nominal sizes include Single, Long Single, King Single, Double, Queen, King, and Super King—with lengths often 188 or 203 cm.',
  },
  {
    question: 'How do I measure my mattress?',
    answer:
      'Measure the mattress surface width and length (not the frame). Measure at the top surface and note brand-specific tolerances.',
  },
  {
    question: 'Are mattress dimensions the same as bed frame dimensions?',
    answer:
      'No. Frames, headboards, and rails add outer width and length. Plan clearance using mattress size plus frame extras.',
  },
  {
    question: 'How much room should I leave around my bed?',
    answer:
      'Many planners aim for roughly 60 cm walkways where possible, but room layout, doors, and furniture may force trade-offs.',
  },
  {
    question: 'Can a King mattress fit in a small bedroom?',
    answer:
      'Only if the room rectangle fits the mattress + frame after clearances. Use the optional room-fit section; obstacles are not modeled automatically.',
  },
  {
    question: 'How do I compare mattress sizes?',
    answer:
      'Compare width, length, and area (A = W × L). Overlay footprints or use the calculator’s comparison fields for ΔW, ΔL, and ΔA.',
  },
  {
    question: 'How many centimeters is a Queen bed?',
    answer:
      'A US Queen is about 152.4 cm wide and 203.2 cm long.',
  },
  {
    question: 'How many inches is a European 160 × 200 cm bed?',
    answer:
      'About 63.0 × 78.7 inches (divide cm by 2.54).',
  },
  {
    question: 'What if no standard bed fits my height?',
    answer:
      'Choose a longer specialty size (for example California King or 210/220 cm European lengths) or a custom mattress.',
  },
  {
    question: 'Can I use a different regional mattress size?',
    answer:
      'Yes if bedding and frames are available for that size in your market. Confirm sheet, protector, and frame compatibility.',
  },
];
