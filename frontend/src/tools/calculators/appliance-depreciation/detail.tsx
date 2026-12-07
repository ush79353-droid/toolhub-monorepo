import type { ToolPageDetail } from '@/tools/page-detail';
import { ApplianceDepreciationGuideArticle } from './ApplianceDepreciationGuideArticle';
import { APPLIANCE_DEP_FAQS, APPLIANCE_DEP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate appliance depreciation and current value from cost, age, and method — with declining-balance or straight-line math and illustrative category defaults.',
  asideAriaLabel: 'Interactive Appliance Depreciation Calculator',
  tocItems: APPLIANCE_DEP_TOC_ITEMS,
  GuideArticle: ApplianceDepreciationGuideArticle,
  faqs: APPLIANCE_DEP_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

