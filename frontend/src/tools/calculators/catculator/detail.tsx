import type { ToolPageDetail } from '@/tools/page-detail';
import { CatculatorGuideArticle } from './CatculatorGuideArticle';
import { CATCULATOR_FAQS, CATCULATOR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'A playful five-question quiz that maps your answers to a humorous cat personality type.',
  asideAriaLabel: 'Interactive Catculator',
  tocItems: CATCULATOR_TOC,
  GuideArticle: CatculatorGuideArticle,
  faqs: CATCULATOR_FAQS,
  countryRules: null,
};
