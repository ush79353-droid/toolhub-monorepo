import type { ToolPageDetail } from '@/tools/page-detail';
import { CarVsBikeGuideArticle } from './CarVsBikeGuideArticle';
import { CAR_VS_BIKE_FAQS, CAR_VS_BIKE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate commute emissions, money, and bike time benefits versus driving.',
  asideAriaLabel: 'Interactive Car vs Bike Calculator',
  tocItems: CAR_VS_BIKE_TOC,
  GuideArticle: CarVsBikeGuideArticle,
  faqs: CAR_VS_BIKE_FAQS,
  countryRules: null,
};
