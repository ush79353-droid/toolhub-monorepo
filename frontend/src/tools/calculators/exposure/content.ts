import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { ev100, evAtIso } from './calculation';

export const EX_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ex-what-ev', label: 'What is the exposure value?' },
  { id: 'ex-factors', label: 'Factors that affect the exposure value' },
  { id: 'ex-aperture', label: 'Aperture and exposure' },
  { id: 'ex-shutter', label: 'Shutter speed and exposure' },
  { id: 'ex-iso', label: 'ISO sensitivity and exposure' },
  { id: 'ex-how-calc', label: 'How to calculate the exposure value?' },
  { id: 'ex-stops', label: 'Exposure stops' },
  { id: 'ex-comp', label: 'Exposure compensation' },
  { id: 'ex-how-use', label: 'How to use the exposure calculator?' },
  { id: 'ex-sample', label: 'Sample exposure calculation' },
  { id: 'ex-faq', label: 'FAQs' },
];

const sampleEv100 = ev100(4, 1 / 125);
const sampleEv200 = evAtIso(sampleEv100, 200);

export const EXAMPLES = {
  sampleEv100: Number(sampleEv100.toPrecision(5)),
  sampleEv200: Number(sampleEv200.toPrecision(5)),
  log2_2000: Number(Math.log2(2000).toPrecision(5)),
};

export const EX_FAQS: readonly FAQItem[] = [
  {
    question: 'What is exposure value in photography?',
    answer:
      'Exposure value (EV) summarizes aperture and shutter as EV₁₀₀ = log₂(N²/t). An ISO-adjusted EV subtracts log₂(ISO/100) so higher ISO yields a lower EV number for the same brightness target.',
  },
  {
    question: 'What are the three elements of the exposure triangle?',
    answer:
      'Aperture (f-number), shutter speed (exposure time), and ISO. Together they control how much light reaches the sensor and how brightly the camera records that light.',
  },
  {
    question: 'How do I calculate exposure value?',
    answer:
      'Compute EV₁₀₀ = log₂(N²/t) with t in seconds, then EV = EV₁₀₀ − log₂(ISO/100) for the selected ISO.',
  },
  {
    question: 'What does one stop of exposure mean?',
    answer:
      'One stop is a doubling or halving of light (or equivalent recorded brightness). Full-stop aperture steps follow √2 ratios; shutter and ISO double or half.',
  },
  {
    question: 'Does a higher ISO increase exposure?',
    answer:
      'Higher ISO increases recorded brightness and noise for the same aperture and shutter; it does not increase the physical photons entering the lens.',
  },
  {
    question: 'What happens when I increase shutter speed?',
    answer:
      'A faster shutter (shorter time) admits less light, freezes motion better, and lowers EV₁₀₀. Slowing the shutter does the opposite and can introduce blur.',
  },
  {
    question: 'What happens when I increase aperture f-number?',
    answer:
      'A larger f-number is a smaller opening, less light, deeper depth of field, and a higher EV₁₀₀ for the same shutter time.',
  },
  {
    question: 'What is EV100?',
    answer:
      'EV₁₀₀ is the exposure value referenced to ISO 100. It depends only on aperture and shutter speed.',
  },
  {
    question: 'What is exposure compensation?',
    answer:
      'A deliberate brightening (+) or darkening (−) bias in stops, common in auto modes when metering reads too dark or too bright.',
  },
  {
    question: 'How do ND filters affect exposure?',
    answer:
      'Neutral-density filters reduce light by optical density OD (stops ≈ −OD·log₂(10)). You typically lengthen shutter time or open aperture to compensate.',
  },
  {
    question: 'What is the difference between aperture and shutter speed?',
    answer:
      'Aperture sets the lens opening (and influences depth of field). Shutter speed sets how long the sensor collects light (and influences motion). Both change exposure stops.',
  },
  {
    question: 'How can I achieve correct exposure?',
    answer:
      'Use metering, histogram, and scene intent. Match EV to the light you want; no single EV is “correct” for every subject.',
  },
  {
    question: 'Does focal length affect exposure?',
    answer:
      'Focal length alone does not appear in the EV formula. Actual light can still vary with lens transmission (T-stops) and optics, but f-number and time define EV₁₀₀.',
  },
];
