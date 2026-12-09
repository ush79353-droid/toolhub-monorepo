import type { ToolPageDetail } from '@/tools/page-detail';
import { FoilGuideArticle } from './FoilGuideArticle';
import { FOIL_FAQS, FOIL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Multiply two binomials with FOIL — First, Outer, Inner, Last — plus general expressions and reverse factoring.',
  asideAriaLabel: 'Interactive FOIL Calculator',
  tocItems: FOIL_TOC_ITEMS,
  GuideArticle: FoilGuideArticle,
  faqs: FOIL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
