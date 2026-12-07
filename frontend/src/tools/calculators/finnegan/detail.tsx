import type { ToolPageDetail } from '@/tools/page-detail';
import { FinneganGuideArticle } from './FinneganGuideArticle';
import { FINNEGAN_FAQS, FINNEGAN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational modified Finnegan NAS single-assessment score — not an automatic treatment order.',
  asideAriaLabel: 'Interactive Finnegan Score Calculator',
  tocItems: FINNEGAN_TOC_ITEMS,
  GuideArticle: FinneganGuideArticle,
  faqs: FINNEGAN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

