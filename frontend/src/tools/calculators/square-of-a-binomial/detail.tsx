import type { ToolPageDetail } from '@/tools/page-detail';
import { SquareOfBinomialGuideArticle } from './SquareOfBinomialGuideArticle';
import { SOB_FAQS, SOB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Expand (a±b)² or (ax+b)² with identities, live previews, optional coefficient solving, and step-by-step working.',
  asideAriaLabel: 'Interactive Square of a Binomial Calculator',
  tocItems: SOB_TOC_ITEMS,
  GuideArticle: SquareOfBinomialGuideArticle,
  faqs: SOB_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
