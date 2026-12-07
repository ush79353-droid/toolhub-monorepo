import type { ToolPageDetail } from '@/tools/page-detail';
import { GirGuideArticle } from './GirGuideArticle';
import { GIR_FAQS, GIR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate glucose infusion rate (mg/kg/min) from weight and dextrose IV streams.',
  asideAriaLabel: 'Interactive GIR calculator (Glucose Infusion Rate)',
  tocItems: GIR_TOC_ITEMS,
  GuideArticle: GirGuideArticle,
  faqs: GIR_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

