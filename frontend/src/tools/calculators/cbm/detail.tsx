import type { ToolPageDetail } from '@/tools/page-detail';
import { CbmGuideArticle } from './CbmGuideArticle';
import { CBM_FAQS, CBM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate carton and shipment cubic meters (CBM), total weight, optional volumetric/chargeable weight, and approximate container utilization—normalize units first; container volumes are reference estimates.',
  asideAriaLabel: 'Interactive CBM Calculator',
  tocItems: CBM_TOC_ITEMS,
  GuideArticle: CbmGuideArticle,
  faqs: CBM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

