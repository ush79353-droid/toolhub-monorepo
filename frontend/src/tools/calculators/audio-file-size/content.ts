import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  calculatePcmAudioSize,
  formatBitRate,
  formatFileSize,
  pcmBitRateBps,
  pcmTotalBits,
  pcmTotalBytes,
} from './calculation';

export const AFS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'afs-what', label: 'What is a digital audio file?' },
  {
    id: 'afs-sampling',
    label: 'Sound sampling — What is bit depth in audio?',
  },
  {
    id: 'afs-formula',
    label: 'Audio file size calculation formula',
  },
  { id: 'afs-example', label: 'Sample calculation of audio file size' },
  { id: 'afs-compare', label: 'Audio file size comparison table' },
  { id: 'afs-faq', label: 'FAQs' },
];

const cd = calculatePcmAudioSize({
  bitDepthOption: 16,
  sampleRateHz: 44100,
  durationSeconds: 60,
  channels: 2,
  unitSystem: 'decimal',
});

export const AFS_FAQS: readonly FAQItem[] = [
  {
    question: 'What determines the size of an audio file?',
    answer:
      'For uncompressed PCM, size grows with bit depth, sample rate, duration, and channel count. Compressed formats (MP3, AAC, FLAC) also depend on codec, bitrate mode, and metadata—so they diverge from the PCM estimate.',
  },
  {
    question: 'How do I calculate audio file size?',
    answer:
      'Use bits = bitDepth × sampleRate × durationSeconds × channels, then bytes = bits ÷ 8. Convert bytes with decimal (×1,000) or binary (×1,024) ladders as needed.',
  },
  {
    question: 'What is the file size of one minute of CD-quality audio?',
    answer: `CD quality is 16-bit, 44.1 kHz, stereo. One minute is ${cd.totalBytes.toLocaleString()} bytes ≈ ${formatFileSize(cd.totalBytes, 'decimal')} (decimal) or ${formatFileSize(cd.totalBytes, 'binary')} (binary). Bit rate is ${formatBitRate(cd.bitRateBps)}.`,
  },
  {
    question: 'Does sample rate affect audio file size?',
    answer:
      'Yes for PCM: doubling the sample rate doubles bits and bytes for the same duration, bit depth, and channel count.',
  },
  {
    question: 'Does bit depth affect audio file size?',
    answer:
      'Yes. Each sample stores more bits (8, 16, 24, or 32), so uncompressed storage scales linearly with bit depth.',
  },
  {
    question: 'What is the difference between mono and stereo audio?',
    answer:
      'Mono uses one channel; stereo uses two. With identical bit depth and sample rate, stereo PCM is twice the mono size.',
  },
  {
    question: 'What is the difference between KB and KiB?',
    answer:
      'KB (decimal) uses 1,000 bytes. KiB (binary/IEC) uses 1,024 bytes. This calculator never mixes the two systems in one result.',
  },
  {
    question: 'Does this calculator calculate MP3 file sizes?',
    answer:
      'No. It estimates uncompressed PCM payload size. MP3/AAC sizes depend on encoded bitrate and framing; FLAC is losslessly compressed PCM. Use the estimate as a ceiling for raw audio, not as an exact MP3 size.',
  },
  {
    question: 'What is 44.1 kHz audio?',
    answer:
      '44,100 samples per second per channel—the classic Compact Disc sample rate. By Nyquist, it can represent frequencies up to about 22.05 kHz.',
  },
  {
    question: 'What is 24-bit audio?',
    answer:
      'Each sample uses 24 bits of quantization, increasing theoretical dynamic range and uncompressed storage versus 16-bit. Audible benefit depends on the whole production chain—not bit depth alone.',
  },
];

export const COMPARISON_ROWS = [
  { depth: 16, rate: 44100, ch: 1, label: '16-bit / 44.1 kHz / Mono' },
  { depth: 16, rate: 44100, ch: 2, label: '16-bit / 44.1 kHz / Stereo' },
  { depth: 24, rate: 48000, ch: 2, label: '24-bit / 48 kHz / Stereo' },
  { depth: 24, rate: 96000, ch: 2, label: '24-bit / 96 kHz / Stereo' },
  { depth: 24, rate: 192000, ch: 2, label: '24-bit / 192 kHz / Stereo' },
] as const;

export function comparisonBitRate(
  depth: number,
  rate: number,
  ch: number
): string {
  return formatBitRate(pcmBitRateBps(depth, rate, ch));
}

export function comparisonMinuteMb(
  depth: number,
  rate: number,
  ch: number
): string {
  const bits = pcmTotalBits(depth, rate, 60, ch);
  return formatFileSize(pcmTotalBytes(bits), 'decimal');
}
