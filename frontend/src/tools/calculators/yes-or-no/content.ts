import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const YESNO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is a Yes or No Generator?' },
  { id: 'how-works', label: 'How Does It Work?' },
  { id: 'how-use', label: 'How to Use the Generator' },
  { id: 'really-random', label: 'Is the Generator Really Random?' },
  { id: 'fifty-fifty', label: 'How 50/50 Probability Works' },
  { id: 'repeats', label: 'Can YES or NO Repeat?' },
  { id: 'independent', label: 'Independent Random Events' },
  { id: 'vs-informed', label: 'Random vs Informed Decisions' },
  { id: 'when-useful', label: 'When a Random Answer Is Useful' },
  { id: 'games', label: 'Using It for Games' },
  { id: 'challenges', label: 'Friendly Challenges' },
  { id: 'everyday', label: 'Everyday Choices' },
  { id: 'group', label: 'Group Activities' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'write-q', label: 'How to Write a Yes or No Question' },
  { id: 'vs-prediction', label: 'Randomness vs Prediction' },
  { id: 'fatigue', label: 'Decision Fatigue' },
  { id: 'important', label: 'Why Not for Important Matters' },
  { id: 'vs-coin', label: 'Vs a Coin Flip' },
  { id: 'vs-wheel', label: 'Vs a Decision Wheel' },
  { id: 'chance', label: 'Probability and Chance' },
  { id: 'history', label: 'How Decision History Works' },
  { id: 'uneven', label: 'Why Results May Look Uneven' },
  { id: 'tips', label: 'Tips for Better Decision-Making' },
  { id: 'avoid', label: 'When to Avoid Random Decisions' },
  { id: 'ideas', label: 'Yes or No Question Ideas' },
  { id: 'yesno-faq', label: 'Frequently Asked Questions' },
];

export const YESNO_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a Yes or No Generator?',
    answer:
      'An interactive tool that returns a random YES or NO—optionally paired with a question you type—for entertainment and low-stakes choices.',
  },
  {
    question: 'How does a random Yes or No Generator work?',
    answer:
      'Each click draws an independent fair bit (cryptographic when available) and maps it to YES or NO with equal intended probability.',
  },
  {
    question: 'Is the generator truly random?',
    answer:
      'It aims for an unbiased 50/50 draw using secure browser randomness when available. It is not a physical entropy source and does not predict the future.',
  },
  {
    question: 'Does YES have a 50% probability?',
    answer:
      'Yes—each independent draw is designed so YES and NO are equally likely.',
  },
  {
    question: 'Does NO have a 50% probability?',
    answer: 'Yes—same as YES on every new generation.',
  },
  {
    question: 'Can the generator say YES twice?',
    answer:
      'Yes. Consecutive identical answers are normal for independent random draws.',
  },
  {
    question: 'Can the generator say NO several times?',
    answer:
      'Yes. Streaks happen in fair coin-flip style processes and do not mean the tool is “stuck.”',
  },
  {
    question: 'Are previous results remembered?',
    answer:
      'This session keeps a short in-memory history (up to 50) for your statistics. It is not stored on our servers.',
  },
  {
    question: 'Does the question affect the answer?',
    answer:
      'No. The question is only a label for your copy/share text. Randomness ignores the wording.',
  },
  {
    question: 'Can I use the generator without asking a question?',
    answer: 'Yes. The question field is optional.',
  },
  {
    question: 'Can I ask the same question again?',
    answer:
      'Yes. Generate again anytime. Each click is a new independent draw.',
  },
  {
    question: 'How do I generate another answer?',
    answer: 'Press Generate again. Your question is preserved unless you clear it.',
  },
  {
    question: 'Is the generator free?',
    answer: 'Yes on Omega Calculators for basic browser use.',
  },
  {
    question: 'Can I use it on my phone?',
    answer: 'Yes—the layout is responsive for mobile screens.',
  },
  {
    question: 'Can I copy the answer?',
    answer: 'Yes—use Copy answer after a result appears.',
  },
  {
    question: 'Can I share the answer?',
    answer:
      'Yes—Share uses the Web Share API when available, otherwise copies share text.',
  },
  {
    question: 'How does the decision history work?',
    answer:
      'Newest decisions appear first. History stays in memory for this page session and caps at 50 entries.',
  },
  {
    question: 'How are YES and NO percentages calculated?',
    answer:
      'From the recorded history: count ÷ total × 100. Empty history shows 0%.',
  },
  {
    question: 'Why are my results not exactly 50/50?',
    answer:
      'Small samples wander. A fair 50/50 process does not guarantee equal counts in 10 or 20 trials.',
  },
  {
    question: 'Is this better than flipping a coin?',
    answer:
      'It is a convenient digital coin flip. Neither predicts outcomes or replaces judgment.',
  },
  {
    question: 'Can I use it for games?',
    answer: 'Yes—great for quick binary game choices and party prompts.',
  },
  {
    question: 'Can I use it for classroom activities?',
    answer:
      'For playful demos of chance, yes. Not for graded or high-stakes academic decisions.',
  },
  {
    question: 'Can I use it for a group decision?',
    answer:
      'For low-stakes group picks, sure. For consequential choices, discuss and decide deliberately.',
  },
  {
    question: 'Can it predict the future?',
    answer: 'No. Random bits are not forecasts.',
  },
  {
    question: 'Should I use it for important decisions?',
    answer:
      'No. Do not use it for medical, financial, legal, safety, or other consequential matters.',
  },
  {
    question: 'How can I reset the generator?',
    answer:
      'Use Reload calculator on the actions bar to clear question, answer, and history.',
  },
  {
    question: 'Is my question saved?',
    answer:
      'Only in your browser session state. Questions are not sent to MongoDB.',
  },
  {
    question: 'Can I clear my decision history?',
    answer:
      'Yes—Clear history removes recorded decisions and resets percentages while keeping the current answer visible.',
  },
  {
    question: 'Is there a limit to how many times I can generate?',
    answer:
      'No hard generation limit. Visible history keeps the newest 50 decisions.',
  },
  {
    question: 'Why do random results sometimes repeat?',
    answer:
      'Independence allows streaks. Expecting strict alternation would make the tool biased.',
  },
];
