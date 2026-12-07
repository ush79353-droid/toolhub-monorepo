import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  formatTension,
  frequencyFromMidi,
  lengthToMeters,
  midiFromNote,
  tensionNewtons,
  trimNum,
} from './calculation';

export const GST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gst-tension', label: 'Guitar string tension' },
  {
    id: 'gst-how',
    label: 'How do you measure guitar string tension using our calculator?',
  },
  { id: 'gst-formula', label: 'Guitar string tension formula' },
  {
    id: 'gst-example',
    label: 'Example of how to calculate guitar string tension',
  },
  { id: 'gst-more', label: 'Want to learn more?' },
  { id: 'gst-faq', label: 'FAQs' },
];

const L = lengthToMeters(25.5, 'in');
const fE4 = frequencyFromMidi(midiFromNote('E', 4));
const muExample = 0.0004;
const tExample = tensionNewtons(muExample, L, fE4);

export const WORKED = {
  L,
  fE4,
  muExample,
  tExample,
  tN: formatTension(tExample, 'N'),
  tKgf: formatTension(tExample, 'kgf'),
  tLbf: formatTension(tExample, 'lbf'),
  LLabel: `${trimNum(L, 5)} m`,
  fLabel: `${trimNum(fE4, 4)} Hz`,
} as const;

export const GST_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I know my guitar string tension?',
    answer:
      'Measure or look up scale length, confirm the open-string frequency (or pitch), and obtain the string’s linear mass density from the manufacturer. Then apply T = 4μL²f².',
  },
  {
    question: 'How do I reduce string tension in a guitar?',
    answer:
      'Use lighter gauges, a shorter scale, or lower tuning. Tension scales with μ, L², and f²—so dropping pitch or gauge reduces force. Setup (relief, action, intonation) may need adjustment afterward.',
  },
  {
    question: 'How much tension is on each string of a guitar?',
    answer:
      'There is no single value. Each string’s pitch, length, and construction set a different tension. Balanced sets aim for closer totals, but exact numbers always depend on the data you enter.',
  },
  {
    question:
      'How do I calculate the tension in the E string of my 25.5-inch guitar?',
    answer: `Use L = 25.5″ → ${WORKED.LLabel}, E4 ≈ ${WORKED.fLabel} (or E2 for the low E), and that string’s μ. Illustrative μ = 0.0004 kg/m yields about ${WORKED.tLbf}—replace μ with your string’s published unit weight for accuracy.`,
  },
  {
    question: 'What are balanced-tension guitar strings?',
    answer:
      'Sets designed so neighboring strings feel more similar under the fingers by matching tension (or a tension curve) across the set, rather than only matching traditional gauges.',
  },
  {
    question: 'Does string gauge affect tension?',
    answer:
      'Yes indirectly: thicker plain wire raises μ roughly with diameter squared. Wound strings need published unit weight—wrap and core make gauge alone insufficient.',
  },
  {
    question: 'Does tuning down reduce string tension?',
    answer:
      'Yes. Halving frequency quarters tension if L and μ stay fixed, because T ∝ f².',
  },
  {
    question: 'Does a longer scale length increase string tension?',
    answer:
      'Yes at the same pitch and μ. Doubling L multiplies tension by four (T ∝ L²).',
  },
  {
    question: 'Can I calculate string tension without knowing the string weight?',
    answer:
      'Only approximately for plain wire via a solid-cylinder density estimate. Wound strings need measured or manufacturer μ—without it, results are not trustworthy.',
  },
  {
    question: 'What is the difference between string tension and string gauge?',
    answer:
      'Gauge is diameter. Tension is the stretching force in the string. Same gauge at different pitches or scales produces different tension.',
  },
];
