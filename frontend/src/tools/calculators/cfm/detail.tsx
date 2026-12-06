import type { ToolPageDetail } from '@/tools/page-detail';
import { CfmGuideArticle } from './CfmGuideArticle';
import { CFM_FAQS, CFM_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate required ventilation CFM from room dimensions and air changes per hour. Educational worksheet only.',
  asideAriaLabel: 'Interactive CFM Calculator',
  tocItems: CFM_TOC,
  GuideArticle: CfmGuideArticle,
  faqs: CFM_FAQS,
  countryRules: null,
};
