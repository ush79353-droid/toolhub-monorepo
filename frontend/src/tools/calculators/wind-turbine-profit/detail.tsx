import type { ToolPageDetail } from '@/tools/page-detail';
import { WindTurbineProfitGuideArticle } from './WindTurbineProfitGuideArticle';
import {
  WIND_TURBINE_PROFIT_FAQS,
  WIND_TURBINE_PROFIT_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily wind turbine profit from kWh generation, electricity price, and operating cost.',
  asideAriaLabel: 'Interactive Wind Turbine Profit Calculator',
  tocItems: WIND_TURBINE_PROFIT_TOC,
  GuideArticle: WindTurbineProfitGuideArticle,
  faqs: WIND_TURBINE_PROFIT_FAQS,
  countryRules: null,
};
