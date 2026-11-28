import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLEATED_SKIRT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Pleated Skirt Calculator' },
  { id: 'what', label: 'What Is a Pleated Skirt Calculator?' },
  { id: 'how', label: 'How Does a Pleated Skirt Calculator Work?' },
  { id: 'use', label: 'How to Use the Pleated Skirt Calculator' },
  { id: 'what-skirt', label: 'What Is a Pleated Skirt?' },
  { id: 'types', label: 'Types of Pleated Skirts' },
  { id: 'knife', label: 'What Are Knife Pleats?' },
  { id: 'box', label: 'What Are Box Pleats?' },
  { id: 'vs', label: 'Knife Pleats vs. Box Pleats' },
  { id: 'measure-waist', label: 'How to Measure Your Waist' },
  { id: 'measure-length', label: 'How to Measure Skirt Length' },
  { id: 'pleat-width', label: 'How to Determine Pleat Width' },
  { id: 'count', label: 'How to Calculate the Number of Pleats' },
  { id: 'fabric-pleats', label: 'How Much Fabric Is Needed for Pleats?' },
  { id: 'fabric-skirt', label: 'How to Calculate Fabric for a Pleated Skirt' },
  { id: 'width-formula', label: 'Pleated Skirt Fabric Width Formula' },
  { id: 'length-formula', label: 'Pleated Skirt Fabric Length Formula' },
  { id: 'seams', label: 'How to Include Seam Allowances' },
  { id: 'hem', label: 'How to Calculate Hem Allowance' },
  { id: 'wb-measure', label: 'How to Measure a Waistband' },
  { id: 'wb-length', label: 'How to Calculate Waistband Fabric Length' },
  { id: 'wb-width', label: 'How to Calculate Waistband Fabric Width' },
  { id: 'make-knife', label: 'How to Make a Knife-Pleated Skirt' },
  { id: 'make-box', label: 'How to Make a Box-Pleated Skirt' },
  { id: 'even', label: 'How to Fold Pleats Evenly' },
  { id: 'mark', label: 'How to Mark Pleats on Fabric' },
  { id: 'press', label: 'How to Pin and Press Pleats' },
  { id: 'sew', label: 'How to Sew Pleats Accurately' },
  { id: 'attach-wb', label: 'How to Attach a Waistband' },
  { id: 'choose', label: 'How to Choose Fabric for Pleated Skirts' },
  { id: 'best-knife', label: 'Best Fabrics for Knife Pleats' },
  { id: 'best-box', label: 'Best Fabrics for Box Pleats' },
  { id: 'yardage', label: 'How to Estimate Fabric Yardage' },
  { id: 'panels', label: 'How to Calculate Fabric for Multiple Panels' },
  { id: 'mistakes-measure', label: 'How to Avoid Fabric Measurement Mistakes' },
  { id: 'mistakes-sew', label: 'Common Pleated Skirt Sewing Mistakes' },
  { id: 'tips', label: 'Tips for Making Even Pleats' },
  { id: 'customize', label: 'How to Customize a Pleated Skirt' },
  { id: 'example', label: 'Pleated Skirt Measurement Example' },
  { id: 'assumptions', label: "Understanding the Calculator's Assumptions" },
  { id: 'checklist', label: 'Pleated Skirt Fabric Cutting Checklist' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'pleated-skirt-faq', label: 'Frequently Asked Questions' },
];

export const PLEATED_SKIRT_FAQS: readonly FAQItem[] = [
  {
    question: 'How much fabric do I need for a pleated skirt?',
    answer:
      'Flat pleated width ≈ W + 2ND (often 3× waist for full-depth folds), plus 2Sa for a joining seam; length = skirt + hem + top Sa.',
  },
  {
    question: 'How do I calculate the number of pleats?',
    answer: 'N = round(W / P). Visible width then adjusts to P′ = W / N.',
  },
  {
    question: 'How wide should pleats be?',
    answer:
      'Common visible widths are a few centimeters; choose P so N is a practical whole number around your waist.',
  },
  {
    question: 'What is the difference between knife and box pleats?',
    answer:
      'Knife folds face one direction; box folds meet symmetrically. This tool uses the same U = 2D take-up model for both.',
  },
  {
    question: 'How do I measure for a pleated skirt?',
    answer:
      'Measure waist where the band sits and length from that line to the hem.',
  },
  {
    question: 'How much fabric is needed for knife pleats?',
    answer:
      'Full-depth knife: about 3× visible width per pleat, or W + 2ND with D = P′.',
  },
  {
    question: 'How much fabric is needed for box pleats?',
    answer:
      'Same take-up model here: W + 2ND. Adjust D if your box folds are shallower or deeper.',
  },
  {
    question: 'How do I calculate pleat depth?',
    answer:
      'Fold depth D is each fold face. Empty in this tool defaults D to adjusted visible width.',
  },
  {
    question: 'How do I calculate pleat width?',
    answer: 'Enter desired visible width P; after rounding N, use P′ = W/N.',
  },
  {
    question: 'What is pleat take-up?',
    answer: 'Hidden fabric in folds: per pleat U = 2D; total take-up = N·U.',
  },
  {
    question: 'How do I calculate fabric width for pleats?',
    answer: 'Flat width = W + N·U = W + 2ND, then add 2Sa for one side seam.',
  },
  {
    question: 'How do I calculate skirt length?',
    answer: 'Finished length from waist line to hem; cutting length adds hem + top Sa.',
  },
  {
    question: 'How much seam allowance should I add?',
    answer:
      'Commonly 1–1.5 cm per edge. This calculator treats Sa as per-edge and applies it consistently.',
  },
  {
    question: 'How much hem allowance should I use?',
    answer: 'Often 2–5 cm depending on hem style; enter your preferred hem allowance.',
  },
  {
    question: 'How do I calculate a waistband?',
    answer: 'Length = W + overlap + 2Sa. Folded width = 2B + 2Sa.',
  },
  {
    question: 'How wide should a skirt waistband be?',
    answer: 'Finished thickness B is a design choice; cutting width depends on folded vs single-layer.',
  },
  {
    question: 'How long should waistband fabric be?',
    answer: 'At least waist + closure overlap + seam at each end.',
  },
  {
    question: 'How do I measure waist circumference?',
    answer: 'Tape snug but not tight at the finished waistband position.',
  },
  {
    question: 'How many pleats should a skirt have?',
    answer: 'Whatever whole N fits W/P after rounding — try 8–16 for many adult waists.',
  },
  {
    question: 'Can I make a pleated skirt without a pattern?',
    answer:
      'Yes for a simple rectangle: cut flat width × length, mark pleats, sew a join, add a waistband.',
  },
  {
    question: 'How do I make evenly spaced pleats?',
    answer: 'Mark P′ intervals on the waist edge and transfer fold lines with a ruler or gauge.',
  },
  {
    question: 'How do I fold knife pleats?',
    answer: 'Fold each pleat in the same direction so all folds face one way.',
  },
  {
    question: 'How do I fold box pleats?',
    answer: 'Bring both sides toward (or away from) a center so the face is symmetrical.',
  },
  {
    question: 'How do I press pleats permanently?',
    answer: 'Press with appropriate heat/steam for the fiber; some fabrics need a cooler iron or pressing cloth.',
  },
  {
    question: 'What fabric is best for a pleated skirt?',
    answer: 'Medium-weight woven fabrics that press well — wool blends, cotton, linen mixes.',
  },
  {
    question: 'Can I make pleats with cotton fabric?',
    answer: 'Yes; cotton presses crisply though soft cotton may relax without stay-stitching or interfacing.',
  },
  {
    question: 'How do I calculate fabric yardage?',
    answer:
      'Convert cutting length (× panels if needed) to meters/yards. Panel estimate in this tool is a guide only.',
  },
  {
    question: 'How do I calculate fabric for a long skirt?',
    answer: 'Use a longer finished length; fabric length scales with Ls + hem + Sa.',
  },
  {
    question: 'How do I calculate fabric for a short skirt?',
    answer: 'Same formulas with a shorter Ls — width is driven by pleats, not length.',
  },
  {
    question: 'How do I make a pleated skirt with multiple panels?',
    answer:
      'Split cutting width across bolt width; add seam allowances at each join. Enable panel estimate for a rough count.',
  },
  {
    question: 'How do I measure the finished waist?',
    answer: 'Finished waist is the circumference after pleating — usually your body waist or slightly ease.',
  },
  {
    question: 'Why does a pleated skirt require extra fabric?',
    answer: 'Folds hide fabric (take-up); full-depth pleats often need about three times the visible width.',
  },
  {
    question: 'How much fabric is hidden inside pleats?',
    answer: 'Total take-up ≈ 2ND for this model.',
  },
  {
    question: 'Can pleat width vary across a skirt?',
    answer: 'Yes in couture work; this calculator assumes equal pleats.',
  },
  {
    question: 'Should I include seam allowance in pleat measurements?',
    answer:
      'No — P and W are finished. Seam allowance is added separately to cutting dimensions.',
  },
  {
    question: 'How do I calculate the required cutting width?',
    answer: 'Flat pleated width + 2Sa for one joining seam (this tool’s default).',
  },
  {
    question: 'Can I use inches instead of centimeters?',
    answer: 'Yes — switch units; math runs in cm internally.',
  },
  {
    question: 'How do I estimate fabric for a child\'s pleated skirt?',
    answer: 'Use the child’s waist and length with the same formulas; smaller W lowers fabric width.',
  },
  {
    question: 'How do I calculate waistband overlap?',
    answer: 'Add the overlap needed for buttons or hooks to waist + end seams.',
  },
  {
    question: 'How do I avoid uneven pleats?',
    answer: 'Accurate marking, consistent fold depth, and basting before pressing help keep spacing even.',
  },
];
