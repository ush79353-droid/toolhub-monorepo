import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LG_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'lg-what', label: 'What is a logic gate?' },
  { id: 'lg-basic', label: 'What are the basic logic gates?' },
  { id: 'lg-combo', label: 'Combination of basic logic gates' },
  { id: 'lg-tables', label: 'Logic gates truth tables' },
  {
    id: 'lg-use',
    label: 'How to generate logic gates truth table using logic gate calculator',
  },
  { id: 'lg-apps', label: 'Applications of logic gates' },
  { id: 'lg-faq', label: 'FAQs' },
];

export const LG_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a logic gate?',
    answer:
      'A logic gate is a digital circuit element that implements a Boolean function, mapping binary inputs (0/1) to a binary output.',
  },
  {
    question: 'Which gates are called basic logic gates?',
    answer:
      'AND, OR, and NOT are the fundamental Boolean operators. NAND, NOR, XOR, XNOR, and BUFFER are common derived or related gates.',
  },
  {
    question: 'What is the difference between AND and OR gates?',
    answer:
      'AND outputs 1 only when every input is 1. OR outputs 1 when at least one input is 1.',
  },
  {
    question: 'What does a NOT gate do?',
    answer:
      'NOT (inverter) outputs the logical complement of a single input: 0→1 and 1→0.',
  },
  {
    question: 'What is a universal logic gate?',
    answer:
      'A gate type from which any Boolean function can be constructed. NAND and NOR are each universal.',
  },
  {
    question: 'Why are NAND and NOR gates universal?',
    answer:
      'Because AND, OR, and NOT (hence any Boolean expression) can be realized using only NAND gates, or only NOR gates.',
  },
  {
    question: 'What is an XOR gate used for?',
    answer:
      'Exclusive-OR outputs 1 when inputs differ. It is used in adders, parity, and comparison circuits.',
  },
  {
    question: 'What is an XNOR gate used for?',
    answer:
      'XNOR outputs 1 when inputs are equal—useful for equality checks and even-parity variants.',
  },
  {
    question: 'How many combinations are possible with two binary inputs?',
    answer: 'Four: 00, 01, 10, and 11.',
  },
  {
    question: 'What is a truth table?',
    answer:
      'A table listing every input combination and the corresponding gate output.',
  },
  {
    question: 'How do you calculate the output of a logic gate?',
    answer:
      'Apply the gate’s Boolean rule to the binary inputs (e.g. AND = bitwise conjunction). This calculator evaluates that instantly.',
  },
  {
    question: 'What is Boolean algebra?',
    answer:
      'The algebraic system of binary variables and operations AND, OR, NOT (and derived ops) used to analyze digital logic.',
  },
  {
    question: 'Where are logic gates used in computers?',
    answer:
      'In ALUs, memory decode, control logic, buses, and virtually every digital subsystem of CPUs and peripherals.',
  },
];
