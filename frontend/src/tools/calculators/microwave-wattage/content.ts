import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MICROWAVE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Microwave Wattage Converter?' },
  { id: 'how-works', label: 'How Does a Microwave Work?' },
  { id: 'what-wattage', label: 'What Is Microwave Wattage?' },
  { id: 'input-vs-output', label: 'Input Power vs Output Power' },
  { id: 'why-matters', label: 'Why Microwave Wattage Matters' },
  { id: 'how-convert', label: 'How to Convert Microwave Cooking Times' },
  { id: 'formula', label: 'Microwave Wattage Conversion Formula' },
  { id: '1000-800', label: 'Converting From 1,000 W to 800 W' },
  { id: '800-1000', label: 'Converting From 800 W to 1,000 W' },
  { id: '700-900', label: 'Converting From 700 W to 900 W' },
  { id: '1200-900', label: 'Converting From 1,200 W to 900 W' },
  { id: 'read-label', label: 'How to Read Microwave Cooking Instructions' },
  { id: 'find-wattage', label: "How to Find Your Microwave's Output Wattage" },
  { id: 'chart', label: 'Microwave Wattage Conversion Chart' },
  { id: 'how-to-use', label: 'How to Use the Microwave Wattage Converter' },
  { id: 'examples', label: 'Microwave Cooking Time Examples' },
  { id: 'estimates', label: 'Why Converted Times Are Estimates' },
  { id: 'safety', label: 'Microwave Cooking Safety' },
  { id: 'mistakes', label: 'Common Mistakes When Converting Wattage' },
  { id: 'tips', label: 'Tips for Heating Food Evenly' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'mw-faq', label: 'Frequently Asked Questions' },
];

export const MICROWAVE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert microwave cooking times?',
    answer:
      'Multiply the label time by (label wattage ÷ your wattage). Example: 180 s at 1,000 W → 180 × (1000/800) = 225 s on an 800 W oven.',
  },
  {
    question: 'How do I calculate cooking time for a different wattage?',
    answer:
      't₂ = t₁ × (P₁ / P₂). Higher wattage shortens time; lower wattage lengthens it for the same approximate energy delivery.',
  },
  {
    question: 'What is the formula for microwave wattage conversion?',
    answer:
      'Adjusted time = original time × original wattage ÷ target wattage. Use cooking output watts when available.',
  },
  {
    question: 'How long is 3 minutes at 1,000 W in an 800 W microwave?',
    answer:
      '180 × (1000/800) = 225 seconds → 3 minutes 45 seconds.',
  },
  {
    question: 'How long is 5 minutes at 700 W in a 900 W microwave?',
    answer:
      '300 × (700/900) ≈ 233.3 seconds → about 3 minutes 53 seconds.',
  },
  {
    question: 'How do I convert 900 W instructions to 700 W?',
    answer:
      'Multiply the label time by 900/700 ≈ 1.286. A 3:00 label becomes about 3:51.',
  },
  {
    question: 'How do I convert 800 W instructions to 1,000 W?',
    answer:
      'Multiply by 800/1000 = 0.8. Five minutes (300 s) becomes 240 s → 4:00.',
  },
  {
    question: 'Is a higher-wattage microwave always better?',
    answer:
      'Higher output can cook faster, but results still depend on cavity design, turntable, and food load. Match time to your wattage rather than assuming “higher is always better.”',
  },
  {
    question: "How do I find my microwave's wattage?",
    answer:
      'Check the door sticker, user manual, or manufacturer site for cooking output power (often labeled “microwave output”).',
  },
  {
    question: 'Is microwave input power the same as cooking output power?',
    answer:
      'No. Input is electrical draw from the outlet; output is RF cooking power. Conversions should use output wattage.',
  },
  {
    question: 'Does a 1,000-watt microwave require a dedicated circuit?',
    answer:
      'Electrical needs depend on local codes and the appliance’s input rating—not the cooking-time formula. Follow the manufacturer and a qualified electrician when unsure.',
  },
  {
    question: 'Can I use this converter for frozen meals?',
    answer:
      'You can scale the printed time as a starting estimate, then follow package standing times and check doneness. Frozen foods often need stirring or extra care.',
  },
  {
    question: 'Does microwave cooking time scale linearly with wattage?',
    answer:
      'The converter uses a linear first-order model. Real heating is not perfectly linear because of food geometry, moisture, and power delivery.',
  },
  {
    question: 'Why does my food heat unevenly?',
    answer:
      'Microwaves create hot and cold spots. Stir, rotate, cover appropriately, and use standing time to even temperatures.',
  },
  {
    question: 'How accurate is a microwave wattage converter?',
    answer:
      'It is a planning estimate. Always verify food temperature and appearance rather than treating the math as a guarantee.',
  },
  {
    question: 'Can I use the converter for reheating leftovers?',
    answer:
      'Yes as a starting point. Reheat until steaming hot throughout, stir mid-cycle when practical, and discard food that was left out too long.',
  },
  {
    question: 'What happens when microwave wattage is lower?',
    answer:
      'Estimated cooking time increases roughly in proportion. Some foods may still need additional time beyond the linear estimate.',
  },
  {
    question: 'What happens when microwave wattage is higher?',
    answer:
      'Estimated cooking time decreases. Watch for overcooking at the edges while the center remains cooler.',
  },
  {
    question: 'Can I convert cooking instructions between different microwave brands?',
    answer:
      'Yes if you know both output wattages. Brand alone does not define power—use the rated cooking watts.',
  },
  {
    question: 'How can I check whether my food is fully heated?',
    answer:
      'Use a food thermometer for meats and leftovers when appropriate, check for steaming throughout, and follow package standing instructions.',
  },
];
