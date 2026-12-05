import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gf-how', label: 'How to use our Gothic font generator' },
  {
    id: 'gf-history',
    label: 'The history of the Gothic writing font',
  },
  {
    id: 'gf-how-works',
    label: 'Gothic font copy and paste: How does a Gothic font generator work?',
  },
  {
    id: 'gf-when',
    label: 'When to use Gothic font, and when to avoid it?',
  },
  { id: 'gf-faq', label: 'FAQs' },
];

export const GF_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I use a Gothic text generator?',
    answer:
      'Type or paste your text, optionally enable Bold, review the Fraktur Unicode output, then Copy and paste it into your app. Conversion updates as you type.',
  },
  {
    question: 'Does an Old English font generator work on all devices?',
    answer:
      'It depends on Unicode support and fonts installed on the device or app. Most modern platforms render Mathematical Fraktur; older systems may show boxes or fallback glyphs.',
  },
  {
    question: 'How does a Gothic font generator work?',
    answer:
      'It maps each Latin letter to a Mathematical Fraktur (or bold Fraktur) Unicode code point. Spaces, numbers, punctuation, and emoji are left unchanged. It does not install a font file.',
  },
  {
    question: 'Is a Gothic font always a good option?',
    answer:
      'Use it for decorative bios, captions, and creative usernames. Avoid it for long reading, accessibility-critical content, SEO text, or places where screen readers and search matter.',
  },
  {
    question: 'What is an A in Gothic font?',
    answer:
      'Regular Fraktur A is 𝔄; bold Fraktur A is 𝕬. Appearance depends on the font that draws those Unicode characters on your device.',
  },
  {
    question: 'Can I copy and paste Gothic text?',
    answer:
      'Yes. Use Copy on the output, then paste into apps that accept Unicode. Line breaks and spaces are preserved.',
  },
  {
    question: 'Does the generator support uppercase letters?',
    answer:
      'Yes. Uppercase Latin letters map to uppercase Fraktur characters, including Letterlike Symbols for C, H, I, R, and Z where the Mathematical block has gaps.',
  },
  {
    question: 'Can I generate bold Gothic text?',
    answer:
      'Enable the Bold checkbox to use Mathematical Bold Fraktur characters (𝕬𝖆…) wherever available.',
  },
  {
    question: 'Can I use Gothic text on Instagram?',
    answer:
      'Usually yes in bios and captions if Instagram’s fonts include Fraktur glyphs. Always preview on the device you care about.',
  },
  {
    question: 'Does Gothic text work on WhatsApp?',
    answer:
      'Often yes when both sides’ devices support the characters. Rendering can still differ by OS and font.',
  },
  {
    question: 'Are Gothic Unicode characters actual fonts?',
    answer:
      'No. They are different Unicode characters that look Fraktur-like. Your system font draws them; you are not changing a CSS font-family on plain ASCII.',
  },
  {
    question: 'Can I convert numbers into Gothic text?',
    answer:
      'Digits are preserved as normal numerals—there is no separate Gothic digit alphabet in this generator.',
  },
  {
    question: 'Why do some Gothic characters look different on my device?',
    answer:
      'Each platform picks a font for Mathematical Fraktur. Stroke weight and ornamentation vary; missing glyphs may fall back to tofu boxes.',
  },
];
