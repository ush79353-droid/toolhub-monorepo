import type { ToolPageDetail } from '@/tools/page-detail';
import { ApBioScoreGuideArticle } from './ApBioScoreGuideArticle';
import { AP_BIO_FAQS, AP_BIO_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate an AP® Biology score from multiple-choice and free-response practice points using a documented 50/50 weighted composite — not an official College Board report.',
  asideAriaLabel: 'Interactive AP® Bio Score Calculator',
  tocItems: AP_BIO_TOC_ITEMS,
  GuideArticle: ApBioScoreGuideArticle,
  faqs: AP_BIO_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
