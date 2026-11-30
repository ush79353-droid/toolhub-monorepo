import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QUILT_BINDING_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Quilt Binding Calculator' },
  { id: 'what', label: 'What Is a Quilt Binding Calculator?' },
  { id: 'how-work', label: 'How Does Quilt Binding Work?' },
  { id: 'what-bind', label: 'What Is Quilt Binding?' },
  { id: 'measure', label: 'How to Measure a Quilt for Binding' },
  { id: 'perimeter', label: 'How to Calculate Quilt Perimeter' },
  { id: 'how-much', label: 'How Much Binding Does a Quilt Need?' },
  { id: 'formula', label: 'Quilt Binding Length Formula' },
  { id: 'yardage', label: 'How to Calculate Quilt Binding Yardage' },
  { id: 'strips', label: 'What Are Binding Strips?' },
  { id: 'width', label: 'How Wide Should Quilt Binding Strips Be?' },
  { id: 'straight', label: 'Straight-Grain Binding Explained' },
  { id: 'bias', label: 'Bias Binding Explained' },
  { id: 'vs', label: 'Straight-Grain vs. Bias Binding' },
  { id: 'cut-straight', label: 'How to Cut Straight Binding Strips' },
  { id: 'cut-bias', label: 'How to Cut Bias Binding Strips' },
  { id: 'count', label: 'How to Calculate the Number of Binding Strips' },
  { id: 'fab-w', label: 'How to Calculate Fabric Width' },
  { id: 'fab-l', label: 'How to Calculate Fabric Length' },
  { id: 'seams', label: 'How to Account for Binding Seams' },
  { id: 'extra', label: 'How Much Extra Binding Should You Add?' },
  { id: 'join', label: 'How to Join Quilt Binding Strips' },
  { id: 'continuous', label: 'How to Make Continuous Bias Binding' },
  { id: 'cont-fab', label: 'How to Calculate Continuous Bias Binding Fabric' },
  { id: 'chart', label: 'Quilt Binding Fabric Yardage Chart' },
  { id: 'baby', label: 'How Much Binding for a Baby Quilt?' },
  { id: 'throw', label: 'How Much Binding for a Throw Quilt?' },
  { id: 'twin', label: 'How Much Binding for a Twin Quilt?' },
  { id: 'queen', label: 'How Much Binding for a Queen Quilt?' },
  { id: 'king', label: 'How Much Binding for a King Quilt?' },
  { id: 'waste', label: 'How to Reduce Fabric Waste' },
  { id: 'attach', label: 'How to Attach Quilt Binding' },
  { id: 'finish', label: 'How to Finish Quilt Binding' },
  { id: 'mistakes', label: 'Common Quilt Binding Mistakes' },
  { id: 'choose', label: 'How to Choose Binding Fabric' },
  { id: 'examples', label: 'Quilt Binding Calculation Examples' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'quilt-binding-faq', label: 'Frequently Asked Questions' },
];

export const QUILT_BINDING_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate quilt binding?',
    answer:
      'Perimeter P=2(W+L), then Lb=P+A. Straight: find strips N from WOF and join loss; Fl=N×S. Bias uses continuous square or diagonal strips.',
  },
  {
    question: 'How much binding do I need for a quilt?',
    answer:
      'At least the perimeter plus your chosen allowance (default 12 in in this tool).',
  },
  {
    question: 'How much binding for a 60 × 80-inch quilt?',
    answer:
      'P=280 in; with 12 in allowance Lb=292 in — then convert to strips/yardage from fabric width.',
  },
  {
    question: 'How do I calculate binding length?',
    answer: 'Lb = 2(W+L) + A.',
  },
  {
    question: 'How do I calculate the quilt perimeter?',
    answer: 'P = 2(W+L) for a rectangle.',
  },
  {
    question: 'How much extra binding should I add?',
    answer:
      'Often about 8–20 in total for joins and corners; this tool defaults to 12 in — adjust as needed.',
  },
  {
    question: 'How wide should quilt binding be?',
    answer:
      'Common cut widths are 2–2.5 in for double-fold binding; match your preferred finish.',
  },
  {
    question: 'Is 2.5 inches a good binding strip width?',
    answer:
      'Yes for many double-fold projects; narrower or wider strips change fabric depth Fl=N×S.',
  },
  {
    question: 'What is straight-grain binding?',
    answer:
      'Strips cut along the straight grain, usually across the usable width of fabric, then joined end to end.',
  },
  {
    question: 'What is bias binding?',
    answer:
      'Strips cut on the bias (often 45°) for stretch around curves; continuous or individual methods differ.',
  },
  {
    question: 'What is the difference between straight and bias binding?',
    answer:
      'Grain direction and stretch. Straight is efficient for straight edges; bias flexes better on curves.',
  },
  {
    question: 'When should I use bias binding?',
    answer:
      'Curved edges, scallops, or when you want more give in the binding.',
  },
  {
    question: 'How do I cut straight binding strips?',
    answer:
      'Cut across WOF at strip width S, join with diagonal or straight seams, accounting for join loss J.',
  },
  {
    question: 'How do I cut bias binding strips?',
    answer:
      'Use continuous tube bias from a square/rectangle or cut individual 45° strips across the fabric.',
  },
  {
    question: 'How many binding strips do I need?',
    answer:
      'Straight: N = ceil((Lb−J)/(F−J)) when F>J. Example: 292, F=42, J=2.5 → 8 strips.',
  },
  {
    question: 'How do I calculate fabric yardage for binding?',
    answer:
      'Straight: (N×S)/36 yards. Bias continuous: cutting square side / 36 (approx).',
  },
  {
    question: 'How many strips can I cut from a yard of fabric?',
    answer:
      'About 36/S strips of width S from one yard of length (if WOF is your strip length).',
  },
  {
    question: 'How much fabric do I need for continuous bias binding?',
    answer:
      'This tool uses Dcut = √(Lb·S)×1.15 as a documented estimate — not a lab guarantee.',
  },
  {
    question: 'How do I calculate binding for a queen quilt?',
    answer:
      'Enter queen W×L (preset ~90×100 in), strip width, fabric width, and allowance.',
  },
  {
    question: 'How do I calculate binding for a king quilt?',
    answer: 'Same formulas with king dimensions (preset ~110×110 in).',
  },
  {
    question: 'How much binding does a baby quilt need?',
    answer: 'Use baby preset or your size; perimeter drives Lb more than “baby” label.',
  },
  {
    question: 'How much binding does a throw quilt need?',
    answer: 'Preset ~60×70 in plus allowance, then strips from your WOF.',
  },
  {
    question: 'How do I join binding strips?',
    answer:
      'Often with a diagonal seam; set joining loss near the strip width for a typical mitered join.',
  },
  {
    question: 'How much fabric is lost in binding seams?',
    answer:
      'Each join loses about J in usable length; assembled length = N·F − (N−1)·J.',
  },
  {
    question: 'What is continuous bias binding?',
    answer:
      'A method that cuts a continuous spiral strip from a seamed tube of fabric.',
  },
  {
    question: 'Can I use straight binding on curved edges?',
    answer:
      'Possible on gentle curves with care; bias usually behaves better on tight curves.',
  },
  {
    question: 'How much binding fabric should I buy?',
    answer:
      'Use calculated yardage, then round up with the purchase increment if your shop cuts by the yard.',
  },
  {
    question: 'How do I calculate binding in centimeters?',
    answer: 'Switch units; math runs in inches internally and converts for display.',
  },
  {
    question: 'How do I convert binding inches to yards?',
    answer: 'Yards = inches / 36.',
  },
  {
    question: 'How can I reduce binding fabric waste?',
    answer:
      'Tune join loss, strip width, and purchase rounding; reuse leftovers for scrappy binding.',
  },
  {
    question: 'What fabric is best for quilt binding?',
    answer:
      'Stable quilting cotton for straight binding; bias can use the same with diagonal cut.',
  },
  {
    question: 'Can I make quilt binding from leftover fabric?',
    answer:
      'Yes if pieces are long enough after joins to reach Lb.',
  },
  {
    question: 'How do I attach binding to a quilt?',
    answer:
      'Typically sew to the front, miter corners, then hand or machine finish on the back.',
  },
  {
    question: 'How do I finish the corners of quilt binding?',
    answer:
      'Miter by folding at 45° at each corner so the binding turns cleanly.',
  },
  {
    question: 'How can I check whether I have enough binding?',
    answer:
      'Compare assembled strip length (or continuous estimate) to Lb; keep a little spare.',
  },
];
