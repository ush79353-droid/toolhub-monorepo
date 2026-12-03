import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Sunscreen Calculator?' },
  { id: 'why', label: 'Why Do We Need Sunscreen?' },
  { id: 'how-much', label: 'How Much Sunscreen Should You Apply?' },
  { id: 'bsa', label: 'What Is Body Surface Area?' },
  { id: 'exposed', label: 'How to Estimate Exposed Skin Area' },
  { id: 'quantity', label: 'How Sunscreen Quantity Is Calculated' },
  { id: 'spf', label: 'What Does SPF Mean?' },
  { id: 'spf30-50', label: 'SPF 30 vs SPF 50' },
  { id: 'uva-uvb', label: 'UVA vs UVB Radiation' },
  { id: 'broad', label: 'What Is Broad-Spectrum Sunscreen?' },
  { id: 'reapply', label: 'How Often Should Sunscreen Be Reapplied?' },
  { id: 'swim', label: 'Sunscreen and Swimming' },
  { id: 'sweat', label: 'Sunscreen and Sweating' },
  { id: 'water-resist', label: 'What Does Water-Resistant Mean?' },
  { id: 'adults', label: 'Sunscreen for Adults' },
  { id: 'children', label: 'Sunscreen Considerations for Children' },
  { id: 'family', label: 'How Much Sunscreen Does a Family Need?' },
  { id: 'vacation', label: 'How Much to Pack for Vacation' },
  { id: 'beach', label: 'Beach Trip Sunscreen Needs' },
  { id: 'bottles', label: 'How to Calculate Bottle Requirements' },
  { id: 'cost', label: 'How to Calculate Sunscreen Costs' },
  { id: 'mistakes', label: 'Common Application Mistakes' },
  { id: 'clothing', label: 'How Clothing Affects Exposed Area' },
  { id: 'sports', label: 'Sunscreen and Outdoor Sports' },
  { id: 'storage', label: 'Storage and Expiration' },
  { id: 'uvi', label: 'Sunscreen and UV Index' },
  { id: 'beyond', label: 'Sun Protection Beyond Sunscreen' },
  { id: 'limits', label: 'Limitations of Quantity Estimates' },
  { id: 'ss-faq', label: 'Frequently Asked Questions' },
];

export const SS_FAQS: readonly FAQItem[] = [
  {
    question: 'How much sunscreen should I apply?',
    answer:
      'A common testing density is 2 mg/cm² of exposed skin. For ~1.8 m² full body that is roughly 36 g per application—adjust for coverage and product density.',
  },
  {
    question: 'How much sunscreen do I need for my whole body?',
    answer:
      'Estimate BSA (Mosteller), use ~100% coverage, multiply exposed cm² by 2 mg/cm², then convert mg→g.',
  },
  {
    question: 'How much sunscreen should I apply to my face?',
    answer:
      'Face/neck coverage fractions here are illustrative (~9%). Many people use roughly a nickel-to-half-teaspoon amount, but measure against density guidance when possible.',
  },
  {
    question: 'How much sunscreen does an adult need?',
    answer:
      'Depends on size, coverage, outdoor hours, and reapplications. Enter adult height/weight and schedule in the calculator.',
  },
  {
    question: 'How much sunscreen does a child need?',
    answer:
      'Use child measurements with Mosteller as an estimate. Infants under 6 months: emphasize shade/clothing and ask a pediatric clinician.',
  },
  {
    question: 'How much sunscreen do I need for a 7-day vacation?',
    answer: 'Daily need × 7 × people, then ceil packages. Example schedules use outdoor hours ÷ reapply interval.',
  },
  {
    question: 'How much sunscreen do I need for a 14-day vacation?',
    answer: 'Same as daily need × 14 × people, with package rounding up.',
  },
  {
    question: 'How many bottles of sunscreen do I need for a week?',
    answer: 'ceil(total mL ÷ bottle mL). Mass and volume need a density assumption to match units.',
  },
  {
    question: 'How much sunscreen does a family of four need?',
    answer:
      'Set people = 4 with a shared schedule, or run separate profiles if ages/coverage differ.',
  },
  {
    question: 'How often should I reapply sunscreen?',
    answer:
      'Common guidance is about every 2 hours outdoors, and after swimming, sweating, or towel drying per the label.',
  },
  {
    question: 'Should I reapply sunscreen after swimming?',
    answer:
      'Yes—follow water-resistance timing on the label. Water-resistant is not waterproof.',
  },
  {
    question: 'Should I reapply sunscreen after sweating?',
    answer: 'Often yes—sweat and towel drying can remove product; check the label.',
  },
  {
    question: 'What does SPF 30 mean?',
    answer:
      'SPF relates to UVB sunburn protection under standardized tests. It is not a safe-minute counter and does not replace proper amount/reapplication.',
  },
  {
    question: 'Is SPF 50 better than SPF 30?',
    answer:
      'Higher SPF can filter a larger fraction of UVB in lab tests, but differences are not simply “twice as protective,” and real-world use matters more than the number alone.',
  },
  {
    question: 'Does higher SPF mean fewer applications?',
    answer: 'No. Reapply on schedule regardless of SPF.',
  },
  {
    question: 'What is broad-spectrum sunscreen?',
    answer:
      'Products labeled broad-spectrum are intended to help protect against both UVA and UVB under regulatory definitions that vary by region.',
  },
  {
    question: 'How is sunscreen quantity calculated?',
    answer:
      'Exposed area (cm²) × application density (mg/cm²) → mass; optional density converts to mL.',
  },
  {
    question: 'What is body surface area?',
    answer:
      'An estimate of skin surface. This tool uses Mosteller: sqrt((height_cm × weight_kg)/3600) in m².',
  },
  {
    question: 'How do I estimate my body surface area?',
    answer: 'Enter height and weight; the calculator applies Mosteller and shows m².',
  },
  {
    question: 'How many milliliters of sunscreen are needed per application?',
    answer:
      'Convert grams using product density (default assumption 1 g/mL). Adjust density if your formula differs.',
  },
  {
    question: 'How much sunscreen should I pack for the beach?',
    answer:
      'Use high outdoor hours, full or high coverage, and more reapplications after water/sweat.',
  },
  {
    question: 'How much sunscreen do I need for outdoor sports?',
    answer:
      'Expect more reapplications from sweat; raise applications/day or shorten the interval.',
  },
  {
    question: 'Does sunscreen expire?',
    answer:
      'Yes—check the expiration date and storage conditions. Expired product may not perform as labeled.',
  },
  {
    question: 'Can sunscreen prevent all sun damage?',
    answer:
      'No. Combine sunscreen with shade, clothing, and timing. This calculator estimates quantity only.',
  },
  {
    question: 'What is the difference between UVA and UVB?',
    answer:
      'UVB is strongly linked to sunburn; UVA penetrates more deeply and is associated with aging/other effects. Broad-spectrum products address both categories under applicable rules.',
  },
  {
    question: 'What does water-resistant sunscreen mean?',
    answer:
      'It retains SPF for a labeled time in water under test conditions—not indefinite waterproofing.',
  },
  {
    question: 'How much does sunscreen cost per day?',
    answer:
      'Optional cost mode: (price/package ÷ package volume) × daily mL. Package cash cost is ceil bottles × price.',
  },
  {
    question: 'How do I calculate sunscreen package requirements?',
    answer: 'N = ceil(required quantity ÷ package size) in matching units.',
  },
  {
    question: 'Should I apply sunscreen on cloudy days?',
    answer:
      'UV can still be significant with cloud cover. Follow local public-health guidance for conditions.',
  },
  {
    question: 'What factors affect sunscreen effectiveness?',
    answer:
      'Amount applied, coverage, reapplication, product type, UV intensity, water/sweat, and expiration—not SPF number alone.',
  },
];
