import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'bw-download',
    label: 'Download speed and download time calculator',
  },
  { id: 'bw-mbps', label: 'What is Mbps?' },
  { id: 'bw-faq', label: 'FAQs' },
];

export const BW_FAQS: readonly FAQItem[] = [
  {
    question: 'What is bandwidth?',
    answer:
      'Bandwidth is the capacity of a connection to transfer data over a period of time—usually expressed as bits per second (for example Mbit/s or Mbps). Higher bandwidth means more data can move in the same time, so large files finish sooner when other conditions are equal.',
  },
  {
    question: 'How do you calculate the time it takes to download a file?',
    answer:
      'Convert file size into bytes (SI decimal: KB = 1,000 B), convert bandwidth into bits per second, multiply file size by eight to get bits, then divide by bandwidth. The result is download time in seconds, which you can format as minutes, hours, or days.',
  },
  {
    question: 'How many MB is 100 Mbps?',
    answer:
      'Mbps is a rate, not a quantity. Under theoretical SI conversion, 100 Mbps equals 12.5 MB/s (100 ÷ 8). MB alone is an amount of data; MB/s is how fast that data moves. Real transfers are slower due to protocol overhead and congestion.',
  },
];
