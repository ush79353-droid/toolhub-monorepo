import type { ToolPageDetail } from '@/tools/page-detail';
import { FloorDivisionGuideArticle } from './FloorDivisionGuideArticle';
import { FLOOR_DIV_FAQS, FLOOR_DIV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute ⌊a ÷ b⌋ with floor remainder — exact BigInt for integers, scaled decimals, and clear negative-number behavior.',
  asideAriaLabel: 'Interactive Floor Division Calculator',
  tocItems: FLOOR_DIV_TOC_ITEMS,
  GuideArticle: FloorDivisionGuideArticle,
  faqs: FLOOR_DIV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
