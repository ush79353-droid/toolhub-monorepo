import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WITCHER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is The Witcher Calculator?' },
  { id: 'how-works', label: 'How The Witcher Reading Calculator Works' },
  { id: 'overview', label: 'The Witcher Book Series Overview' },
  { id: 'order', label: 'The Witcher Reading Order' },
  { id: 'pub-vs-chrono', label: 'Publication Order vs Chronological Order' },
  { id: 'how-many', label: 'How Many Witcher Books Are There?' },
  { id: 'shorts', label: 'The Witcher Short-Story Collections' },
  { id: 'saga', label: 'The Main Witcher Saga' },
  { id: 'standalone', label: 'Standalone Witcher Novels' },
  { id: 'how-long', label: 'How Long Does It Take to Read The Witcher?' },
  { id: 'speed', label: 'Reading Speed and Book Length' },
  { id: 'daily', label: 'How to Create a Daily Reading Plan' },
  { id: 'finish', label: 'How to Estimate a Completion Date' },
  { id: 'schedule', label: 'Reading Every Day vs Weekends Only' },
  { id: 'progress', label: 'How to Track Reading Progress' },
  { id: 'adjust', label: 'How to Adjust a Reading Plan' },
  { id: 'tv', label: 'Reading Before Watching the Television Adaptation' },
  { id: 'games', label: 'Reading Before Playing the Video Games' },
  { id: 'diffs', label: 'Differences Between Books, Games, and Adaptations' },
  { id: 'limits', label: 'Limitations of Page-Count Estimates' },
  { id: 'witcher-faq', label: 'Frequently Asked Questions' },
];

export const WITCHER_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the best order to read The Witcher books?',
    answer:
      'Many English readers start with The Last Wish, then Sword of Destiny, then the five-volume saga, then Season of Storms, with Crossroads of Ravens optional as a prequel. Preferences vary.',
  },
  {
    question: 'Should I start with The Last Wish?',
    answer:
      'Usually yes for English reading plans—it introduces Geralt through short stories before the saga.',
  },
  {
    question: 'Should I read Sword of Destiny before Blood of Elves?',
    answer:
      'Yes in the common intended sequence. Sword of Destiny deepens relationships that the saga continues.',
  },
  {
    question: 'How many Witcher books are there?',
    answer:
      'This planner lists nine core titles: two short-story collections, five saga novels, Season of Storms, and Crossroads of Ravens. Related works or editions may vary.',
  },
  {
    question: 'Which Witcher books are short-story collections?',
    answer: 'The Last Wish and Sword of Destiny.',
  },
  {
    question: 'What is the main Witcher saga?',
    answer:
      'Blood of Elves, Time of Contempt, Baptism of Fire, The Tower of the Swallow, and The Lady of the Lake.',
  },
  {
    question: 'How long does it take to read all Witcher books?',
    answer:
      'It depends on edition page counts, speed, and daily minutes. Use the calculator with your numbers—there is no single universal duration.',
  },
  {
    question: 'Can I read The Witcher in one month?',
    answer:
      'Possible with high daily reading time and a limited selection. Full series estimates are often longer for casual paces.',
  },
  {
    question: 'Can I finish The Witcher in three months?',
    answer:
      'Often yes at a steady daily habit—enter your speed and schedule to check.',
  },
  {
    question: 'What reading speed should I use?',
    answer:
      'Presets are 4 / 2 / 1 minutes per page (slow / normal / fast). Measure a few pages of your edition and use Custom if needed.',
  },
  {
    question: 'How many pages can I read in one hour?',
    answer:
      'At 2 minutes per page, about 30 pages/hour. At 1 minute per page, about 60 pages/hour.',
  },
  {
    question: 'How do I calculate my daily reading target?',
    answer:
      'Choose minutes or hours per day. Remaining minutes ÷ daily minutes (rounded up) estimates reading days.',
  },
  {
    question: 'How does the calculator estimate completion dates?',
    answer:
      'It schedules reading sessions on selected weekdays from your start date, then optionally adds break days.',
  },
  {
    question: 'Can I change the start date?',
    answer: 'Yes—use the date picker. Past or future starts are supported.',
  },
  {
    question: 'Can I track books already completed?',
    answer:
      'Mark books Completed, and optionally enter pages already read in the current book.',
  },
  {
    question: 'Can I change the book page counts?',
    answer:
      'Yes. Defaults are illustrative estimates—edit each selected book for your edition.',
  },
  {
    question: 'Why do page counts differ between editions?',
    answer:
      'Translation, font, trim size, and whether extras are included all change page totals.',
  },
  {
    question: 'Is publication order better than chronological order?',
    answer:
      'Intended reading order usually feels smoother. Chronological suggestions exist but timelines overlap—neither is absolute.',
  },
  {
    question: 'When should I read Season of Storms?',
    answer:
      'Often after the short stories or after the saga. Chronologically it sits among the short-story era; many readers finish the saga first.',
  },
  {
    question: 'Where does Crossroads of Ravens fit?',
    answer:
      'It is a 2024 prequel about young Geralt. Chronological lists often place it first; others save it until later.',
  },
  {
    question: 'Should I read the books before playing the games?',
    answer:
      'Optional. Games are alternate continuations with spoilers and differences—reading first can enrich context but is not required.',
  },
  {
    question: 'Are the games direct adaptations of the books?',
    answer:
      'No. They continue after the saga with new plots and are not scene-for-scene adaptations.',
  },
  {
    question: 'Do I need to watch the television series first?',
    answer:
      'No. Adaptations rearrange and invent material. Books and screen can be enjoyed independently.',
  },
  {
    question: 'Can I read the short stories separately?',
    answer:
      'Yes—use Short stories only to plan The Last Wish and Sword of Destiny.',
  },
  {
    question: 'How can I improve my reading speed?',
    answer:
      'Regular practice, fewer distractions, and edition-friendly fonts help. Speed is personal—don’t force a preset.',
  },
  {
    question: 'How do I create a weekend-only reading plan?',
    answer:
      'Uncheck weekdays so only Saturday and Sunday remain enabled, then recalculate.',
  },
  {
    question: 'Can I customize my Witcher reading order?',
    answer:
      'Yes—select Custom and reorder books with Up/Down, or toggle individual titles.',
  },
  {
    question: 'How accurate are reading-time estimates?',
    answer:
      'Arithmetic is exact for your inputs. Real life varies with fatigue, rereads, and edition length.',
  },
  {
    question: 'How do I download my reading schedule?',
    answer:
      'Use Download schedule for a text export, or Copy/Share from the actions bar.',
  },
  {
    question: 'Can I share my reading plan?',
    answer:
      'Yes—Share uses the browser share sheet when available, with copy as a fallback.',
  },
];
