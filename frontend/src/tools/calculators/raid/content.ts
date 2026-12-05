import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RAID_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'raid-what', label: 'What is RAID?' },
  { id: 'raid-0', label: 'RAID 0' },
  { id: 'raid-1', label: 'RAID 1' },
  { id: 'raid-5', label: 'RAID 5' },
  { id: 'raid-6', label: 'RAID 6' },
  { id: 'raid-10', label: 'RAID 10' },
  { id: 'raid-01', label: 'RAID 0+1' },
  { id: 'raid-50', label: 'RAID 50' },
  { id: 'raid-60', label: 'RAID 60' },
  { id: 'raid-1e', label: 'RAID 1E' },
  { id: 'raid-jbod', label: 'JBOD' },
  { id: 'raid-choose', label: 'Which RAID level should I choose?' },
  { id: 'raid-use', label: 'How to use the RAID calculator' },
  { id: 'raid-examples', label: 'Examples' },
  { id: 'raid-faq', label: 'FAQs' },
];

export const RAID_FAQS: readonly FAQItem[] = [
  {
    question: 'What is RAID?',
    answer:
      'Redundant Array of Independent Disks — combining drives with striping, mirroring, and/or parity for capacity, speed, and/or fault tolerance.',
  },
  {
    question: 'What does RAID stand for?',
    answer:
      'Originally “Redundant Array of Inexpensive Disks”; commonly “Independent Disks” today.',
  },
  {
    question: 'Which RAID level provides the most storage?',
    answer:
      'RAID 0 and JBOD use ~100% of raw capacity. Parity and mirror levels trade capacity for protection.',
  },
  {
    question: 'Which RAID level provides the best redundancy?',
    answer:
      'It depends. Multi-way RAID 1 or RAID 6/60 tolerate more concurrent failures than RAID 5, but cost capacity. No RAID replaces backups.',
  },
  {
    question: 'What is the difference between RAID 5 and RAID 6?',
    answer:
      'RAID 5 uses one parity disk-worth of overhead (tolerates 1 failure). RAID 6 uses two (tolerates 2).',
  },
  {
    question: 'What is the difference between RAID 10 and RAID 0+1?',
    answer:
      'Both often yield ~50% efficiency, but failure domains differ: RAID 10 stripes mirrors; RAID 0+1 mirrors stripes. Do not treat them as identical.',
  },
  {
    question: 'How many disks are required for RAID 5?',
    answer: 'At least three.',
  },
  {
    question: 'How many disks are required for RAID 6?',
    answer: 'At least four.',
  },
  {
    question: 'Can RAID protect against every disk failure?',
    answer:
      'No. Guaranteed tolerance is limited; some layouts allow conditional extra failures. Controllers and rebuild risk still apply.',
  },
  {
    question: 'Is RAID a backup?',
    answer:
      'No. RAID addresses drive failure and sometimes performance—not deletion, ransomware, or site loss. Keep independent backups.',
  },
  {
    question: 'What happens when a disk fails in RAID 0?',
    answer: 'The entire array’s data is typically lost.',
  },
  {
    question: 'What is the difference between usable capacity and raw capacity?',
    answer:
      'Raw is N×S. Usable is what the array can store after mirroring/parity overhead, before filesystem and reserved space.',
  },
  {
    question: 'Can RAID use disks of different sizes?',
    answer:
      'Often only the smallest disk size is used effectively. This calculator models equal-capacity disks.',
  },
  {
    question: 'What happens during a RAID rebuild?',
    answer:
      'Surviving disks reconstruct missing data onto a replacement. Arrays are vulnerable until rebuild finishes; performance drops.',
  },
];
