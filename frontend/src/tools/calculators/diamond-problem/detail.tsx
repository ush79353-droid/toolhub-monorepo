import type { ToolPageDetail } from '@/tools/page-detail';
import { DiamondProblemGuideArticle } from './DiamondProblemGuideArticle';
import { DP_FAQS, DP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve diamond problems — find factors from product and sum, or fill product and sum from two factors.',
  asideAriaLabel: 'Interactive Diamond Problem Calculator',
  tocItems: DP_TOC_ITEMS,
  GuideArticle: DiamondProblemGuideArticle,
  faqs: DP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
