import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'll-what', label: 'What is latitude/longitude?' },
  { id: 'll-coords', label: 'Coordinates and heading' },
  { id: 'll-haversine', label: 'The haversine formula or haversine distance' },
  {
    id: 'll-obtain',
    label: 'Obtaining the distance between two points on Earth',
  },
  { id: 'll-poles', label: 'What is the distance between the North and South pole?' },
  {
    id: 'll-examples',
    label: 'Examples using the latitude longitude distance calculator',
  },
  { id: 'll-faq', label: 'FAQs' },
];

export const LL_FAQS: readonly FAQItem[] = [
  {
    question:
      'How do I calculate the distance between two points with longitude and latitude?',
    answer:
      'Convert both points to decimal degrees, convert to radians, then apply the Haversine formula with Earth’s mean radius to get great-circle distance.',
  },
  {
    question: 'What is the distance between two consecutive latitudes?',
    answer:
      'One degree of latitude is about 111 km along a meridian, with small variations because Earth is an oblate spheroid rather than a perfect sphere.',
  },
  {
    question: 'Where is the Prime Meridian located?',
    answer:
      'The Prime Meridian (0° longitude) passes through Greenwich, London, and is the reference for east–west longitude.',
  },
  {
    question: 'What is the difference between latitude and longitude?',
    answer:
      'Latitude measures north–south position from the Equator; longitude measures east–west position from the Prime Meridian.',
  },
  {
    question: 'What is the Haversine formula?',
    answer:
      'It computes the central angle between two points on a sphere from their latitudes and longitudes, then multiplies by radius to get surface (great-circle) distance.',
  },
  {
    question: 'Can I use degrees, minutes, and seconds?',
    answer:
      'Yes. Switch to Degrees/minutes/seconds mode; the calculator converts DMS to decimal degrees (DD = D + M/60 + S/3600 with N/S and E/W signs) before Haversine.',
  },
  {
    question: 'How accurate is the latitude longitude distance calculator?',
    answer:
      'It uses a spherical Earth model (R = 6371.0088 km). Ellipsoidal geodesic methods can differ slightly—especially over long paths—for high-precision surveying.',
  },
  {
    question: 'Can longitude values cross the International Date Line?',
    answer:
      'Yes. The Haversine Δλ uses the angular difference of the entered longitudes, so short arcs across ±180° are handled without treating a 358° gap as the travel path.',
  },
  {
    question: 'What is the distance between the North and South poles?',
    answer:
      'Along a meridian on this spherical model the surface distance is about half Earth’s circumference ≈ πR ≈ 20,015 km (often cited near 20,004 km for other Earth models).',
  },
  {
    question: 'Does this calculator show driving distance?',
    answer:
      'No. It calculates geographical great-circle distance on a sphere—not road, walking, or routed travel distance.',
  },
];
