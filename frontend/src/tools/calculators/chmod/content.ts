import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CHMOD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'chmod-what', label: 'What is chmod command?' },
  { id: 'chmod-example', label: 'Chmod example' },
  { id: 'chmod-special', label: 'Chmod permissions: special modes' },
  { id: 'chmod-use', label: 'How to use this chmod calculator' },
  { id: 'chmod-faq', label: 'FAQs' },
];

export const CHMOD_FAQS: readonly FAQItem[] = [
  {
    question: 'What does chmod 755 mean?',
    answer:
      'Octal 755 is symbolic rwxr-xr-x: the owner can read, write, and execute; group and others can read and execute. Common for executable scripts and many directories.',
  },
  {
    question: 'What is the difference between 644 and 755?',
    answer:
      '644 (rw-r--r--) is typical for ordinary files: owner read/write, everyone else read-only, no execute. 755 adds execute for owner/group/others (rwxr-xr-x), used for programs and often for directories so they can be traversed.',
  },
  {
    question: 'What do setuid, setgid, and the sticky bit do?',
    answer:
      'Setuid (4000) runs an executable with the file owner’s EUID (symbolic s/S in the user execute slot). Setgid (2000) uses the file’s EGID or directory group inheritance (s/S in group). Sticky (1000) on directories restricts who can delete or rename entries (t/T in other).',
  },
  {
    question: 'Is chmod 777 safe?',
    answer:
      '777 grants read, write, and execute to everyone. On multi-user systems that is usually too open. Prefer the least privilege needed (often 644 for files, 755 for dirs/scripts) and avoid 777 unless you fully understand the risk.',
  },
  {
    question: 'How do I convert rwxr-xr-x to octal?',
    answer:
      'Each class sums read=4, write=2, execute=1. User rwx → 7, group r-x → 5, other r-x → 5 → 755. This calculator’s symbolic↔octal modes do that conversion for you.',
  },
];
