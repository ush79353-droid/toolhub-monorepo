import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerPoundGuideArticle } from './PricePerPoundGuideArticle';
import { PPP_FAQS, PPP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate price per pound, compare product costs by weight, and find the cheaper option with Omega’s free calculator.',
  asideAriaLabel: 'Interactive Price per Pound Calculator',
  tocItems: PPP_TOC_ITEMS,
  GuideArticle: PricePerPoundGuideArticle,
  faqs: PPP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

