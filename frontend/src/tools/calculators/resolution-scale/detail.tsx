import type { ToolPageDetail } from '@/tools/page-detail';
import { ResolutionScaleGuideArticle } from './ResolutionScaleGuideArticle';
import { RS_FAQS, RS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Scale image and display resolutions by percentage, multiplier, or target size — compare pixel counts, aspect ratios, and upscale vs downscale results.',
  asideAriaLabel: 'Interactive Resolution Scale Calculator',
  tocItems: RS_TOC_ITEMS,
  GuideArticle: ResolutionScaleGuideArticle,
  faqs: RS_FAQS,
  countryRules: null,
};
