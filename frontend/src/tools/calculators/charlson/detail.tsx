import type { ToolPageDetail } from '@/tools/page-detail';
import { CharlsonComorbidityIndexGuideArticle } from './CharlsonComorbidityIndexGuideArticle';
import { CHARLSON_FAQS, CHARLSON_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the age-adjusted Charlson Comorbidity Index (CCI) with an educational cohort 10-year survival estimate — not personal prognosis or treatment advice.',
  asideAriaLabel: 'Interactive Charlson Comorbidity Index Calculator',
  tocItems: CHARLSON_TOC_ITEMS,
  GuideArticle: CharlsonComorbidityIndexGuideArticle,
  faqs: CHARLSON_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
