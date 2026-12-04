import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COST_PER_MILE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calculate', label: 'How to calculate cost per mile' },
  {
    id: 'how-it-works',
    label: 'How does price per mile calculator work?',
  },
  { id: 'similar-tools', label: 'Other similar tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const COST_PER_MILE_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate cost per mile?',
    answer:
      'Take the total cost of the trip and divide by the distance travelled in miles: Cost per mile = Total cost ÷ Distance in miles.',
  },
  {
    question:
      "What's the cost per mile for a 350-mile trip with a $175 budget?",
    answer:
      '175 ÷ 350 = 0.50, so $0.50 per mile. That is the average cost for each mile travelled.',
  },
  {
    question: 'What is cost per mile?',
    answer:
      'The average amount you spend for each mile of travel after dividing total trip cost by miles driven or travelled.',
  },
  {
    question: 'What is a good cost per mile?',
    answer:
      'It depends on vehicle type, fuel prices, occupancy, and what you include (fuel only vs. full trip costs). Compare options with the same cost definition.',
  },
  {
    question: 'How do I calculate cost per mile in kilometers?',
    answer:
      'Convert kilometers to miles (1 km ≈ 0.621371 miles), then divide cost by miles — or use this calculator with the km unit; it normalizes for you.',
  },
  {
    question: 'How do I compare two travel costs?',
    answer:
      'Enter each option’s distance and total cost (same currency), then compare the resulting cost per mile. The lower rate is cheaper on a mileage basis.',
  },
  {
    question: 'How do I calculate mileage expenses?',
    answer:
      'Sum the costs you want to attribute to the trip, divide by miles, and optionally multiply by expected miles for a budget estimate.',
  },
  {
    question: 'Can I compare fuel and travel costs?',
    answer:
      'Yes, if you put comparable totals in each option (for example fuel-only vs. fuel + tolls). Keep the cost definition consistent.',
  },
  {
    question:
      'What is the difference between cost per mile and cost per kilometer?',
    answer:
      'Same idea on different distance units. Cost per km = cost ÷ km; cost per mile = cost ÷ miles. 1 mile = 1.609344 km.',
  },
];
