import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TABLECLOTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Tablecloth Size Calculator' },
  { id: 'what', label: 'What Is a Tablecloth Size Calculator?' },
  { id: 'measure-table', label: 'How to Measure a Table for a Tablecloth' },
  { id: 'drop', label: 'Understanding Tablecloth Drop' },
  { id: 'rect-formula', label: 'Rectangular Tablecloth Size Formula' },
  { id: 'square-formula', label: 'Square Tablecloth Size Formula' },
  { id: 'round-formula', label: 'Round Tablecloth Size Formula' },
  { id: 'oval-formula', label: 'Oval Tablecloth Size Formula' },
  { id: 'calc-drop', label: 'How to Calculate Tablecloth Drop' },
  { id: 'casual-formal', label: 'Casual vs. Formal Tablecloth Drop' },
  { id: 'measure-round', label: 'How to Measure a Round Table' },
  { id: 'measure-oval', label: 'How to Measure an Oval Table' },
  { id: 'measure-rect', label: 'How to Measure a Rectangular Table' },
  { id: 'overhang', label: 'How Much Tablecloth Overhang Should I Use?' },
  { id: 'floor-length', label: 'Floor-Length Tablecloth Calculation' },
  { id: 'choose', label: 'How to Choose the Right Tablecloth Size' },
  { id: 'dining', label: 'Tablecloth Sizes for Dining Tables' },
  { id: 'wedding', label: 'Tablecloth Sizes for Wedding Tables' },
  { id: 'banquet', label: 'Tablecloth Sizes for Banquet Tables' },
  { id: 'coffee', label: 'Tablecloth Sizes for Coffee Tables' },
  { id: 'chart', label: 'Standard Tablecloth Size Chart' },
  { id: 'drop-examples', label: 'Tablecloth Drop Examples' },
  { id: 'fabric', label: 'Tablecloth Fabric Requirements' },
  { id: 'fabric-width', label: 'Fabric Width Considerations' },
  { id: 'hem', label: 'Hem Allowance Calculation' },
  { id: 'mistakes', label: 'Common Tablecloth Measurement Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'tablecloth-faq', label: 'Frequently Asked Questions' },
];

export const TABLECLOTH_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate tablecloth size?',
    answer:
      'Add twice the desired drop to each table dimension: L_c = L_t + 2D and W_c = W_t + 2D (or diameter + 2D for round tables).',
  },
  {
    question: 'What size tablecloth do I need?',
    answer:
      'Measure your table’s length and width (or diameter), choose a drop, then use L_c = L_t + 2D. This calculator returns the finished size.',
  },
  {
    question: 'How much overhang should a tablecloth have?',
    answer:
      'Casual settings often use about 6–8 inches (15–20 cm) per side; formal dinners often use about 10–12 inches (25–30 cm). Preference and fabric matter.',
  },
  {
    question: 'What is a standard tablecloth drop?',
    answer:
      'There is no single standard. Omega’s “standard” preset uses 8 inches (20.3 cm) as a mid-range dining overhang example.',
  },
  {
    question: 'What is a formal tablecloth drop?',
    answer:
      'Formal drops are usually longer — around 12 inches (30.5 cm) per side in this tool’s formal preset, or floor-length for some events.',
  },
  {
    question: 'How do I measure a rectangular table?',
    answer:
      'Measure the longest top length and the shortest top width across the flat surface, excluding leaves that will not be used.',
  },
  {
    question: 'How do I measure a round table?',
    answer:
      'Measure the diameter across the center. Use D_c = D_t + 2D for the cloth diameter.',
  },
  {
    question: 'How do I measure a square table?',
    answer:
      'Measure one side of the top. Finished cloth side = table side + 2 × drop.',
  },
  {
    question: 'How do I measure an oval table?',
    answer:
      'Measure major-axis length and minor-axis width. This tool adds 2D to both (bounding approximation — drop is not perfectly uniform around an ellipse).',
  },
  {
    question: 'What size tablecloth fits a 6-foot table?',
    answer:
      'A 6 ft (183 cm) long rectangular table with a 20 cm drop needs about 223 × (width + 40) cm. Enter your exact width in the calculator.',
  },
  {
    question: 'What size tablecloth fits an 8-foot table?',
    answer:
      'An 8 ft (244 cm) banquet table with a 20 cm drop needs about 284 cm length plus width + 40 cm. Confirm width before buying.',
  },
  {
    question: 'What tablecloth size fits a 60-inch round table?',
    answer:
      'With a 25 cm (≈10 in) drop: D_c = 152.4 + 50 ≈ 202 cm diameter. With an 8 in (20.3 cm) drop: about 193 cm diameter.',
  },
  {
    question: 'What tablecloth fits a 72-inch round table?',
    answer:
      '72 in ≈ 183 cm diameter. With a 12 in (30.5 cm) formal drop: D_c ≈ 244 cm diameter.',
  },
  {
    question: 'What size tablecloth fits a 48-inch round table?',
    answer:
      '48 in ≈ 122 cm. With a 20 cm drop: D_c = 162 cm diameter; with a 30.5 cm formal drop: about 183 cm.',
  },
  {
    question: 'Can a round tablecloth be used on a square table?',
    answer:
      'Yes if the cloth diameter covers the square’s diagonal plus overhang preference. Corners of the table may show differently than with a square cloth.',
  },
  {
    question: 'Can a rectangular tablecloth be used on an oval table?',
    answer:
      'Often yes — many oval tables use rectangular cloths sized to major × minor + 2D. Expect uneven overhang near the curved ends.',
  },
  {
    question: 'How do I calculate floor-length tablecloth size?',
    answer:
      'Drop D = table height − floor clearance, then apply L_c = L_t + 2D (or diameter + 2D). Clearance must not exceed height.',
  },
  {
    question: 'How long should tablecloth drop be?',
    answer:
      'Match the occasion: short for casual, longer for formal, floor-length only when you want fabric to the floor and trip risk is acceptable.',
  },
  {
    question: 'What is the difference between casual and formal drop?',
    answer:
      'Casual drops are shorter (more lap clearance). Formal drops hang lower for a dressed look. This tool uses 6 in short and 12 in formal as examples.',
  },
  {
    question: 'How do I calculate fabric yardage?',
    answer:
      'First get finished size, add hem on each edge for cut size, then see if cut width fits the bolt. If it fits (or rotates), bolt length ≈ cut length ÷ (1 − shrink%). Otherwise seams are needed and yardage is not estimated here.',
  },
  {
    question: 'How much fabric do I need for a tablecloth?',
    answer:
      'Enable fabric planning: enter hem and fabric width. If the cut piece fits the bolt, the tool reports approximate length along the bolt including optional shrinkage.',
  },
  {
    question: 'How do I calculate hem allowance?',
    answer:
      'Cut dimension = finished + 2 × hem per edge. Example: 220 × 130 cm finished with 2 cm hem → 224 × 134 cm cut.',
  },
  {
    question: 'Should tablecloths touch the floor?',
    answer:
      'Only for floor-length styles. Everyday dining usually leaves space above the floor for chairs and walking.',
  },
  {
    question: 'What size tablecloth should I use for weddings?',
    answer:
      'Wedding tables often use longer formal or floor-length drops. Measure each table shape and height; round banquet tables commonly use round cloths sized with D_c = D_t + 2D.',
  },
  {
    question: 'What if my tablecloth is too large?',
    answer:
      'Excess drop can look formal or puddle on the floor. Hem, fold for casual use, or choose a smaller cloth next time.',
  },
  {
    question: 'What if my tablecloth is too small?',
    answer:
      'Short drop looks skimpy and may not protect edges. Size up so overhang meets your preferred drop on all sides.',
  },
  {
    question: 'How do I convert inches to centimeters?',
    answer:
      '1 inch = 25.4 mm = 2.54 cm. This calculator converts mm/cm/m/in/ft without cumulative drift when you switch units.',
  },
  {
    question: 'How do I calculate a round tablecloth’s area?',
    answer:
      'A = π × (D_c / 2)² using the finished cloth diameter.',
  },
  {
    question: 'How do I calculate an oval tablecloth’s area?',
    answer:
      'Using finished major and minor axes: A = π × L_c × W_c / 4 (ellipse of the bounding axes).',
  },
  {
    question: 'How do I measure a table with rounded corners?',
    answer:
      'Still measure overall length and width of the top. Rounded corners slightly change overhang near corners but the L+2D / W+2D method remains the usual retail sizing approach.',
  },
];
