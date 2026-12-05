import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STAR_WARS_MARATHON_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Star Wars Marathon?' },
  { id: 'how-long', label: 'How Long Does It Take to Watch Star Wars?' },
  { id: 'release-order', label: 'Movies in Release Order' },
  { id: 'chrono-order', label: 'Movies in Chronological Order' },
  { id: 'release-vs-chrono', label: 'Release Order vs. Chronological Order' },
  { id: 'how-to-plan', label: 'How to Plan a Star Wars Marathon' },
  { id: 'calc-time', label: 'How to Calculate Marathon Watch Time' },
  { id: 'weekend', label: 'How to Plan a Weekend Marathon' },
  { id: 'tv-series', label: 'TV Series and Marathon Duration' },
  { id: 'tips', label: 'Tips for a Better Movie Marathon' },
  { id: 'viewing-orders', label: 'Popular Star Wars Viewing Orders' },
  { id: 'results', label: 'Understanding the Marathon Results' },
  { id: 'sw-faq', label: 'Frequently Asked Questions' },
];

export const STAR_WARS_MARATHON_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does it take to watch all nine Star Wars episodes?',
    answer:
      'Using commonly cited theatrical runtimes, Episodes I–IX total about 1,226 minutes (roughly 20 hours 26 minutes) before breaks. Your stream or disc may differ slightly—edit the minute fields if needed.',
  },
  {
    question: 'How long does a Star Wars movie marathon take?',
    answer:
      'Add every selected title’s runtime, then add any scheduled breaks (and optional sleep nights in continuous mode). Daily watching limits spread that total across calendar days.',
  },
  {
    question: 'What is the best order to watch Star Wars?',
    answer:
      'There is no single official “best” path for every viewer. Release order preserves reveal structure; chronological order follows a simplified in-universe sequence; fan orders like Machete rearrange films on purpose. Choose what you enjoy.',
  },
  {
    question: 'Should I watch Star Wars in release order or chronological order?',
    answer:
      'Release order starts with A New Hope (1977). Chronological lists often begin with the prequels (and place Solo/Rogue One before A New Hope). This planner supports both as planning tools, not mandates.',
  },
  {
    question: 'How many Star Wars movies are there?',
    answer:
      'This catalog includes the nine Skywalker Saga episodes, Rogue One, Solo, and the 2008 Clone Wars animated film. Unreleased titles are omitted.',
  },
  {
    question: 'Does the calculator include Rogue One?',
    answer:
      'Yes. Rogue One is listed under theatrical movies with a commonly cited theatrical runtime you can override.',
  },
  {
    question: 'Does the calculator include Solo?',
    answer:
      'Yes. Solo: A Star Wars Story is included with an editable theatrical runtime default.',
  },
  {
    question: 'Can I include The Clone Wars?',
    answer:
      'Yes—both the 2008 animated film and the multi-season Clone Wars series (series runtime is a labeled estimate).',
  },
  {
    question: 'Can I add The Mandalorian to my marathon?',
    answer:
      'Yes. The Mandalorian appears under live-action series with an estimated total runtime across released seasons.',
  },
  {
    question: 'How do I calculate total Star Wars watch time?',
    answer:
      'Sum the selected titles’ minutes. The result panel also shows hours/days formatting and counts of movies versus series.',
  },
  {
    question: 'Can I plan a Star Wars marathon over a weekend?',
    answer:
      'Use daily mode, set high weekend availability, and enable only Saturday and Sunday as watching days so the finish date respects weekdays off.',
  },
  {
    question: 'How many hours per day should I watch?',
    answer:
      'Whatever is comfortable and sustainable. Longer daily blocks finish sooner; shorter blocks reduce fatigue. The planner does not prescribe a healthy limit—use judgment.',
  },
  {
    question: 'Can I add breaks between movies?',
    answer:
      'Yes. Choose breaks between titles or timed intervals, and set each break’s length. No automatic break is added after the final title in between-titles mode.',
  },
  {
    question: 'Can I include sleeping time?',
    answer:
      'In continuous mode you can add sleep minutes per night between wake blocks when the marathon spans more than one waking period.',
  },
  {
    question: 'Can I choose which movies to watch?',
    answer:
      'Yes. Use presets or toggle individual movies and series, including custom playlists.',
  },
  {
    question: 'Can I create my own viewing order?',
    answer:
      'Select Custom order and reorder the playlist with the up/down controls.',
  },
  {
    question: 'Does the calculator include TV series?',
    answer:
      'Yes—major live-action and animated series with estimated aggregate runtimes. Episode-level exactness varies by stream; edit totals when you know better numbers.',
  },
  {
    question: 'Are TV episode runtimes exact?',
    answer:
      'No. Series totals are labeled estimates aggregated from publicly discussed binge lengths. Treat finish dates that include series as approximate.',
  },
  {
    question: 'Can I track my marathon progress?',
    answer:
      'Mark titles complete in the results table. Progress percentage and remaining minutes update live; progress can persist in local browser storage.',
  },
  {
    question: 'Can I calculate when my marathon will finish?',
    answer:
      'Yes. Daily mode estimates a completion date from start date, daily minutes, and enabled weekdays. Continuous mode projects an elapsed clock including breaks and optional sleep.',
  },
  {
    question: 'Can I share my Star Wars marathon plan?',
    answer:
      'Use Share or Copy on the actions bar for a concise text summary (not a huge URL).',
  },
  {
    question: 'What is the Machete Order?',
    answer:
      'A fan-created sequence typically watching IV → V → II → III → VI (skipping Episode I). This tool labels it as a fan preference, not an official order.',
  },
  {
    question: 'How long does the original trilogy take to watch?',
    answer:
      'Episodes IV–VI theatrical defaults sum to about 376 minutes (6 hours 16 minutes) before breaks.',
  },
  {
    question: 'How long does the prequel trilogy take to watch?',
    answer:
      'Episodes I–III theatrical defaults sum to about 418 minutes (6 hours 58 minutes) before breaks.',
  },
  {
    question: 'How long does the sequel trilogy take to watch?',
    answer:
      'Episodes VII–IX theatrical defaults sum to about 432 minutes (7 hours 12 minutes) before breaks.',
  },
  {
    question: 'Are deleted scenes included in movie runtimes?',
    answer:
      'Defaults follow commonly cited theatrical lengths with credits—not deleted-scene packs. Override minutes for special editions if you prefer.',
  },
  {
    question: 'Can I download my marathon schedule?',
    answer:
      'Copy the summary or schedule text from the results panel. A dedicated CSV export is not required for this planner.',
  },
  {
    question: 'Does the calculator work on mobile?',
    answer:
      'Yes. The Omega Calculators tool shell is responsive; selection lists scroll inside cards to avoid horizontal overflow.',
  },
  {
    question: 'Is Omega Calculators affiliated with Lucasfilm or Disney?',
    answer:
      'No. This is an independent fan-oriented planning tool. Titles identify publicly released works; no official partnership or endorsement is claimed.',
  },
];
