import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CLAY_SHRINKAGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Clay Shrinkage?' },
  { id: 'why', label: 'Why Does Clay Shrink?' },
  { id: 'drying', label: 'Clay Shrinkage During Drying' },
  { id: 'firing', label: 'Clay Shrinkage During Firing' },
  { id: 'linear', label: 'What Is Linear Shrinkage?' },
  { id: 'volumetric', label: 'What Is Volumetric Shrinkage?' },
  { id: 'how-calc', label: 'How to Calculate Clay Shrinkage' },
  { id: 'formula', label: 'Clay Shrinkage Formula' },
  { id: 'final-dims', label: 'How to Calculate Final Fired Dimensions' },
  { id: 'original-dims', label: 'How to Calculate Original Clay Dimensions' },
  { id: 'account', label: 'How to Account for Clay Shrinkage' },
  { id: 'how-to', label: 'How to Use the Clay Shrinkage Calculator' },
  { id: 'test-tile', label: 'How to Measure Shrinkage Using a Test Tile' },
  { id: 'earthenware', label: 'Earthenware Shrinkage' },
  { id: 'stoneware', label: 'Stoneware Shrinkage' },
  { id: 'porcelain', label: 'Porcelain Shrinkage' },
  { id: 'terracotta', label: 'Terracotta Shrinkage' },
  { id: 'composition', label: 'How Clay Composition Influences Shrinkage' },
  { id: 'water', label: 'How Water Content Affects Drying' },
  { id: 'temperature', label: 'How Firing Temperature Influences Shrinkage' },
  { id: 'warp', label: 'Why Clay Pieces Warp or Crack' },
  { id: 'linear-vs-vol', label: 'Linear vs. Volume Shrinkage' },
  { id: 'examples', label: 'Examples of Clay Shrinkage Calculations' },
  { id: 'plan', label: 'How to Plan Pottery Dimensions' },
  { id: 'mistakes', label: 'Common Clay Shrinkage Mistakes' },
  { id: 'cs-faq', label: 'Frequently Asked Questions' },
];

export const CLAY_SHRINKAGE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is clay shrinkage?',
    answer:
      'The reduction in clay dimensions as water leaves during drying and as the body densifies during firing.',
  },
  {
    question: 'How do I calculate clay shrinkage?',
    answer:
      'Measure original and final lengths: S = ((L₀ − Lf) / L₀) × 100. Or apply a known S to predict Lf = L₀ × (1 − S/100).',
  },
  {
    question: 'What is the formula for clay shrinkage?',
    answer:
      'Linear: S = ((L₀ − Lf) / L₀) × 100. Final size: Lf = L₀ × (1 − S/100). Required wet size: L₀ = Lf / (1 − S/100).',
  },
  {
    question: 'How much does clay shrink when drying?',
    answer:
      'It depends on body, water content, and drying conditions. Use your supplier sheet or a test tile—generic single numbers are only starting points.',
  },
  {
    question: 'How much does clay shrink when firing?',
    answer:
      'Firing shrinkage is usually measured from the dried state and varies with clay chemistry and peak temperature. Combine it multiplicatively with drying shrinkage when both are known.',
  },
  {
    question: 'Does all clay shrink at the same rate?',
    answer:
      'No. Different clay bodies, particle sizes, fluxes, and firing schedules produce different shrinkage.',
  },
  {
    question: 'Which clay type shrinks the most?',
    answer:
      'Highly plastic or fine-particle bodies (often some porcelains) can shrink more, but brand formulas differ—measure rather than assume.',
  },
  {
    question: 'Does porcelain shrink more than stoneware?',
    answer:
      'Often porcelain shows higher total shrinkage than many stonewares, yet specific products can reverse that pattern. Check the clay data sheet.',
  },
  {
    question: 'How do I account for shrinkage in pottery?',
    answer:
      'Work backward from the finished size: divide desired fired dimensions by (1 − S/100) to find the wet size to throw or form.',
  },
  {
    question: 'How do I measure clay shrinkage?',
    answer:
      'Make a marked test tile, record wet length, dry length, and fired length, then compute drying, firing, and total percentages.',
  },
  {
    question: 'What is a clay shrinkage test tile?',
    answer:
      'A small sample with measured marks used to quantify how that clay batch shrinks under your drying and firing process.',
  },
  {
    question: 'What is linear shrinkage?',
    answer:
      'Shrinkage along one dimension (length, width, or height), expressed as a percentage of the starting length.',
  },
  {
    question: 'What is volumetric shrinkage?',
    answer:
      'The relative volume loss. For isotropic linear shrinkage S, estimated Sv = [1 − (1 − S/100)³] × 100.',
  },
  {
    question: 'How can I estimate final fired dimensions?',
    answer:
      'Multiply each wet dimension by (1 − S/100) using your measured or manufacturer linear shrinkage.',
  },
  {
    question: 'How can I calculate the starting size of pottery?',
    answer:
      'Divide each desired fired dimension by (1 − S/100). That is the wet size needed before shrinkage.',
  },
  {
    question: 'Does firing temperature affect shrinkage?',
    answer:
      'Yes. Higher densification generally increases firing shrinkage until the body overfires or bloating intervenes.',
  },
  {
    question: 'Does water content affect shrinkage?',
    answer:
      'Higher water usually increases drying shrinkage and can raise cracking risk if drying is uneven.',
  },
  {
    question: 'Can clay shrink unevenly?',
    answer:
      'Yes—thick/thin sections, uneven drying, and anisotropic forming can produce different shrinkage in different directions.',
  },
  {
    question: 'Why does pottery warp during firing?',
    answer:
      'Softening under load, uneven thickness, poor support, or uneven shrinkage stresses can distort pieces.',
  },
  {
    question: 'Why does clay crack while drying?',
    answer:
      'Outer layers dry and shrink faster than wet cores, creating tensile stress. Slow, even drying reduces that risk.',
  },
  {
    question: 'Can clay expand instead of shrink?',
    answer:
      'Unusual expansion can occur with measurement error, bloating, or some glaze/body interactions. Investigate odd readings rather than forcing a formula.',
  },
  {
    question: 'How accurate is a clay shrinkage calculator?',
    answer:
      'It is as accurate as the shrinkage percentage and the isotropic rectangular model you feed it—not a substitute for process testing.',
  },
  {
    question: 'What happens if clay shrinkage is 12%?',
    answer:
      'Each linear dimension retains 88% of its wet size. A 20 cm wet length becomes about 17.6 cm after that linear shrinkage.',
  },
  {
    question: 'How do I calculate shrinkage for a ceramic tile?',
    answer:
      'Use the same linear formulas on length and width (and thickness if needed). Measure tiles from your own clay and kiln schedule.',
  },
  {
    question: 'How do I reduce clay shrinkage problems?',
    answer:
      'Follow supplier guidance, dry slowly and evenly, match thickness, verify shrinkage with test tiles, and plan dimensions with the measured rate.',
  },
];
