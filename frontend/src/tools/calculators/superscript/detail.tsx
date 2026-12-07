import type { ToolPageDetail } from '@/tools/page-detail';
import { SuperscriptGuideArticle } from './SuperscriptGuideArticle';
import { SUP_FAQS, SUP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert text into Unicode superscript characters for exponents and powers—plus an expandable subscript section for chemical-style indices.',
  asideAriaLabel: 'Interactive Superscript Generator',
  tocItems: SUP_TOC_ITEMS,
  GuideArticle: SuperscriptGuideArticle,
  faqs: SUP_FAQS,
  countryRules: null,
};
