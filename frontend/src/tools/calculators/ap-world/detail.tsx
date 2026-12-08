import type { ToolPageDetail } from '@/tools/page-detail';
import { ApWorldGuideArticle } from './ApWorldGuideArticle';
import { AP_WORLD_FAQS, AP_WORLD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate an AP World History: Modern exam score from multiple-choice, short-answer, DBQ, and LEQ performance using documented section weights — not an official College Board report.',
  asideAriaLabel: 'Interactive AP® World Calculator',
  tocItems: AP_WORLD_TOC_ITEMS,
  GuideArticle: ApWorldGuideArticle,
  faqs: AP_WORLD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
