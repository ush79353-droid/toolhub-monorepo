import type { ToolPageDetail } from '@/tools/page-detail';
import { DivisionGuideArticle } from './DivisionGuideArticle';
import { DIV_FAQS, DIV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Divide A by B with standard or decimal quotients, integer Q & R, and step-by-step long division.',
  asideAriaLabel: 'Interactive Division Calculator',
  tocItems: DIV_TOC_ITEMS,
  GuideArticle: DivisionGuideArticle,
  faqs: DIV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
