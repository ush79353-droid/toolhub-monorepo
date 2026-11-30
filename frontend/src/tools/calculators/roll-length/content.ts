import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROLL_LENGTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Roll Length Calculator?' },
  { id: 'how-works', label: 'How Does the Roll Length Calculator Work?' },
  { id: 'how-calc', label: 'How to Calculate the Length of Material on a Roll' },
  { id: 'outer', label: 'What Is the Outer Diameter of a Roll?' },
  { id: 'inner', label: 'What Is the Inner Roll Diameter?' },
  { id: 'core', label: 'What Is the Core Diameter?' },
  { id: 'thickness', label: 'How Does Material Thickness Affect Roll Length?' },
  { id: 'formula', label: 'Roll Length Formula Explained' },
  { id: 'from-length', label: 'How to Calculate Roll Diameter from Material Length' },
  { id: 'calc-t', label: 'How to Calculate Material Thickness' },
  { id: 'measure', label: 'How to Measure a Material Roll' },
  { id: 'turns', label: 'How to Calculate Approximate Roll Turns' },
  { id: 'vs', label: 'Roll Length vs Roll Diameter' },
  { id: 'why-t', label: 'Why Material Thickness Matters' },
  { id: 'paper', label: 'Calculating Paper Roll Length' },
  { id: 'plastic', label: 'Calculating Plastic Film Roll Length' },
  { id: 'fabric', label: 'Calculating Fabric Roll Length' },
  { id: 'packaging', label: 'Calculating Packaging Film Roll Length' },
  { id: 'wallpaper', label: 'Calculating Wallpaper Roll Length' },
  { id: 'how-to-use', label: 'How to Use the Roll Length Calculator' },
  { id: 'examples', label: 'Practical Calculation Examples' },
  { id: 'mistakes', label: 'Common Roll Measurement Mistakes' },
  { id: 'limits', label: 'Limitations of the Mathematical Model' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'rl-faq', label: 'Frequently Asked Questions' },
];

export const ROLL_LENGTH_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the length of a roll?',
    answer:
      'Use L = π(D² − d²) / (4T) with outer diameter D, inner (core) diameter d, and material thickness T in consistent units.',
  },
  {
    question: 'What is the formula for roll length?',
    answer:
      'Equating annular cross-section to L×T gives L = π(D² − d²) / (4T).',
  },
  {
    question: 'How do I calculate roll diameter?',
    answer:
      'Given length, core diameter, and thickness: D = √(d² + 4LT/π).',
  },
  {
    question: 'How do I find the inner diameter of a roll?',
    answer:
      'd = √(D² − 4LT/π) when D, L, and T are known and the expression under the root is non-negative.',
  },
  {
    question: 'What is the difference between inner and outer diameter?',
    answer:
      'Outer diameter is the full roll; inner (core) diameter is the empty or core cylinder. Material winds in the annulus between them.',
  },
  {
    question: 'How does material thickness affect roll length?',
    answer:
      'Thinner material yields more length for the same diameters because L is inversely proportional to T.',
  },
  {
    question: 'How do I calculate paper roll length?',
    answer:
      'Measure D, d, and sheet/web thickness, convert to the same unit system, then apply the roll-length formula.',
  },
  {
    question: 'How do I calculate plastic film roll length?',
    answer:
      'Same formula; use the film’s actual caliper (thickness). Presets here are labels only.',
  },
  {
    question: 'How do I calculate fabric roll length?',
    answer:
      'Use measured fabric thickness under typical compression; fluffy textiles may deviate from the ideal model.',
  },
  {
    question: 'How do I calculate the number of turns in a roll?',
    answer:
      'Approximate N ≈ (D − d) / (2T). Real turn counts can differ with winding pitch and compression.',
  },
  {
    question: 'How do I calculate roll length from thickness?',
    answer:
      'With D, d, and T known, apply L = π(D² − d²) / (4T).',
  },
  {
    question: 'Can I calculate roll length in feet?',
    answer:
      'Yes—choose feet (or yards/inches) for the length unit; the engine converts via exact SI factors.',
  },
  {
    question: 'Can I calculate roll length in meters?',
    answer:
      'Yes—meters (and mm/cm/km) are supported for length output and inputs.',
  },
  {
    question: 'Why does roll length increase as thickness decreases?',
    answer:
      'The annular area is fixed by D and d; thinner stock packs more length into that area (L = A/T).',
  },
  {
    question: 'Does the core diameter affect roll length?',
    answer:
      'Yes—larger cores reduce annular area and therefore shorten available length for the same outer diameter and thickness.',
  },
  {
    question: 'How accurate is a roll length calculator?',
    answer:
      'It is exact for the ideal model. Gaps, soft compression, oval cores, and uneven tension reduce real-world accuracy.',
  },
  {
    question: 'Can I calculate material thickness from roll dimensions?',
    answer:
      'Yes—T = π(D² − d²) / (4L) when length is known and positive.',
  },
  {
    question: 'How do I measure a roll correctly?',
    answer:
      'Measure outer diameter across the full roll, core/inner diameter across the empty center, and thickness with a suitable gauge on the material itself.',
  },
  {
    question: 'What happens if the inner diameter equals the outer diameter?',
    answer:
      'Annular area is zero, so calculated length is zero for any positive thickness—there is no wound material.',
  },
  {
    question: 'Can I calculate the weight of material on a roll?',
    answer:
      'Optionally: enter width W and density ρ to estimate m = L × T × W × ρ. Density is never invented by default.',
  },
];
