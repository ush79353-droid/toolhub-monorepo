import type { ToolPageDetail } from '@/tools/page-detail';
import { SystemOfEquationsGuideArticle } from './SystemOfEquationsGuideArticle';
import { SOE_FAQS, SOE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve 2×2 and 3×3 linear systems with substitution, elimination, matrix, or Gaussian methods — classify unique, infinite, or no solution, verify, and graph.',
  asideAriaLabel: 'Interactive System of Equations Calculator',
  tocItems: SOE_TOC_ITEMS,
  GuideArticle: SystemOfEquationsGuideArticle,
  faqs: SOE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
