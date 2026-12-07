import type { ToolPageDetail } from '@/tools/page-detail';
import { TVAlternativesGuideArticle } from './TVAlternativesGuideArticle';
import { TV_FAQS, TV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate time you could reclaim by watching less TV and explore cycling, walking, reading, and learning alternatives—without treating entertainment as inherently wasted.',
  asideAriaLabel: 'Interactive TV Alternatives Calculator',
  tocItems: TV_TOC_ITEMS,
  GuideArticle: TVAlternativesGuideArticle,
  faqs: TV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

