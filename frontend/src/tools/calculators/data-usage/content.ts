import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DATA_USAGE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'Data Usage Calculator' },
  { id: 'what', label: 'What Is Data Usage?' },
  { id: 'measured', label: 'How Is Internet Data Measured?' },
  { id: 'kb-mb', label: 'KB vs. MB vs. GB vs. TB' },
  { id: 'gib', label: 'GB vs. GiB' },
  { id: 'how-calc', label: 'How to Calculate Data Usage' },
  { id: 'video', label: 'How Much Data Does Video Streaming Use?' },
  { id: 'netflix', label: 'Netflix Data Usage' },
  { id: 'youtube', label: 'YouTube Data Usage' },
  { id: 'res', label: '720p vs. 1080p vs. 4K Usage' },
  { id: 'music', label: 'How Much Data Does Music Streaming Use?' },
  { id: 'gaming', label: 'How Much Data Does Online Gaming Use?' },
  { id: 'game-dl', label: 'Gaming vs. Game Downloads' },
  { id: 'social', label: 'How Much Data Does Social Media Use?' },
  { id: 'tiktok', label: 'How Much Data Does TikTok Use?' },
  { id: 'ig', label: 'How Much Data Does Instagram Use?' },
  { id: 'calls', label: 'How Much Data Does a Video Call Use?' },
  { id: 'zoom', label: 'How Much Data Does Zoom Use?' },
  { id: 'meet', label: 'How Much Data Does Google Meet Use?' },
  { id: 'email', label: 'Email Data Usage' },
  { id: 'smart', label: 'Smart Home Device Data Usage' },
  { id: 'browse', label: 'Web Browsing Data Usage' },
  { id: 'dl', label: 'Download Size and Bandwidth' },
  { id: 'mobile-wifi', label: 'Mobile Data vs. Wi-Fi Usage' },
  { id: 'monthly', label: 'How to Calculate Monthly Data Usage' },
  { id: 'cost', label: 'How to Estimate Internet Costs' },
  { id: 'plan', label: 'How to Choose an Internet Data Plan' },
  { id: 'reduce-mobile', label: 'How to Reduce Mobile Data Usage' },
  { id: 'reduce-stream', label: 'How to Reduce Streaming Data Usage' },
  { id: 'household', label: 'How to Track Household Internet Usage' },
  { id: 'overage', label: 'How to Avoid Internet Data Overage Charges' },
  { id: 'related', label: 'Related Calculators' },
  { id: 'du-faq', label: 'Frequently Asked Questions' },
];

export const DATA_USAGE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is data usage?',
    answer:
      'Data usage is the volume of information transferred over a network—downloads, uploads, and streaming—typically measured in MB or GB.',
  },
  {
    question: 'How much is 1 GB of data?',
    answer:
      'In decimal (SI) units used by most mobile plans, 1 GB = 1000 MB = 1,000,000,000 bytes.',
  },
  {
    question: 'How many MB are in 1 GB?',
    answer: '1000 MB in decimal GB; 1024 MiB equals one GiB in binary units.',
  },
  {
    question: 'How much data does Netflix use per hour?',
    answer:
      'It depends on quality and settings. Illustrative planner rates here range from under 1 GB/h at low quality to several GB/h at 1080p/4K—not official Netflix figures.',
  },
  {
    question: 'How much data does YouTube use per hour?',
    answer:
      'Similar to other video services: higher resolution and bitrate use more data. Use the video section with an editable rate.',
  },
  {
    question: 'How much data does 1080p streaming use?',
    answer:
      'This calculator’s illustrative default is about 3 GB/hour—adjust for your bitrate.',
  },
  {
    question: 'How much data does 4K streaming use?',
    answer:
      'The illustrative default is about 7 GB/hour; HDR and higher bitrates can use more.',
  },
  {
    question: 'How much data does Spotify use per hour?',
    answer:
      'Music is lighter than video. Illustrative high quality here is about 0.07 GB/hour; lossless uses more.',
  },
  {
    question: 'Does online gaming use a lot of data?',
    answer:
      'Typical multiplayer traffic is modest compared with HD video, but game downloads and cloud gaming can dominate monthly totals.',
  },
  {
    question: 'How much data does cloud gaming use?',
    answer:
      'Cloud gaming streams video of gameplay and can approach high video rates. Use the cloud gaming profile or a custom GB/hour.',
  },
  {
    question: 'How much data does TikTok use?',
    answer:
      'Short-form autoplay video can be heavy. Treat it as video-heavy social browsing and set an editable hourly rate.',
  },
  {
    question: 'How much data does Instagram use?',
    answer:
      'Depends on Reels vs photos. Mixed or video-heavy social profiles are better starting points than a single fixed number.',
  },
  {
    question: 'How much data does Zoom use per hour?',
    answer:
      'It varies with resolution and participants. Illustrative HD call rates are on the order of 1–2+ GB/hour—confirm in-app stats when possible.',
  },
  {
    question: 'How much data does a video call use?',
    answer:
      'Audio-only uses little; HD/full-HD video uses much more. Group calls may increase bitrate.',
  },
  {
    question: 'How much data does web browsing use?',
    answer:
      'Light browsing may be a fraction of a GB/hour; media-heavy pages use more. Enter a custom browse rate.',
  },
  {
    question: 'How much data does email use?',
    answer:
      'Text emails are tiny; large attachments dominate. The email formula multiplies count × (size + attachment share).',
  },
  {
    question: 'How much data does a smart camera use?',
    answer:
      'Continuous cloud recording can be large; sensors use little. Enter devices × GB/hour × hours.',
  },
  {
    question: 'How much data does a smart TV use?',
    answer:
      'Mostly from streaming apps on the TV. Count those hours in the video section rather than inventing a fixed TV rate.',
  },
  {
    question: 'Is 100 GB enough for a month?',
    answer:
      'For light use maybe; heavy 1080p streaming can exceed it quickly (e.g., 2 h/day × 3 GB/h × 30 ≈ 180 GB).',
  },
  {
    question: 'Is 200 GB enough for a month?',
    answer:
      'Often enough for moderate households, but 4K streaming and large downloads can exceed 200 GB.',
  },
  {
    question: 'Is 500 GB enough for home internet?',
    answer:
      'Usually comfortable for many homes; verify with your activity mix in this calculator.',
  },
  {
    question: 'Is 1 TB enough for a household?',
    answer:
      '1 TB (1000 GB decimal) covers most households unless many users stream 4K or download large games frequently.',
  },
  {
    question: 'How can I calculate daily internet usage?',
    answer:
      'Sum monthly activity GB, then divide by days in the month for an average daily figure.',
  },
  {
    question: 'How can I calculate monthly internet usage?',
    answer:
      'For each activity: rate × hours/day × days/month, plus one-off downloads/updates, then sum.',
  },
  {
    question: 'How can I calculate my internet bill?',
    answer:
      'Fixed plans: base + overage GB × overage rate. Pay-as-you-go: monthly GB × price/GB.',
  },
  {
    question: 'What happens when I exceed my data limit?',
    answer:
      'Providers may throttle speed or charge overage. Model overage cost here; check your contract for speed caps.',
  },
  {
    question: 'Does Wi-Fi count toward home internet usage?',
    answer:
      'Yes—Wi-Fi devices use your home ISP allowance. Mobile cellular data is separate unless tethered.',
  },
  {
    question: 'Does downloading use more data than streaming?',
    answer:
      'Downloading the same file once can use similar total bytes to streaming it once; rewatching streams again uses more.',
  },
  {
    question: 'How can I reduce mobile data consumption?',
    answer:
      'Lower stream quality, disable autoplay, use Wi-Fi for updates, and restrict background refresh.',
  },
  {
    question: 'How do I check which apps use the most data?',
    answer:
      'Use your phone or router’s data usage screens, then mirror heavy apps as activities in this planner.',
  },
];
