import type { ToolPageDetail } from '@/tools/page-detail';
import { CatBmiGuideArticle } from './CatBmiGuideArticle';
import { CAT_BMI_FAQS, CAT_BMI_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate feline body mass index (FBMI) from rib cage and lower-leg length — screening only.',
  asideAriaLabel: 'Interactive Cat BMI Calculator',
  tocItems: CAT_BMI_TOC,
  GuideArticle: CatBmiGuideArticle,
  faqs: CAT_BMI_FAQS,
  countryRules: null,
};
