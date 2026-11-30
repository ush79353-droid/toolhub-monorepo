import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOFA_SIZE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a Sofa Size Calculator?' },
  { id: 'how-to-use', label: 'How to Use the Sofa Size Calculator' },
  { id: 'measure', label: 'How to Measure a Sofa' },
  { id: 'width', label: 'How to Measure Sofa Width' },
  { id: 'depth', label: 'How to Measure Sofa Depth' },
  { id: 'height', label: 'How to Measure Sofa Height' },
  { id: 'seat-width', label: 'How to Calculate Usable Seat Width' },
  { id: 'standard', label: 'Standard Sofa Sizes Explained' },
  { id: 'loveseat', label: 'Loveseat vs Two-Seater Sofa' },
  { id: 'three', label: 'Three-Seater Sofa Dimensions' },
  { id: 'sectional', label: 'Sectional Sofa Dimensions' },
  { id: 'lshape', label: 'L-Shaped Sofa Measurements' },
  { id: 'choose', label: 'How to Choose a Sofa for Your Room' },
  { id: 'clearance', label: 'How Much Space Around a Sofa?' },
  { id: 'vs-room', label: 'Sofa Size vs Room Size' },
  { id: 'coverage', label: 'How to Calculate Sofa Floor Coverage' },
  { id: 'door', label: 'How to Measure Doorways for Delivery' },
  { id: 'hall', label: 'How to Measure Hallways' },
  { id: 'stairs', label: 'Sofa Delivery Through Staircases' },
  { id: 'elev', label: 'Measuring an Elevator for Delivery' },
  { id: 'depth-choice', label: 'How to Choose Sofa Depth' },
  { id: 'seat-h', label: 'Seat Height and Seating Comfort' },
  { id: 'units', label: 'Sofa Sizes in Inches vs Centimeters' },
  { id: 'mistakes', label: 'Common Sofa Measurement Mistakes' },
  { id: 'examples', label: 'Practical Sofa Sizing Examples' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'ss-faq', label: 'Frequently Asked Questions' },
];

export const SOFA_SIZE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate sofa size?',
    answer:
      'Measure overall width, depth, and height. Usable seat width = overall width − left arm − right arm. Footprint ≈ width × depth for a rectangular sofa.',
  },
  {
    question: 'What are standard sofa dimensions?',
    answer:
      'Ranges vary: three-seaters often ~180–230 cm wide and ~85–100 cm deep. Treat these as indicative, not guarantees.',
  },
  {
    question: 'How wide is a three-seater sofa?',
    answer:
      'Commonly around 180–230 cm (about 70–90 in), depending on arms and design.',
  },
  {
    question: 'What is the average depth of a couch?',
    answer:
      'Many sofas fall near 85–100 cm overall depth; lounge styles run deeper.',
  },
  {
    question: 'How do I measure my sofa?',
    answer:
      'Measure outermost width, front-to-back depth, floor-to-top height, seat height, and seat depth separately.',
  },
  {
    question: 'How do I measure seat width?',
    answer:
      'Measure between the inner faces of the armrests, or compute overall width minus both arm widths.',
  },
  {
    question: 'What is the difference between couch width and seat width?',
    answer:
      'Overall width includes arms; usable seat width excludes them.',
  },
  {
    question: 'How much space should be left around a sofa?',
    answer:
      'Many planners leave ~30–60 cm walking clearance where possible; use your own clearance inputs here.',
  },
  {
    question: 'How do I know whether a sofa fits my living room?',
    answer:
      'Compare sofa W×D to usable room L×W after wall clearances in both orientations.',
  },
  {
    question: 'How do I calculate sofa floor area?',
    answer:
      'For a rectangle: A = W × D. For L-shapes: A₁ + A₂ − overlap.',
  },
  {
    question: 'What is the best sofa size for a small living room?',
    answer:
      'Favor shallower depths and shorter widths that still leave walking clearance; check both orientations.',
  },
  {
    question: 'What sofa size should I choose for a large living room?',
    answer:
      'Scale seating to conversation distance and avoid oversized footprints that dominate circulation.',
  },
  {
    question: 'What is the difference between a loveseat and a sofa?',
    answer:
      'Loveseats are typically two-person and shorter; sofas usually seat three or more.',
  },
  {
    question: 'What are sectional sofa dimensions?',
    answer:
      'Sectionals vary widely; measure each module and subtract overlapping corner area.',
  },
  {
    question: 'Will my sofa fit through a doorway?',
    answer:
      'This tool screens basic face-on dimensions only. Tilting, turns, and obstacles need a route survey—never a guarantee.',
  },
  {
    question: 'How do I measure a doorway for furniture delivery?',
    answer:
      'Measure clear opening width and height, then subtract frame or trim reductions.',
  },
  {
    question: 'Can a sofa fit around a hallway corner?',
    answer:
      'Corners need turning geometry beyond a straight hallway width check—flagged as needing further route measurements.',
  },
  {
    question: 'How do I check staircase clearance?',
    answer:
      'Compare sofa dimensions to stair width/height and landing size; railings and pitch often require on-site assessment.',
  },
  {
    question: 'Can a sofa fit inside an elevator?',
    answer:
      'Check both the door opening and the cabin interior in three dimensions.',
  },
  {
    question: 'How can I choose the right seat depth?',
    answer:
      'Shallower seats suit upright sitting; deeper seats suit lounging—balance with overall room depth.',
  },
  {
    question: 'What is a comfortable sofa seat height?',
    answer:
      'Many adults prefer roughly 40–50 cm seat height; personal mobility needs vary.',
  },
  {
    question: 'What is the difference between overall height and seat height?',
    answer:
      'Overall height is floor to the tallest point; seat height is floor to the seating surface.',
  },
];
