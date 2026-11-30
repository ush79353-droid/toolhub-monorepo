import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PAPER_THICKNESS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Paper Thickness?' },
  { id: 'how-thick', label: 'How Thick Is a Piece of Paper?' },
  { id: 'caliper', label: 'What Is Paper Caliper?' },
  { id: 'measure', label: 'How to Measure Paper Thickness' },
  { id: 'sheet-t', label: 'Calculate Individual Sheet Thickness' },
  { id: 'stack-t', label: 'Calculate Paper Stack Thickness' },
  { id: 'count', label: 'Estimate Sheets in a Stack' },
  { id: 'formula', label: 'Paper Thickness Formula' },
  { id: 'examples', label: 'Paper Thickness Calculator Examples' },
  { id: '100', label: 'Thickness of 100 Sheets' },
  { id: '500', label: 'Thickness of 500 Sheets' },
  { id: '1000', label: 'Thickness of 1,000 Sheets' },
  { id: 'mm', label: 'Paper Thickness in Millimeters' },
  { id: 'um', label: 'Paper Thickness in Micrometers' },
  { id: 'in', label: 'Paper Thickness in Inches' },
  { id: 'pts', label: 'Paper Caliper Points Explained' },
  { id: 'gsm', label: 'Paper GSM vs. Thickness' },
  { id: 'gsm-thick', label: 'Does Higher GSM Mean Thicker Paper?' },
  { id: 'office', label: 'Office Paper Thickness' },
  { id: 'printer', label: 'Printer Paper Thickness' },
  { id: 'card', label: 'Cardstock Thickness' },
  { id: 'photo', label: 'Photo Paper Thickness' },
  { id: 'density', label: 'How Density Affects Thickness' },
  { id: 'humidity', label: 'How Humidity Affects Thickness' },
  { id: 'compress', label: 'Why Paper Stacks Compress' },
  { id: 'tol', label: 'Paper Manufacturing Tolerances' },
  { id: 'how-to-use', label: 'How to Use This Calculator' },
  { id: 'mistakes', label: 'Common Measurement Mistakes' },
  { id: 'table', label: 'Paper Thickness Conversion Table' },
  { id: 'pt-faq', label: 'Frequently Asked Questions' },
];

export const PAPER_THICKNESS_FAQS: readonly FAQItem[] = [
  {
    question: 'How thick is one sheet of paper?',
    answer:
      'Typical office/copy paper is often near 0.1 mm (100 µm), but grades vary. Measure a known stack and divide by sheet count for your stock.',
  },
  {
    question: 'How thick is standard printer paper?',
    answer:
      'Many multipurpose printer papers fall roughly around 0.10–0.11 mm. Treat presets as estimates, not guaranteed specs.',
  },
  {
    question: 'How thick is 80 GSM paper?',
    answer:
      'GSM is mass, not thickness. At an assumed density of 0.8 g/cm³, 80 GSM estimates ≈0.1 mm—label that as an estimate.',
  },
  {
    question: 'How thick is 100 GSM paper?',
    answer:
      'With ρ = 0.8 g/cm³, t ≈ 100/(1000×0.8) = 0.125 mm. Real bulk can differ.',
  },
  {
    question: 'How thick is cardstock?',
    answer:
      'Often several tenths of a millimeter (e.g. ~0.3 mm ballpark). Prefer caliper measurements for buying decisions.',
  },
  {
    question: 'How thick are 100 sheets of paper?',
    answer: 'At 0.1 mm/sheet → 10 mm. Scale linearly with sheet thickness.',
  },
  {
    question: 'How thick are 500 sheets of paper?',
    answer: 'At 0.1 mm/sheet → 50 mm (5 cm)—about one ream if 500 sheets/ream.',
  },
  {
    question: 'How thick are 1,000 sheets of paper?',
    answer: 'At 0.1 mm/sheet → 100 mm (10 cm).',
  },
  {
    question: 'How do I measure paper thickness?',
    answer:
      'Use a micrometer/caliper on one sheet when possible, or measure a tall stack and divide by the counted sheets.',
  },
  {
    question: 'What is paper caliper?',
    answer:
      'Industry thickness of paper/board. Paper caliper points: 1 pt = 0.001 inch = 0.0254 mm—not typographic font points.',
  },
  {
    question: 'What does 10 pt cardstock mean?',
    answer: 'About 0.010 in ≈ 0.254 mm of thickness (paper caliper points).',
  },
  {
    question: 'How do I convert paper caliper to millimeters?',
    answer: 'mm = pt × 0.0254. Example: 4 pt → 0.1016 mm.',
  },
  {
    question: 'How do I convert millimeters to caliper points?',
    answer: 'pt = mm ÷ 0.0254. Example: 0.2 mm ≈ 7.874 pt.',
  },
  {
    question: 'Is GSM the same as thickness?',
    answer: 'No. GSM is grams per square meter (areal mass). Thickness depends on density/bulk.',
  },
  {
    question: 'Can GSM be converted to millimeters?',
    answer:
      'Only with an assumed apparent density: t(mm) = GSM / (1000ρ). Always label results as estimates.',
  },
  {
    question: 'Why do two papers with the same GSM have different thickness?',
    answer:
      'Different fiber mixes, coatings, and compression change bulk, so identical GSM can be thicker or thinner.',
  },
  {
    question: 'How do I calculate stack height?',
    answer: 'T = N × t. Example: 250 × 0.12 mm = 30 mm.',
  },
  {
    question: 'How do I estimate sheet count?',
    answer:
      'N = T / t. If non-integer, report the exact ratio and nearest whole sheets—physical stacks are whole numbers.',
  },
  {
    question: 'How many sheets are in a ream?',
    answer: 'Commonly 500, but some products use other counts—confirm packaging.',
  },
  {
    question: 'What is the difference between paper thickness and paper weight?',
    answer:
      'Thickness is a length (caliper). Weight/GSM is mass per area. Related via density, not identical.',
  },
  {
    question: 'How does humidity affect paper thickness?',
    answer:
      'Moisture can swell fibers and change caliper and stack height; measure under consistent conditions when possible.',
  },
  {
    question: 'Does compressed paper become thinner?',
    answer:
      'Stacks can compress under load, so measured height may be less than N×loose-sheet thickness.',
  },
  {
    question: 'How do I calculate thickness using a ruler?',
    answer:
      'Measure a tall, square stack carefully, count sheets, then t = T/N. Rulers are coarse for single sheets.',
  },
  {
    question: 'What tool measures paper thickness accurately?',
    answer:
      'A micrometer or dedicated paper caliper gauge. This calculator helps with arithmetic and unit conversion.',
  },
  {
    question: 'How many micrometers are in one millimeter?',
    answer: '1,000 µm = 1 mm.',
  },
];
