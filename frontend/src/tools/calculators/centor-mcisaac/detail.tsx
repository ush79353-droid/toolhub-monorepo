import type { ToolPageDetail } from '@/tools/page-detail';
import { CentorGuideArticle } from './CentorGuideArticle';
import { CENTOR_FAQS, CENTOR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the modified Centor (McIsaac) score (−1 to 5) for streptococcal pharyngitis risk. Educational prediction rule — not a prescription.',
  asideAriaLabel: 'Interactive Centor / McIsaac Score Calculator',
  tocItems: CENTOR_TOC_ITEMS,
  GuideArticle: CentorGuideArticle,
  faqs: CENTOR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

