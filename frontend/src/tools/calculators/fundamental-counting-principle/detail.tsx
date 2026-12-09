import type { ToolPageDetail } from '@/tools/page-detail';
import { FundamentalCountingPrincipleGuideArticle } from './FundamentalCountingPrincipleGuideArticle';
import { FCP_FAQS, FCP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Multiply choices across successive stages — dynamic stages, exact BigInt product, formula, and steps.',
  asideAriaLabel: 'Interactive Fundamental Counting Principle Calculator',
  tocItems: FCP_TOC_ITEMS,
  GuideArticle: FundamentalCountingPrincipleGuideArticle,
  faqs: FCP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
