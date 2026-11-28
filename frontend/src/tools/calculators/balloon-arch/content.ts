import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BALLOON_ARCH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Balloon Arch Calculator' },
  { id: 'what', label: 'What Is a Balloon Arch Calculator?' },
  { id: 'need', label: 'Do You Need a Balloon Arch?' },
  { id: 'how-make', label: 'How to Make a Balloon Arch' },
  { id: 'types', label: 'Types of Balloon Arches' },
  { id: 'regular-vs', label: 'Regular vs. Clustered Balloon Arches' },
  { id: 'measure-h', label: 'How to Measure Balloon Arch Height' },
  { id: 'measure-w', label: 'How to Measure Balloon Arch Width' },
  { id: 'length', label: 'How to Calculate Balloon Arch Length' },
  { id: 'how-many', label: 'How Many Balloons Are Needed for an Arch?' },
  { id: 'choose-d', label: 'Choosing Balloon Diameter' },
  { id: 'sizes', label: 'Understanding Balloon Sizes' },
  { id: 'spacing', label: 'How Balloon Spacing Affects Quantity' },
  { id: 'clusters-calc', label: 'How to Calculate Balloon Clusters' },
  { id: 'per-cluster', label: 'How Many Balloons per Cluster?' },
  { id: 'four-cluster', label: 'How to Make a Four-Balloon Cluster' },
  { id: 'extras', label: 'How to Calculate Extra Balloons' },
  { id: 'cost', label: 'Balloon Arch Cost Estimation' },
  { id: 'packs', label: 'How to Calculate Balloon Pack Requirements' },
  { id: 'colors', label: 'Choosing Balloon Colors' },
  { id: 'combos', label: 'Balloon Color Combinations' },
  { id: 'materials', label: 'Balloon Arch Materials Checklist' },
  { id: 'frames', label: 'Balloon Arch Frames and Supports' },
  { id: 'indoor-out', label: 'Indoor vs. Outdoor Balloon Arches' },
  { id: 'time', label: 'How Long Does It Take to Assemble a Balloon Arch?' },
  { id: 'stable', label: 'How to Keep a Balloon Arch Stable' },
  { id: 'mistakes', label: 'Common Balloon Arch Mistakes' },
  { id: 'diy-pro', label: 'DIY vs. Professional Balloon Arch' },
  { id: 'safety', label: 'Balloon Arch Safety and Environmental Considerations' },
  { id: 'example', label: 'Example Balloon Arch Calculation' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ba-faq', label: 'Frequently Asked Questions' },
];

export const BALLOON_ARCH_FAQS: readonly FAQItem[] = [
  {
    question: 'How many balloons do I need for a balloon arch?',
    answer:
      'Estimate the arch centerline length, divide by spacing (packing factor × inflated diameter for a regular arch, or cluster spacing for clustered), then add an extra allowance. Counts are geometric estimates, not guarantees.',
  },
  {
    question: 'How do I calculate balloon arch length?',
    answer:
      'Default half-ellipse uses Ramanujan’s circumference approximation halved with a=W/2 and b=H. Semicircle uses L=πW/2. Or enter a measured centerline for irregular installs.',
  },
  {
    question: 'How many balloons do I need for a 10-foot arch?',
    answer:
      'Convert 10 ft to meters as width (or height, depending on how you define the span), choose geometry and diameter, then run the regular or clustered formulas. There is no single universal count.',
  },
  {
    question: 'How many balloons are needed for a 6-foot arch?',
    answer:
      'Same process: set dimensions, diameter, packing or cluster settings, and extras. A 6-foot span with large balloons needs fewer pieces than the same span with small balloons.',
  },
  {
    question: 'How many balloons do I need for a 12-foot arch?',
    answer:
      'Enter 12 ft (or metric equivalent) as width/height, select geometry, and compute. Clustered arches multiply cluster count by balloons per cluster.',
  },
  {
    question: 'What size balloons should I use for a balloon arch?',
    answer:
      'Common inflated sizes include about 5–12 inches for garlands and arches; larger 16–18 inch balloons create bolder looks with fewer pieces. Always use inflated diameter, not just the printed bag size.',
  },
  {
    question: 'Can I use different balloon sizes?',
    answer:
      'Yes in real décor. This calculator models one primary inflated diameter for spacing. Mixed sizes usually need a denser hand-built approach than a single-size formula.',
  },
  {
    question: 'How many balloons are needed for a clustered arch?',
    answer:
      'Estimate clusters as ⌈L / S_cluster⌉ then multiply by balloons per cluster (3–6). S_cluster defaults to a factor × diameter so spacing is not assumed from cluster size alone.',
  },
  {
    question: 'How many balloons are in one cluster?',
    answer:
      'Common clusters use 3, 4, 5, or 6 balloons. This tool defaults to 4. Technique and look preference drive the choice.',
  },
  {
    question: 'How much does a DIY balloon arch cost?',
    answer:
      'Multiply recommended balloons by your unit price, or buy packs and use pack pricing. Add optional materials. Local prices vary—enter your own costs.',
  },
  {
    question: 'How much does a professional balloon arch cost?',
    answer:
      'Professionals charge for design, labor, delivery, and install—often far more than balloon materials alone. This calculator estimates materials, not vendor quotes.',
  },
  {
    question: 'How do I make a balloon arch at home?',
    answer:
      'Plan size and count, inflate consistently, build clusters or a line on fishing line/tape, mount on a frame or wall hooks, and secure bases. Practice on a short section first.',
  },
  {
    question: 'Can I make a balloon arch without a frame?',
    answer:
      'Yes—using wall hooks, command strips rated for load, or fishing line between fixed points. Outdoor installs usually need a sturdier frame and weights.',
  },
  {
    question: 'Can I make a balloon arch without helium?',
    answer:
      'Most decorative arches are air-filled on a frame or line. Helium is not required for a standard structural arch and floats differently than a framed design.',
  },
  {
    question: 'What materials do I need for a balloon arch?',
    answer:
      'Balloons, inflation method, decorating strip or line, glue dots, optional frame, weights, and ribbon. Add labor/transport if budgeting a full project.',
  },
  {
    question: 'How long does a balloon arch last?',
    answer:
      'Air-filled latex often looks good for a day or two indoors; heat, sun, and friction shorten life. Qualatex/professional latex and proper inflation help, but results vary.',
  },
  {
    question: 'How long does it take to make a balloon arch?',
    answer:
      'Small DIY arches may take 1–3 hours including inflation; large clustered installs can take much longer. Build time is not computed by this tool.',
  },
  {
    question: 'How do I keep my balloon arch from falling?',
    answer:
      'Use a stable frame or solid anchors, weight the bases, avoid overloading tape, and keep outdoor arches out of strong wind when possible.',
  },
  {
    question: 'What is the best balloon size for an outdoor arch?',
    answer:
      'Slightly larger, well-inflated balloons on a rigid frame hold shape better outdoors, but wind still matters. Prefer air-filled framed arches over free helium outdoors.',
  },
  {
    question: 'How do I calculate balloon arch width?',
    answer:
      'Measure the clear span between the outer edges of the finished arch footprint. Enter that as width in the calculator.',
  },
  {
    question: 'How do I calculate balloon arch height?',
    answer:
      'Measure from the floor (or table) to the top of the curve. For a true semicircle, height should be about half the width.',
  },
  {
    question: 'How do I calculate balloon pack requirements?',
    answer:
      'Packs required = ⌈recommended balloons ÷ balloons per pack⌉. Leftover = purchased − recommended. Pack cost is separate from individual pricing mode.',
  },
  {
    question: 'How many extra balloons should I buy?',
    answer:
      'Many planners add about 10% for pops and defects. Adjust 0–100% based on experience and balloon quality.',
  },
  {
    question: 'How do I calculate balloon arch cost?',
    answer:
      'In individual mode: recommended × price per balloon (+ materials). In pack mode: packs × pack price (+ materials). Do not mix both into one balloon cost.',
  },
  {
    question: 'How do I choose balloon colors?',
    answer:
      'Match theme colors, then set proportions that sum to 100%. The planner allocates integer counts that sum exactly to the recommended total.',
  },
  {
    question: 'What is the difference between regular and clustered arches?',
    answer:
      'Regular estimates a single line spaced by k×diameter. Clustered estimates groups of 3–6 balloons along the centerline with a cluster spacing factor.',
  },
  {
    question: 'Can I reuse a balloon arch frame?',
    answer:
      'Yes—metal or PVC frames are often reused. Balloons are usually single-use latex; dispose of them responsibly.',
  },
  {
    question: 'Are helium balloons necessary for arches?',
    answer:
      'No for most framed or line-built arches. Helium is for floating arrangements and behaves differently.',
  },
  {
    question: 'How do I arrange balloon clusters?',
    answer:
      'Tie 3–6 balloons at the necks into a flower-like cluster, then attach clusters along the frame with overlapping colors for a full look.',
  },
  {
    question: 'How do I estimate balloons for an irregular arch?',
    answer:
      'Use measured centerline geometry: tape along the planned path, enter that length, then apply regular or clustered spacing as usual.',
  },
];
