import type { ToolPageDetail } from '@/tools/page-detail';
import { PleatedSkirtGuideArticle } from './PleatedSkirtGuideArticle';
import { PLEATED_SKIRT_FAQS, PLEATED_SKIRT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate knife or box pleat count, skirt fabric width and length, and waistband cutting dimensions with clear seam-allowance conventions.',
  asideAriaLabel: 'Interactive Pleated Skirt Calculator',
  tocItems: PLEATED_SKIRT_TOC_ITEMS,
  GuideArticle: PleatedSkirtGuideArticle,
  faqs: PLEATED_SKIRT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

