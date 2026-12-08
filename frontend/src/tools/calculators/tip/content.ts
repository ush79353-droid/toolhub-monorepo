import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tip-what', label: 'What is a tip or gratuity?' },
  { id: 'tip-customs', label: 'Tipping customs around the world' },
  { id: 'tip-map', label: 'World tipping map' },
  { id: 'tip-services', label: 'Typical tips by service' },
  { id: 'tip-related', label: 'Related calculators' },
  { id: 'tip-faq', label: 'FAQs' },
];

export const TYPICAL_TIPS: readonly { service: string; tip: string }[] = [
  { service: 'Restaurants, Bartenders', tip: '15–20%' },
  {
    service: 'Food Delivery',
    tip: '15–20%, depending on distance and total price',
  },
  {
    service: 'Hotel Room Service',
    tip: 'Normally included; if not, 15–20%',
  },
  {
    service: 'Hotel Housekeeping',
    tip: 'Not expected; $1–$2 per person per night',
  },
  {
    service: 'Automotive Services, Mechanic',
    tip: 'Not expected, or a few dollars depending on amount',
  },
  {
    service: 'Mover, Furniture, or Appliance Delivery',
    tip: 'Not expected, or $5, $10, $20 each depending on amount',
  },
  {
    service: 'Plumber, Handyman, Electrician, Cleaner, or Other Home Services',
    tip: 'Not expected, or $5, $10, $20 depending on amount',
  },
  { service: 'Hairstylists, Barber, Nail Service, etc.', tip: '10–20%' },
  { service: 'Massage', tip: '10–20%' },
  { service: 'Taxi or Limo Drivers', tip: '15–20%' },
  { service: 'Shuttle Drivers, Parking Attendant', tip: '$1–$3' },
  { service: 'Tour Guides', tip: '$1–$5 depending on tour length' },
];

export const TIP_FAQS: readonly FAQItem[] = [
  {
    question: 'Is tip calculated before or after tax?',
    answer:
      'U.S. custom often tips on the before-tax meal price. This calculator tips on the price you enter—use the pre-tax amount if that matches your convention.',
  },
  {
    question: 'Can tip percentage be zero?',
    answer:
      'Yes. A 0% tip yields tip amount 0 and total equal to the price. Local customs may still encourage tipping.',
  },
  {
    question: 'How does shared-bill rounding work?',
    answer:
      'Amounts round to the currency’s minor units. When people > 1, the last person’s share is adjusted so individual totals sum to the rounded bill.',
  },
  {
    question: 'Does changing currency convert the bill?',
    answer:
      'No. Currency is denomination only. Numbers stay the same; only the currency label changes.',
  },
];
