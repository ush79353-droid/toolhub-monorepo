import type { ToolPageDetail } from '@/tools/page-detail';
import { BtuGuideArticle } from './BtuGuideArticle';
import { BTU_FAQS, BTU_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate air-conditioner cooling BTU/hr from room factors, or general heating/cooling capacity from volume and temperature difference.',
  asideAriaLabel: 'Interactive BTU Calculator',
  tocItems: BTU_TOC_ITEMS,
  GuideArticle: BtuGuideArticle,
  faqs: BTU_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
