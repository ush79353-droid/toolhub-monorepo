import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  bytesToMb,
  fileSizeBytesFromBitrate,
  frameCount,
} from './calculation';

export const VFS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'vfs-how', label: 'How to calculate the video size' },
  { id: 'vfs-mib', label: 'What is the difference between MB and MiB?' },
  { id: 'vfs-accurate', label: 'Is this video space calculator accurate?' },
  { id: 'vfs-faq', label: 'FAQs' },
];

const oneMin1080 = fileSizeBytesFromBitrate(8_000_000, 60);
const twoHour720 = fileSizeBytesFromBitrate(5_000_000, 7200);
const withAudio = fileSizeBytesFromBitrate(8_000_000 + 320_000, 60);

export const EXAMPLES = {
  oneMin1080,
  oneMin1080Mb: bytesToMb(oneMin1080),
  withAudio,
  withAudioMb: bytesToMb(withAudio),
  twoHour720,
  twoHour720Gb: twoHour720 / 1_000_000_000,
  frames1min30: frameCount(30, 60),
};

export const VFS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I determine the size of a video file?',
    answer: `Estimate with FileSize = (bitrate × duration) / 8. At 8 Mbps for 60 s: ${(EXAMPLES.oneMin1080 / 1_000_000).toFixed(0)} MB (decimal). Add audio bitrate when present.`,
  },
  {
    question: 'How many MB is a 1-minute 1080p video?',
    answer: `It depends on codec/bitrate. At a stated 8 Mbps video-only: ≈ ${EXAMPLES.oneMin1080Mb.toFixed(0)} MB. With 320 kbps audio: ≈ ${EXAMPLES.withAudioMb.toFixed(1)} MB.`,
  },
  {
    question: 'How big is a 4K video file?',
    answer:
      'Pick a 4K profile (H.264/H.265/AV1). Size scales with bitrate × duration; HEVC/AV1 profiles use lower planning bitrates than H.264 for similar quality.',
  },
  {
    question: 'How big is a 2-hour-long 720p video?',
    answer: `Example at 5 Mbps for 7200 s: ${EXAMPLES.twoHour720Gb.toFixed(1)} GB (decimal). Use the calculator profile that matches your export.`,
  },
  {
    question: 'Does frame rate affect video file size?',
    answer:
      'Yes when bitrate scales with FPS (this tool scales the profile’s video bitrate by fps/referenceFps). Fixed-bitrate exports may not grow as much.',
  },
  {
    question: 'Which video format produces the smallest files?',
    answer:
      'Newer codecs (AV1, H.265/H.266) are typically more efficient than H.264 or MPEG-4 Visual at similar quality — but compatibility and encode time matter.',
  },
  {
    question: 'What is the difference between MB and MiB?',
    answer:
      'MB uses 10³ (1,000,000 bytes). MiB uses 2²⁰ (1,048,576 bytes). OS/disk tools often mix the labels.',
  },
];
