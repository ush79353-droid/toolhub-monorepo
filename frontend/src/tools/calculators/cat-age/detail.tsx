import type { ToolPageDetail } from '@/tools/page-detail';
import { CatAgeGuideArticle } from './CatAgeGuideArticle';
import { CAT_AGE_FAQS, CAT_AGE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert between cat years and human years with the piecewise veterinary chart.',
  asideAriaLabel: 'Interactive Cat Age Calculator',
  tocItems: CAT_AGE_TOC,
  GuideArticle: CatAgeGuideArticle,
  faqs: CAT_AGE_FAQS,
  countryRules: null,
};
