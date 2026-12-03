import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Toilet Paper Calculator?' },
  { id: 'how-much', label: 'How Much Toilet Paper Do I Need?' },
  { id: 'how-calc', label: 'How Consumption Is Calculated' },
  { id: 'one-person', label: 'How Many Rolls Does One Person Use?' },
  { id: 'family', label: 'How Much Does a Family Need?' },
  { id: 'roll-life', label: 'How Long Does One Roll Last?' },
  { id: 'sheets', label: 'How Many Sheets Are in a Roll?' },
  { id: 'packs', label: 'How Many Rolls Are in a Pack?' },
  { id: 'supplies', label: 'How to Calculate Supplies' },
  { id: 'duration', label: 'How to Calculate Stock Duration' },
  { id: '7-days', label: 'Needs for 7 Days' },
  { id: '14-days', label: 'Needs for 14 Days' },
  { id: '30-days', label: 'Needs for 30 Days' },
  { id: '90-days', label: 'Needs for 90 Days' },
  { id: 'family-four', label: 'Family of Four Usage' },
  { id: 'large-families', label: 'Large Families' },
  { id: 'offices', label: 'Offices' },
  { id: 'schools', label: 'Schools' },
  { id: 'events', label: 'Events' },
  { id: 'camping', label: 'Camping' },
  { id: 'emergency', label: 'Emergency Preparedness' },
  { id: 'cost', label: 'How to Calculate Cost' },
  { id: 'compare', label: 'How to Compare Prices' },
  { id: 'per-roll', label: 'Price Per Roll vs Per Sheet' },
  { id: 'roll-size', label: 'Why Roll Size Matters' },
  { id: 'ply', label: 'Ply and Sheet Count' },
  { id: 'waste', label: 'Waste Reduction' },
  { id: 'recycled', label: 'Recycled Toilet Paper' },
  { id: 'environment', label: 'Production and Environment' },
  { id: 'overbuy', label: 'How to Avoid Overbuying' },
  { id: 'planning', label: 'Planning Household Supplies' },
  { id: 'mistakes', label: 'Common Estimation Mistakes' },
  { id: 'tp-faq', label: 'Frequently Asked Questions' },
];

export const TP_FAQS: readonly FAQItem[] = [
  {
    question: 'How much toilet paper does one person need?',
    answer:
      'This calculator’s average preset is about 2 reference (200-sheet) rolls per person per 30 days—roughly 13.3 sheets/day. Treat it as a planning estimate and adjust with Custom.',
  },
  {
    question: 'How many toilet paper rolls does a person use per month?',
    answer:
      'Illustrative presets: low 1, average 2, high 4 reference rolls per person per 30-day month. Your actual sheets-per-roll product size changes how many physical rolls that equals.',
  },
  {
    question: 'How much toilet paper does a family of four need?',
    answer:
      'Multiply people × sheets per person per day × days, then divide by sheets per roll and round packs up. Example: average preset for 4 people over 30 days is about 1,600 sheets.',
  },
  {
    question: 'How many rolls do I need for 14 days?',
    answer:
      'Use rolls-needed mode with your household size and days set to 14. With 4 people at ~20 sheets/day and 200-sheet rolls, that is 1,120 sheets → 6 rolls.',
  },
  {
    question: 'How many rolls do I need for 30 days?',
    answer:
      'Same formula with D=30. Four people at 20 sheets/day and 200 sheets/roll need 2,400 sheets → 12 rolls before pack rounding.',
  },
  {
    question: 'How much toilet paper should I buy for a week?',
    answer:
      'Set days to 7 (or use weekly sheet totals from results). Round up to whole packs if you buy multipacks.',
  },
  {
    question: 'How long will 12 rolls of toilet paper last?',
    answer:
      'Supply-duration mode: available sheets ÷ household sheets/day. Example: 12×200÷(4×20)=30 days.',
  },
  {
    question: 'How long will 24 rolls of toilet paper last?',
    answer:
      'Twice the sheets of 12 rolls at the same usage—about 60 days in the 4×20 sheets/day example with 200-sheet rolls.',
  },
  {
    question: 'How long does one roll last?',
    answer:
      'Sheets per roll ÷ household daily sheets. One 200-sheet roll for four people at 80 sheets/day lasts 2.5 days.',
  },
  {
    question: 'How many sheets are in a toilet paper roll?',
    answer:
      'Products vary widely (often roughly 150–500+). Enter your label count; the calculator does not assume one universal size beyond the 200-sheet reference used only for presets.',
  },
  {
    question: 'How many packs do I need for one month?',
    answer:
      'Compute rolls for ~30 days, then ceil(rolls ÷ rolls per pack). Leftover sheets after buying whole packs are shown in results.',
  },
  {
    question: 'How many rolls does a household use per week?',
    answer:
      'Weekly sheets ÷ sheets per roll. Results also show weekly sheet totals for quick planning.',
  },
  {
    question: 'How much toilet paper do I need for 100 people?',
    answer:
      'Enter 100 as people (offices/events). Scale carefully—shared restrooms and guest patterns may differ from home presets.',
  },
  {
    question: 'How much toilet paper does an office need?',
    answer:
      'Treat occupants as people and use custom sheets/day based on building experience, or start from a preset and refine. Duration mode helps size closet stock.',
  },
  {
    question: 'How do I calculate toilet paper consumption?',
    answer:
      'Normalize to sheets: people × sheets/person/day × days. Convert to rolls with sheets per roll; convert to packs with rolls per pack, rounding purchases up.',
  },
  {
    question: 'How do I calculate the cost per roll?',
    answer:
      'Price per pack ÷ rolls per pack. Enable optional cost fields to see per-roll and per-100-sheet metrics.',
  },
  {
    question: 'How do I calculate the price per sheet?',
    answer:
      'Price per pack ÷ (rolls per pack × sheets per roll). The UI shows price per 100 sheets for easier comparison.',
  },
  {
    question: 'Is buying larger toilet paper packs cheaper?',
    answer:
      'Not always. Compare price per 100 sheets (and sheet size if known). Bigger packs can still cost more per sheet.',
  },
  {
    question: 'What affects toilet paper consumption?',
    answer:
      'Household size, guests, habits, product softness/ply, and whether other products substitute. Presets cannot capture every lifestyle.',
  },
  {
    question: 'What is the difference between single-ply and double-ply?',
    answer:
      'Ply is layers per sheet. Thicker products may use fewer sheets per visit, but this calculator does not auto-convert ply into sheet rates—adjust Custom usage instead.',
  },
  {
    question: 'What is the average number of sheets per roll?',
    answer:
      'There is no single average across brands. This tool uses 200 sheets only as a reference to define roll/month presets.',
  },
  {
    question: 'How much toilet paper should I keep in reserve?',
    answer:
      'Optional safety stock (% ) adds a buffer before pack rounding. Common planning buffers are 10–30%; pick what fits storage and budget.',
  },
  {
    question: 'How can I reduce toilet paper waste?',
    answer:
      'Match purchases to measured use, avoid panic bulk beyond storage, and prefer products you finish before quality declines.',
  },
  {
    question: 'Does recycled toilet paper reduce environmental impact?',
    answer:
      'Recycled fiber can reduce virgin pulp demand, but impacts depend on process and logistics. Use optional factors only with sources you trust.',
  },
  {
    question: 'How is toilet paper manufactured?',
    answer:
      'Typically pulp (virgin and/or recycled) is formed into tissue, dried, embossed, and wound. Environmental claims should cite manufacturer or LCA data.',
  },
  {
    question: 'How can I estimate my supply duration?',
    answer:
      'Switch to supply-duration mode, enter full/partial rolls and packs without double-counting, then divide available sheets by daily household use.',
  },
  {
    question: 'How can I compare toilet paper brands?',
    answer:
      'Use the optional A/B comparison: sheets per roll, rolls per pack, and pack price → price per 100 sheets and packs needed for your sheet demand.',
  },
  {
    question: 'How much toilet paper should I store for emergencies?',
    answer:
      'Decide a day target (e.g., 14–90), run rolls-needed with a safety stock %, and store within space/humidity limits. Avoid treating presets as survival doctrine.',
  },
  {
    question: 'What is the best way to calculate monthly usage?',
    answer:
      'Track sheets or rolls for a few weeks, convert to sheets/person/day, then use Custom. Fixed 30-day months keep math consistent.',
  },
  {
    question: 'Can I calculate toilet paper consumption for an event?',
    answer:
      'Yes—set people to expected guests and days (or fractions via shorter day counts). Prefer Custom usage when bathroom intensity differs from home life.',
  },
];
