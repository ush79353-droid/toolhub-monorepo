import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  formatDistanceMm,
  hyperfocalDistanceMm,
  mmToUnit,
  nearLimitMm,
} from './calculation';
import { SENSOR_PRESETS } from './types';

export const HYPERFOCAL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hf-what', label: 'What is the hyperfocal distance?' },
  { id: 'hf-how-use', label: 'How to use our hyperfocal distance calculator' },
  { id: 'hf-how-find', label: 'How to find the hyperfocal distance' },
  { id: 'hf-coc', label: 'Circle of confusion' },
  {
    id: 'hf-aperture-focal',
    label: 'How aperture and focal length affect hyperfocal distance',
  },
  { id: 'hf-other-tools', label: 'Other photography tools' },
  { id: 'hf-faq', label: 'FAQs' },
];

const exampleF = 50;
const exampleN = 8;
const exampleC = 0.03;
const exampleH = hyperfocalDistanceMm(exampleF, exampleN, exampleC);
const exampleNear = nearLimitMm(exampleH, exampleH, exampleF);

export const EXAMPLES = {
  f: exampleF,
  N: exampleN,
  c: exampleC,
  H_mm: exampleH,
  H_m: mmToUnit(exampleH, 'm'),
  H_display: formatDistanceMm(exampleH, 'm', false),
  near_display: formatDistanceMm(exampleNear, 'm', false),
  H_f16_m: mmToUnit(hyperfocalDistanceMm(50, 16, 0.03), 'm'),
  H_24_m: mmToUnit(hyperfocalDistanceMm(24, 8, 0.03), 'm'),
};

export const COC_TABLE = SENSOR_PRESETS.filter((p) => p.id !== 'custom').map(
  (p) => ({
    label: p.label,
    cocMm: p.cocMm,
    size: `${p.widthMm} × ${p.heightMm} mm`,
  }),
);

export const HYPERFOCAL_FAQS: readonly FAQItem[] = [
  {
    question: 'What is hyperfocal near limit?',
    answer:
      'When you focus at the hyperfocal distance H, the near limit Dn is the closest distance that remains acceptably sharp for the chosen circle of confusion. With the standard model Dn = H·H / (H + H − f), which is approximately H/2 when H ≫ f. Everything from Dn to infinity is treated as acceptably sharp.',
  },
  {
    question: 'How do I calculate hyperfocal distance?',
    answer:
      'Use H = f²/(N·c) + f with consistent units: f is focal length, N is the f-number, and c is the circle of confusion. If f and c are in millimeters, H is in millimeters. Convert to meters by dividing by 1000.',
  },
  {
    question: 'How do I find the hyperfocal distance?',
    answer:
      'Enter your sensor (or CoC), lens focal length, and aperture in the calculator. Review H, then focus the lens at that distance (or the nearest marked distance on the focus scale). Confirm the near limit still covers your closest subject of interest.',
  },
  {
    question: 'Does sensor size affect the hyperfocal distance?',
    answer:
      'Indirectly. Sensor format usually changes the conventional circle of confusion (often ≈ diagonal/1500). A smaller CoC raises H. Crop factor alone is not a substitute for CoC — this tool uses sensor-linked CoC values, not a misleading generic crop multiplier.',
  },
  {
    question: 'What is the hyperfocal distance of a 50 mm lens?',
    answer: `It depends on aperture and CoC. Example: 50 mm at f/8 with c = 0.03 mm gives H ≈ ${EXAMPLES.H_display} (exactly H = 50²/(8·0.03) + 50 ≈ ${EXAMPLES.H_mm.toFixed(2)} mm). At f/16 with the same CoC, H drops to about ${EXAMPLES.H_f16_m.toFixed(2)} m.`,
  },
  {
    question: 'How does aperture affect hyperfocal distance?',
    answer:
      'Larger f-numbers (smaller apertures) increase depth of field and reduce H, so you can focus closer while still keeping infinity acceptably sharp. Wider apertures raise H and shrink the near-to-infinity window.',
  },
  {
    question: 'What happens when I focus at the hyperfocal distance?',
    answer:
      'Under the standard thin-lens model the far limit becomes infinity and the near limit sits near H/2 (exactly Dn = H²/(2H − f)). That maximizes the acceptably sharp range for landscape and documentary work when infinity matters.',
  },
  {
    question: 'Can I use hyperfocal distance for landscape photography?',
    answer:
      'Yes — it is a classic landscape technique for foreground-to-background sharpness. Focus at H (or slightly beyond if you want extra margin on infinity), verify the near limit covers your closest subject, and watch diffraction at very small apertures.',
  },
  {
    question: 'Does focal length affect depth of field?',
    answer:
      'Yes. Longer focal lengths raise H roughly with f², so telephoto landscapes need more careful focus placement. Wider lenses produce shorter hyperfocal distances and deeper near-to-infinity ranges at the same aperture and CoC.',
  },
  {
    question: 'What is the circle of confusion?',
    answer:
      'The CoC is the largest blur spot on the sensor that still looks acceptably sharp for an assumed print/viewing size and distance. Smaller CoC values demand sharper rendering and therefore increase calculated hyperfocal distance.',
  },
];
