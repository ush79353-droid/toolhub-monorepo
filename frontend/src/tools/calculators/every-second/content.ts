import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-happens', label: 'What happens every second around the world?' },
  { id: 'how-per-second', label: 'How do per-second statistics work?' },
  { id: 'population', label: 'How is population growth calculated every second?' },
  { id: 'internet', label: 'How much happens on the internet every second?' },
  { id: 'economy', label: 'How does the global economy change every second?' },
  { id: 'earth', label: 'What happens to Earth every second?' },
  { id: 'accuracy', label: 'How accurate are every-second statistics?' },
  { id: 'es-faq', label: 'Frequently Asked Questions' },
];

export const ES_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this a live data feed?',
    answer:
      'No. It projects dated reference rates forward mathematically. Labels mark estimates and models.',
  },
  {
    question: 'How are annual statistics converted to per-second rates?',
    answer:
      'Rate per second = period total ÷ seconds in that period (mean Gregorian year ≈ 31,556,952 s).',
  },
  {
    question: 'What is a stock projection?',
    answer:
      'A baseline level (e.g., world population) plus growth rate × elapsed time since the page opened.',
  },
  {
    question: 'What is a session flow?',
    answer:
      'Events accumulated since you opened the calculator: rate × elapsed seconds, recomputed each tick.',
  },
  {
    question: 'Why do some numbers stay fixed?',
    answer:
      'Constant-rate metrics (orbital speed, life expectancy reference) show the rate or reference itself.',
  },
  {
    question: 'How many births happen every second?',
    answer:
      'Using ≈133M births/year yields roughly 4 births/second as an order-of-magnitude estimate.',
  },
  {
    question: 'How many deaths happen every second?',
    answer:
      'Using ≈62M deaths/year yields roughly 2 deaths/second as a rounded model.',
  },
  {
    question: 'How is net population growth calculated?',
    answer: 'Approximate annual births minus deaths, converted to a per-second rate.',
  },
  {
    question: 'Are internet search counts exact?',
    answer:
      'No—search volumes are industry estimates that change with platforms and methodology.',
  },
  {
    question: 'Do email totals include spam?',
    answer:
      'Many industry email statistics include automated and spam traffic; treat them as upper-bound models.',
  },
  {
    question: 'How is world GDP per second calculated?',
    answer:
      'Nominal world GDP for a reference year divided by seconds in a mean year.',
  },
  {
    question: 'Are FX turnover figures comparable to GDP?',
    answer:
      'No. FX turnover is transaction volume, not value added. Categories are labeled separately.',
  },
  {
    question: 'How fast does Earth orbit the Sun?',
    answer: 'About 29.78 km/s on average—shown as a measured physical constant.',
  },
  {
    question: 'How is orbital distance since open calculated?',
    answer: 'Mean orbital speed × elapsed seconds on this page.',
  },
  {
    question: 'What is the speed of light used here?',
    answer: 'Exactly 299,792.458 km/s (defined constant) for distance projections.',
  },
  {
    question: 'How are CO₂ emissions projected?',
    answer:
      'A rounded annual global CO₂ total is divided by year seconds, then multiplied by elapsed time.',
  },
  {
    question: 'Is forest-loss data global or local?',
    answer:
      'Global order-of-magnitude tree-cover loss models—not a local deforestation sensor.',
  },
  {
    question: 'Why pause updates when the tab is hidden?',
    answer:
      'To save work and stay aligned with wall-clock elapsed time when you return.',
  },
  {
    question: 'Will rounding errors accumulate?',
    answer:
      'No. Each tick recomputes from the original baseline and elapsed seconds.',
  },
  {
    question: 'Can I trust these figures for academic citation?',
    answer:
      'Use them for intuition only. Cite primary UN, World Bank, ITU, IMF, or scientific sources.',
  },
  {
    question: 'What does confidence “modeled” mean?',
    answer:
      'The number combines published totals with simplifying assumptions (averaging, rounding).',
  },
  {
    question: 'What does confidence “estimated” mean?',
    answer:
      'A published or industry figure rounded for education, not a metrology measurement.',
  },
  {
    question: 'What does confidence “measured” mean?',
    answer:
      'A well-established physical constant or geodetic quantity (e.g., speed of light).',
  },
  {
    question: 'How do I expand or collapse a category?',
    answer: 'Click the category header; chevrons show open/closed state.',
  },
  {
    question: 'Does collapsing a category reset the clock?',
    answer: 'No. Elapsed time and projections continue; only the UI section hides.',
  },
  {
    question: 'What does Reload do?',
    answer: 'Restarts the session clock and recomputes projections from a new start time.',
  },
  {
    question: 'What does Clear do?',
    answer: 'Restores default expanded categories and restarts the session clock.',
  },
  {
    question: 'Can I share a snapshot?',
    answer:
      'Yes—Share result copies a timestamped summary of sample projections and methodology notes.',
  },
  {
    question: 'Why are reference years shown?',
    answer:
      'Rates age. Showing the reference year clarifies that figures are not automatically current.',
  },
  {
    question: 'How many statistic categories are included?',
    answer:
      'Seven: People, Life & Death, Internet, Economy, Money, Earth & Universe, and Nature.',
  },
  {
    question: 'How is a mean Gregorian year defined here?',
    answer: '365.2425 days × 24 × 3600 seconds.',
  },
  {
    question: 'Are holidays or leap seconds modeled?',
    answer:
      'No. Conversions use a mean year length for simplicity—not civil calendars or leap seconds.',
  },
  {
    question: 'Why separate Money from Economy?',
    answer:
      'To avoid mixing GDP (value added) with turnover and payment volumes that are not GDP.',
  },
  {
    question: 'Is ATM withdrawal rate precise?',
    answer:
      'It is an illustrative model labeled as such—not a global ATM network feed.',
  },
  {
    question: 'Where can I learn more about population rates?',
    answer:
      'Start with UN DESA World Population Prospects, then compare with national statistics offices.',
  },
];
