import type { ToolPageDetail } from '@/tools/page-detail';
import { VoltageDropGuideArticle } from './VoltageDropGuideArticle';
import { VD_FAQS, VD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate voltage drop for an electrical circuit. NEC data uses Chapter 9 resistance/reactance tables; Estimated resistance uses wire size; Other accepts custom R/X from standards or manufacturers.',
  asideAriaLabel: 'Interactive Voltage Drop Calculator',
  tocItems: VD_TOC_ITEMS,
  GuideArticle: VoltageDropGuideArticle,
  faqs: VD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
