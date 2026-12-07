import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  bitsToBytes,
  bytesToUnit,
  totalPixels,
  uncompressedBits,
} from './calculation';

export const IFS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ifs-what', label: 'What is an image file?' },
  { id: 'ifs-sizes', label: 'Understanding image file sizes' },
  { id: 'ifs-how-calc', label: 'How to calculate image file size' },
  { id: 'ifs-bit-depth', label: 'Bit depth and image quality' },
  { id: 'ifs-learn-more', label: 'Want to learn more?' },
  { id: 'ifs-faq', label: 'FAQs' },
];

const w = 640;
const h = 480;
const bpp = 24;
const pixels = totalPixels(w, h);
const bits = uncompressedBits(w, h, bpp);
const bytes = bitsToBytes(bits);

export const EXAMPLES = {
  w,
  h,
  bpp,
  pixels,
  bits,
  bytes,
  kib: bytesToUnit(bytes, 'KiB'),
  mib: bytesToUnit(bytes, 'MiB'),
  fhdPixels: totalPixels(1920, 1080),
  fhd24Bytes: bitsToBytes(uncompressedBits(1920, 1080, 24)),
  fhd32Bytes: bitsToBytes(uncompressedBits(1920, 1080, 32)),
  uhd24Bytes: bitsToBytes(uncompressedBits(3840, 2160, 24)),
};

export const IFS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I count pixels in an image?',
    answer:
      'Multiply width by height in pixels: P = W × H. A 1920 × 1080 image has 2,073,600 pixels.',
  },
  {
    question: 'What is the pixel count of full HD?',
    answer:
      'Full HD is 1920 × 1080 pixels, which is 2,073,600 pixels. Uncompressed 24-bit RGB needs 6,220,800 bytes (about 5.93 MiB) before compression or container overhead.',
  },
  {
    question: 'How do I calculate image file size?',
    answer:
      'For uncompressed rasters: bits = W × H × B, bytes = bits / 8. Convert with ÷ 1024 for KiB or ÷ 1024² for MiB. Compressed formats (JPEG, WebP, etc.) are smaller and cannot be predicted from dimensions alone.',
  },
  {
    question: 'How do I reduce image file size?',
    answer:
      'Reduce pixel dimensions, lower bit depth when appropriate, choose an efficient format, enable compression, tune quality settings, strip unused metadata, and export for the intended display size instead of shipping camera originals.',
  },
  {
    question: 'What is the difference between image resolution and image dimensions?',
    answer:
      'Dimensions are pixel counts (W × H). Resolution (PPI/PPCM) maps those pixels to a physical print size. Changing PPI without changing pixel dimensions does not change uncompressed file size.',
  },
  {
    question: 'Does bit depth affect image file size?',
    answer:
      'Yes for uncompressed data. Doubling bits per pixel doubles bits and bytes for the same width and height. 24-bit RGB is three times an 8-bit grayscale image of the same dimensions.',
  },
  {
    question: 'What is the difference between KB and KiB?',
    answer:
      'KB (decimal) uses 1,000 bytes. KiB (binary/IEC) uses 1,024 bytes. This calculator labels binary units as KiB/MiB/GiB and decimal units as KB/MB/GB so the systems are never mixed silently.',
  },
  {
    question: 'How much space does a 1920 × 1080 image use?',
    answer: `Uncompressed 24-bit RGB uses ${EXAMPLES.fhd24Bytes.toLocaleString('en-US')} bytes (~${bytesToUnit(EXAMPLES.fhd24Bytes, 'MiB').toFixed(3)} MiB). 32-bit RGBA uses ${EXAMPLES.fhd32Bytes.toLocaleString('en-US')} bytes. JPEG/PNG sizes will differ.`,
  },
  {
    question: 'How much space does a 4K image use?',
    answer: `4K UHD at 3840 × 2160 with 24-bit RGB is ${EXAMPLES.uhd24Bytes.toLocaleString('en-US')} uncompressed bytes (~${bytesToUnit(EXAMPLES.uhd24Bytes, 'MiB').toFixed(3)} MiB). Actual delivery formats depend on compression and channels.`,
  },
  {
    question: 'Does JPEG compression reduce image file size?',
    answer:
      'Yes. JPEG is lossy: it discards detail to shrink storage. The calculator reports the raw pixel payload size, not the resulting JPEG (or PNG/WebP/AVIF) file length.',
  },
];
