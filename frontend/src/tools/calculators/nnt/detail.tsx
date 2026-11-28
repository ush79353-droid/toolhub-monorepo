import type { ToolPageDetail } from '@/tools/page-detail';
import { NntGuideArticle } from './NntGuideArticle';
import { NNT_FAQS, NNT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute absolute risk reduction and number needed to treat or harm from two risks.',
  asideAriaLabel: 'Interactive NNT calculator',
  tocItems: NNT_TOC_ITEMS,
  GuideArticle: NntGuideArticle,
  faqs: NNT_FAQS,
  countryRules: null,
};
