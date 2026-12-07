import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  formatTrimmed,
  formatVolume,
  grossVolumeMm3,
  internalFromExternal,
  mm3ToVolume,
} from './calculation';

export const SB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sb-build', label: 'Building a speaker box' },
  { id: 'sb-howto', label: 'How to build a speaker box?' },
  { id: 'sb-use', label: 'How to use our speaker box calculator?' },
  { id: 'sb-volume', label: 'How to calculate speaker box volume?' },
  { id: 'sb-sample', label: 'Sample calculation of speaker box volume' },
  { id: 'sb-faq', label: 'FAQs' },
];

const internal = internalFromExternal(300, 400, 350, 18);
const grossMm3 = grossVolumeMm3(internal.h, internal.w, internal.d);

export const EXAMPLES = {
  he: 300,
  we: 400,
  de: 350,
  t: 18,
  hi: internal.h,
  wi: internal.w,
  di: internal.d,
  grossMm3,
  grossL: formatTrimmed(mm3ToVolume(grossMm3, 'L'), 3),
  grossLabel: formatVolume(grossMm3, 'L'),
};

export const SB_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the volume of a speaker box?',
    answer:
      'Multiply internal height, width, and depth in the same length unit: V = Hi × Wi × Di. Convert to liters by dividing mm³ by 1,000,000 (or cm³ by 1,000).',
  },
  {
    question: 'Does a subwoofer box size make a difference?',
    answer:
      'Yes. Net enclosure volume (and whether the box is sealed or ported) strongly affects bass response, efficiency, and power handling for a given driver.',
  },
  {
    question: 'What is the difference between a sealed and ported speaker box?',
    answer:
      'A sealed box is airtight aside from the driver. A ported (bass-reflex) box adds a tuned vent that extends low-frequency output; the port also occupies internal volume that should be subtracted for net Vb.',
  },
  {
    question: 'How do I account for speaker driver displacement?',
    answer:
      'The driver magnet/basket occupies enclosure air space. Enter the manufacturer’s displacement (or a measured estimate). Net volume = gross − driver − port − bracing.',
  },
  {
    question: 'How does material thickness affect speaker box dimensions?',
    answer:
      'When you specify external sizes, each opposing pair of walls removes 2× thickness from that axis (Hi = He − 2t). Thicker panels shrink the cavity unless you enlarge the outer box.',
  },
  {
    question: 'What is the difference between gross and net speaker box volume?',
    answer:
      'Gross volume is the empty internal rectangular cavity. Net volume subtracts known displacements (driver, port, bracing) so it better matches the acoustic volume the driver “sees.”',
  },
  {
    question: 'How do I calculate speaker box panel dimensions?',
    answer:
      'Panel sizes depend on assembly: which faces sit outside and which fit between them. This calculator’s three butt-joint assemblies produce different cut lists for the same outer box.',
  },
];
