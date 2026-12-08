import type { ToolPageDetail } from '@/tools/page-detail';
import { ApLangScoreGuideArticle } from './ApLangScoreGuideArticle';
import { AP_LANG_FAQS, AP_LANG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate an AP® English Language and Composition score from Reading multiple-choice and three 6-point essays using documented 45%/55% weighting — not an official College Board report.',
  asideAriaLabel: 'Interactive AP® Lang Score Calculator',
  tocItems: AP_LANG_TOC_ITEMS,
  GuideArticle: ApLangScoreGuideArticle,
  faqs: AP_LANG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
