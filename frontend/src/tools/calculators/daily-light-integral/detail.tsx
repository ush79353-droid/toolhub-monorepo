import type { ToolPageDetail } from '@/tools/page-detail';
import { DailyLightIntegralGuideArticle } from './DailyLightIntegralGuideArticle';
import {
  DAILY_LIGHT_INTEGRAL_FAQS,
  DAILY_LIGHT_INTEGRAL_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert PPFD and daily light hours into Daily Light Integral (mol/m²/day).',
  asideAriaLabel: 'Interactive Daily Light Integral Calculator',
  tocItems: DAILY_LIGHT_INTEGRAL_TOC,
  GuideArticle: DailyLightIntegralGuideArticle,
  faqs: DAILY_LIGHT_INTEGRAL_FAQS,
  countryRules: null,
};
