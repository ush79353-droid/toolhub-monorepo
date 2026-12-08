import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { formatShutterSeconds, shutterFromEv } from './calculation';

export const SH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sh-what', label: 'What is shutter speed?' },
  { id: 'sh-does', label: 'What does shutter speed do?' },
  { id: 'sh-how', label: 'How to use our shutter speed calculator?' },
  { id: 'sh-calc', label: 'How to calculate shutter speed?' },
  { id: 'sh-example', label: 'Calculation of a shutter speed example' },
  {
    id: 'sh-triangle',
    label: 'How aperture, ISO and shutter speed work together',
  },
  { id: 'sh-table', label: 'Shutter speed reference table' },
  { id: 'sh-scenarios', label: 'Practical photography scenarios' },
  { id: 'sh-motion', label: 'Motion blur and camera shake' },
  { id: 'sh-faq', label: 'FAQs' },
];

const exampleT = shutterFromEv(2.8, 400, 15);

export const EXAMPLES = {
  tEv10Iso100: shutterFromEv(2.8, 100, 10),
  tEv10Iso400: shutterFromEv(2.8, 400, 10),
  tDaylight: exampleT,
  tDaylightLabel: formatShutterSeconds(exampleT),
  sunny16: shutterFromEv(16, 100, 15),
};

export const SHUTTER_TABLE: readonly {
  speed: string;
  use: string;
}[] = [
  { speed: '1/8000', use: 'Extremely fast action' },
  { speed: '1/4000', use: 'Very fast movement' },
  { speed: '1/2000', use: 'Sports and wildlife' },
  { speed: '1/1000', use: 'Fast-moving subjects' },
  { speed: '1/500', use: 'Action photography' },
  { speed: '1/250', use: 'General photography' },
  { speed: '1/125', use: 'Everyday photography' },
  { speed: '1/60', use: 'Handheld photography' },
  { speed: '1/30', use: 'Low-light photography' },
  { speed: '1/15', use: 'Intentional motion blur' },
  { speed: '1/8', use: 'Creative long exposure' },
  { speed: '1/4', use: 'Light trails' },
  { speed: '1/2', use: 'Long exposure' },
  { speed: '1 s', use: 'Night and creative photography' },
  { speed: '5 s', use: 'Extended long exposure' },
  { speed: '10 s', use: 'Night photography' },
  { speed: '30 s', use: 'Astrophotography and long exposure' },
];

export const SH_FAQS: readonly FAQItem[] = [
  {
    question: 'What is shutter speed?',
    answer:
      'Shutter speed is how long the camera exposes the sensor (or film) to light — usually written as a fraction of a second (1/250 s) or whole seconds for long exposures.',
  },
  {
    question: 'What does shutter speed do?',
    answer:
      'It controls exposure duration and motion rendering: faster speeds freeze action and darken the frame (all else equal); slower speeds brighten and can blur motion.',
  },
  {
    question: 'What is a good shutter speed for portraits?',
    answer:
      'Often 1/125–1/250 s for still adults; raise speed for kids or handheld telephotos. Soft light and wide apertures may allow slower speeds with care.',
  },
  {
    question: 'What shutter speed should I use for sports photography?',
    answer:
      'Start around 1/500–1/2000 s depending on sport and lens. Faster subjects and telephotos need shorter times; panning can intentionally blur backgrounds.',
  },
  {
    question: 'What shutter speed is best for low light?',
    answer:
      'As slow as you can handhold or stabilize, then open aperture and raise ISO. Tripods unlock multi-second exposures. There is no single “best” speed.',
  },
  {
    question: 'How do I calculate shutter speed?',
    answer:
      't = N² × 100 / (ISO × 2^EV) with EV as scene brightness at ISO 100. Positive exposure compensation is applied as EV_used = EV − compensation.',
  },
  {
    question: 'How does ISO affect shutter speed?',
    answer:
      'Doubling ISO (one stop more sensitivity) halves the required shutter duration for the same aperture and scene EV.',
  },
  {
    question: 'How does aperture affect shutter speed?',
    answer:
      'Stopping down one full stop (e.g. f/4 → f/5.6) needs about 2× shutter time to keep exposure equivalent at fixed ISO and EV.',
  },
  {
    question: 'What is the Sunny 16 rule?',
    answer: `On bright sun, approximate EV₁₀₀ ≈ 15: at ISO 100 and f/16, shutter ≈ ${formatShutterSeconds(EXAMPLES.sunny16)} (near 1/125). Open aperture or raise ISO and shorten the shutter accordingly.`,
  },
  {
    question: 'What shutter speed should I use for moving subjects?',
    answer:
      'Match subject speed, distance, and direction. Crossing the frame needs faster shutters than subjects coming toward you. Test and review motion blur.',
  },
  {
    question: 'What is a slow shutter speed?',
    answer:
      'Generally fractions slower than ~1/60 s (or longer), used for low light, blur, or long exposure — often with a tripod.',
  },
  {
    question: 'What is a fast shutter speed?',
    answer:
      'Short durations such as 1/500 s and faster that freeze motion and admit less light for a given aperture and ISO.',
  },
  {
    question: 'What is the relationship between shutter speed and exposure value?',
    answer:
      'EV₁₀₀ = log₂(N²/t). Faster shutters (smaller t) raise EV for a fixed aperture. Scene EV presets estimate brightness; camera EV describes the chosen N and t.',
  },
];
