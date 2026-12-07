import type { ToolPageDetail } from '@/tools/page-detail';
import { FcrGuideArticle } from './FcrGuideArticle';
import { FCR_FAQS, FCR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate feed conversion ratio for meat, milk, or eggs and related costs.',
  asideAriaLabel: 'Interactive Feed Conversion Ratio Calculator',
  tocItems: FCR_TOC,
  GuideArticle: FcrGuideArticle,
  faqs: FCR_FAQS,
  countryRules: null,
};
