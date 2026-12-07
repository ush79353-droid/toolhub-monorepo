import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  imageDistanceFromFu,
  magnificationFromFu,
} from './calculation';

export const ML_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ml-optics', label: 'Optics 101' },
  { id: 'ml-what', label: 'What is magnification?' },
  {
    id: 'ml-photo',
    label:
      'Magnification in photographic lenses — using our magnification of a lens calculator',
  },
  {
    id: 'ml-glass',
    label: 'Magnifying glasses: testing the lens magnification formula',
  },
  { id: 'ml-tubes', label: 'Extension tubes' },
  { id: 'ml-zoom', label: 'Magnification vs. zoom' },
  { id: 'ml-faq', label: 'FAQs' },
];

const f = 50;
const u = 150;
const v = imageDistanceFromFu(f, u)!;
const m = magnificationFromFu(f, u)!;

export const EXAMPLES = { f, u, v, m };

export const ML_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate the magnification of a lens?',
    answer:
      'Use m = hi/ho from signed heights, or m = −v/u from image and object distances (real-is-positive). With the thin lens equation you can also use m = −f/(u − f) when f and u are known and u ≠ f.',
  },
  {
    question: 'What is the magnification of a lens?',
    answer:
      'It is the ratio of image size to object size. The signed value also encodes orientation: negative m means inverted; positive m means upright under this convention.',
  },
  {
    question:
      'How much does a lens with a focal length of 85 mm magnify an object 100 meters away?',
    answer:
      'Focal length alone is not enough. Magnification also depends on object distance (and the resulting image distance). Convert 100 m to consistent units with f, then compute v = fu/(u − f) and m = −v/u. At very large u, |m| becomes small (a reduced image).',
  },
  {
    question: 'What does negative magnification mean?',
    answer:
      'Under the real-is-positive convention used here, negative magnification means the image is inverted relative to the object.',
  },
  {
    question: 'What does positive magnification mean?',
    answer:
      'Positive magnification means an upright image (common for virtual images formed by a magnifying glass with the object inside the focal length).',
  },
  {
    question:
      'What is the difference between optical magnification and digital zoom?',
    answer:
      'Optical magnification comes from lens geometry (f, u, v, heights). Digital zoom enlarges or crops pixels after capture and does not change the optical image formation.',
  },
  {
    question: 'How does focal length affect magnification?',
    answer:
      'For a fixed object distance, changing f changes v and therefore m = −v/u. Longer focal lengths often increase |m| for nearby subjects, but subject distance and lens configuration always matter.',
  },
  {
    question: 'How do you calculate image height?',
    answer: 'Use hi = m × ho with consistent units and the signed magnification.',
  },
  {
    question: 'Can a lens produce a virtual image?',
    answer:
      'Yes. For a converging lens with a real object inside the focal length, v is negative (virtual) and m is positive (upright and usually enlarged). Diverging lenses typically form virtual, upright, reduced images of real objects.',
  },
  {
    question: 'What happens when an object is placed at the focal point?',
    answer:
      'In the ideal thin-lens model, u = f makes the denominator of v = fu/(u − f) zero, so the image distance tends toward infinity. This calculator rejects that singular case instead of showing Infinity.',
  },
];
