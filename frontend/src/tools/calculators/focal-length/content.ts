import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  angleOfViewDegrees,
  focalLengthFromMagnification,
  magnification,
  sensorDiagonal,
} from './calculation';
import { SENSOR_PRESETS } from './types';

export const FL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fl-what', label: "What's the focal length?" },
  { id: 'fl-lens-types', label: 'Focal length and lens types' },
  { id: 'fl-how-use', label: 'How to use the focal length calculator' },
  { id: 'fl-how-calc', label: 'How to calculate focal length' },
  { id: 'fl-magnification', label: 'How magnification affects focal length' },
  { id: 'fl-aov', label: 'How to calculate angle of view' },
  { id: 'fl-faq', label: 'FAQs' },
];

export const SENSOR_TABLE = SENSOR_PRESETS.filter((p) => p.id !== 'custom').map(
  (p) => ({
    label: p.label.replace(/\s*\(~?[\d.×x\smm]+\)\s*$/i, '').trim() || p.label,
    width: p.widthMm,
    height: p.heightMm,
  }),
);

const m = magnification(10, 100);
const f = focalLengthFromMagnification(m, 1000);
const aovH = angleOfViewDegrees(36, 50);
const aovV = angleOfViewDegrees(24, 50);
const aovD = angleOfViewDegrees(sensorDiagonal(36, 24), 50);

export const EXAMPLES = {
  m,
  f: Number(f.toPrecision(5)),
  aovH: Number(aovH.toPrecision(4)),
  aovV: Number(aovV.toPrecision(4)),
  aovD: Number(aovD.toPrecision(4)),
};

export const FL_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the focal length of a lens?',
    answer:
      'Focal length is the distance from the appropriate principal plane to the focal point (or image plane for distant subjects). It governs magnification and field of view for a given sensor — not the physical barrel length alone.',
  },
  {
    question: 'How do I calculate the focal length of a lens?',
    answer:
      'Use the thin-lens equation 1/f = 1/u + 1/v, or with magnification m = hi/ho = v/u: f = m·u/(1+m).',
  },
  {
    question: 'How do I calculate focal length if I know the magnification?',
    answer:
      'You still need object distance u: f = m·u/(1+m). Magnification alone does not fix focal length.',
  },
  {
    question: 'What is the relationship between focal length and image size?',
    answer:
      'For a fixed object size and distance, image size sets magnification; together with u they determine f via the thin-lens relations.',
  },
  {
    question: 'How does focal length affect angle of view?',
    answer:
      'Shorter focal lengths widen AOV on the same sensor; longer focal lengths narrow it. AOV = 2·atan(d/(2f)).',
  },
  {
    question: 'What focal length is best for portraits?',
    answer:
      'On full-frame, short telephotos (~85–135 mm) are common for flattering perspective; on crop sensors, shorter lenses give similar framing. Taste and working distance matter as much as the number.',
  },
  {
    question: 'What is the difference between 35mm and 50mm focal length?',
    answer:
      'On the same sensor, 35 mm is wider (larger AOV) than 50 mm. Neither changes the physical meaning of focal length — only framing and perspective at a given camera position.',
  },
  {
    question: 'How do I calculate focal length from object and image distance?',
    answer: 'f = u·v / (u + v) for the standard real-object, real-image thin-lens case.',
  },
  {
    question: 'What is magnification in photography?',
    answer:
      'm = image size / object size (also ≈ v/u). Values below 1 are reductions; 1× is life-size on the sensor; above 1× is macro enlargement.',
  },
  {
    question: 'Does sensor size change focal length?',
    answer:
      'No. Focal length is a property of the lens optics. Sensor size changes the field of view (and “equivalent” framing), not the physical focal length.',
  },
  {
    question: 'How do I convert focal length from mm to inches?',
    answer: 'Divide millimeters by 25.4 (1 in = 25.4 mm).',
  },
];
