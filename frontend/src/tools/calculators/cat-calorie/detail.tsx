import type { ToolPageDetail } from '@/tools/page-detail';
import { CatCalorieGuideArticle } from './CatCalorieGuideArticle';
import { CAT_CALORIE_FAQS, CAT_CALORIE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily cat calories from weight and life-stage maintenance factors — educational only.',
  asideAriaLabel: 'Interactive Cat Calorie Calculator',
  tocItems: CAT_CALORIE_TOC,
  GuideArticle: CatCalorieGuideArticle,
  faqs: CAT_CALORIE_FAQS,
  countryRules: null,
};
