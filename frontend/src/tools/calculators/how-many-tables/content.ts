import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HOW_MANY_TABLES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'What Is a How Many Tables Calculator?' },
  { id: 'rect-people', label: 'How Many People Can Sit at a Rectangular Table?' },
  { id: 'round-people', label: 'How Many People Can Sit at a Round Table?' },
  { id: 'how-capacity', label: 'How to Calculate Table Seating Capacity' },
  { id: 'wedding', label: 'How Many Tables Are Needed for a Wedding?' },
  { id: 'guests-50', label: 'How Many Tables for 50 Guests?' },
  { id: 'guests-100', label: 'How Many Tables for 100 Guests?' },
  { id: 'guests-150', label: 'How Many Tables for 150 Guests?' },
  { id: 'guests-200', label: 'How Many Tables for 200 Guests?' },
  { id: 'standard-dims', label: 'Standard Dining Table Dimensions' },
  { id: 'round-sizes', label: 'Round Table Sizes Explained' },
  { id: 'rect-sizes', label: 'Rectangular Table Sizes Explained' },
  { id: 'space-person', label: 'How Much Space Does Each Person Need?' },
  { id: 'comfort', label: 'Comfortable Seating Arrangements' },
  { id: 'reception', label: 'Planning Wedding Reception Tables' },
  { id: 'restaurant', label: 'Restaurant Seating Layouts' },
  { id: 'banquet', label: 'Banquet Seating Arrangements' },
  { id: 'how-to-use', label: 'How to Use the Calculator' },
  { id: 'ex-rect-8', label: 'Example: Eight-Seater Rectangular Table' },
  { id: 'ex-round-8', label: 'Example: Eight-Seater Round Table' },
  { id: 'round-vs-rect', label: 'Choosing Between Round and Rectangular Tables' },
  { id: 'rental', label: 'Table Rental Budget Planning' },
  { id: 'spacing', label: 'Planning Space Between Tables' },
  { id: 'mistakes', label: 'Common Table Seating Mistakes' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'how-many-tables-faq', label: 'Frequently Asked Questions' },
];

export const HOW_MANY_TABLES_FAQS: readonly FAQItem[] = [
  {
    question: 'How many people can sit at a six-foot table?',
    answer:
      'A 6 ft (≈183 cm) rectangular table with two long sides and ~60 cm per person often seats about ⌊183/60⌋ × 2 ≈ 6 people before end seats. Add end chairs only if those ends are usable.',
  },
  {
    question: 'How many people can sit at an eight-foot table?',
    answer:
      'An 8 ft (≈244 cm) table at 60 cm/person yields about ⌊244/60⌋ = 4 per long side → 8 seats with ends empty, or 10 with one seat per end.',
  },
  {
    question: 'How many people fit around a 60-inch round table?',
    answer:
      'Diameter 60 in ≈ 152.4 cm. Seats ≈ ⌊πD / space⌋. At 60 cm/person that is about 7–8 geometric seats; practical counts may be lower.',
  },
  {
    question: 'How many people fit around a 72-inch round table?',
    answer:
      '72 in ≈ 182.9 cm → circumference ≈ 575 cm → ⌊575/60⌋ ≈ 9 seats at standard spacing. Confirm with your chair width and place settings.',
  },
  {
    question: 'How many tables do I need for 100 guests?',
    answer:
      'Tables = ⌈guests / seats per table⌉. With 8-seat tables: ⌈100/8⌉ = 13 tables (104 seats, 4 unused).',
  },
  {
    question: 'How many tables do I need for 150 guests?',
    answer:
      'At 8 seats/table: ⌈150/8⌉ = 19 tables. At 10 seats/table: 15 tables. Always match seats-per-table to your actual furniture.',
  },
  {
    question: 'How many tables do I need for 200 guests?',
    answer:
      'At 8/table → 25 tables; at 10/table → 20. Mixed inventory is common—use the mixed-table mode to sum groups.',
  },
  {
    question: 'How many tables do I need for a wedding?',
    answer:
      'Start from guest count and seats per table, then add reserved seats for gifts, photo props, or empty VIP places. Event type alone does not change math here.',
  },
  {
    question: 'How do I calculate seating capacity?',
    answer:
      'Rectangular: floor(length / space) × accessible long sides + end seats. Round: floor(π × diameter / space). Units convert to cm first.',
  },
  {
    question: 'What is the ideal seating space per person?',
    answer:
      'This tool defaults to 60 cm as a planning assumption, with compact 50 cm and spacious 75 cm presets. They are editable—not universal ergonomic standards.',
  },
  {
    question: 'How wide should a dining table be?',
    answer:
      'Width mainly affects place settings and aisle clearance, not long-side seat counts in this model. Enter width for diagrams and footprint estimates.',
  },
  {
    question: 'How much space is needed around a dining table?',
    answer:
      'Clearance for chairs and circulation is often on the order of ~90 cm, but venues differ. Footprint estimates here are preliminary—not a fire-safety approval.',
  },
  {
    question: 'Are round or rectangular tables better for weddings?',
    answer:
      'Neither is universally better. Round tables favor conversation; rectangular tables pack efficiently. Compare capacity and rental cost for your layout.',
  },
  {
    question: 'How do I calculate the diameter of a round table for N seats?',
    answer:
      'Required diameter ≈ (N × space per person) / π. Example: 8 × 60 / π ≈ 152.8 cm.',
  },
  {
    question: 'How much table length does each person need?',
    answer:
      'Use your planning space (e.g., 60 cm). Required length for two long sides ≈ ceil(N/2) × space when ends are unused.',
  },
  {
    question: 'How do I calculate an eight-seater table size?',
    answer:
      'Rectangular long-sides only: 4 × space × 2 sides → length ≈ 240 cm at 60 cm/person. Round: D ≈ 152.8 cm.',
  },
  {
    question: 'How many tables fit in a banquet hall?',
    answer:
      'Area footprints help screen space but ignore columns, exits, and aisles. Use professional layout for final counts.',
  },
  {
    question: 'How do I estimate table rental costs?',
    answer:
      'Tables × price + chairs × price + setup/delivery, then optional discount and tax. Cost per guest = total ÷ guests when guests > 0.',
  },
  {
    question: 'How do I arrange tables for an event?',
    answer:
      'Decide capacity first, then place tables with circulation paths. This calculator sizes counts—it does not generate a floor plan.',
  },
  {
    question: 'How do I calculate seats for mixed table sizes?',
    answer:
      'Sum quantity × seats for each group. Compare to guests to see additional seats needed.',
  },
];
