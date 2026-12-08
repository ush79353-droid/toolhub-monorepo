import type { ToolPageDetail } from '@/tools/page-detail';
import { MulchGuideArticle } from './MulchGuideArticle';
import { MULCH_FAQS, MULCH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'The following calculator helps estimate the amount of mulch needed to cover an area such as a garden bed on the necessary depth of the mulch layer. It also estimates the cost of the mulch required.',
  asideAriaLabel: 'Interactive mulch calculator',
  tocItems: MULCH_TOC_ITEMS,
  GuideArticle: MulchGuideArticle,
  faqs: MULCH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
