import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  FULL_FRAME_DIAGONAL_MM,
  cropFactorFromDimensions,
  formatCropFactor,
  sensorDiagonal,
} from './calculation';
import { SENSOR_PRESETS } from './types';

export const CF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cf-35mm', label: 'What does 35mm mean?' },
  { id: 'cf-crop-sensor', label: 'What is a crop sensor camera?' },
  { id: 'cf-how-calculate', label: 'How to calculate crop factor?' },
  { id: 'cf-how-use', label: 'How to use the crop factor calculator?' },
  { id: 'cf-magnification', label: 'Does a crop sensor increase magnification?' },
  {
    id: 'cf-dof',
    label: 'What happens to depth of field and f-stop settings?',
  },
  { id: 'cf-faq', label: 'FAQs' },
];

const tableRows = SENSOR_PRESETS.filter((p) => p.id !== 'custom').map((p) => {
  const d = sensorDiagonal(p.widthMm, p.heightMm);
  const cf = cropFactorFromDimensions(p.widthMm, p.heightMm);
  return {
    label: p.label.replace(/\s*\(~?[\d.×x\smm]+\)\s*$/i, '').trim() || p.label,
    width: p.widthMm,
    height: p.heightMm,
    diagonal: Number(d.toPrecision(5)),
    cropFactor: formatCropFactor(cf),
  };
});

export const SENSOR_TABLE = tableRows;

export const EXAMPLES = {
  ffDiagonal: Number(FULL_FRAME_DIAGONAL_MM.toPrecision(5)),
  canonCf: formatCropFactor(cropFactorFromDimensions(22.3, 14.9)),
  nikonCf: formatCropFactor(cropFactorFromDimensions(23.5, 15.6)),
  mftCf: formatCropFactor(cropFactorFromDimensions(17.3, 13)),
  oneInchCf: formatCropFactor(cropFactorFromDimensions(13.2, 8.8)),
  eq50x15: 75,
};

export const CF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the crop factor in a digital camera?',
    answer:
      'Crop factor is the ratio of the 35mm full-frame sensor diagonal (√(36²+24²) ≈ 43.27 mm) to your camera’s sensor diagonal. It describes how much narrower the field of view is versus full-frame with the same focal length.',
  },
  {
    question: 'How do I calculate the crop factor?',
    answer:
      'Measure or look up sensor width W and height H in mm, compute D = √(W²+H²), then CF = 43.27 / D. Manufacturer specs are often approximate and can vary by body.',
  },
  {
    question: 'How do I calculate the full-frame equivalent?',
    answer:
      'Multiply the actual (physical) lens focal length by the crop factor: F_eq = F_actual × CF. Example: 50 mm on a 1.5× body ≈ 75 mm full-frame equivalent FOV.',
  },
  {
    question: 'What is the crop factor of an APS-C sensor for Canon?',
    answer:
      'Canon APS-C bodies are commonly around ~22.3×14.9 mm, giving roughly a 1.6× crop factor. Exact values depend on the specific sensor.',
  },
  {
    question: 'What is the crop factor of Nikon APS-C?',
    answer:
      'Nikon (and many Sony) APS-C sensors are often near ~23.5×15.6 mm, about 1.5× versus full-frame. Always prefer your body’s published dimensions when available.',
  },
  {
    question: 'What is the crop factor of Micro Four Thirds?',
    answer:
      'Micro Four Thirds sensors are typically about 17.3×13.0 mm, yielding roughly a 2.0× crop factor relative to 35mm full-frame.',
  },
  {
    question: 'Does crop factor affect the actual focal length of a lens?',
    answer:
      'No. Physical focal length is an optical property of the lens. Crop factor only changes how much of the image circle is recorded, which changes field of view for a given framing comparison.',
  },
  {
    question: 'Does crop factor change aperture?',
    answer:
      'The physical f-number and exposure behavior of the lens do not change. For depth-of-field comparisons at equivalent framing, people sometimes quote an “equivalent” f-number ≈ f × CF — that is a DOF comparison aid, not a new exposure setting.',
  },
  {
    question: 'Is crop factor the same as zoom?',
    answer:
      'No. Optical zoom changes focal length. Crop factor is a sensor-size relationship that narrows the captured field of view relative to full-frame; it is not optical magnification.',
  },
  {
    question: 'How do I convert a full-frame focal length to APS-C?',
    answer:
      'Divide the desired full-frame equivalent by the crop factor: F_actual = F_eq / CF. On a 1.5× APS-C body, a 75 mm equivalent FOV needs about a 50 mm lens.',
  },
  {
    question: 'Does crop factor affect image quality?',
    answer:
      'Indirectly. Sensor size, pixel density, lens performance, diffraction, noise, and processing all matter. Crop factor itself is only a geometric FOV ratio versus full-frame.',
  },
  {
    question: 'Why is 35mm used as the reference?',
    answer:
      '35mm film (36×24 mm frame) became the de-facto photography reference. Digital “full-frame” matches that size, so equivalent focal lengths stay comparable across formats.',
  },
];
