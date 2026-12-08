import type { ToolPageDetail } from '@/tools/page-detail';
import { GravelGuideArticle } from './GravelGuideArticle';
import { GRAVEL_FAQS, GRAVEL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'The following calculator helps estimate the amount of gravel needed to cover an area based on the density and desired depth of the gravel. It also estimates the cost of purchasing a given amount of gravel.',
  asideAriaLabel: 'Interactive gravel calculator',
  tocItems: GRAVEL_TOC_ITEMS,
  GuideArticle: GravelGuideArticle,
  faqs: GRAVEL_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
