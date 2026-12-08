import type { ToolPageDetail } from '@/tools/page-detail';
import { GpaGuideArticle } from './GpaGuideArticle';
import { GPA_FAQS, GPA_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate credit-weighted semester or cumulative GPA with 4.0 / 4.3 / 5.0 / percentage / custom maps — confirm your school’s official scale.',
  asideAriaLabel: 'Interactive GPA Calculator',
  tocItems: GPA_TOC_ITEMS,
  GuideArticle: GpaGuideArticle,
  faqs: GPA_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
