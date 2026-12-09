import type { ToolPageDetail } from '@/tools/page-detail';
import { EgyptianFractionsGuideArticle } from './EgyptianFractionsGuideArticle';
import { EF_FAQS, EF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Expand a positive fraction into distinct unit fractions with the greedy Egyptian algorithm — exact steps and verification.',
  asideAriaLabel: 'Interactive Egyptian Fractions Calculator',
  tocItems: EF_TOC_ITEMS,
  GuideArticle: EgyptianFractionsGuideArticle,
  faqs: EF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
