import type { ToolPageDetail } from '@/tools/page-detail';
import { ApriGuideArticle } from './ApriGuideArticle';
import { APRI_FAQS, APRI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate the AST to Platelet Ratio Index (APRI) from AST, lab ULN, and platelets. Educational fibrosis risk context — not a diagnosis.',
  asideAriaLabel: 'Interactive APRI Calculator',
  tocItems: APRI_TOC_ITEMS,
  GuideArticle: ApriGuideArticle,
  faqs: APRI_FAQS,
  countryRules: null,
};
