import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sb-twitch', label: 'What is bitrate on Twitch?' },
  { id: 'sb-resolution', label: 'Bitrate and resolution' },
  { id: 'sb-bpp', label: 'Bits per pixel' },
  { id: 'sb-formula', label: 'Bitrate formula used in this calculator' },
  { id: 'sb-upload', label: 'Upload speed for streaming live content' },
  { id: 'sb-what', label: 'What bitrate should I stream at?' },
  { id: 'sb-platforms', label: 'Live streaming on platforms' },
  { id: 'sb-720', label: 'Bitrate for a 720p stream example' },
  { id: 'sb-table', label: 'Bitrate recommendation table' },
  { id: 'sb-use', label: 'How to use this calculator' },
  { id: 'sb-faq', label: 'FAQs' },
];

export const SB_FAQS: readonly FAQItem[] = [
  {
    question: 'Does bitrate affect video quality?',
    answer:
      'Yes. Higher video bitrate generally preserves more detail after compression, especially in motion-heavy scenes. Gains diminish once the bitrate exceeds what the resolution, frame rate, and codec need.',
  },
  {
    question: 'How do I increase my bitrate?',
    answer:
      'Raise the video bitrate in your encoder (OBS, Streamlabs, etc.) within platform limits, and ensure your upload speed still covers total A/V bitrate plus overhead with headroom.',
  },
  {
    question: 'What is a good bitrate for streaming?',
    answer:
      'It depends on resolution, FPS, codec, and platform caps. Common planning ranges: ~3–5 Mbps for 720p, ~6–8 Mbps for 1080p60. Always verify current platform documentation.',
  },
  {
    question: 'Do I need a high bitrate?',
    answer:
      'Only as high as your resolution/FPS and content complexity need—and only as high as your upload can sustain. Oversized bitrates waste bandwidth and may be capped by the platform.',
  },
  {
    question: 'What bitrate should I use for 720p streaming?',
    answer:
      'A common starting point is about 3,000–4,500 Kbps at 30 FPS and 4,500–6,000 Kbps at 60 FPS, plus ~128–160 Kbps audio. Use this calculator to check upload headroom.',
  },
  {
    question: 'What bitrate should I use for 1080p streaming?',
    answer:
      'Many guides suggest roughly 4,500–6,000 Kbps at 30 FPS and 6,000–8,000+ Kbps at 60 FPS, subject to platform maximums and your upload capacity.',
  },
  {
    question: 'What upload speed do I need for live streaming?',
    answer:
      'At least the total encoded bitrate plus network overhead, preferably with a safety factor (~1.5×). Example: 3.5 Mbps video + 0.16 Mbps audio + 10% overhead ≈ 4.0 Mbps required → ~6 Mbps recommended.',
  },
  {
    question: 'Is upload speed the same as bitrate?',
    answer:
      'No. Bitrate is how many bits your encoder produces per second. Upload speed is how much capacity your internet connection can send. Upload must exceed bitrate (plus overhead).',
  },
  {
    question: 'What is the difference between video bitrate and audio bitrate?',
    answer:
      'Video bitrate encodes the picture; audio bitrate encodes the soundtrack. Total stream bitrate is their sum. Audio is usually a small fraction of the total (e.g. 160 Kbps).',
  },
  {
    question: 'How does frame rate affect bitrate?',
    answer:
      'Higher FPS means more frames to encode. At the same resolution, 60 FPS typically needs more bitrate than 30 FPS to look similarly clean.',
  },
  {
    question: 'Does a higher bitrate always mean better quality?',
    answer:
      'Not always. Beyond a point, quality gains shrink. Codec efficiency, scene complexity, resolution, and FPS matter. Extremely high bitrates can also hit platform caps or overwhelm your upload.',
  },
  {
    question: 'What is network overhead?',
    answer:
      'Extra bandwidth beyond the pure encoded A/V bitrate for protocols, packet headers, and network inefficiency. This calculator defaults to 10% overhead.',
  },
  {
    question: 'How much upload headroom should I keep?',
    answer:
      'A common planning rule is ~1.5× the required upload (bitrate + overhead). Wired Ethernet is usually more stable than Wi-Fi for sustained live streams.',
  },
  {
    question: 'Which video codec should I use for streaming?',
    answer:
      'H.264/AVC remains widely compatible. HEVC/AV1 can be more efficient where platforms and hardware allow. Codec choice affects quality at a given bitrate—check platform support.',
  },
  {
    question: 'Can I stream with Wi-Fi?',
    answer:
      'Yes, but Wi-Fi is more prone to interference and variable latency. Prefer a wired connection for critical live streams, and keep extra upload headroom if you must use Wi-Fi.',
  },
];
