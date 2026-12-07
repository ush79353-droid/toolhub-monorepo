import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  farLimitMm,
  formatDistanceMm,
  hyperfocalDistanceMm,
  nearLimitMm,
} from './calculation';

export const DOF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dof-what', label: 'What is depth of field?' },
  { id: 'dof-coc', label: 'What is the circle of confusion?' },
  { id: 'dof-how-works', label: 'How does depth of field work?' },
  { id: 'dof-how-calc', label: 'How to calculate depth of field?' },
  { id: 'dof-aperture', label: 'Aperture and depth of field' },
  { id: 'dof-focal', label: 'Focal length and depth of field' },
  { id: 'dof-distance', label: 'Subject distance and depth of field' },
  { id: 'dof-hyperfocal', label: 'Hyperfocal distance' },
  { id: 'dof-how-use', label: 'How to use the depth of field calculator?' },
  { id: 'dof-faq', label: 'FAQs' },
];

const f = 50;
const N = 2.8;
const c = 0.029;
const s = 2000;
const H = hyperfocalDistanceMm(f, N, c);
const Dn = nearLimitMm(H, s, f);
const Df = farLimitMm(H, s, f)!;

export const EXAMPLES = {
  H_m: formatDistanceMm(H, 'm', false),
  Dn_m: formatDistanceMm(Dn, 'm', false),
  Df_m: formatDistanceMm(Df, 'm', false),
  total_m: formatDistanceMm(Df - Dn, 'm', false),
  H_mm: H,
  Dn_mm: Dn,
  Df_mm: Df,
};

export const DOF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is depth of field in photography?',
    answer:
      'Depth of field is the range of distances in front of and behind the focus plane that still look acceptably sharp for a chosen circle of confusion, viewing size, and viewing distance.',
  },
  {
    question: 'What are the three main factors affecting depth of field?',
    answer:
      'Aperture, focal length, and subject distance are the primary practical levers. Sensor format and the circle-of-confusion convention also change the numeric DoF for the same settings.',
  },
  {
    question: 'How do I calculate depth of field?',
    answer:
      'Compute hyperfocal H = f²/(N·c) + f, then near Dn = H·s/(H+s−f) and far Df = H·s/(H−(s−f)). Total DoF is Df − Dn when Df is finite; otherwise the far side is unbounded.',
  },
  {
    question: 'What is a shallow depth of field?',
    answer:
      'A shallow DoF keeps only a thin slice of the scene sharp — useful for portraits and subject separation when the background falls outside the far (or near) limit.',
  },
  {
    question: 'What is a deep depth of field?',
    answer:
      'A deep DoF keeps a large near-to-far range acceptably sharp, typical of landscapes stopped down or focused near the hyperfocal distance.',
  },
  {
    question: 'What is hyperfocal distance?',
    answer:
      'Hyperfocal distance H is the focus distance that maximizes DoF to infinity for a given f, N, and c. Focused at H, the far limit is infinity and the near limit is roughly H/2 when H ≫ f.',
  },
  {
    question: 'Does aperture affect depth of field?',
    answer:
      'Yes. Larger f-numbers (smaller apertures) increase H and deepen DoF; wider apertures (small f-numbers) shallow DoF. Exposure also changes with aperture unless compensated elsewhere.',
  },
  {
    question: 'Does focal length affect depth of field?',
    answer:
      'Longer focal lengths usually produce shallower DoF at the same subject distance and aperture. Framing comparisons are subtler: if you step back to match framing, DoF differences shrink.',
  },
  {
    question: 'Does sensor size affect depth of field?',
    answer:
      'Indirectly, via the CoC used for “acceptable” blur and via equivalent framing. Smaller sensors often use a smaller CoC, which shortens H and changes numeric DoF for the same lens settings.',
  },
  {
    question: 'What is the circle of confusion?',
    answer:
      'The CoC is the largest blur spot still treated as a sharp point. DoF formulas use a CoC limit based on sensor size and assumed print/screen viewing conditions.',
  },
  {
    question: 'How do I get a blurry background?',
    answer:
      'Use a wider aperture, a longer focal length, get closer to the subject, and keep the background farther behind the far DoF limit. Subject–background separation matters as much as aperture.',
  },
  {
    question: 'How do I get everything in focus?',
    answer:
      'Stop down (larger f-number), avoid very close focus distances, and consider focusing near the hyperfocal distance so the far limit reaches infinity.',
  },
  {
    question: 'What is the difference between near and far focus limits?',
    answer:
      'The near limit is the closest distance that is still acceptably sharp; the far limit is the farthest. Everything between them is inside the calculated DoF for the chosen CoC.',
  },
  {
    question: 'What happens when I focus at hyperfocal distance?',
    answer:
      'The far acceptable limit extends to infinity. The near limit sits around half of H (for H much larger than f), maximizing deep-focus landscape coverage.',
  },
];
