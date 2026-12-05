import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'br-what', label: 'What is baud rate?' },
  { id: 'br-calc', label: 'Baud rate calculator' },
  { id: 'br-formula', label: 'Baud rate formula' },
  { id: 'br-bits', label: 'Baud rate from bits' },
  { id: 'br-ask', label: 'Baud rate from ASK bandwidth' },
  { id: 'br-fsk', label: 'Baud rate from FSK bandwidth' },
  { id: 'br-freq', label: 'Baud rate to frequency' },
  { id: 'br-how', label: 'How to calculate baud rate?' },
  { id: 'br-common', label: 'Common baud rates' },
  { id: 'br-faq', label: 'FAQs' },
];

export const BR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is baud rate?',
    answer:
      'Baud rate measures the number of signal symbols transmitted per second. One baud equals one symbol per second.',
  },
  {
    question: 'What baud rate should I use?',
    answer:
      'Choose a rate supported by your devices, standard (for example UART), channel quality, and timing/sync constraints. Higher rates need better SNR and clock accuracy.',
  },
  {
    question: 'How can I calculate baud rate from frequency?',
    answer:
      'Symbol frequency equals baud rate (fs = B). Do not confuse this with the RF carrier frequency, which is a separate concept.',
  },
  {
    question: 'What is the baud rate of 1200 bits per second?',
    answer:
      'If one bit is sent per symbol, baud rate is 1200 Bd. If each symbol carries k bits, baud rate is 1200 / k Bd.',
  },
  {
    question: 'What is the difference between baud rate and bit rate?',
    answer:
      'Bit rate (bps) counts bits per second; baud rate counts symbols per second. When a symbol encodes multiple bits, bit rate can exceed baud rate: Rb = B × k.',
  },
  {
    question: 'Can baud rate be higher than bit rate?',
    answer:
      'In ordinary digital modulation, each symbol carries one or more bits, so bit rate is at least the baud rate (Rb ≥ B). Comparisons in specialized coding schemes depend on how rates are defined.',
  },
];

export const COMMON_BAUD_ROWS: readonly {
  bitRate: string;
  bitsPerSymbol: string;
  baud: string;
}[] = [
  { bitRate: '300 bps', bitsPerSymbol: '1', baud: '300 Bd' },
  { bitRate: '1200 bps', bitsPerSymbol: '1', baud: '1200 Bd' },
  { bitRate: '2400 bps', bitsPerSymbol: '1', baud: '2400 Bd' },
  { bitRate: '4800 bps', bitsPerSymbol: '1', baud: '4800 Bd' },
  { bitRate: '9600 bps', bitsPerSymbol: '1', baud: '9600 Bd' },
  { bitRate: '19200 bps', bitsPerSymbol: '1', baud: '19200 Bd' },
  { bitRate: '38400 bps', bitsPerSymbol: '1', baud: '38400 Bd' },
  { bitRate: '57600 bps', bitsPerSymbol: '1', baud: '57600 Bd' },
  { bitRate: '115200 bps', bitsPerSymbol: '1', baud: '115200 Bd' },
];
