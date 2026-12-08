import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { simplifyAspectRatio } from '@/tools/calculators/aspect-ratio/calculation';
import {
  megapixels,
  pixelCount,
  pixelPercentChange,
  scaleByPercent,
  scaleDimension,
  scalePercentFromFactor,
  horizontalScaleFactor,
  verticalScaleFactor,
} from './calculation';
import { RESOLUTION_PRESETS } from './types';

export const RS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'rs-what', label: 'What is resolution scaling?' },
  { id: 'rs-principles', label: 'Definitions and principles of resolution scaling' },
  { id: 'rs-how', label: 'How to scale a resolution using the calculator' },
  { id: 'rs-percent', label: 'How to calculate resolution scaling percentage' },
  { id: 'rs-manual', label: 'How to manually scale or resize a resolution' },
  { id: 'rs-table', label: 'Standard display resolution table' },
  { id: 'rs-pixels', label: 'Image scaling and pixel count' },
  { id: 'rs-faq', label: 'FAQs' },
];

export const EXAMPLES = {
  upW: scaleByPercent(1920, 150),
  upH: scaleByPercent(1080, 150),
  downW: scaleByPercent(3840, 50),
  downH: scaleByPercent(2160, 50),
  x2W: scaleDimension(1920, 2),
  x2H: scaleDimension(1080, 2),
  p1080: pixelCount(1920, 1080),
  p4k: pixelCount(3840, 2160),
  mp1080: megapixels(1920, 1080),
  mp4k: megapixels(3840, 2160),
  pctChange4x: pixelPercentChange(
    pixelCount(1920, 1080),
    pixelCount(3840, 2160),
  ),
  targetSx: scalePercentFromFactor(horizontalScaleFactor(1920, 2560)),
  targetSy: scalePercentFromFactor(verticalScaleFactor(1080, 1440)),
  nonSx: scalePercentFromFactor(horizontalScaleFactor(1920, 2560)),
  nonSy: scalePercentFromFactor(verticalScaleFactor(1080, 1080)),
  nonAr: simplifyAspectRatio(2560, 1080).ratioLabel,
};

export const DISPLAY_TABLE = RESOLUTION_PRESETS.filter(
  (p) =>
    p.widthPx != null &&
    p.heightPx != null &&
    [
      '360p',
      '480p',
      '720p',
      '1080p',
      '1440p',
      '4k-uhd',
      '4k-dci',
      '5k',
      '8k-uhd',
      '2560x1080',
      '3440x1440',
      '3840x1600',
    ].includes(p.id),
).map((p) => {
  const w = p.widthPx!;
  const h = p.heightPx!;
  const ar = simplifyAspectRatio(w, h);
  return {
    name: p.label.split('—')[0]?.trim() ?? p.label,
    width: w,
    height: h,
    aspect: ar.ratioLabel,
    pixels: pixelCount(w, h),
    mp: megapixels(w, h),
  };
});

export const RS_FAQS: readonly FAQItem[] = [
  {
    question: 'What does resolution scaling mean?',
    answer:
      'Resolution scaling changes the pixel width and/or height of an image or display mode. Upscaling increases dimensions; downscaling reduces them. Pixel count changes with the product of the new sides.',
  },
  {
    question: 'How do I calculate resolution scaling percentage?',
    answer:
      'Horizontal % = (W2/W1)×100 and vertical % = (H2/H1)×100. 100% means unchanged; above 100% is upscaling; below 100% is downscaling.',
  },
  {
    question: 'What is a 2× resolution scale?',
    answer: `Both sides double (e.g. 1920×1080 → ${EXAMPLES.x2W}×${EXAMPLES.x2H}). Total pixels become four times larger (${EXAMPLES.p1080.toLocaleString()} → ${EXAMPLES.p4k.toLocaleString()}).`,
  },
  {
    question: 'How do I scale a resolution without changing the aspect ratio?',
    answer:
      'Use the same scale factor (or percentage) on width and height, or enable aspect-ratio preservation and drive one target side so the other follows W/H.',
  },
  {
    question: 'What happens when I scale an image unevenly?',
    answer:
      'Different horizontal and vertical scales change the aspect ratio and can stretch or squash the image unless you crop or letterbox intentionally.',
  },
  {
    question: 'What is the difference between image resolution and pixel count?',
    answer:
      'Resolution usually means width×height. Pixel count is W×H (and megapixels = that product ÷ 1,000,000). Same aspect ratio at larger sides means far more pixels.',
  },
  {
    question: 'How do I convert 1080p to 4K?',
    answer: `1920×1080 → 3840×2160 is a uniform 2× scale (200%). Pixel count rises from ${EXAMPLES.p1080.toLocaleString()} to ${EXAMPLES.p4k.toLocaleString()} (+${EXAMPLES.pctChange4x}%). Upscaling output size does not recreate true 4K detail.`,
  },
  {
    question: 'Does upscaling improve image quality?',
    answer:
      'Raising output resolution via interpolation fills in pixels; it does not recover lost optical detail. Source quality, compression, and algorithms matter more than the output label alone.',
  },
  {
    question: 'How do I calculate the new width and height of an image?',
    answer:
      'W2 = W1×(P/100) and H2 = H1×(P/100) for uniform percentage P, or W2 = W1×S and H2 = H1×S for multiplier S. Round to integer pixels for raster sizes.',
  },
  {
    question: 'What is the difference between 720p, 1080p, 1440p, and 4K?',
    answer:
      'Common labels: 1280×720, 1920×1080, 2560×1440, and 3840×2160 (UHD). Each step up increases both sides and multiplies total pixels accordingly.',
  },
  {
    question: 'How do I calculate pixel count percentage change?',
    answer:
      'Change % = ((Pixels2 − Pixels1) / Pixels1) × 100. Doubling both sides yields +300% (a 4× area ratio).',
  },
  {
    question:
      'Can I scale a resolution by different horizontal and vertical percentages?',
    answer:
      'Yes in custom / non-uniform target modes. Expect a new aspect ratio and possible distortion unless you crop or accept anamorphic framing.',
  },
];
