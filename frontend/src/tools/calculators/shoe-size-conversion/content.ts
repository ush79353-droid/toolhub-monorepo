import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SHOE_SIZE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Shoe Size Conversion Calculator' },
  { id: 'what', label: 'What Is Shoe Size Conversion?' },
  { id: 'how', label: 'How Does a Shoe Size Converter Work?' },
  { id: 'intl', label: 'How to Convert Shoe Sizes Internationally' },
  { id: 'us', label: 'US Shoe Size Conversion' },
  { id: 'uk', label: 'UK Shoe Size Conversion' },
  { id: 'eu', label: 'European Shoe Size Conversion' },
  { id: 'jp', label: 'Japanese Shoe Size Conversion' },
  { id: 'us-men', label: "US Men's Shoe Size Chart" },
  { id: 'us-women', label: "US Women's Shoe Size Chart" },
  { id: 'us-child', label: "US Children's Shoe Size Chart" },
  { id: 'uk-chart', label: 'UK Shoe Size Chart' },
  { id: 'eu-chart', label: 'EU Shoe Size Chart' },
  { id: 'men', label: "Men's Shoe Size Conversion" },
  { id: 'women', label: "Women's Shoe Size Conversion" },
  { id: 'child', label: "Children's Shoe Size Conversion" },
  { id: 'us-uk', label: 'US to UK Shoe Size Conversion' },
  { id: 'us-eu', label: 'US to EU Shoe Size Conversion' },
  { id: 'uk-eu', label: 'UK to EU Shoe Size Conversion' },
  { id: 'eu-us', label: 'EU to US Shoe Size Conversion' },
  { id: 'm-w', label: "Men's to Women's Shoe Size Conversion" },
  { id: 'foot', label: 'Shoe Size Conversion by Foot Length' },
  { id: 'measure', label: 'How to Measure Foot Length Correctly' },
  { id: 'cm', label: 'How to Measure Feet in Centimeters' },
  { id: 'in', label: 'How to Measure Feet in Inches' },
  { id: 'choose', label: 'How to Choose the Correct Shoe Size' },
  { id: 'countries', label: 'How Shoe Sizes Differ Between Countries' },
  { id: 'exact', label: 'Why Shoe Size Conversion Is Not Always Exact' },
  { id: 'online', label: 'Shoe Size Conversion for Online Shopping' },
  { id: 'mistakes', label: 'Common Shoe Size Conversion Mistakes' },
  { id: 'tips', label: 'Tips for Finding the Best Shoe Fit' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'shoe-size-faq', label: 'Frequently Asked Questions' },
];

export const SHOE_SIZE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert US shoe sizes to UK sizes?',
    answer:
      'On this Omega adult chart, US Men 9 → UK 8.5. Enter US Men (or Women) and read the UK column — do not use a single +1 rule for every case.',
  },
  {
    question: 'How do I convert US shoe sizes to EU sizes?',
    answer:
      'Example: US Men 9 → EU 42 on this chart. Always confirm with the brand’s guide.',
  },
  {
    question: 'What is US size 9 in UK sizing?',
    answer: 'US Men 9 ≈ UK 8.5 on the Omega adult chart.',
  },
  {
    question: 'What is US size 9 in EU sizing?',
    answer: 'US Men 9 ≈ EU 42 on this chart (foot length 270 mm).',
  },
  {
    question: "What is EU size 42 in US men's sizing?",
    answer: 'EU 42 ≈ US Men 9 on this chart.',
  },
  {
    question: "What is EU size 40 in US women's sizing?",
    answer: 'EU 40 ≈ US Women 9 (US Men 7.5) on this chart.',
  },
  {
    question: 'What is UK size 8 in US sizing?',
    answer: 'UK 8 ≈ US Men 8.5 / US Women 10 on this chart.',
  },
  {
    question: "What is a US women's size 8 in men's sizing?",
    answer: 'US Women 8 ≈ US Men 6.5 on this chart (about +1.5 offset).',
  },
  {
    question: "What is a US men's size 9 in women's sizing?",
    answer: 'US Men 9 ≈ US Women 10.5 on this chart.',
  },
  {
    question: 'Are US and UK shoe sizes the same?',
    answer:
      'No. UK adult sizes are typically about a half to one size smaller than US men’s labels on common charts.',
  },
  {
    question: 'Are European shoe sizes unisex?',
    answer:
      'EU sizes are often sold as unisex Paris point labels, but lasts and widths still differ by model.',
  },
  {
    question: 'How do I convert Japanese shoe sizes?',
    answer:
      'JP/CM here tracks Mondopoint-style length in cm (e.g. 27 ≈ 270 mm foot). Enter JP/CM or foot length.',
  },
  {
    question: 'What does CM mean in shoe sizing?',
    answer:
      'Often the Mondopoint / JP label for foot length in centimeters — not guaranteed interior length.',
  },
  {
    question: 'How do I measure my foot length?',
    answer:
      'Heel against a wall on a hard floor, mark the longest toe, measure heel-to-mark; use the longer foot.',
  },
  {
    question: 'How do I convert centimeters to inches?',
    answer: 'Divide cm by 2.54 (1 in = 25.4 mm).',
  },
  {
    question: 'What shoe size fits a 25 cm foot?',
    answer: '≈ 250 mm → about US Men 7 / US Women 8.5 / UK 6.5 / EU 39 / JP 25 on this chart.',
  },
  {
    question: 'What shoe size fits a 26 cm foot?',
    answer: '≈ 260 mm → about US Men 8 / US Women 9.5 / UK 7.5 / EU 40.5 / JP 26.',
  },
  {
    question: 'What shoe size fits a 27 cm foot?',
    answer: '≈ 270 mm → about US Men 9 / US Women 10.5 / UK 8.5 / EU 42 / JP 27.',
  },
  {
    question: "How do children's shoe sizes work?",
    answer:
      'Kids use separate infant/toddler/little-kid/youth numberings. The same digit can mean different lengths — use the child chart.',
  },
  {
    question: 'What is the difference between toddler and youth sizes?',
    answer:
      'Toddler/little-kid sizes climb through 13; youth (big kid) often restarts near 1 with a larger foot. This tool labels the band.',
  },
  {
    question: "Do men's and women's shoe sizes differ?",
    answer:
      'Yes — on this chart women’s labels are about 1.5 sizes higher than men’s for the same foot length.',
  },
  {
    question: 'Are shoe sizes the same across brands?',
    answer:
      'No. Lasts, width, and vanity sizing differ. Use the brand chart after converting.',
  },
  {
    question: 'Should I size up when buying shoes online?',
    answer:
      'Only if the brand’s reviews or chart say so. Conversion alone is not a reason to size up.',
  },
  {
    question: 'How much room should be left in a shoe?',
    answer:
      'Often about a thumb’s width at the toe for many walking shoes — sport and dress styles differ.',
  },
  {
    question: 'Why do shoe conversion charts differ?',
    answer:
      'There is no single global law for retail labels; charts approximate common mappings.',
  },
  {
    question: 'Can I convert shoe size using foot length?',
    answer:
      'Yes — enter mm/cm/in here. Recommendations from length are still approximate.',
  },
  {
    question: 'How accurate is international shoe size conversion?',
    answer:
      'Useful for narrowing options; never a guaranteed fit across brands.',
  },
  {
    question: 'What is the best way to choose the correct shoe size?',
    answer:
      'Measure both feet, convert with a chart, then verify the manufacturer’s length/width guide.',
  },
  {
    question: 'Are Australian and UK shoe sizes equivalent?',
    answer:
      'AU men’s sizes commonly follow UK; AU women’s often track US women — labels in this tool reflect that convention.',
  },
  {
    question: 'What should I do if my foot measurement falls between sizes?',
    answer:
      'This converter picks the nearest chart row and notes when you are between sizes; prefer the brand’s advice for width and sock thickness.',
  },
];
