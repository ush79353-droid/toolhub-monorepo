import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  areaIn2ToFt2,
  flToCdM2,
  projectorOffset,
  screenArea,
  screenBrightnessFl,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
  throwDistance,
  viewingDistanceFromAngle,
} from './calculation';

export const PROJECTOR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pj-screen', label: 'Setting up your screen' },
  { id: 'pj-brightness', label: 'Determining the screen brightness' },
  { id: 'pj-setup', label: 'Setting up the projector' },
  { id: 'pj-throw', label: 'Projector throw ratio and distance' },
  { id: 'pj-viewing', label: 'Viewing distance recommendations' },
  { id: 'pj-offset', label: 'Projector offset' },
  { id: 'pj-example', label: 'Home theater setup example' },
  { id: 'pj-faq', label: 'FAQs' },
];

const W100 = screenWidthFromDiagonal(100, 16, 9);
const H100 = screenHeightFromDiagonal(100, 16, 9);
const AREA_FT2 = areaIn2ToFt2(screenArea(W100, H100));
const FL = screenBrightnessFl(2000, 1, AREA_FT2);
const CD = flToCdM2(FL);
const THROW = throwDistance(1.5, W100);
const D30 = viewingDistanceFromAngle(W100, 30);
const D36 = viewingDistanceFromAngle(W100, 36);
const OFF = projectorOffset(10, H100);

export const EXAMPLES = {
  w100: W100,
  h100: H100,
  areaFt2: AREA_FT2,
  fl: FL,
  cd: CD,
  throwIn: THROW,
  d30: D30,
  d36: D36,
  offset: OFF,
};

export const PROJECTOR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate projector screen size?',
    answer: `For aspect ratio a:b and diagonal D, width W = D × a / √(a²+b²) and height H = D × b / √(a²+b²). A 100-inch 16:9 screen is about ${W100.toFixed(2)} × ${H100.toFixed(2)} inches.`,
  },
  {
    question: 'How far should I sit from a projector screen?',
    answer:
      'Use Distance = W / (2 tan(θ/2)) with horizontal viewing angle θ. THX-style setups often target ~36°; SMPTE-style guidance often cites a minimum around ~30°. Personal comfort and resolution also matter.',
  },
  {
    question: 'How do I calculate projector throw distance?',
    answer:
      'Throw distance ≈ throw ratio × image width (same length units). Always confirm the projector’s published throw map — zoom and lens variants change the usable range.',
  },
  {
    question: 'What is projector throw ratio?',
    answer:
      'Throw ratio = throw distance ÷ image width. Short-throw lenses use smaller ratios; long-throw lenses use larger ones. Manufacturer charts override any class label.',
  },
  {
    question: 'How many lumens do I need for a home theater projector?',
    answer:
      'Required lumens ≈ target foot-lamberts × screen area (ft²) ÷ screen gain. Dark rooms need less light; ambient light raises the target. Treat published ANSI lumens as a starting point, not a guarantee.',
  },
  {
    question: 'What is a good screen gain?',
    answer:
      'Gain 1.0 is a common matte-white reference. Higher gain brightens the image on-axis but can narrow viewing angle and show hotspots. Match gain to room light and seating layout.',
  },
  {
    question: 'What is projector offset?',
    answer:
      'Offset is usually a percentage of image height describing how far the lens center sits above or below a reference on the image. Definitions differ by brand — read the install guide before drilling mounts.',
  },
  {
    question: 'What is the difference between lens shift and keystone correction?',
    answer:
      'Lens shift moves the image optically without reshaping pixels. Digital keystone warps the image and can soften detail. Prefer lens shift (or proper mount geometry) when available.',
  },
  {
    question: 'What is the recommended viewing angle for a projector screen?',
    answer:
      'There is no single universal angle. This calculator offers THX-style (~36°) and SMPTE-style (~30°) horizontal FOV references plus a custom angle. Use them as planning guides.',
  },
  {
    question: 'How do I calculate projector screen width and height?',
    answer: `From diagonal D and aspect a:b: W = D × a / √(a²+b²), H = D × b / √(a²+b²). From one side: H = W × b/a or W = H × a/b, then D = √(W²+H²).`,
  },
  {
    question: 'Does 4K resolution require a larger projector screen?',
    answer:
      'Not necessarily. Higher resolution supports sitting closer (or using a larger screen at the same distance) before pixels become noticeable. Screen size is still set by room geometry and throw.',
  },
  {
    question: 'How bright should a projector screen be?',
    answer: `Approximate screen brightness fL = (lumens × gain) / area_ft², and 1 fL ≈ 3.426 cd/m². Cinema-dark rooms often aim lower; living rooms with ambient light need more. Real output varies with mode, zoom, and optics.`,
  },
];
