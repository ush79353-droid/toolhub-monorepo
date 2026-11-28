import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUILT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Quilt Calculator' },
  { id: 'what', label: 'What Is a Quilt Calculator?' },
  { id: 'how', label: 'How Does the Quilt Calculator Work?' },
  { id: 'use', label: 'How to Use the Quilt Calculator' },
  { id: 'backing', label: 'What Is Quilt Backing?' },
  { id: 'batting', label: 'What Is Quilt Batting?' },
  { id: 'vs', label: 'Quilt Backing vs. Quilt Batting' },
  { id: 'measure', label: 'How to Measure a Quilt Top' },
  { id: 'width', label: 'How to Calculate Quilt Width' },
  { id: 'length', label: 'How to Calculate Quilt Length' },
  { id: 'how-much-back', label: 'How Much Quilt Backing Fabric Do I Need?' },
  { id: 'how-much-bat', label: 'How Much Batting Do I Need?' },
  { id: 'back-dims', label: 'How to Calculate Quilt Backing Dimensions' },
  { id: 'overhang-why', label: 'Why Additional Overhang Matters' },
  { id: 'overhang-how', label: 'How Much Overhang Should I Add?' },
  { id: 'bolt', label: 'How to Measure Fabric Bolt Width' },
  { id: 'widths', label: 'Standard Quilting Fabric Widths' },
  { id: 'orient', label: 'Directional vs. Non-Directional Fabric' },
  { id: 'orient-yard', label: 'How Fabric Orientation Affects Yardage' },
  { id: 'yard-back', label: 'How to Calculate Quilt Backing Yardage' },
  { id: 'yard-bat', label: 'How to Calculate Quilt Batting Requirements' },
  { id: 'panels', label: 'How to Calculate Fabric Panels' },
  { id: 'join', label: 'How to Join Quilt Backing Panels' },
  { id: 'seams', label: 'How to Include Seam Allowances' },
  { id: 'area', label: 'How to Calculate Fabric Area' },
  { id: 'yards', label: 'How to Convert Fabric Length to Yards' },
  { id: 'wideback', label: 'How to Choose Wide-Back Fabric' },
  { id: 'baby', label: 'How to Calculate Fabric for a Baby Quilt' },
  { id: 'throw', label: 'How to Calculate Fabric for a Throw Quilt' },
  { id: 'twin', label: 'How to Calculate Fabric for a Twin Quilt' },
  { id: 'queen', label: 'How to Calculate Fabric for a Queen Quilt' },
  { id: 'king', label: 'How to Calculate Fabric for a King Quilt' },
  { id: 'waste', label: 'How to Reduce Quilt Fabric Waste' },
  { id: 'cut', label: 'How to Cut Quilt Backing Fabric' },
  { id: 'prep-bat', label: 'How to Prepare Quilt Batting' },
  { id: 'mistakes', label: 'Common Quilt Measurement Mistakes' },
  { id: 'layout', label: 'How to Plan a Quilt Fabric Layout' },
  { id: 'ex-back', label: 'Quilt Backing Calculation Example' },
  { id: 'ex-bat', label: 'Quilt Batting Calculation Example' },
  { id: 'checklist', label: 'Quilt Fabric Measurement Checklist' },
  { id: 'estimates', label: 'Understanding Quilt Fabric Estimates' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'quilt-faq', label: 'Frequently Asked Questions' },
];

export const QUILT_FAQS: readonly FAQItem[] = [
  {
    question: 'How much fabric do I need for a quilt?',
    answer:
      'For backing/batting: size the layer as Wq+2O by Lq+2O, then buy panel count × cutting length based on bolt width.',
  },
  {
    question: 'How do I calculate quilt backing?',
    answer:
      'Wr=Wq+2O, Lr=Lq+2O. If bolt ≥ Wr, buy Lr; else join panels with T=2S take-up and buy N×Lr (or rotated if allowed).',
  },
  {
    question: 'How much backing fabric do I need for a queen quilt?',
    answer:
      'Use your queen top size (preset ~90×100 in) plus overhang and your bolt width — yardage depends on those inputs.',
  },
  {
    question: 'How much backing fabric do I need for a king quilt?',
    answer:
      'Enter king dimensions (preset ~110×110 in), overhang, and bolt width; wide-back often needs fewer panels.',
  },
  {
    question: 'How much batting do I need for a quilt?',
    answer:
      'Same Wr×Lr layer size. Roll width drives strip count; this tool does not apply woven seam loss to batting joins.',
  },
  {
    question: 'How big should quilt backing be?',
    answer:
      'At least quilt top plus overhang on every side — Wr = Wq+2O and Lr = Lq+2O.',
  },
  {
    question: 'How much larger should backing be than the quilt top?',
    answer:
      'Commonly several inches per side for basting/longarm; enter that as per-side overhang.',
  },
  {
    question: 'How much overhang should quilt backing have?',
    answer:
      'Often 3–8 in (≈8–20 cm) per side depending on quilting method — your project should decide.',
  },
  {
    question: 'What is the standard quilt backing width?',
    answer:
      'Quilting cotton is often ~42–44 in usable; wide-back may be 90–108 in. Always measure usable width.',
  },
  {
    question: 'How wide is quilting cotton?',
    answer:
      'Typically sold near 42–45 in; selvage and shrinkage reduce usable width.',
  },
  {
    question: 'What is wide-back quilting fabric?',
    answer:
      'Extra-wide yardage that can cover many quilts in one piece, reducing joins.',
  },
  {
    question: 'How do I calculate quilt yardage?',
    answer:
      'Convert total purchase length to yards (1 yd = 91.44 cm). Optional rounding uses ⅛, ¼, ½ yd or 1 m.',
  },
  {
    question: 'How do I calculate backing fabric panels?',
    answer:
      'N = max(1, ceil((span−T)/(B−T))) when B>T, with T=2S for backing.',
  },
  {
    question: 'Can I use one piece of fabric for quilt backing?',
    answer:
      'Yes when usable bolt width ≥ required layer width (or length if rotated).',
  },
  {
    question: 'How do I join quilt backing panels?',
    answer:
      'Sew panels with your chosen seam allowance; this calculator subtracts T=2S from assembled width.',
  },
  {
    question: 'What is directional fabric?',
    answer:
      'Print or nap that must keep a consistent orientation — this tool does not rotate those panels.',
  },
  {
    question: 'What is non-directional fabric?',
    answer:
      'Fabric that looks fine rotated 90°; the calculator picks the cheaper of two layouts.',
  },
  {
    question: 'Can I rotate quilt backing fabric?',
    answer:
      'Only when orientation is non-directional and the rotated layout remains feasible.',
  },
  {
    question: 'How do I measure a quilt?',
    answer:
      'Measure finished top width and length across the center; do not include intended overhang in those fields.',
  },
  {
    question: 'How much fabric do I need for a baby quilt?',
    answer:
      'Use the baby preset (~36×52 in) or your size, then add overhang and bolt width.',
  },
  {
    question: 'How much fabric do I need for a throw quilt?',
    answer: 'Preset ~60×70 in plus overhang; yardage follows bolt and orientation.',
  },
  {
    question: 'How much backing fabric do I need for a twin quilt?',
    answer: 'Preset ~70×90 in — run the calculator with your bolt and overhang.',
  },
  {
    question: 'How much batting do I need for a queen quilt?',
    answer:
      'Layer size = queen top + 2O each way; buy roll length based on strip count.',
  },
  {
    question: 'How much batting do I need for a king quilt?',
    answer:
      'Same formulas with king dimensions; wide batting rolls may reduce strips.',
  },
  {
    question: 'What is the difference between backing and batting?',
    answer:
      'Backing is the outer fabric layer; batting is the middle filler. Join rules differ — this tool treats them separately.',
  },
  {
    question: 'How do I calculate fabric width?',
    answer: 'Required layer width Wr = quilt width + 2 × overhang per side.',
  },
  {
    question: 'How do I calculate fabric length?',
    answer: 'Required layer length Lr = quilt length + 2 × overhang per side.',
  },
  {
    question: 'How many yards are in a meter?',
    answer: '1 m ≈ 1.0936 yd (this tool uses 1 yd = 0.9144 m).',
  },
  {
    question: 'Should I add seam allowance to quilt backing?',
    answer:
      'Yes when joining panels — enter panel seam allowance (per edge). Do not add it into overhang.',
  },
  {
    question: 'How do I calculate fabric overhang?',
    answer:
      'Decide per-side extra; width and length each grow by 2O.',
  },
  {
    question: 'How do I reduce quilt fabric waste?',
    answer:
      'Try non-directional rotation, wider bolts, and purchase rounding that matches store cuts.',
  },
  {
    question: 'How do I calculate fabric area?',
    answer: 'A = Wr × Lr — the layer rectangle, not always purchased fabric area.',
  },
  {
    question: 'What fabric width is best for quilt backing?',
    answer:
      'Wide enough to minimize joins for your Wr; 108 in wide-back often covers large quilts in one piece.',
  },
  {
    question: 'Can quilt batting be pieced together?',
    answer:
      'Sometimes, depending on fiber and method — estimates here are abutting strips with a warning.',
  },
  {
    question: 'How do I estimate fabric before buying it?',
    answer:
      'Enter finished top, overhang, usable bolt width, and orientation; use rounded purchase if your shop sells by the yard.',
  },
  {
    question: 'How much extra backing is needed for longarm quilting?',
    answer:
      'Often more overhang than hand/domestic basting — follow your longarmer’s request for per-side extra.',
  },
  {
    question: 'How do I calculate quilt backing for multiple panels?',
    answer:
      'Compute N from Wr, B, and T; purchase length ≈ N × Lr for directional full-width panels.',
  },
  {
    question: 'What is the difference between quilt dimensions and backing dimensions?',
    answer:
      'Quilt dims are the top; backing/batting dims include overhang on all sides.',
  },
  {
    question: 'How do I calculate yardage from inches?',
    answer: 'Yards = inches / 36 (or convert via cm: length_cm / 91.44).',
  },
  {
    question: 'What is the most economical fabric orientation?',
    answer:
      'For non-directional fabric, compare standard vs rotated layouts and pick the shorter purchase length.',
  },
];
