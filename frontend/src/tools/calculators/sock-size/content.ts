import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOCK_SIZE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Sock Size Calculator' },
  { id: 'what', label: 'What Is a Sock Size Calculator?' },
  { id: 'what-sizes', label: 'What Are Sock Sizes?' },
  { id: 'how-use', label: 'How to Use the Sock Size Calculator' },
  { id: 'determine', label: 'How to Determine Your Sock Size' },
  { id: 'sock-shoe', label: 'Understanding Sock Sizes and Shoe Sizes' },
  { id: 'us', label: 'US Sock Sizes Explained' },
  { id: 'men', label: "Men's Sock Size Chart" },
  { id: 'women', label: "Women's Sock Size Chart" },
  { id: 'child', label: "Children's Sock Size Chart" },
  { id: 'baby', label: 'Baby and Toddler Sock Sizes' },
  { id: 'us-uk', label: 'US to UK Sock Size Conversion' },
  { id: 'us-eu', label: 'US to EU Sock Size Conversion' },
  { id: 'by-foot', label: 'Sock Sizes by Foot Length' },
  { id: 'measure', label: 'How to Measure Your Feet for Socks' },
  { id: '9-11', label: 'What Does Sock Size 9–11 Mean?' },
  { id: '10-13', label: 'What Does Sock Size 10–13 Mean?' },
  { id: 'sml', label: 'Small, Medium, Large, and Extra-Large Sock Sizes' },
  { id: 'mw', label: "Differences Between Men's and Women's Sock Sizes" },
  { id: 'fit', label: 'How to Choose the Right Sock Fit' },
  { id: 'mistakes', label: 'Common Sock Sizing Mistakes' },
  { id: 'materials', label: 'How Sock Materials Affect Fit' },
  { id: 'athletic', label: 'Athletic Socks vs. Everyday Socks' },
  { id: 'compression', label: 'Compression Socks vs. Regular Socks' },
  { id: 'kids-pick', label: "How to Select Children's Sock Sizes" },
  { id: 'tips', label: 'Tips for Buying Socks Online' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'sock-size-faq', label: 'Frequently Asked Questions' },
];

export const SOCK_SIZE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I know my sock size?',
    answer:
      'Match your shoe size or foot length to a sock range chart (e.g. women US 8 → sock 8–10 on this Omega chart), then confirm on the pack.',
  },
  {
    question: 'What sock size should I wear?',
    answer:
      'Use this calculator for an approximate label, then check stretch and brand charts — sock sizes are ranges, not exact.',
  },
  {
    question: 'Is sock size the same as shoe size?',
    answer:
      'No. A sock marked 9–11 covers a shoe-size window; it is not “shoe size 9–11” as a single size.',
  },
  {
    question: 'What does sock size 9–11 mean?',
    answer:
      'A common adult range. On this chart: women US shoes ≈ 9–11; men US shoes ≈ 9–11 — still brand-dependent.',
  },
  {
    question: 'What does sock size 10–13 mean?',
    answer:
      'Typically a men’s large range (US men ≈ 10–13 on this chart). Women more often see 10–12.',
  },
  {
    question: "What sock size fits a US women's size 8?",
    answer: 'On this chart: sock 8–10 (general M).',
  },
  {
    question: "What sock size fits a US men's size 10?",
    answer:
      'Often 8–10 or 9–11 depending on the pack; this tool picks the closest midpoint match among overlapping ranges.',
  },
  {
    question: 'What sock size fits EU size 42?',
    answer:
      '≈ US men 9 → commonly sock 9–11 on the men’s chart here.',
  },
  {
    question: 'How do I convert US sock sizes to UK sizes?',
    answer:
      'Convert via the shoe-size windows on the sock chart (US ↔ UK columns), not by equating sock labels directly.',
  },
  {
    question: 'How do I convert US sock sizes to EU sizes?',
    answer:
      'Use the EU shoe window listed for that sock range, or enter EU shoe size in the calculator.',
  },
  {
    question: 'What is a medium sock size?',
    answer:
      'Often labeled M and paired with ranges like 8–10 or 9–11 — not a universal foot length.',
  },
  {
    question: 'What is a large sock size?',
    answer:
      'Often L with men’s 10–13 or women’s 10–12 on this chart.',
  },
  {
    question: "Are men's and women's sock sizes different?",
    answer:
      'Yes — the same printed range can map to different shoe windows. Select Woman or Man in this tool.',
  },
  {
    question: "How do children's sock sizes work?",
    answer:
      'By age/band and kids shoe size or foot length — not adult numbering.',
  },
  {
    question: 'How do I measure my foot for socks?',
    answer:
      'Heel to wall, mark longest toe, measure both feet; use the longer measurement.',
  },
  {
    question: 'Can I calculate sock size using centimeters?',
    answer: 'Yes — enter foot length in cm (or mm/in) in the foot-length section.',
  },
  {
    question: 'What sock size fits a 25 cm foot?',
    answer: '≈ 250 mm → often women’s 8–10 / men’s 6–8–ish depending on gender chart.',
  },
  {
    question: 'What sock size fits a 27 cm foot?',
    answer: '≈ 270 mm → commonly near men’s/women’s 9–11 windows on this chart.',
  },
  {
    question: 'Do sock sizes vary by brand?',
    answer: 'Yes. Always prefer the manufacturer chart for that product.',
  },
  {
    question: 'Should socks fit tightly or loosely?',
    answer:
      'Snug without cutting circulation; athletic and dress styles differ.',
  },
  {
    question: 'How do I choose athletic sock sizes?',
    answer:
      'Start from shoe size, then consider cushion height and whether the brand runs small.',
  },
  {
    question: 'Are shoe sizes universal?',
    answer: 'No — regional systems and brands differ; sock charts inherit that uncertainty.',
  },
  {
    question: 'What happens if socks are too small?',
    answer: 'They slip down, wear out faster at the toe, and can feel restrictive.',
  },
  {
    question: 'Can socks shrink after washing?',
    answer: 'Natural fibers can; follow care labels and leave a little ease if unsure.',
  },
  {
    question: 'Should I size up between sock sizes?',
    answer:
      'If between ranges, try both or prefer the pack that lists your exact shoe size.',
  },
  {
    question: 'How are infant sock sizes measured?',
    answer:
      'Often by age months and very short foot lengths — use the infant rows here as a starting point.',
  },
  {
    question: 'What is the difference between youth and adult sock sizes?',
    answer:
      'Youth uses kids/youth shoe windows; adult uses men/women charts. Overlap near larger youth feet.',
  },
  {
    question: 'Are sock sizes universal internationally?',
    answer: 'No — letter and numeric ranges differ by market and brand.',
  },
  {
    question: 'How do I select socks when my feet are different sizes?',
    answer: 'Size for the larger foot.',
  },
  {
    question: 'Can I use a shoe size converter to determine my sock size?',
    answer:
      'Yes as a first step — then map the shoe size onto a sock range chart like this one.',
  },
];
