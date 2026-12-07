import type { ToolPageDetail } from '@/tools/page-detail';
import { ClayShrinkageGuideArticle } from './ClayShrinkageGuideArticle';
import { CLAY_SHRINKAGE_FAQS, CLAY_SHRINKAGE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate pottery drying and firing shrinkage, final dimensions, and the wet size you need to start with.',
  asideAriaLabel: 'Interactive Clay Shrinkage Calculator',
  tocItems: CLAY_SHRINKAGE_TOC_ITEMS,
  GuideArticle: ClayShrinkageGuideArticle,
  faqs: CLAY_SHRINKAGE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

