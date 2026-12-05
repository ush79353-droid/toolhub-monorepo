import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GSD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gsd-what', label: 'Ground sample distance' },
  { id: 'gsd-using', label: 'Using the GSD calculator' },
  { id: 'gsd-faq', label: 'FAQs' },
];

export const GSD_FAQS: readonly FAQItem[] = [
  {
    question: 'What do you mean by ground sample distance?',
    answer:
      'GSD is the physical ground distance represented by one image pixel—usually reported as cm/pixel or m/pixel for nadir aerial imagery.',
  },
  {
    question: 'How do I calculate ground sample distance?',
    answer:
      'Use GSD = (A × S) / (f × I) with altitude A, sensor width S, and focal length f in the same length unit, and image width I in pixels.',
  },
  {
    question: 'How does ground sample distance affect accuracy?',
    answer:
      'Finer (smaller) GSD means more spatial detail per pixel. It is not the same as survey positional accuracy (RMSE), which also depends on GCPs, GNSS, processing, and geometry.',
  },
  {
    question: 'What is a good GSD for drone mapping?',
    answer:
      'It depends on the feature size you need to resolve and project specs. Many mapping jobs target a few cm/pixel, but there is no universal “best” GSD.',
  },
  {
    question: 'Is lower GSD better?',
    answer:
      'Lower GSD means finer ground detail, which helps interpret small features—but it costs more flight time, storage, and processing. Match GSD to the task.',
  },
  {
    question: 'How does altitude affect GSD?',
    answer:
      'GSD scales with altitude: flying higher increases ground distance per pixel (coarser GSD) if other parameters stay fixed.',
  },
  {
    question: 'How does focal length affect GSD?',
    answer:
      'Longer focal length decreases GSD (finer detail) for the same altitude and sensor—narrower field of view, smaller ground footprint per pixel.',
  },
  {
    question: 'What is the difference between GSD and image resolution?',
    answer:
      'Image resolution is pixel count (e.g. 5000 px wide). GSD converts that count into ground meters/centimeters per pixel using geometry and optics.',
  },
  {
    question: 'Can I calculate GSD for aerial photography?',
    answer:
      'Yes—the same nadir formula applies to manned aerial and drone cameras when altitude, focal length, sensor width, and image width are known.',
  },
  {
    question: 'What units are used for GSD?',
    answer:
      'Commonly cm/pixel or m/pixel (sometimes mm/pixel). This calculator reports all three plus ground coverage width.',
  },
  {
    question: 'Does sensor size affect GSD?',
    answer:
      'Yes. Wider sensors increase GSD for the same altitude, focal length, and pixel count—each pixel spans more ground.',
  },
  {
    question: 'How can I improve ground sample distance?',
    answer:
      'Fly lower, use a longer focal length, or a sensor/pixel combination that reduces ground span per pixel—within regulatory and coverage constraints.',
  },
  {
    question: 'Can GSD vary across uneven terrain?',
    answer:
      'Yes. The basic formula assumes locally flat ground and nadir viewing. Slopes and elevation changes shift the true distance from camera to ground.',
  },
];
