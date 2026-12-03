import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LORD_OF_THE_RINGS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is The Lord of the Rings Calculator?' },
  { id: 'read-time', label: 'How Long Does It Take to Read The Lord of the Rings?' },
  { id: 'watch-time', label: 'How Long Does It Take to Watch The Lord of the Rings?' },
  { id: 'reading-order', label: 'The Lord of the Rings Reading Order' },
  { id: 'marathon', label: 'The Lord of the Rings Movie Marathon' },
  { id: 'hobbit', label: 'The Hobbit and The Lord of the Rings' },
  { id: 'editions', label: 'Theatrical vs. Extended Editions' },
  { id: 'planning', label: 'Planning Your Middle-earth Journey' },
  { id: 'speed', label: 'Reading Speed and Completion Time' },
  { id: 'tips', label: 'Tips for Planning a Movie Marathon' },
  { id: 'lotr-faq', label: 'Frequently Asked Questions' },
];

export const LORD_OF_THE_RINGS_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does it take to read The Lord of the Rings?',
    answer:
      'It depends on your edition’s page count, reading speed, and daily minutes. This planner estimates hours and calendar days from those inputs—there is no single universal answer.',
  },
  {
    question: 'How many pages are in The Lord of the Rings?',
    answer:
      'Page counts vary widely by edition, type size, and whether appendices are included. Use the editable page fields for your copy.',
  },
  {
    question: 'Why do page counts vary by edition?',
    answer:
      'Publishers use different layouts, fonts, and omnibus formats. Defaults here are illustrative only.',
  },
  {
    question: 'What is the recommended reading order?',
    answer:
      'Many readers follow publication order (often The Hobbit, then the trilogy). Others start with the trilogy. Chronological legendarium order is different and more advanced—this tool does not treat any one path as mandatory.',
  },
  {
    question: 'Should I read The Hobbit first?',
    answer:
      'It can help with tone and characters, but many people begin with The Fellowship of the Ring. Choose what keeps you reading.',
  },
  {
    question: 'How long does it take to read The Hobbit?',
    answer:
      'Shorter than the trilogy for most editions. Enter your page count and speed to estimate.',
  },
  {
    question: 'How long does it take to read The Silmarillion?',
    answer:
      'Highly edition- and reader-dependent; denser prose often means slower pages-per-minute. Customize pages and speed.',
  },
  {
    question: 'How many books are in The Lord of the Rings?',
    answer:
      'The narrative is commonly published as three volumes (six “books” internally) plus optional related works like The Hobbit or The Silmarillion.',
  },
  {
    question: 'How many Lord of the Rings movies are there?',
    answer:
      'Three main theatrical films in Peter Jackson’s trilogy, each also available in longer extended editions.',
  },
  {
    question: 'How many Hobbit movies are there?',
    answer:
      'Three films in The Hobbit trilogy, also with theatrical and extended cuts.',
  },
  {
    question: 'How long are the theatrical editions?',
    answer:
      'Commonly cited runtimes are about 178, 179, and 201 minutes for the LOTR trilogy theatrical cuts. Confirm your disc/stream and override if needed.',
  },
  {
    question: 'How long are the extended editions?',
    answer:
      'Commonly cited LOTR extended runtimes are about 228, 235, and 263 minutes. Hobbit extended cuts also run longer than theatrical—edit fields for your release.',
  },
  {
    question: 'How long does a Lord of the Rings marathon take?',
    answer:
      'Sum the selected runtimes plus optional breaks between films (no automatic break after the last). Daily watching limits spread that total across days.',
  },
  {
    question: 'How long does a Hobbit marathon take?',
    answer:
      'Add the three Hobbit runtimes (theatrical or extended) and any scheduled breaks.',
  },
  {
    question: 'How long does a six-film marathon take?',
    answer:
      'Select all six films and your edition; the tool totals runtimes and breaks, then schedules by daily availability.',
  },
  {
    question: 'Should I watch the movies in release order?',
    answer:
      'Release order (LOTR then Hobbit, or Hobbit then LOTR) is a personal preference; this planner does not require a specific sequence.',
  },
  {
    question: 'Can I watch the movies in chronological order?',
    answer:
      'Yes as a viewing choice (Hobbit story earlier in the timeline). Runtimes and breaks still sum the same way.',
  },
  {
    question: 'What is the difference between the books and movies?',
    answer:
      'Adaptations compress, rearrange, and omit material. Use this tool for time planning, not as a fidelity guide.',
  },
  {
    question: 'How can I calculate my reading speed?',
    answer:
      'Time yourself on a few pages of your edition, then set custom pages per minute or pages per hour.',
  },
  {
    question: 'How many pages should I read per day?',
    answer:
      'Whatever fits your schedule. Daily minutes × speed ≈ pages per day; raise either to finish sooner.',
  },
  {
    question: 'Can I finish The Lord of the Rings in one month?',
    answer:
      'Often yes with steady daily reading—check the completion date against your page count and availability.',
  },
  {
    question: 'Can I customize the movie runtimes?',
    answer:
      'Yes. Edition defaults fill the fields; edit any film’s minutes for your specific release.',
  },
  {
    question: 'How does the completion date calculation work?',
    answer:
      'Required sessions = ceil(total minutes ÷ daily minutes). Eligible weekdays are counted from the start date inclusive until enough sessions are scheduled.',
  },
  {
    question: 'Can I calculate both books and movies?',
    answer:
      'Yes—Both mode supports sequential, parallel, or custom weekday scheduling with a documented handoff policy.',
  },
  {
    question: 'Is this calculator affiliated with the official franchise?',
    answer:
      'No. Omega Calculators provides an independent fan-oriented planning tool with no official partnership or endorsement.',
  },
];
