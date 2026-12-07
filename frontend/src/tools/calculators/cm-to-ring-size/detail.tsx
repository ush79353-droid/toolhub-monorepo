import type { ToolPageDetail } from '@/tools/page-detail';
import { CmToRingSizeGuideArticle } from './CmToRingSizeGuideArticle';
import { CM_TO_RING_FAQS, CM_TO_RING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert centimeter ring measurements into international size equivalents.',
  asideAriaLabel: 'Interactive cm to Ring Size Converter',
  tocItems: CM_TO_RING_TOC_ITEMS,
  GuideArticle: CmToRingSizeGuideArticle,
  faqs: CM_TO_RING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

