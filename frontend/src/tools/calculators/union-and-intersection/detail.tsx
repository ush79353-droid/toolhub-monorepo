import type { ToolPageDetail } from '@/tools/page-detail';
import { UnionIntersectionGuideArticle } from './UnionIntersectionGuideArticle';
import { UI_FAQS, UI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate union, intersection, difference, symmetric difference, and complements with live Venn regions and cardinality.',
  asideAriaLabel: 'Interactive Union and Intersection Calculator',
  tocItems: UI_TOC_ITEMS,
  GuideArticle: UnionIntersectionGuideArticle,
  faqs: UI_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
