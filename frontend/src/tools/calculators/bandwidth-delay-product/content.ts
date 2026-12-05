import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BDP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'bdp-defs',
    label: 'Bandwidth delay product, bandwidth and RTT — Definitions',
  },
  { id: 'bdp-formula', label: 'Formula for the BDP' },
  {
    id: 'bdp-use',
    label: 'How do I use the bandwidth delay product calculator? — Example',
  },
  {
    id: 'bdp-why',
    label: 'Why and when do I need to determine the BDP for networks?',
  },
  { id: 'bdp-faq', label: 'FAQs' },
];

export const BDP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is bandwidth-delay product in networking?',
    answer:
      'Bandwidth-delay product (BDP) is the maximum amount of data that can be in transit on a network path during one round-trip time—essentially the “volume” of the pipe given its width (bandwidth) and length in time (RTT).',
  },
  {
    question: 'How do I calculate bandwidth delay product?',
    answer:
      'Convert bandwidth to bits per second, convert RTT to seconds, multiply them to get bits in flight, then convert to Mbit, bytes, or another unit as needed. BDP (bytes) = (B × RTT) / 8.',
  },
  {
    question: 'What is bandwidth?',
    answer:
      'Bandwidth is the data transfer capacity of a link per unit of time, usually expressed in bits per second (for example Mbit/s).',
  },
  {
    question: 'What is round-trip time?',
    answer:
      'Round-trip time (RTT) is how long a packet takes to reach a destination and for the acknowledgment to return to the sender.',
  },
  {
    question: 'Why is BDP important?',
    answer:
      'BDP guides TCP window sizing and capacity planning on high-bandwidth or high-latency paths. If the receive window is smaller than BDP, throughput can be limited even when the link itself is fast.',
  },
];
