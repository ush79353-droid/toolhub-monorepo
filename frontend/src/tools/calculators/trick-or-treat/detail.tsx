import type { ToolPageDetail } from '@/tools/page-detail';
import { TrickOrTreatGuideArticle } from './TrickOrTreatGuideArticle';
import { TOT_FAQS, TOT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan Halloween candy by expected visitors—or estimate how many pieces are already in your bowl—then see packs, leftovers, and budget.',
  asideAriaLabel: 'Interactive Trick-or-Treat Calculator',
  tocItems: TOT_TOC_ITEMS,
  GuideArticle: TrickOrTreatGuideArticle,
  faqs: TOT_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

