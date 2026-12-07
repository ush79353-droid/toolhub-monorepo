import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  formatPercent,
  groupSuccessProbability,
  individualOpenProbability,
  photosForConfidence,
} from './calculation';

export const BF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'bf-blink',
    label: 'Why we blink: How many times do you blink a day?',
  },
  { id: 'bf-use', label: 'Using the blink-free photo calculator' },
  { id: 'bf-ig', label: 'Blink-free photos and the IG Nobel Prize' },
  { id: 'bf-tips', label: 'How to not blink in photos?' },
  { id: 'bf-faq', label: 'FAQs' },
];

const pGood = individualOpenProbability('good');
const ps5 = groupSuccessProbability(pGood, 5);
const t5 = photosForConfidence(ps5, 0.99);

export const EXAMPLES = {
  pGood,
  ps5,
  ps5Pct: formatPercent(ps5),
  photos5: t5,
  pf5: 1 - ps5,
};

export const BF_FAQS: readonly FAQItem[] = [
  {
    question: 'Why do we blink?',
    answer:
      'Blinking lubricates the eye surface, clears dust, spreads antimicrobial tears, and protects against sudden threats. It is largely automatic; rates rise with dryness, wind, stress, and fatigue.',
  },
  {
    question: 'How many times do people blink in a day?',
    answer:
      'Typical resting rates are roughly 15–20 blinks per minute (on the order of 14,000–19,000 per waking day), but values vary widely with attention, environment, and health. Photo models often use a lower rate because people try not to blink when posing.',
  },
  {
    question: 'How can I take a group photo without anyone blinking?',
    answer:
      'Use good light and a fast enough shutter, take multiple frames or burst mode, cue the group clearly, and review shots before ending the session. Larger groups need more frames for the same confidence.',
  },
  {
    question: 'Does lighting affect blinking in photos?',
    answer:
      'Yes indirectly: dim or harsh conditions may increase blink rates and force slower shutters, raising the chance of catching a closed eye. This calculator uses 10 blinks/min in good light and 15/min in bad light with a 0.25 s blink length.',
  },
  {
    question: 'How many photos should I take for a group picture?',
    answer:
      'It depends on group size, the individual eyes-open probability, and your confidence target (default 99%). For five people in good light the model needs about three frames; bad light typically needs four.',
  },
  {
    question: 'Why do people blink when a camera takes a picture?',
    answer:
      'Blinks are brief (~0.1–0.4 s) and somewhat random. Anticipation, flash, dry air, or long exposures make catching a mid-blink more likely even when subjects try to keep their eyes open.',
  },
  {
    question: 'How does group size affect blink-free photography?',
    answer:
      'If each person has independent eyes-open probability P, the chance everyone is open is P^N. As N grows, that probability falls, so more independent shots are needed for the same confidence.',
  },
  {
    question: 'Can taking multiple photographs guarantee a blink-free picture?',
    answer:
      'No. Extra shots raise the probability of at least one clean frame (1 − PF^T) but never reach certainty unless the per-shot success probability is 1.',
  },
];
