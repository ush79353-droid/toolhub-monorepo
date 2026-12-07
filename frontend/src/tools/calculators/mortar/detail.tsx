import type { ToolPageDetail } from '@/tools/page-detail';
import { MortarGuideArticle } from './MortarGuideArticle';
import { MORTAR_FAQS, MORTAR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate mortar bags and weight for brick or block walls from bag yield.',
  asideAriaLabel: 'Interactive Mortar Calculator',
  tocItems: MORTAR_TOC,
  GuideArticle: MortarGuideArticle,
  faqs: MORTAR_FAQS,
  countryRules: null,
};
