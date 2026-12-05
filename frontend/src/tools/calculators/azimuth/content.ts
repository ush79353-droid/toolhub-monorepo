import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AZ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'az-what', label: 'What is the azimuth?' },
  { id: 'az-formula', label: 'Azimuth formula' },
  { id: 'az-example', label: 'How to calculate the azimuth: an example' },
  { id: 'az-faq', label: 'FAQs' },
];

export const AZ_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the azimuth from latitude and longitude?',
    answer:
      'Convert coordinates to radians, form Δλ and the destination latitude terms, then use θ = atan2(y, x) with y = sin(Δλ)cos(φ₂) and x = cos(φ₁)sin(φ₂) − sin(φ₁)cos(φ₂)cos(Δλ). Convert θ to degrees and normalize into [0°, 360°).',
  },
  {
    question: 'How do I set the azimuth of my satellite dish?',
    answer:
      'Azimuth is measured clockwise from true north toward the satellite. The correct value depends on your location and the satellite’s orbital position. Magnetic compass readings can differ from true-north bearings because of magnetic declination.',
  },
  {
    question: 'How do I determine the azimuth in astronomy?',
    answer:
      'In astronomy, azimuth is the horizontal direction of a celestial object relative to north: 0° north, 90° east, 180° south, 270° west. The measured value depends on the observer’s location and the object’s position in the sky.',
  },
  {
    question: 'What is the difference between azimuth and bearing?',
    answer:
      'In navigation they are often used interchangeably for the horizontal angle from a reference direction. Azimuth usually means the angle clockwise from true north; “bearing” can also mean a relative or magnetic direction depending on context.',
  },
  {
    question: 'Is azimuth measured clockwise?',
    answer:
      'Yes—standard geographic azimuth increases clockwise from true north (0° → east 90° → south 180° → west 270°).',
  },
  {
    question: 'What is the difference between initial and final bearing?',
    answer:
      'Initial bearing is the direction at the start of the great-circle route. Final bearing is the direction as you arrive. On a sphere they generally differ except on special paths (for example due north/south along a meridian).',
  },
  {
    question: 'Can azimuth be greater than 360°?',
    answer:
      'Raw atan2 results are normalized into [0°, 360°). Values outside that range are equivalent after adding or subtracting multiples of 360°.',
  },
  {
    question: 'What is the relationship between azimuth and longitude?',
    answer:
      'Longitude differences enter the bearing formula through Δλ, but azimuth is not simply “longitude of destination.” Latitude of both points also shapes the initial direction of the great circle.',
  },
];
