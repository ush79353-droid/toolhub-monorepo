import type { ToolPageDetail } from '@/tools/page-detail';
import { CmToMmRingSizeGuideArticle } from './CmToMmRingSizeGuideArticle';
import { CM_MM_RING_FAQS, CM_MM_RING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert ring measurements between cm and mm and view international size equivalents.',
  asideAriaLabel: 'Interactive cm to mm Ring Size Converter',
  tocItems: CM_MM_RING_TOC_ITEMS,
  GuideArticle: CmToMmRingSizeGuideArticle,
  faqs: CM_MM_RING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

