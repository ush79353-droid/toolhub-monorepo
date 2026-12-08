import type { ToolPageDetail } from '@/tools/page-detail';
import { GlobalPlasticPolicyGuideArticle } from './GlobalPlasticPolicyGuideArticle';
import {
  GLOBAL_PLASTIC_POLICY_FAQS,
  GLOBAL_PLASTIC_POLICY_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare regional plastic waste scenarios under Omni ban, reduce, recycle, and producer policy levers.',
  asideAriaLabel: 'Interactive Global Plastic Policy Calculator',
  tocItems: GLOBAL_PLASTIC_POLICY_TOC,
  GuideArticle: GlobalPlasticPolicyGuideArticle,
  faqs: GLOBAL_PLASTIC_POLICY_FAQS,
  countryRules: null,
};
