import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerRoundGuideArticle } from './PricePerRoundGuideArticle';
import { PPR_FAQS, PPR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the price per round, compare two options, and find the cheaper cost per round with Omega’s free calculator.',
  asideAriaLabel: 'Interactive Price per Round Calculator',
  tocItems: PPR_TOC_ITEMS,
  GuideArticle: PricePerRoundGuideArticle,
  faqs: PPR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

