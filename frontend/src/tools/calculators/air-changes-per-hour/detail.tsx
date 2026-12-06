import type { ToolPageDetail } from '@/tools/page-detail';
import { AchGuideArticle } from './AchGuideArticle';
import { ACH_FAQS, ACH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute air changes per hour from room volume and airflow (CFM or metric). Educational ventilation worksheet only.',
  asideAriaLabel: 'Interactive Air Changes per Hour Calculator',
  tocItems: ACH_TOC,
  GuideArticle: AchGuideArticle,
  faqs: ACH_FAQS,
  countryRules: null,
};
