import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DL_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dl-sizes', label: 'Understanding computer file sizes' },
  { id: 'dl-why', label: 'Why we download computer files' },
  { id: 'dl-speeds', label: 'Upload and download speeds' },
  { id: 'dl-how', label: 'How to determine download time' },
  { id: 'dl-complete', label: 'Download completion time' },
  { id: 'dl-faq', label: 'FAQs' },
];

export const DL_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the factors affecting download time?',
    answer:
      'File size, advertised vs effective download speed, congestion, server capacity, protocol overhead, device CPU/storage, and Wi-Fi signal quality all affect how long a download takes.',
  },
  {
    question: 'How to estimate download time for data?',
    answer:
      'Convert file size to bits (bytes × 8), divide by download speed in bits per second, then format seconds as days, hours, minutes, and seconds. Keep SI vs IEC size units consistent.',
  },
  {
    question:
      'How long will it take to download the Call of Duty: Warzone update?',
    answer:
      'It depends on the update size and your real download speed—not a fixed official number. Use this calculator with the patch size shown in your launcher and a measured speed. Example (illustrative only): a 50 GB SI download at 100 Mbit/s is about 66 minutes 40 seconds theoretically.',
  },
  {
    question: 'How long will it take to download a 20 GB file?',
    answer:
      'Using decimal GB and ideal speeds: ~2 h 13 m 20 s at 20 Mbps, ~53 m 20 s at 50 Mbps, ~26 m 40 s at 100 Mbps, ~13 m 20 s at 200 Mbps, ~5 m 20 s at 500 Mbps. Real times are often longer.',
  },
  {
    question: 'How do I convert Mbps to MB/s?',
    answer:
      'MB/s = Mbps ÷ 8. Example: 100 Mbps ≈ 12.5 MB/s under SI megabytes.',
  },
  {
    question: 'Why is my download slower than my internet speed?',
    answer:
      'Overhead, server throttling, congestion, Wi-Fi interference, VPN, and other devices sharing the link reduce throughput below the advertised rate.',
  },
];

export const DECIMAL_SIZE_ROWS = [
  { unit: '1 KB', equals: '1,000 bytes' },
  { unit: '1 MB', equals: '1,000 KB' },
  { unit: '1 GB', equals: '1,000 MB' },
  { unit: '1 TB', equals: '1,000 GB' },
  { unit: '1 PB', equals: '1,000 TB' },
] as const;

export const BINARY_SIZE_ROWS = [
  { unit: '1 KiB', equals: '1,024 bytes' },
  { unit: '1 MiB', equals: '1,024 KiB' },
  { unit: '1 GiB', equals: '1,024 MiB' },
  { unit: '1 TiB', equals: '1,024 GiB' },
  { unit: '1 PiB', equals: '1,024 TiB' },
] as const;

export const TWENTY_GB_ROWS = [
  { speed: '20 Mbps', time: '2 hours 13 minutes 20 seconds' },
  { speed: '50 Mbps', time: '53 minutes 20 seconds' },
  { speed: '100 Mbps', time: '26 minutes 40 seconds' },
  { speed: '200 Mbps', time: '13 minutes 20 seconds' },
  { speed: '500 Mbps', time: '5 minutes 20 seconds' },
] as const;
