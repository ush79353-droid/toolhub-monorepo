import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  angleOfViewDegrees,
  fieldOfView,
  formatDegrees,
  sensorDiagonal,
  unitToMm,
} from './calculation';

export const FOV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fov-what', label: 'What is camera field of view?' },
  { id: 'fov-aov', label: 'The angle of view' },
  { id: 'fov-aov-calc', label: 'How to calculate the angle of view of a camera' },
  { id: 'fov-fov', label: 'The field of view' },
  { id: 'fov-fov-calc', label: 'How to calculate the camera field of view' },
  {
    id: 'fov-compare',
    label: 'A quick summary of angle of view vs. field of view',
  },
  { id: 'fov-sensors', label: 'Camera sensor and lens comparison' },
  { id: 'fov-apps', label: 'Practical camera applications' },
  { id: 'fov-faq', label: 'FAQs' },
];

const aovH = angleOfViewDegrees(36, 50);
const aovV = angleOfViewDegrees(24, 50);
const aovD = angleOfViewDegrees(sensorDiagonal(36, 24), 50);
const d5 = unitToMm(5, 'm');
const fovH = fieldOfView(d5, 36, 50);
const fovV = fieldOfView(d5, 24, 50);

export const EXAMPLES = {
  aovH,
  aovV,
  aovD,
  aovHLabel: formatDegrees(aovH),
  aovVLabel: formatDegrees(aovV),
  aovDLabel: formatDegrees(aovD),
  fovH_m: fovH / 1000,
  fovV_m: fovV / 1000,
};

export const FOV_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the field of view of a camera?',
    answer:
      'Field of view is the physical width, height, or diagonal of the scene captured at a chosen subject distance for a given sensor and lens.',
  },
  {
    question:
      'What is the difference between camera angle of view and field of view?',
    answer:
      'Angle of view is an angular measure (degrees) that depends only on sensor size and focal length. Field of view is a length at a distance; it grows as you move farther from the subject.',
  },
  {
    question: 'How do I calculate camera field of view?',
    answer:
      'Convert everything to consistent units, then FOV = D × S / f (or equivalently 2·D·tan(AOV/2) with AOV = 2·atan(S/(2f))). Use sensor width for horizontal FOV and height for vertical FOV.',
  },
  {
    question: 'Does focal length affect field of view?',
    answer:
      'Yes. Longer focal lengths narrow the angle of view and shrink physical coverage at the same distance; shorter focal lengths widen both.',
  },
  {
    question: 'Does sensor size affect field of view?',
    answer:
      'Yes. For the same focal length and distance, a larger sensor captures a wider angle and a larger FOV. That is why crop bodies “look longer” with the same lens.',
  },
  {
    question: 'What is the field of view of a 35 mm lens?',
    answer:
      'It depends on the sensor. On full-frame, a 35 mm lens has roughly a 63° diagonal AOV; on APS-C the same lens is narrower. Always use your actual sensor dimensions.',
  },
  {
    question: 'How does camera distance affect field of view?',
    answer:
      'Under the rectilinear model, FOV scales linearly with distance: twice as far roughly doubles the covered width and height at the subject plane.',
  },
  {
    question: 'What is the difference between horizontal and vertical field of view?',
    answer:
      'They use the sensor’s width versus height. Landscape orientation makes horizontal FOV the wider coverage; rotate the camera and the roles swap.',
  },
  {
    question: 'How do I calculate the field of view of a security camera?',
    answer:
      'Look up the sensor (or lens FOV spec), enter focal length and mounting distance, then read horizontal/vertical coverage to plan aisle or doorway framing.',
  },
  {
    question: 'What is a good field of view for photography?',
    answer:
      'It depends on the subject: landscapes often want wide AOV, portraits mid-tele, sports/wildlife longer reach. Match FOV to how much of the scene you need at your working distance.',
  },
];
