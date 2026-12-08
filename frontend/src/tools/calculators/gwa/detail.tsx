import type { ToolPageDetail } from '@/tools/page-detail';
import { GwaGuideArticle } from './GwaGuideArticle';
import { GWA_FAQS, GWA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute General Weighted Average from course grades and academic units across Philippine-style 1.00–5.00, percentage, and letter systems — confirm your school’s official map.',
  asideAriaLabel: 'Interactive GWA Calculator',
  tocItems: GWA_TOC_ITEMS,
  GuideArticle: GwaGuideArticle,
  faqs: GWA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
