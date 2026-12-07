import type { ToolPageDetail } from '@/tools/page-detail';
import { PayGapGuideArticle } from './PayGapGuideArticle';
import { PG_FAQS, PG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate an unadjusted gender pay gap from men’s and women’s average earnings for the same pay period—plus OECD country context.',
  asideAriaLabel: 'Interactive Pay Gap Calculator',
  tocItems: PG_TOC_ITEMS,
  GuideArticle: PayGapGuideArticle,
  faqs: PG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

