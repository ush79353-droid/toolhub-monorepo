import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { PHOTOTYPE_OPTIONS, UV_RISK_ROWS } from './types';

export const SB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sb-tan-safely', label: 'How to tan safely?' },
  {
    id: 'sb-uvi-tanning',
    label: 'What do UV index and tanning have in common?',
  },
  { id: 'sb-good-uvi', label: 'Good UV index for tanning' },
  { id: 'sb-uv-danger', label: 'Why are UV rays dangerous?' },
  { id: 'sb-phototype', label: "What's my skin phototype?" },
  { id: 'sb-how-to', label: 'Using the sunbathing calculator' },
  { id: 'sb-spf-reverse', label: 'Reverse calculation — what SPF to use?' },
  { id: 'sb-faq', label: 'FAQs' },
];

export const PHOTOTYPE_TABLE = PHOTOTYPE_OPTIONS.map((p) => ({
  type: p.value,
  characteristics: p.characteristics,
}));

export const UV_TABLE = UV_RISK_ROWS;

export const SB_FAQS: readonly FAQItem[] = [
  {
    question: 'How long will it take to tan at a UV index of 7?',
    answer:
      'There is no universally safe tanning duration. UV index 7 is High—intentional UV tanning is not recommended. Use protection instead of aiming for a tan.',
  },
  {
    question: 'How do I calculate time for sunbathing?',
    answer:
      'Erythemal dose can be estimated as D = (UVI/40) × time in seconds, with SED = D/100. That does not yield a precise personal safe duration from phototype and UVI alone.',
  },
  {
    question: 'What is the best UV index for tanning?',
    answer:
      'No UV index is recommended as safe for intentional UV tanning. Lower UVI still allows cumulative damage; higher UVI raises risk quickly.',
  },
  {
    question: 'How do I use SPF to tan?',
    answer:
      'You should not. Sunscreen reduces UVB when used correctly but does not make intentional tanning safe. Never multiply a “safe time” by SPF.',
  },
  {
    question: 'Does cloudy weather prevent sunburn?',
    answer:
      'No. Clouds can reduce UV intensity but do not eliminate UV radiation. Burns and DNA damage can still occur under overcast skies.',
  },
  {
    question: 'What is the difference between UVA and UVB?',
    answer:
      'UVB is the main driver of sunburn (erythema). UVA penetrates deeper and contributes to photoaging and other damage. Broad-spectrum products address both; SPF alone emphasizes UVB.',
  },
  {
    question: 'What is the Fitzpatrick skin phototype?',
    answer:
      'A six-type educational scale of typical burning/tanning response. Individuals vary widely within a type; darker phototypes are not immune to UV harm or skin cancer.',
  },
  {
    question: 'Does darker skin need sunscreen?',
    answer:
      'Yes. All skin tones benefit from sun protection—shade, clothing, and broad-spectrum sunscreen as appropriate.',
  },
  {
    question: 'Is SPF 50 twice as protective as SPF 25?',
    answer:
      'Not in a simple real-world sense. Under ideal lab conditions transmittance is about 1/SPF, so SPF 50 blocks ~98% of tested UVB vs ~96% for SPF 25—not “twice the outdoor time.” Application and reapplication dominate outcomes.',
  },
];
