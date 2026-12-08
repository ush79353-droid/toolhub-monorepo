import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  bytesToUnit,
  frameSizeBytes,
  videoSizeBytes,
} from './calculation';

export const VFR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'vfr-frame', label: 'How to calculate the video frame size?' },
  { id: 'vfr-video', label: 'Calculating a video file size' },
  { id: 'vfr-faq', label: 'FAQs' },
];

const frame = frameSizeBytes(1920, 1080, 24);
const oneMin = videoSizeBytes(frame, 24, 60);
const sd = frameSizeBytes(640, 480, 24);
const sd1s = videoSizeBytes(sd, 30, 1);

export const EXAMPLES = {
  frame,
  frameMb: bytesToUnit(frame, 'MB'),
  frameMib: bytesToUnit(frame, 'MiB'),
  oneMin,
  oneMinMb: bytesToUnit(oneMin, 'MB'),
  oneMinGb: bytesToUnit(oneMin, 'GB'),
  hdPixels: 1920 * 1080,
  hd720Pixels: 1280 * 720,
  sd,
  sd1s,
  sd1sMb: bytesToUnit(sd1s, 'MB'),
};

export const VFR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is 1920 × 1080 frame size?',
    answer: `1920×1080 = ${EXAMPLES.hdPixels.toLocaleString('en-US')} pixels. At 24-bit: FrameSize = W×H×CD/8 = ${EXAMPLES.frame.toLocaleString('en-US')} bytes ≈ ${EXAMPLES.frameMb.toFixed(4)} MB (≈ ${EXAMPLES.frameMib.toFixed(2)} MiB).`,
  },
  {
    question: 'What is the frame size for Instagram videos?',
    answer:
      'It depends on the export resolution and color depth. Platforms also compress uploads — this calculator reports uncompressed pixel data only, not Instagram’s delivery bitrate.',
  },
  {
    question: 'Is 1920 × 1080 the same as 1280 × 720?',
    answer: `No. 1080p has ${EXAMPLES.hdPixels.toLocaleString('en-US')} pixels; 720p has ${EXAMPLES.hd720Pixels.toLocaleString('en-US')} — about 2.25× fewer. Frame size scales with pixel count at the same color depth.`,
  },
  {
    question: 'How can I calculate the file size of a video with 640 × 480 resolution?',
    answer: `At 24-bit, one frame is ${EXAMPLES.sd.toLocaleString('en-US')} bytes. At 30 fps for 1 s: ${EXAMPLES.sd1s.toLocaleString('en-US')} bytes ≈ ${EXAMPLES.sd1sMb.toFixed(2)} MB uncompressed.`,
  },
  {
    question: 'Does frame rate affect frame size?',
    answer:
      'No — FPS does not change one-frame size when W, H, and color depth stay fixed. It does change total frames and total uncompressed video size.',
  },
  {
    question: 'What is color depth in video?',
    answer:
      'Color depth (bits per pixel) is how many bits store each pixel’s color. Higher CD increases FrameSize = W×H×CD proportionally for uncompressed data.',
  },
];
