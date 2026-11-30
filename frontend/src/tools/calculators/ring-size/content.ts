import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RING_SIZE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Ring Size Converter' },
  { id: 'what', label: 'What Is a Ring Size Converter?' },
  { id: 'how', label: 'How Does a Ring Size Converter Work?' },
  { id: 'measure', label: 'How to Measure Your Ring Size' },
  { id: 'mm', label: 'How to Measure Ring Size in Millimeters' },
  { id: 'dia', label: 'How to Measure Ring Diameter' },
  { id: 'circ', label: 'How to Measure Ring Circumference' },
  { id: 'vs', label: 'Ring Diameter vs. Ring Circumference' },
  { id: 'formula', label: 'Ring Size Conversion Formula' },
  { id: 'd2c', label: 'How to Convert Diameter to Circumference' },
  { id: 'c2d', label: 'How to Convert Circumference to Diameter' },
  { id: 'intl', label: 'International Ring Size Conversion Chart' },
  { id: 'us', label: 'US Ring Size Chart' },
  { id: 'uk', label: 'UK Ring Size Chart' },
  { id: 'eu', label: 'European Ring Size Chart' },
  { id: 'fr', label: 'French Ring Size Chart' },
  { id: 'de', label: 'German Ring Size Chart' },
  { id: 'jp', label: 'Japanese Ring Size Chart' },
  { id: 'ch', label: 'Swiss Ring Size Chart' },
  { id: 'us-uk', label: 'US to UK Ring Size Conversion' },
  { id: 'us-eu', label: 'US to European Ring Size Conversion' },
  { id: 'uk-us', label: 'UK to US Ring Size Conversion' },
  { id: 'jp-us', label: 'Japanese to US Ring Size Conversion' },
  { id: 'home', label: 'How to Measure Ring Size at Home' },
  { id: 'owned', label: 'How to Measure a Ring You Already Own' },
  { id: 'string', label: 'Ring Size Measurement Using a String' },
  { id: 'tape', label: 'Ring Size Measurement Using Measuring Tape' },
  { id: 'fit', label: 'How Tight Should a Ring Fit?' },
  { id: 'between', label: "What to Do If You're Between Ring Sizes" },
  { id: 'countries', label: 'Do Ring Sizes Differ Between Countries?' },
  { id: 'gender', label: "Are Men's and Women's Ring Sizes Different?" },
  { id: 'width', label: 'Does Ring Width Affect Fit?' },
  { id: 'engagement', label: 'How to Choose an Engagement Ring Size' },
  { id: 'wedding', label: 'How to Choose a Wedding Ring Size' },
  { id: 'mistakes', label: 'Common Ring Sizing Mistakes' },
  { id: 'tips', label: 'Tips for Accurate Ring Measurements' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ring-size-faq', label: 'Frequently Asked Questions' },
];

export const RING_SIZE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert my ring size?',
    answer:
      'Enter inside diameter or circumference, or pick a known regional size — equivalents come from the Omega ISO-style chart.',
  },
  {
    question: 'How do I measure ring size at home?',
    answer:
      'Measure a well-fitting ring’s inside diameter, or wrap a soft tape/string around the finger and convert to circumference.',
  },
  {
    question: 'What is my ring size in millimeters?',
    answer:
      'Use inside diameter or circumference in mm; the chart maps those to US/UK/EU and other labels.',
  },
  {
    question: 'How do I calculate ring diameter?',
    answer: 'D = C / π when you know inside circumference.',
  },
  {
    question: 'How do I calculate ring circumference?',
    answer: 'C = π × D for a circular inside opening.',
  },
  {
    question: 'How do I convert US ring sizes to UK sizes?',
    answer:
      'Use the chart: e.g. US 7 maps to UK N½ on this Omega table (retailers may differ).',
  },
  {
    question: 'How do I convert US ring sizes to European sizes?',
    answer:
      'EU/ISO here is nominal inner circumference in mm — US 7 ≈ circ of 17.35 mm diameter (~54–55).',
  },
  {
    question: 'What is US size 7 in UK sizing?',
    answer: 'On this chart: UK N½.',
  },
  {
    question: 'What is US size 8 in European sizing?',
    answer:
      'US 8 uses Ø ≈ 18.19 mm; EU label is the rounded circumference (≈57).',
  },
  {
    question: 'What is a 54 ring size?',
    answer:
      'Often an EU/ISO circumference label (~54 mm). Match it in European/ISO mode.',
  },
  {
    question: 'What is a 56 ring size?',
    answer: 'Typically EU/ISO circ ≈ 56 mm — select European/ISO 56 in known-size mode.',
  },
  {
    question: 'What is an 18 mm ring diameter?',
    answer:
      'C ≈ 56.55 mm; nearest chart sizes are around US 7.75–8 depending on exact match.',
  },
  {
    question: 'What is a 20 mm ring diameter?',
    answer: 'C ≈ 62.83 mm; near US 10.25 on this chart.',
  },
  {
    question: 'How can I measure ring size using a string?',
    answer:
      'Wrap snugly, mark overlap, measure length as circumference, then convert.',
  },
  {
    question: 'How can I measure ring size without a ring?',
    answer: 'Measure finger circumference with a soft tape at the intended knuckle path.',
  },
  {
    question: 'How can I measure ring size using an existing ring?',
    answer: 'Measure inside diameter across the center with a caliper or ruler.',
  },
  {
    question: 'Is ring diameter the same as ring size?',
    answer:
      'No — diameter is physical; size labels are regional chart codes for that measurement.',
  },
  {
    question: 'Is ring circumference the same as ring size?',
    answer:
      'Circumference is physical; EU/ISO labels are often that circumference in mm.',
  },
  {
    question: 'Do ring sizes change by country?',
    answer: 'Yes — US, UK letters, EU circ, JP numbers, and others use different codes.',
  },
  {
    question: 'Are UK and Australian ring sizes the same?',
    answer: 'This chart treats UK & Australia letter sizes as shared (common retail practice).',
  },
  {
    question: 'How do Japanese ring sizes work?',
    answer: 'Numeric JP sizes mapped here to diameter via published equivalences — not equal to US numbers.',
  },
  {
    question: 'How do German ring sizes work?',
    answer: 'This chart shows German size as nominal diameter in mm (one decimal).',
  },
  {
    question: 'How accurate are ring size conversion charts?',
    answer:
      'Approximate. Brands and national tables disagree; always verify with a jeweler for precious metal.',
  },
  {
    question: 'What if my ring measurement falls between sizes?',
    answer:
      'The tool shows the nearest chart size and Δmm — pick comfort/fit preference separately.',
  },
  {
    question: 'Should a ring fit tightly or loosely?',
    answer:
      'Snug enough not to slip off, able to pass the knuckle; personal and style-dependent.',
  },
  {
    question: 'Does finger size change throughout the day?',
    answer: 'Yes — heat, salt, and activity can swell fingers; measure when typical.',
  },
  {
    question: 'Does temperature affect ring size?',
    answer: 'Cold can shrink fingers; warm can swell them — measure in normal conditions.',
  },
  {
    question: 'How do I measure an engagement ring?',
    answer:
      'Same diameter/circumference method; consider width and stacking with a wedding band.',
  },
  {
    question: 'How do I measure a wedding ring?',
    answer: 'Measure the intended finger; wider bands often need a slightly larger size.',
  },
  {
    question: "Are men's and women's ring sizes different?",
    answer:
      'Charts are usually unisex numeric/letter systems; typical size ranges differ by market, not separate formulas here.',
  },
  {
    question: 'Does a wide ring fit differently?',
    answer: 'Wider bands feel tighter — many people size up slightly for wide rings.',
  },
  {
    question: 'Can I convert ring sizes using centimeters?',
    answer: 'Yes — switch units; lookups use millimeters internally.',
  },
  {
    question: 'Can I convert ring sizes using inches?',
    answer: 'Yes — 1 in = 25.4 mm.',
  },
  {
    question: 'What is the most accurate way to measure ring size?',
    answer:
      'Professional ring gauge or calibrated inside diameter of a known-good ring.',
  },
  {
    question: 'How do I know whether a ring will fit?',
    answer:
      'Match physical size, try similar width bands, and account for knuckle vs base of finger.',
  },
];
