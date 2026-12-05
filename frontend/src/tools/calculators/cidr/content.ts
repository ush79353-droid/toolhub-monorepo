import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CIDR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'cidr-use',
    label: 'How to use the CIDR range calculator',
  },
  {
    id: 'cidr-what',
    label: 'What is classless inter-domain routing (CIDR)?',
  },
  { id: 'cidr-notation', label: 'What is CIDR notation?' },
  {
    id: 'cidr-range-from',
    label: 'How to calculate IP range from CIDR',
  },
  { id: 'cidr-find-mask', label: 'Find the subnet mask' },
  { id: 'cidr-apply-mask', label: 'Apply the subnet mask' },
  { id: 'cidr-determine-range', label: 'Determine the IP range' },
  {
    id: 'cidr-from-range',
    label: 'How to calculate CIDR from IP range',
  },
  { id: 'cidr-faq', label: 'FAQs' },
];

export const CIDR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate IP range from CIDR notation?',
    answer:
      'Derive the subnet mask from the prefix, AND it with the IP for the network address, OR with the wildcard for the broadcast. Usable hosts sit between those ends (except /31 and /32).',
  },
  {
    question: 'What is the IP range of CIDR 10.0.0.0/8?',
    answer:
      'Network 10.0.0.0, broadcast 10.255.255.255, total 16,777,216 addresses. Conventional usable hosts: 16,777,214.',
  },
  {
    question: 'How many IP addresses are in a /24 subnet?',
    answer:
      '256 total addresses; 254 conventional usable host addresses (network and broadcast reserved).',
  },
  {
    question: 'What does /24 mean in CIDR?',
    answer:
      '24 network bits and 8 host bits. Subnet mask 255.255.255.0; 256 addresses in the block.',
  },
  {
    question: 'What is the difference between subnet mask and wildcard mask?',
    answer:
      'The wildcard mask is the bitwise inverse of the subnet mask (e.g. 255.255.255.0 ↔ 0.0.0.255). ACLs often use wildcards; routing uses masks/prefixes.',
  },
  {
    question: 'Can one IP range have multiple CIDR blocks?',
    answer:
      'Yes. If the range is not a single power-of-two aligned block, exact coverage needs several CIDR prefixes. This calculator returns the minimal exact set.',
  },
  {
    question: 'How do I convert an IP range to CIDR?',
    answer:
      'Walk from the start address, greedily taking the largest aligned block that fits under the end address, then advance. Repeat until the range is covered.',
  },
  {
    question:
      'What is the difference between network address and broadcast address?',
    answer:
      'The network address identifies the subnet (all host bits 0). The broadcast address targets all hosts on that subnet (all host bits 1).',
  },
  {
    question: 'What is the maximum CIDR prefix for IPv4?',
    answer: '/32 — a single IPv4 address.',
  },
  {
    question: 'What is a /31 subnet?',
    answer:
      'Two addresses. Under RFC 3021 both are usable for point-to-point links (no conventional network/broadcast reservation).',
  },
  {
    question: 'What is a /32 subnet?',
    answer:
      'One individual IPv4 address. Total = 1; there is no multi-host usable range.',
  },
  {
    question: 'What is the difference between IPv4 and IPv6 CIDR?',
    answer:
      'IPv4 uses 32-bit addresses and prefixes 0–32. IPv6 uses 128-bit addresses and prefixes 0–128. This calculator is IPv4-only.',
  },
];
