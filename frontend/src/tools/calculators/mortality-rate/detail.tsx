import type { ToolPageDetail } from '@/tools/page-detail';
import { MortalityRateGuideArticle } from './MortalityRateGuideArticle';
import {
  MORTALITY_RATE_FAQS,
  MORTALITY_RATE_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate crude, infant, maternal, and proportionate mortality rates from matching counts.',
  asideAriaLabel: 'Interactive Mortality Rate calculator',
  tocItems: MORTALITY_RATE_TOC_ITEMS,
  GuideArticle: MortalityRateGuideArticle,
  faqs: MORTALITY_RATE_FAQS,
  countryRules: null,
};
