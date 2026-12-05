import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate-fuel-distance',
    label: 'How do I calculate the fuel distance?',
  },
  {
    id: 'how-to-use',
    label: 'How do I use the fuel distance calculator?',
  },
  {
    id: 'how-to-calculate-cost',
    label: 'How do I calculate cost in the fuel distance calculator?',
  },
  { id: 'related-calculators', label: 'Other related calculators' },
  { id: 'fuel-distance-faq', label: 'FAQs' },
];

export const FD_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate fuel consumption based on distance?',
    answer:
      'Fuel quantity ≈ distance ÷ efficiency (same unit family). Example: 250 miles at 25 US mpg → 250÷25 = 10 US gallons.',
  },
  {
    question: 'How many miles do you get out of 1 gallon of gas?',
    answer:
      'It equals your vehicle’s US mpg rating—often roughly 20–30 mpg for many passenger cars, but your car’s labeled or measured efficiency is the only accurate answer.',
  },
  {
    question: 'How far can a car travel on one liter of fuel?',
    answer:
      'That is the km/L rating. At 15 km/L, one liter yields about 15 km (~9.3 mi).',
  },
  {
    question: 'How do I calculate distance using fuel efficiency?',
    answer:
      'Distance = fuel quantity × efficiency after converting to compatible units (this tool uses liters × km/L internally).',
  },
  {
    question: 'What is the difference between km/L and MPG?',
    answer:
      'km/L is kilometers per liter. MPG is miles per gallon. They measure the same idea in different units; US and Imperial gallons also differ.',
  },
  {
    question: 'What is the difference between US MPG and Imperial MPG?',
    answer:
      'Different gallon sizes (~3.785 L US vs ~4.546 L Imperial), so the same metric efficiency maps to different MPG numbers.',
  },
  {
    question: 'How much fuel do I need for a 100-mile trip?',
    answer:
      'Fuel = distance ÷ efficiency. At 25 US mpg: 100÷25 = 4 US gallons.',
  },
  {
    question: 'How do I calculate fuel cost for a trip?',
    answer:
      'Open Trip cost calculation, enter price per liter or per gallon, then trip cost = liters × price per liter.',
  },
  {
    question: 'Does higher fuel efficiency mean more distance?',
    answer:
      'Yes—for the same fuel quantity, higher km/L or MPG yields a longer estimated distance.',
  },
  {
    question: 'How do I convert kilometers into miles?',
    answer:
      'Miles = km ÷ 1.609344. Switch the Distance unit selector to mi to display the conversion.',
  },
];
