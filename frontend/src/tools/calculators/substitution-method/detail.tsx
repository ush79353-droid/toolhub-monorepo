import type { ToolPageDetail } from '@/tools/page-detail';
import { SubstitutionMethodGuideArticle } from './SubstitutionMethodGuideArticle';
import { SM_FAQS, SM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve two linear equations by isolating one variable, substituting, and verifying — with unique, infinite, and no-solution classification.',
  asideAriaLabel: 'Interactive Substitution Method Calculator',
  tocItems: SM_TOC_ITEMS,
  GuideArticle: SubstitutionMethodGuideArticle,
  faqs: SM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
