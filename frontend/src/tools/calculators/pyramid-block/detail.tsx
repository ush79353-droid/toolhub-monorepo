import type { ToolPageDetail } from '@/tools/page-detail';
import { PyramidBlockGuideArticle } from './PyramidBlockGuideArticle';
import { PB_FAQS, PB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate Minecraft square stepped pyramid block counts by height and base, inspect any tier, and check inventory against a recommended pointed pyramid.',
  asideAriaLabel: 'Interactive Pyramid Block Calculator',
  tocItems: PB_TOC_ITEMS,
  GuideArticle: PyramidBlockGuideArticle,
  faqs: PB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

