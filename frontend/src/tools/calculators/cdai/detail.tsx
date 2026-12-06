import type { ToolPageDetail } from '@/tools/page-detail';
import { CdaiGuideArticle } from './CdaiGuideArticle';
import { CDAI_FAQS, CDAI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute the Crohn’s Disease Activity Index from stools, symptoms, complications, hematocrit, and weight. Educational activity score — not a diagnosis.',
  asideAriaLabel: 'Interactive CDAI Calculator',
  tocItems: CDAI_TOC_ITEMS,
  GuideArticle: CdaiGuideArticle,
  faqs: CDAI_FAQS,
  countryRules: null,
};
