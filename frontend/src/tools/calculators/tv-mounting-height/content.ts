import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  diagonalToMeters,
  optimalWatchingDistance,
  projectedScreenHeight,
  screenHeightFromDiagonal,
  screenWidthFromDiagonal,
  tvBottomHeight,
  tvCenterHeight,
} from './calculation';

export const TVH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'tvh-formula',
    label: 'How high to mount a TV with the ideal TV height formula?',
  },
  { id: 'tvh-best', label: 'How to find the best height for TV' },
  { id: 'tvh-how', label: 'How to use our TV mounting height calculator' },
  { id: 'tvh-faq', label: 'FAQs' },
];

const diagonalM = diagonalToMeters(55, 'in');
const widthM = screenWidthFromDiagonal(diagonalM);
const heightM = screenHeightFromDiagonal(diagonalM);
const distanceM = optimalWatchingDistance(widthM, 30);
const tvhM = tvCenterHeight(1, distanceM, 30);
const bottomM = tvBottomHeight(tvhM, projectedScreenHeight(heightM, 0));

export const EXAMPLES = {
  diagonalM,
  widthM,
  heightM,
  distanceM,
  tvhM,
  bottomM,
  widthCm: widthM * 100,
  heightCm: heightM * 100,
  distanceCm: distanceM * 100,
  tvhCm: tvhM * 100,
  bottomCm: bottomM * 100,
};

export const TVH_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you determine the height of a wall-mounted TV?',
    answer:
      'Measure seated eye height, screen diagonal (for 16:9 width/height), and watching distance. Place the screen center at TVH = WH + D·tan(θ), then set the bottom edge at TVH − Hv/2 (Hv accounts for tilt).',
  },
  {
    question: 'What height should a TV stand be?',
    answer:
      'A stand should put the screen center near the same TVH target as a wall mount for your seating. Stand height ≈ TVH − (cabinet/bezel offsets) − half the panel height — measure your specific furniture.',
  },
  {
    question: 'What height should a 55-inch TV be mounted?',
    answer: `Diagonal alone is not enough. With eye height 100 cm, 30° viewing angle, and optimal distance (~${EXAMPLES.distanceCm.toFixed(0)} cm), this model centers a 55″ 16:9 set near ${EXAMPLES.tvhCm.toFixed(0)} cm with the bottom near ${EXAMPLES.bottomCm.toFixed(0)} cm. Change WH, distance, or angle for your room.`,
  },
  {
    question: 'Should a TV be mounted at eye level?',
    answer:
      'Eye level is the reference for WH, not usually the screen center. The center sits above (or below) the eyes by D·tan(θ) when you choose a non-zero vertical viewing angle.',
  },
  {
    question: 'How does TV tilt angle affect mounting height?',
    answer:
      'Physical tilt β changes the vertical projection Hv = H·cos(β), so top and bottom edges move closer together vertically. It does not replace the viewing-angle term in TVH = WH + D·tan(θ).',
  },
  {
    question: 'How far should you sit from a television?',
    answer:
      'This calculator’s optimal distance is D = W/(2 tan(θ/2)) from screen width and the chosen horizontal FOV angle. Preferences, resolution, and content still matter — use custom distance when your sofa is fixed.',
  },
];
