import type { ToolPageDetail } from '@/tools/page-detail';
import { SagGuideArticle } from './SagGuideArticle';
import { SAG_FAQS, SAG_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate circular-arc sagitta from radius and chord diameter, or solve for a missing value. Educational geometry only.',
  asideAriaLabel: 'Interactive SAG Calculator',
  tocItems: SAG_TOC,
  GuideArticle: SagGuideArticle,
  faqs: SAG_FAQS,
  countryRules: null,
};
