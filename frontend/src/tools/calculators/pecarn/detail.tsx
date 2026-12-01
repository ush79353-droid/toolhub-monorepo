import type { ToolPageDetail } from '@/tools/page-detail';
import { PecarnGuideArticle } from './PecarnGuideArticle';
import { PECARN_FAQS, PECARN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Apply the PECARN pediatric blunt head trauma rule for ciTBI risk stratification.',
  asideAriaLabel: 'Interactive PECARN calculator',
  tocItems: PECARN_TOC_ITEMS,
  GuideArticle: PecarnGuideArticle,
  faqs: PECARN_FAQS,
  countryRules: null,
};
