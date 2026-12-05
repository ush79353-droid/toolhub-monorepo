import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WHITE_CHRISTMAS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'wc-learning', label: 'Learning about White Christmas' },
  { id: 'wc-city', label: 'Will it snow in my city?' },
  { id: 'wc-stats', label: 'White Christmas statistics' },
  { id: 'wc-how', label: 'White Christmas calculator' },
  { id: 'wc-regions', label: 'White Christmas in different locations' },
  { id: 'wc-minneapolis', label: 'White Christmas in Minneapolis' },
  { id: 'wc-winter', label: 'White Christmas: winter conditions' },
  { id: 'wc-highlights', label: 'Historical Christmas highlights' },
  { id: 'wc-igloo', label: 'Can you build an igloo?' },
  { id: 'wc-faq', label: 'FAQs' },
];

export const WHITE_CHRISTMAS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is considered a White Christmas?',
    answer:
      'Definitions vary. Many U.S. climate offices treat a White Christmas as at least 1 inch of snow on the ground on the morning of December 25. Others use centimeters (e.g., ≥1 cm or ≥2.5 cm). This calculator lets you set the depth threshold explicitly.',
  },
  {
    question: 'How much snow is required for a White Christmas?',
    answer:
      'There is no single global rule. Common thresholds include ≥1 inch or ≥2.5 cm of snow depth on the ground. Fresh snowfall that day is a separate idea from snow already covering the ground.',
  },
  {
    question: 'How do I calculate White Christmas probability?',
    answer:
      'Historical probability = (qualifying Christmas days ÷ valid observed Christmas days) × 100. Only years with usable Dec 25 snow-depth observations count as valid. Missing years are excluded—not treated as snow-free.',
  },
  {
    question: 'Which locations have the highest chances of a White Christmas?',
    answer:
      'Cold continental interiors, higher latitudes, and elevated sites tend to show higher historical frequencies when long snow-depth records exist. Catalog stations here include Minnesota sites from MN DNR tables (e.g., Duluth and International Falls near the top of that list). Always cite the period and threshold.',
  },
  {
    question: 'Does snow need to fall on Christmas Day?',
    answer:
      'Not under the common “snow on the ground” definition. Snow that fell earlier can still create a White Christmas if enough remains on Dec 25 morning. Falling snow that day is optional under that definition.',
  },
  {
    question: 'Can existing snow cover count as a White Christmas?',
    answer:
      'Yes—when the definition is snow depth or snow cover on Dec 25. This tool’s historical mode follows that idea. Custom mode checks your entered depth against your chosen threshold.',
  },
  {
    question: 'Why do some cities rarely have a White Christmas?',
    answer:
      'Maritime climates, lower latitudes, mild December temperatures, and little persistent snow cover keep frequencies low. Short or incomplete observation records also limit what can be stated honestly.',
  },
  {
    question: 'How does elevation affect Christmas snowfall?',
    answer:
      'Higher elevations are often colder and can hold snow longer, raising the chance of snow on the ground at Christmas relative to nearby lowlands—local climate still matters.',
  },
  {
    question: 'Can climate change affect White Christmas probabilities?',
    answer:
      'Warmer winters can reduce the frequency of snow cover in some regions. Historical frequency is a past record, not a guarantee that future decades will match the same rate.',
  },
  {
    question: 'Is historical probability a reliable Christmas forecast?',
    answer:
      'No. It is a long-run frequency under a stated definition and period. It is not a live weather forecast for the next December 25.',
  },
  {
    question: 'What is the difference between snowfall and snow depth?',
    answer:
      'Snowfall is new snow that falls over a period. Snow depth is how much snow is on the ground at a measurement time (after settling, melting, and prior accumulation). White Christmas definitions usually use depth or cover, not only that day’s snowfall.',
  },
  {
    question: 'How can I check historical Christmas snowfall for my city?',
    answer:
      'Use official climate summaries (NWS, national meteorological services, state climate offices). If you have published qualifying and valid counts, enter them in Historical mode with custom counts. This catalog only includes stations with cited sources—we do not invent missing city records.',
  },
];
