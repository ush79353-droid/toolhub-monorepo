import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ip-use', label: 'How to use this IP address converter' },
  {
    id: 'ip-manual',
    label:
      'How to manually convert an address from IP to hex, binary, decimal, and octal',
  },
  { id: 'ip-hex', label: 'IP to hex' },
  { id: 'ip-binary', label: 'IP to binary' },
  { id: 'ip-octal', label: 'IP to octal' },
  { id: 'ip-decimal', label: 'IP to decimal' },
  { id: 'ip-faq', label: 'FAQs' },
];

export const IP_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I convert an IP address to hex manually?',
    answer:
      'Split the IPv4 address into four octets, convert each from decimal to two hex digits, then join with dots. Example: 192.168.0.1 → C0.A8.00.01.',
  },
  {
    question: 'How do I convert an IP address to binary?',
    answer:
      'Convert each IPv4 octet to an 8-bit binary number. Example: 192.168.0.1 → 11000000.10101000.00000000.00000001 (32 bits total).',
  },
  {
    question: 'How do I express the IP 192.168.0.1 in binary?',
    answer:
      '11000000.10101000.00000000.00000001 — four octets of eight bits each.',
  },
  {
    question: 'How do I express the IP 192.168.1.1 in binary?',
    answer: '11000000.10101000.00000001.00000001.',
  },
  {
    question: 'How do I convert an IP address to decimal?',
    answer:
      'Treat the address as a base-256 number: D = A×256³ + B×256² + C×256 + D₄. Example: 192.168.0.1 → 3232235521.',
  },
  {
    question: 'What is the difference between IPv4 and IPv6?',
    answer:
      'IPv4 uses 32 bits in dotted-decimal form. IPv6 uses 128 bits in eight hexadecimal groups separated by colons, with :: compression for zero runs.',
  },
  {
    question: 'Can I convert IPv6 addresses into binary and hexadecimal?',
    answer:
      'Yes. This tool expands/compresses IPv6, shows hex groups, 128-bit binary (16-bit groups), and a 128-bit decimal integer via BigInt.',
  },
  {
    question: 'What is an IP address?',
    answer:
      'An IP address identifies a host or interface on an IP network so packets can be routed between devices.',
  },
];
