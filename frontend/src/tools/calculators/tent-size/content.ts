import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TENT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Tent Size Calculator?' },
  { id: 'why', label: 'Why Tent Sizing Matters' },
  { id: 'choose', label: 'How to Choose the Right Tent Size' },
  { id: 'per-guest', label: 'Tent Area Per Guest' },
  { id: 'theater', label: 'Theater-Style Seating' },
  { id: 'banquet', label: 'Banquet-Style Seating' },
  { id: 'cocktail', label: 'Cocktail Reception Layouts' },
  { id: 'classroom', label: 'Classroom Seating' },
  { id: 'conference', label: 'Conference Seating' },
  { id: 'tables', label: 'Rectangular vs Round Dining Tables' },
  { id: 'weddings', label: 'Tent Size for Weddings' },
  { id: 'parties', label: 'Tent Size for Birthday Parties' },
  { id: 'corporate', label: 'Tent Size for Corporate Gatherings' },
  { id: 'dinners', label: 'Tent Size for Outdoor Dinners' },
  { id: 'dance', label: 'Dance Floor Requirements' },
  { id: 'stage', label: 'Stage Requirements' },
  { id: 'buffet', label: 'Buffet Station Requirements' },
  { id: 'bar', label: 'Bar and Service Area Requirements' },
  { id: 'waiter', label: 'Catering and Waiter Stations' },
  { id: 'density', label: 'Seating Density and Guest Comfort' },
  { id: 'safety', label: 'Tent Size Safety Considerations' },
  { id: 'access', label: 'Accessible Circulation Routes' },
  { id: 'exits', label: 'Emergency Exits' },
  { id: 'weather', label: 'Weather Considerations' },
  { id: 'site', label: 'Site Measurements and Tent Installation' },
  { id: 'convert', label: 'Tent Size Conversion Between Feet and Meters' },
  { id: 'table', label: 'Standard Tent Size Reference Table' },
  { id: 'manual', label: 'How to Calculate Tent Area Manually' },
  { id: 'example', label: 'Example Tent Calculations' },
  { id: 'limits', label: 'Calculator Assumptions and Limitations' },
  { id: 'tent-faq', label: 'Frequently Asked Questions' },
];

export const TENT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate tent size?',
    answer:
      'Multiply guests by an area-per-guest planning factor, add service and amenity areas, then pick an example tent whose floor area meets or exceeds the total.',
  },
  {
    question: 'How many square feet do I need per guest?',
    answer:
      'Common planning ranges are about 7–20 sq ft depending on layout (cocktail vs conference). Treat them as editable assumptions, not codes.',
  },
  {
    question: 'What size tent do I need for 20 guests?',
    answer:
      'At 12 sq ft banquet planning without extras: 240 sq ft—often covered by a listed 20×20 ft example (400 sq ft). Layout still matters.',
  },
  {
    question: 'What size tent do I need for 30 guests?',
    answer:
      'Banquet at 12 sq ft ≈ 360 sq ft before bars or dance floors. Confirm with furniture footprints and aisles.',
  },
  {
    question: 'What size tent do I need for 50 guests?',
    answer:
      'Banquet at 12 sq ft ≈ 600 sq ft for seating alone. Add service zones; the worked example with one bar/buffet/waiter totals 820 sq ft.',
  },
  {
    question: 'What size tent do I need for 75 guests?',
    answer:
      'Banquet seating alone ≈ 900 sq ft at 12 sq ft/guest—before extras. Use the calculator with your amenities.',
  },
  {
    question: 'What size tent do I need for 100 guests?',
    answer:
      'Banquet seating alone ≈ 1,200 sq ft at 12 sq ft/guest. A 20×40 ft tent is only 800 sq ft and usually too small for banquet seating of 100.',
  },
  {
    question: 'What size tent do I need for 150 guests?',
    answer:
      'Rough banquet seating ≈ 1,800 sq ft plus service and dance areas. Larger frame tents or multiples may be required.',
  },
  {
    question: 'What size tent do I need for 200 guests?',
    answer:
      'Banquet seating alone ≈ 2,400 sq ft at 12 sq ft/guest—before bars, buffets, or stages.',
  },
  {
    question: 'What size tent do I need for 300 guests?',
    answer:
      'Banquet seating alone ≈ 3,600 sq ft at 12 sq ft/guest. Work with a rental company on clear-span options and egress.',
  },
  {
    question: 'What is the difference between banquet and theater seating?',
    answer:
      'Theater is denser rows facing a stage (~8 sq ft/guest planning). Banquet uses dining tables with more circulation (~12 sq ft/guest planning).',
  },
  {
    question: 'What tent size is suitable for a wedding?',
    answer:
      'Weddings often need banquet seating plus dance floor, head table, bars, and photo areas—budget more than seating alone.',
  },
  {
    question: 'How much space should I allow for buffet tables?',
    answer:
      'This tool defaults to about 100 sq ft per buffet station including working access—edit the footprint to match your caterer.',
  },
  {
    question: 'How much space does a bar require?',
    answer:
      'Default planning footprint is 100 sq ft per bar including immediate access. Real bars vary widely.',
  },
  {
    question: 'How much space is needed for a dance floor?',
    answer:
      'Either set length×width or estimate dancers × sq ft per dancer (default 4.5). Do not assume every guest dances at once.',
  },
  {
    question: 'How do I calculate stage area?',
    answer:
      'Stage area = length × width (convert meters to feet first if needed).',
  },
  {
    question: 'What is the smallest tent size for 100 people?',
    answer:
      'It depends on seating density and extras. Theater packing needs less floor than banquet with a dance floor—never quote one universal size.',
  },
  {
    question: 'Can I fit 100 people in a 20 × 40 ft tent?',
    answer:
      'A 20×40 tent is 800 sq ft. At 12 sq ft banquet planning that is only ~66 seats before aisles and service—usually not for 100 banquet guests.',
  },
  {
    question: 'What is the area of a 30 × 40 ft tent?',
    answer: '30 × 40 = 1,200 square feet (~111.5 m²).',
  },
  {
    question: 'What is the area of a 40 × 60 ft tent?',
    answer: '40 × 60 = 2,400 square feet (~223 m²).',
  },
  {
    question: 'How do I convert square feet to square meters?',
    answer:
      'Multiply square feet by 0.09290304. This calculator also displays totals in m².',
  },
  {
    question: 'How do I choose a tent for an outdoor party?',
    answer:
      'Start with guest layout and amenities, then check site slope, stakes/ballast, wind ratings, and weather sidewalls with your rental provider.',
  },
  {
    question: 'Should I add extra space for walkways?',
    answer:
      'Many area-per-guest factors already embed some circulation. If yours are tight, raise contingency or override sq ft/guest.',
  },
  {
    question: 'How much contingency space should I allow?',
    answer:
      'Common planning cushions are 0–15%. Use more when furniture is unknown or accessibility routes need emphasis.',
  },
  {
    question: 'Can tent dimensions affect seating layout?',
    answer:
      'Yes—narrow tents, center poles, and entrance placement can block tables even when total area looks sufficient.',
  },
  {
    question: 'What should I consider before renting a tent?',
    answer:
      'Site survey, underground utilities, delivery access, permits, flooring, HVAC/lighting power, and insurance.',
  },
  {
    question: 'Are tent poles included in the usable area?',
    answer:
      'Gross floor area includes pole footprints and often unusable pockets. Clear-span tents usually offer more flexible layouts.',
  },
  {
    question: 'Does tent shape affect guest capacity?',
    answer:
      'Yes. Square vs long rectangles change aisle patterns and dance-floor placement even at equal square footage.',
  },
  {
    question: 'How accurate are tent size calculators?',
    answer:
      'They are arithmetic planning aids. Real capacity depends on furniture, codes, and professional layout drawings.',
  },
  {
    question: 'Do local fire and occupancy rules affect tent size?',
    answer:
      'Often yes—egress widths, occupancy loads, and flame ratings can require more space or different structures than a simple area estimate.',
  },
];
