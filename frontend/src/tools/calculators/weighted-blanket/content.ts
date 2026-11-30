import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WEIGHTED_BLANKET_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Weighted Blanket Calculator' },
  { id: 'what', label: 'What Is a Weighted Blanket?' },
  { id: 'how-work', label: 'How Does a Weighted Blanket Work?' },
  { id: 'what-calc', label: 'What Is a Weighted Blanket Calculator?' },
  { id: 'how-heavy', label: 'How Heavy Should a Weighted Blanket Be?' },
  { id: 'how-calc', label: 'How to Calculate Weighted Blanket Weight' },
  { id: 'ten-pct', label: 'Understanding the 10% Body Weight Guideline' },
  { id: 'proven', label: 'Is the 10% Rule Scientifically Proven?' },
  { id: 'single', label: 'Single-Person Weighted Blankets' },
  { id: 'couple', label: 'Weighted Blankets for Couples' },
  { id: 'share', label: 'Should Couples Share a Weighted Blanket?' },
  { id: 'limits', label: 'Benefits and Limitations of Weighted Blankets' },
  { id: 'sleep', label: 'Weighted Blankets and Sleep' },
  { id: 'anxiety', label: 'Weighted Blankets and Anxiety: What Research Says' },
  { id: 'chart', label: 'Weighted Blanket Weight Chart' },
  { id: 'commercial', label: 'Standard Commercial Blanket Weights' },
  { id: 'size-vs', label: 'Weighted Blanket Size vs. Weight' },
  { id: 'choose', label: 'How to Choose a Weighted Blanket' },
  { id: 'safe-use', label: 'How to Use a Weighted Blanket Safely' },
  { id: 'avoid', label: 'Who Should Avoid Weighted Blankets?' },
  { id: 'children', label: 'Weighted Blanket Safety for Children' },
  { id: 'materials', label: 'Weighted Blanket Materials and Fillings' },
  { id: 'beads', label: 'Glass Beads vs. Plastic Pellets' },
  { id: 'temp', label: 'Breathability and Temperature' },
  { id: 'wash', label: 'How to Wash a Weighted Blanket' },
  { id: 'mistakes', label: 'Common Weighted Blanket Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'wb-faq', label: 'Frequently Asked Questions' },
];

export const WEIGHTED_BLANKET_FAQS: readonly FAQItem[] = [
  {
    question: 'How heavy should my weighted blanket be?',
    answer:
      'Many shoppers start near 10% of body weight, then compare nearby retail sizes (for example 15 lb ≈ 6.8 kg). Comfort and independent removal matter more than matching a percentage.',
  },
  {
    question: 'What is the 10% weighted blanket rule?',
    answer:
      'A common consumer sizing convention: estimate blanket weight ≈ 0.10 × body weight. It is a shopping guideline, not a medically validated prescription.',
  },
  {
    question: 'Is a 10% blanket always safe?',
    answer:
      'No. Suitability depends on age, mobility, breathing, and personal comfort. This tool cannot certify safety for any individual.',
  },
  {
    question: 'How do I calculate weighted blanket weight?',
    answer:
      'Multiply body weight by your preferred percentage (often 7–12%). Example: 70 kg × 10% = 7 kg.',
  },
  {
    question: 'What weighted blanket weight is suitable for 60 kg?',
    answer:
      'At 10%: about 6 kg (≈13.2 lb). Compare nearby retail sizes such as 12–15 lb and choose what you can remove easily.',
  },
  {
    question: 'What weighted blanket weight is suitable for 70 kg?',
    answer:
      'At 10%: 7 kg (≈15.4 lb). A common closest retail size is 15 lb (~6.8 kg).',
  },
  {
    question: 'What weighted blanket weight is suitable for 80 kg?',
    answer:
      'At 10%: 8 kg (≈17.6 lb). Shoppers often compare 15–20 lb retail options.',
  },
  {
    question: 'What weighted blanket weight is suitable for 100 kg?',
    answer:
      'At 10%: 10 kg (≈22.0 lb). Nearby retail sizes may include 20–25 lb — pick for comfort, not maximum load.',
  },
  {
    question: 'What is the difference between a 15 lb and 20 lb weighted blanket?',
    answer:
      '15 lb ≈ 6.80 kg; 20 lb ≈ 9.07 kg. The heavier option is about 2.3 kg more mass — try the lighter first if unsure.',
  },
  {
    question: 'Can a weighted blanket be too heavy?',
    answer:
      'Yes. If you cannot remove it easily, feel restricted, overheat, or struggle to breathe comfortably, it is too heavy for you.',
  },
  {
    question: 'How do I know if my weighted blanket is too heavy?',
    answer:
      'Difficulty moving, pinning sensation, overheating, anxiety, or needing help to get out are signs to stop and choose a lighter option.',
  },
  {
    question: 'Should a weighted blanket cover the entire bed?',
    answer:
      'Not necessarily. Match blanket size to the sleeper and coverage preference; size and weight are related but not identical decisions.',
  },
  {
    question: 'Can two people share a weighted blanket?',
    answer:
      'Sometimes, but a combined-weight estimate is rough and may feel too heavy for the lighter person. Separate blankets are often more suitable.',
  },
  {
    question: 'How do couples choose a weighted blanket?',
    answer:
      'Compare each person’s individual % estimate with a shared combined estimate. Prefer the safer individual comfort level, or buy two blankets.',
  },
  {
    question: 'Should couples use separate weighted blankets?',
    answer:
      'Consider separate blankets when body weights or preferences differ substantially, or when one person finds a shared load uncomfortable.',
  },
  {
    question: 'Does blanket size affect pressure?',
    answer:
      'Yes. Spreading the same mass over a larger area can change how weight feels. Even fill distribution also matters.',
  },
  {
    question: 'Can a weighted blanket improve sleep?',
    answer:
      'Some people subjectively find them calming; responses vary. This calculator does not claim clinical sleep benefits.',
  },
  {
    question: 'Does a weighted blanket help anxiety?',
    answer:
      'Evidence is mixed and individual. Do not treat a blanket as a substitute for professional care.',
  },
  {
    question: 'Are weighted blankets medically proven?',
    answer:
      'They are consumer products. Do not assume proven treatment for medical conditions based on this tool.',
  },
  {
    question: 'Can children use weighted blankets?',
    answer:
      'Only with clinician guidance appropriate to age and health. This adult shopping estimator blocks very low body weights.',
  },
  {
    question: 'Are weighted blankets safe for babies?',
    answer:
      'No. Do not place weighted blankets on infants.',
  },
  {
    question: 'Can a weighted blanket cause overheating?',
    answer:
      'Yes — denser fabric and fill can trap heat. Choose breathable materials and stop if you overheat.',
  },
  {
    question: 'Can a weighted blanket restrict breathing?',
    answer:
      'Improper use (especially covering the face or trapping the torso) can impair breathing. Keep airways clear and remove freely.',
  },
  {
    question: 'How do I choose a weighted blanket material?',
    answer:
      'Consider breathability, washability, allergies, and climate. Weight fill and outer fabric both affect comfort.',
  },
  {
    question: 'Are glass-bead weighted blankets better?',
    answer:
      'Glass beads are denser/quieter for many products; plastic pellets are common too. “Better” depends on preference and construction quality.',
  },
  {
    question: 'Can I wash a weighted blanket?',
    answer:
      'Follow the product care label. Some are machine-washable; others need spot cleaning or removable covers.',
  },
  {
    question: 'How much is 15 lb in kilograms?',
    answer: '15 lb = 15 × 0.45359237 ≈ 6.80 kg.',
  },
  {
    question: 'How much is 20 lb in kilograms?',
    answer: '20 lb = 20 × 0.45359237 ≈ 9.07 kg.',
  },
  {
    question: 'Is a heavier weighted blanket better?',
    answer:
      'No. Heavier is not automatically more beneficial and can be less safe or less comfortable.',
  },
  {
    question: 'When should I stop using a weighted blanket?',
    answer:
      'Stop if you feel restricted, overheated, anxious, short of breath, or unable to remove it independently — and seek care if symptoms worry you.',
  },
];
