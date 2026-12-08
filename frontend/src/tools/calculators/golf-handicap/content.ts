import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GOLF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'golf-what', label: 'What is a golf handicap?' },
  { id: 'golf-course-hcp', label: 'What is a course handicap?' },
  { id: 'golf-index', label: 'What is a handicap index?' },
  { id: 'golf-ratings', label: 'Course rating and slope rating' },
  { id: 'golf-pcc', label: 'Playing condition adjustment' },
  { id: 'golf-how', label: 'How is a golf handicap calculated?' },
  { id: 'golf-faq', label: 'FAQs' },
];

export const GOLF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a good golf handicap?',
    answer:
      '“Good” is relative to experience and goals. Many recreational players sit in the teens to mid-20s; single-digit indexes are strong. Focus on improvement trends rather than a single number.',
  },
  {
    question: 'What is the difference between handicap index and course handicap?',
    answer:
      'Handicap Index measures potential ability across courses. Course Handicap converts that index for a specific set of tees using slope and the course rating vs par.',
  },
  {
    question: 'How many rounds are required to establish a handicap index?',
    answer:
      'Under the World Handicap System, a Handicap Index can be established with as few as three 18-hole equivalent scores (including paired 9-hole scores).',
  },
  {
    question: 'What is a course slope rating?',
    answer:
      'Slope Rating (typically 55–155, standard 113) measures relative difficulty for bogey golfers versus scratch golfers on those tees.',
  },
  {
    question: 'What is a course rating?',
    answer:
      'Course Rating estimates the score a scratch golfer is expected to shoot from those tees under normal conditions.',
  },
  {
    question: 'What is a playing condition adjustment?',
    answer:
      'Playing Conditions Calculation (PCC) can adjust differentials by about −1 to +3 when scores on a day are unusually low or high versus expectations.',
  },
  {
    question: 'Can I calculate a handicap with 9-hole scores?',
    answer:
      'Yes under WHS when 9-hole scores are combined into 18-hole differentials. This calculator pairs consecutive 9-hole entries; an unpaired 9-hole is held until another 9-hole is entered.',
  },
  {
    question: 'How often should a handicap index be updated?',
    answer:
      'Official indexes revise as new acceptable scores are posted (often daily when a new score is processed). Recalculate here whenever your recent rounds change.',
  },
  {
    question: 'What is the maximum handicap index?',
    answer:
      'Under WHS the maximum Handicap Index is 54.0. This tool also caps results at 54.0.',
  },
];
