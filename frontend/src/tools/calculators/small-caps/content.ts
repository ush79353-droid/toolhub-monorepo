import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToSmallCaps } from './calculation';

export const SMC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'smc-what', label: 'What is a small caps font?' },
  { id: 'smc-uses', label: 'The use of small capital fonts' },
  { id: 'smc-list', label: 'Small caps list' },
  { id: 'smc-faq', label: 'FAQs' },
];

const helloWorld = convertToSmallCaps('Hello world');

export const SMC_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I create a post with small caps?',
    answer:
      'Type or paste your caption into the Small Caps Generator, copy the Unicode result, then paste it into your social app, bio, or message. The characters travel with the text—no special font install is required on the reader’s side, though rendering still depends on their device fonts.',
  },
  {
    question: 'What is "Hello world" in small caps?',
    answer: `It becomes “${helloWorld}”. Uppercase and lowercase Latin letters map to the same small-capital forms.`,
  },
  {
    question: 'Can I combine small caps with bolding?',
    answer:
      'Sometimes. Bold is a separate formatting layer (rich text, Markdown, or a platform’s bold control). You can bold Unicode small-cap characters in apps that allow both, but support varies by font and platform. Plain paste into many feeds keeps the small-cap letters without bold.',
  },
  {
    question: 'What is the difference between small caps and regular uppercase?',
    answer:
      'Uppercase uses full-height capital letters (HELLO). Small caps use shorter capital-shaped glyphs (ʜᴇʟʟᴏ) that sit closer to x-height. Unicode small caps are distinct code points—not CSS text-transform—and are not identical to OpenType “true” small caps in a professional font.',
  },
  {
    question: 'Can I use small caps on Instagram?',
    answer:
      'Yes for captions, comments, and bios in most cases: paste the generated Unicode text. Appearance can vary slightly by device and Instagram’s fonts. Avoid relying on small caps for critical accessibility or legal wording.',
  },
  {
    question: 'Does small caps work on Facebook and other social platforms?',
    answer:
      'Usually yes—Facebook, X, Discord, and similar apps accept Unicode paste. Missing glyphs may fall back to a different font or a tofu box on older systems. Always preview before publishing.',
  },
  {
    question: 'Why do some small caps characters look different?',
    answer:
      'Not every Latin letter has a dedicated Unicode small-capital character (x stays as lowercase x). Fonts also draw the available symbols differently. That is expected for phonetic/small-cap code points versus designed OpenType small caps.',
  },
  {
    question: 'Can I copy and paste the generated small caps text?',
    answer:
      'Yes. Use the Copy button or select the result. The clipboard receives the exact Unicode characters—not HTML entities.',
  },
  {
    question: 'Is the Small Caps Generator free?',
    answer:
      'Yes. It runs in your browser on Omega Calculators at no charge for standard use.',
  },
  {
    question: 'Does the generator save my text?',
    answer:
      'Conversion happens locally in the browser. Omega does not need your text on a server to perform this transform. Reload or Clear removes what you typed in this session.',
  },
];
