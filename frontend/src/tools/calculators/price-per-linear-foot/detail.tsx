import type { ToolPageDetail } from '@/tools/page-detail';
import { PricePerLinearFootGuideArticle } from './PricePerLinearFootGuideArticle';
import { PPLF_FAQS, PPLF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate price per linear foot, compare two material options, and find the cheaper cost per foot with Omega’s free calculator.',
  asideAriaLabel: 'Interactive Price Per Linear Foot Calculator',
  tocItems: PPLF_TOC_ITEMS,
  GuideArticle: PricePerLinearFootGuideArticle,
  faqs: PPLF_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

