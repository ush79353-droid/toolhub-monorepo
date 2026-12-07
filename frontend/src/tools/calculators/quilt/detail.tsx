import type { ToolPageDetail } from '@/tools/page-detail';
import { QuiltGuideArticle } from './QuiltGuideArticle';
import { QUILT_FAQS, QUILT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate quilt backing or batting yardage from top size, overhang, bolt width, and fabric orientation — including multi-panel joins.',
  asideAriaLabel: 'Interactive Quilt Calculator',
  tocItems: QUILT_TOC_ITEMS,
  GuideArticle: QuiltGuideArticle,
  faqs: QUILT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

