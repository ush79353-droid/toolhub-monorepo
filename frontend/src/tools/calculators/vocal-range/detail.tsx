import type { ToolPageDetail } from '@/tools/page-detail';
import { VocalRangeGuideArticle } from './VocalRangeGuideArticle';
import { VR_FAQS, VR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find your comfortable singing span in notes and semitones, then compare it with common voice classifications.',
  asideAriaLabel: 'Interactive Vocal Range Calculator',
  tocItems: VR_TOC_ITEMS,
  GuideArticle: VocalRangeGuideArticle,
  faqs: VR_FAQS,
  countryRules: null,
};
