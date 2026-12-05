import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const UT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ut-units', label: 'Understanding data size units' },
  {
    id: 'ut-diff',
    label: 'What is the difference between download and upload?',
  },
  { id: 'ut-how', label: 'How to calculate upload time' },
  { id: 'ut-examples', label: 'Worked examples' },
  { id: 'ut-faq', label: 'FAQs' },
];

export const UT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate upload time?',
    answer:
      'Convert the file size into binary megabytes (1 MB = 1,024 KB) and the upload speed into decimal MB/s (Mbps ÷ 8). Then divide size by speed. Convert the resulting seconds into hours, minutes, and seconds.',
  },
  {
    question: 'What is the difference between Mbps and MB/s?',
    answer:
      'Mbps is megabits per second (network speed). MB/s is megabytes per second (data rate). There are 8 bits in a byte, so MB/s = Mbps ÷ 8. Do not treat them as interchangeable.',
  },
  {
    question: 'Why are file sizes binary in this calculator?',
    answer:
      'Traditional file-size ladders use powers of 1,024 (1 KB = 1,024 bytes). This calculator follows that binary convention for B→PB while network bit rates remain decimal (1 Mbps = 1,000,000 bit/s).',
  },
  {
    question: 'Why is my real upload slower than the estimate?',
    answer:
      'Protocol overhead, Wi-Fi interference, congestion, server throttling, and other devices sharing the link all reduce sustained throughput. Treat the result as a theoretical minimum.',
  },
  {
    question: 'Is upload speed the same as download speed?',
    answer:
      'Usually not. Many consumer connections are asymmetric—download capacity is higher than upload. Live streaming and cloud backups are limited by upload speed.',
  },
  {
    question: 'How long does a 2 GB upload take at 10 Mbps?',
    answer:
      '2 GB = 2,048 MB (binary). 10 Mbps = 1.25 MB/s. Time ≈ 2,048 ÷ 1.25 = 1,638.4 seconds ≈ 27 minutes 18 seconds (theoretical).',
  },
];
