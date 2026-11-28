import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BEAN_BAG_FILLING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Bean Bag Filling Calculator' },
  { id: 'what', label: 'What Is a Bean Bag Filling Calculator?' },
  { id: 'fillers', label: 'What Are Bean Bag Fillers?' },
  { id: 'types', label: 'Types of Bean Bag Filling Materials' },
  { id: 'measure', label: 'How to Measure a Bean Bag' },
  { id: 'calc-vol', label: 'How to Calculate Bean Bag Volume' },
  { id: 'vol-formula', label: 'Bean Bag Volume Formula' },
  { id: 'rect', label: 'Rectangular Bean Bag Volume' },
  { id: 'cyl', label: 'Cylindrical Bean Bag Volume' },
  { id: 'sph', label: 'Spherical Bean Bag Volume' },
  { id: 'how-much', label: 'How Much Filling Does a Bean Bag Need?' },
  { id: 'eps', label: 'EPS Bean Bag Filling' },
  { id: 'density', label: 'Bean Bag Filling Density' },
  { id: 'weight-vol', label: 'Weight vs. Volume of Bean Bag Filling' },
  { id: 'calc-weight', label: 'How to Calculate Filling Weight' },
  { id: 'calc-bags', label: 'How to Calculate the Number of Filling Bags' },
  { id: 'refill', label: 'How to Refill an Existing Bean Bag' },
  { id: 'how-full', label: 'How Full Should a Bean Bag Be?' },
  { id: 'soft-firm', label: 'Soft vs. Firm Bean Bag Filling' },
  { id: 'liters', label: 'How to Measure Bean Bag Filling in Liters' },
  { id: 'l-to-kg', label: 'How to Convert Liters to Kilograms' },
  { id: 'cost', label: 'How to Calculate Bean Bag Filling Cost' },
  { id: 'example', label: 'Bean Bag Filling Example' },
  { id: 'tips', label: 'Tips for Refilling a Bean Bag' },
  { id: 'mistakes', label: 'Common Bean Bag Filling Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'bb-faq', label: 'Frequently Asked Questions' },
];

export const BEAN_BAG_FILLING_FAQS: readonly FAQItem[] = [
  {
    question: 'How much filling do I need for a bean bag?',
    answer:
      'Estimate geometric volume, multiply by fill fraction and bulk density (M = V × F × ρ), then divide by package weight and round purchase quantity up.',
  },
  {
    question: 'How do I calculate bean bag volume?',
    answer:
      'Rectangular: L × W × H. Cylindrical: πr²h. Spherical: (4/3)πr³. Or enter a manufacturer/custom effective volume in liters.',
  },
  {
    question: 'How many liters of filling does a bean bag need?',
    answer:
      'Liters ≈ m³ × 1000. At 100% of a 0.21 m³ bag that is 210 L of geometric capacity before density converts to mass.',
  },
  {
    question: 'How many kilograms of bean bag beads do I need?',
    answer:
      'Mass (kg) = volume (m³) × fill fraction × density (kg/m³). Example: 0.21 × 1 × 20 = 4.2 kg.',
  },
  {
    question: 'How many bags of EPS beads should I buy?',
    answer:
      'Exact packages = mass ÷ package weight. Purchase ⌈exact⌉ so you never round down.',
  },
  {
    question: 'How much filling is needed for a 70 × 60 × 50 cm bean bag?',
    answer:
      'Volume = 0.21 m³ (210 L). At 20 kg/m³ and 100% fill → 4.2 kg; with 1 kg packages buy 5 bags.',
  },
  {
    question: 'How much filling does a large bean bag need?',
    answer:
      'Scale with volume. Measure your bag (or use custom liters) and apply the same density and fill %.',
  },
  {
    question: 'How much filling does a small bean bag need?',
    answer:
      'Smaller dimensions reduce V and therefore mass. Still round package counts up.',
  },
  {
    question: 'What is the density of bean bag filler?',
    answer:
      'Bulk density varies by product. This tool’s EPS default 20 kg/m³ is illustrative—use your supplier’s value.',
  },
  {
    question: 'How heavy are EPS beads?',
    answer:
      'Mass depends on volume and bulk density. Loose EPS is light compared with foam scrap of similar volume.',
  },
  {
    question: 'Is EPS filling better than shredded foam?',
    answer:
      'Neither is universally better—EPS flows easily; foam can feel denser. Choose by comfort preference and listed density.',
  },
  {
    question: 'How do I fill a bean bag?',
    answer:
      'Work outdoors or over a sheet, open the liner carefully, pour slowly, and reseal zippers fully so beads cannot escape.',
  },
  {
    question: 'How full should a bean bag be?',
    answer:
      'Many people prefer under 100% for a softer sit. Enter your target fill %; comfort is personal.',
  },
  {
    question: 'Can I overfill a bean bag?',
    answer:
      'Overfilling can stress seams and zippers. Stay within fabric capacity and manufacturer guidance.',
  },
  {
    question: 'How do I refill an existing bean bag?',
    answer:
      'Use refill mode: estimate current vs target fill %, then add V × max(0, Ft − Fc) × density.',
  },
  {
    question: 'How much filler should I add to a half-empty bean bag?',
    answer:
      'Example: 210 L capacity, 50% → 85% needs 73.5 L ≈ 1.47 kg at 20 kg/m³.',
  },
  {
    question: 'How do I calculate filling weight from volume?',
    answer:
      'Convert volume to m³, multiply by fill fraction and density in kg/m³.',
  },
  {
    question: 'How do I convert bean bag filling liters to kilograms?',
    answer:
      'Liters ÷ 1000 = m³; then × density (kg/m³). At 20 kg/m³, 1 L ≈ 0.02 kg.',
  },
  {
    question: 'How many liters are in one cubic meter?',
    answer: 'Exactly 1000 liters.',
  },
  {
    question: 'How many packages of bean bag filler do I need?',
    answer:
      'Divide required mass by package mass, then buy the ceiling of that count.',
  },
  {
    question: 'What size bean bag needs 2.5 kg of filling?',
    answer:
      'At 20 kg/m³ and 100% fill, V = 2.5/20 = 0.125 m³ (125 L). Dimensions depend on shape.',
  },
  {
    question: 'Can I use shredded memory foam?',
    answer:
      'Yes if the cover is designed for it. Enter an appropriate bulk density—defaults are only examples.',
  },
  {
    question: 'Does bean bag shape affect filling quantity?',
    answer:
      'Yes. Bounding-box volume can overestimate tapered bags; prefer custom volume when known.',
  },
  {
    question: 'How can I estimate filling cost?',
    answer:
      'Enable cost mode: purchase packages × price per package in your chosen currency label.',
  },
  {
    question: 'What is the difference between bean bag capacity and filling weight?',
    answer:
      'Capacity is volume; weight is volume × density × fill fraction. Same liters can weigh differently with different fillers.',
  },
  {
    question: 'Why does bean bag filling compress over time?',
    answer:
      'Beads settle and foam breaks down with use, reducing loft—hence periodic top-ups.',
  },
  {
    question: 'How often should I refill my bean bag?',
    answer:
      'When it feels flat for your preference. Frequency varies with use and material.',
  },
  {
    question: 'Can different filling materials be mixed?',
    answer:
      'Sometimes, but density becomes ambiguous. Prefer one material or a known blended density.',
  },
  {
    question: 'How should unused bean bag filling be stored?',
    answer:
      'In sealed bags away from heat and open flames. Keep out of reach of children and pets.',
  },
  {
    question: 'Are bean bag filling beads safe around children and pets?',
    answer:
      'Loose beads and foam pieces are choking hazards. Keep zippers secured and never leave loose filling where it can be swallowed. This is general guidance, not a safety certification.',
  },
];
