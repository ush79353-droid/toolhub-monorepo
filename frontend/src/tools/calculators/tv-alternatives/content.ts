import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a TV Alternatives Calculator?' },
  { id: 'how-much', label: 'How Much Time Do People Spend Watching TV?' },
  { id: 'weekly', label: 'How to Calculate Weekly TV Time' },
  { id: 'reclaim', label: 'How Much Time Can You Reclaim?' },
  { id: 'benefits', label: 'Benefits of Reducing Screen Time' },
  { id: 'cycling', label: 'Cycling Instead of Watching TV' },
  { id: 'walking', label: 'Walking Instead of Watching TV' },
  { id: 'jogging', label: 'Jogging and Running Alternatives' },
  { id: 'calories', label: 'How Exercise Calories Are Estimated' },
  { id: 'met', label: 'Understanding MET Values' },
  { id: 'approx', label: 'Why Calorie Estimates Are Approximate' },
  { id: 'health', label: 'Physical Activity and Health' },
  { id: 'reading', label: 'Reading Instead of Watching TV' },
  { id: 'books', label: 'How Many Books Could You Read?' },
  { id: 'habit', label: 'Building a Daily Reading Habit' },
  { id: 'learning', label: 'Learning Something New' },
  { id: 'learn-time', label: 'How to Estimate Learning Time' },
  { id: 'rest', label: 'Productive vs Restorative Free Time' },
  { id: 'enjoy', label: 'Choosing Activities You Enjoy' },
  { id: 'schedule', label: 'Building a Sustainable Weekly Schedule' },
  { id: 'gradual', label: 'How to Reduce TV Watching Gradually' },
  { id: 'balance', label: 'Balancing Entertainment and Physical Activity' },
  { id: 'allocation', label: 'Understanding Time Allocation' },
  { id: 'limits', label: 'Limitations of the Calculator' },
  { id: 'tv-faq', label: 'Frequently Asked Questions' },
];

export const TV_FAQS: readonly FAQItem[] = [
  {
    question: 'How does the TV Alternatives Calculator work?',
    answer:
      'It multiplies daily TV hours by viewing days, applies your reduction goal, then estimates exercise calories, reading, and learning from reclaimed hours.',
  },
  {
    question: 'How much time do I spend watching TV each week?',
    answer: 'Daily hours × days per week. The dashboard shows this as weekly TV hours.',
  },
  {
    question: 'How many hours do I spend watching TV per year?',
    answer:
      'Weekly hours × 52 (planning weeks). Your edition of “a year” may differ slightly.',
  },
  {
    question: 'What happens if I stop watching TV?',
    answer:
      'Stop mode treats all current weekly TV hours as potentially reclaimed—only if habits actually change.',
  },
  {
    question: 'What if I reduce TV watching by one hour per day?',
    answer:
      'Use Reduce by hours and enter 1. Reclaimed weekly hours ≈ 1 × your viewing days.',
  },
  {
    question: 'How much time could I reclaim in one month?',
    answer: 'About weekly reclaim × 52 / 12 under the 52-week model.',
  },
  {
    question: 'How much time could I reclaim in one year?',
    answer: 'Weekly reclaim × 52.',
  },
  {
    question: 'What can I do instead of watching TV?',
    answer:
      'Anything you choose—cycling, walking, reading, learning, hobbies, rest, or social time. The tool models a few examples.',
  },
  {
    question: 'Is cycling a good alternative to watching TV?',
    answer:
      'It can be enjoyable cardio for many people. Suitability depends on health, equipment, and preference—not a universal prescription.',
  },
  {
    question: 'How many calories does cycling burn?',
    answer:
      'Roughly MET × kg × hours. Presets use leisure (~4), moderate (~6.8), and vigorous (~10) METs.',
  },
  {
    question: 'How many calories does walking burn?',
    answer:
      'Depends on pace and body weight. Slow/normal/brisk presets use approximate METs of about 2 / 3.5 / 4.3.',
  },
  {
    question: 'How many calories does jogging burn?',
    answer:
      'Light jog / jog / run presets use higher METs (~7–9.8). Estimates only.',
  },
  {
    question: 'How does exercise intensity affect calorie estimates?',
    answer:
      'Higher MET values increase estimated energy expenditure for the same duration and weight.',
  },
  {
    question: 'Can replacing TV with exercise help with weight management?',
    answer:
      'It may help some people as part of broader habits. The tool shows an illustrative energy equivalent—not guaranteed weight loss.',
  },
  {
    question: 'Does reducing TV time increase life expectancy?',
    answer:
      'Population studies sometimes associate activity with better outcomes, but this calculator does not predict individual lifespan or extra years.',
  },
  {
    question: 'Are longevity estimates accurate?',
    answer:
      'Individual longevity cannot be accurately forecast from a free-time calculator. We provide educational context only.',
  },
  {
    question: 'How many books could I read instead of watching TV?',
    answer:
      'Allocate reading hours, then words = minutes × WPM, pages = words ÷ words/page, books = pages ÷ pages/book.',
  },
  {
    question: 'How do reading speed and book length affect results?',
    answer:
      'Faster WPM or shorter books increase estimated book counts; slower speed or denser books reduce them.',
  },
  {
    question: 'How many pages can I read in one hour?',
    answer:
      'At 200 WPM and 250 words/page ≈ 48 pages/hour. Your real pace varies.',
  },
  {
    question: 'Could I learn a language instead of watching TV?',
    answer:
      'You can allocate learning hours toward language study. Hours ≠ fluency.',
  },
  {
    question: 'How long does it take to learn a new skill?',
    answer:
      'It varies widely. Enter an illustrative hours-per-project figure—mastery is not guaranteed.',
  },
  {
    question: 'How can I divide reclaimed time between activities?',
    answer:
      'Use Create my plan and assign percentages that total ≤100%. Explore mode compares full-reclaim scenarios instead.',
  },
  {
    question: 'Should I stop watching TV completely?',
    answer:
      'Not necessarily. Gradual cuts or intentional viewing often work better than extreme bans.',
  },
  {
    question: 'How do I reduce screen time gradually?',
    answer:
      'Try percentage reductions, scheduled show nights, or replacing one slot with a planned alternative.',
  },
  {
    question: 'Is watching TV always bad?',
    answer:
      'No. Entertainment and rest can be valuable. This tool explores trade-offs, not moral judgments.',
  },
  {
    question: 'What if I only watch TV on weekends?',
    answer: 'Set days per week to 2 (or your actual count) and keep daily hours realistic.',
  },
  {
    question: 'Can I enter my weight in pounds?',
    answer: 'Yes—choose lb; the engine converts to kilograms internally.',
  },
  {
    question: 'Can I customize my reading speed?',
    answer: 'Yes—edit words per minute, words per page, and pages per book.',
  },
  {
    question: 'Can I calculate different exercise activities?',
    answer:
      'Choose cycling intensity and walk/jog/run presets. Custom MET editing is not required for the core tool.',
  },
  {
    question: 'How accurate is the TV Alternatives Calculator?',
    answer:
      'Arithmetic matches your inputs. Real adherence, metabolism, and reading speed differ—treat outputs as planning estimates.',
  },
];
