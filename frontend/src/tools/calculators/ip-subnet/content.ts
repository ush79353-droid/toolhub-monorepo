import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SUB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sub-what', label: 'What is an IP subnet?' },
  { id: 'sub-how', label: 'How does an IP subnet calculator work?' },
  { id: 'sub-mask', label: 'What is a subnet mask?' },
  { id: 'sub-cidr', label: 'What is CIDR notation?' },
  { id: 'sub-calc-mask', label: 'How to calculate a subnet mask' },
  { id: 'sub-network', label: 'How to calculate a network address' },
  { id: 'sub-broadcast', label: 'How to calculate a broadcast address' },
  { id: 'sub-hosts', label: 'How to calculate usable hosts' },
  { id: 'sub-classes', label: 'IP address classes' },
  { id: 'sub-private', label: 'Private and public IP addresses' },
  { id: 'sub-examples', label: 'Subnetting examples' },
  { id: 'sub-use', label: 'How to use this IP subnet calculator' },
  { id: 'sub-table', label: 'CIDR reference table (/0–/32)' },
  { id: 'sub-faq', label: 'FAQs' },
];

export const SUB_FAQS: readonly FAQItem[] = [
  {
    question: 'What is an IP subnet?',
    answer:
      'A subnet is a logical subdivision of an IP network. The subnet mask (or CIDR prefix) marks which bits identify the network versus hosts on that network.',
  },
  {
    question: 'What does a subnet mask do?',
    answer:
      'It is a contiguous string of 1-bits followed by 0-bits. Ones mark the network portion; zeros mark the host portion. Example: 255.255.255.0 = /24.',
  },
  {
    question: 'How do I calculate a subnet mask?',
    answer:
      'From CIDR n, set the first n bits to 1 and the rest to 0, then group into four octets. /24 → 255.255.255.0.',
  },
  {
    question: 'How do I calculate a network address?',
    answer:
      'Bitwise AND the IP with the subnet mask. Example: 192.168.1.100 ∧ 255.255.255.0 = 192.168.1.0.',
  },
  {
    question: 'How do I calculate a broadcast address?',
    answer:
      'OR the network address with the wildcard mask (inverse of the subnet mask). For /24: network 192.168.1.0 → broadcast 192.168.1.255.',
  },
  {
    question: 'How many usable hosts are in a /24 subnet?',
    answer:
      '256 total addresses minus network and broadcast → 254 usable hosts (conventional).',
  },
  {
    question: 'How many IP addresses are in a /16 subnet?',
    answer: '65,536 total addresses (2^16); 65,534 conventional usable hosts.',
  },
  {
    question: 'What is the difference between /24 and /16?',
    answer:
      '/24 has 8 host bits (256 addresses); /16 has 16 host bits (65,536 addresses). /16 is a much larger block.',
  },
  {
    question: 'What is CIDR notation?',
    answer:
      'Classless Inter-Domain Routing writes a prefix length after a slash, e.g. 192.168.1.0/24, instead of relying only on classful A/B/C boundaries.',
  },
  {
    question: 'What is a wildcard mask?',
    answer:
      'The bitwise inverse of the subnet mask (often used in ACLs). For 255.255.255.0 the wildcard is 0.0.0.255.',
  },
  {
    question: 'What is the difference between network and broadcast addresses?',
    answer:
      'The network address identifies the subnet; the broadcast address targets all hosts in that subnet. Both are reserved in conventional /0–/30 subnets.',
  },
  {
    question: 'What are private IP addresses?',
    answer:
      'RFC 1918 ranges for private use: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. They are not globally routed on the public Internet.',
  },
  {
    question: 'What is the difference between public and private IP addresses?',
    answer:
      'Public addresses are globally unique and routable on the Internet. Private addresses are for internal networks and typically use NAT at the edge.',
  },
  {
    question: 'Can I use a /31 subnet?',
    answer:
      'Yes for point-to-point links under RFC 3021: both addresses are usable; there is no conventional network/broadcast pair.',
  },
  {
    question: 'What does a /32 subnet mean?',
    answer:
      'A single host route: one address, no multi-host range. Often used for loopbacks or host routes.',
  },
  {
    question: 'How many hosts can a /26 subnet support?',
    answer: '64 total addresses; 62 conventional usable hosts.',
  },
  {
    question: 'How do I find the first and last usable IP addresses?',
    answer:
      'For /0–/30: first = network+1, last = broadcast−1. For /31 both addresses are usable; for /32 the only address is the host.',
  },
  {
    question: 'What is the difference between IPv4 and IPv6 subnetting?',
    answer:
      'IPv4 uses 32-bit addresses and dotted masks/CIDR. IPv6 uses 128-bit addresses and prefix lengths (often /64 for LANs) with hex colon notation. This calculator covers IPv4.',
  },
];
