import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'dt-speeds',
    label: 'Data transfer speeds and duration',
  },
  {
    id: 'dt-use',
    label: 'Data transfer calculator — how to use this tool',
  },
  {
    id: 'dt-iphone',
    label: 'How to transfer data from one iPhone to another',
  },
  {
    id: 'dt-android',
    label: 'How to transfer data from Android to iPhone',
  },
  { id: 'dt-faq', label: 'FAQs' },
];

export const DT_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does it take to download Windows 11?',
    answer:
      'Download time depends on the installer size and your internet speed: Time ≈ (File size × 8) / Download speed. Installation and updates take additional time after the download finishes.',
  },
  {
    question: 'What is the data transfer rate of USB 3.0?',
    answer:
      'USB 3.0 (USB 3.1 Gen 1 / USB 3.2 Gen 1) signals at up to 5 Gbit/s. Real file throughput is lower because of protocol overhead, the drive, and the host controller.',
  },
  {
    question: 'How do I calculate data transfer speed?',
    answer:
      'Measure file size and duration, convert size to bits (×8), then divide by time in seconds: Speed = (File size × 8) / Time.',
  },
  {
    question: 'How do I calculate the transfer time of data?',
    answer:
      'Convert file size to bits and divide by transfer speed in bits per second: Time = (File size × 8) / Transfer speed. Keep SI vs IEC size units consistent.',
  },
  {
    question: 'What is the difference between MB/s and Mbps?',
    answer:
      'MB/s is megabytes per second; Mbps (Mbit/s) is megabits per second. 1 byte = 8 bits, so 1 MB/s = 8 Mbit/s under SI decimal megabytes.',
  },
  {
    question: 'Why does actual download time differ from calculated time?',
    answer:
      'Congestion, protocol overhead, server limits, Wi-Fi interference, CPU/storage bottlenecks, and background traffic all reduce effective throughput versus the theoretical rate.',
  },
];
