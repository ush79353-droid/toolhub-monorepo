import type { ToolPageDetail } from '@/tools/page-detail';
import { HydroelectricPowerGuideArticle } from './HydroelectricPowerGuideArticle';
import {
  HYDROELECTRIC_POWER_FAQS,
  HYDROELECTRIC_POWER_TOC,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate hydroelectric, run-of-river, or tidal power and PKR revenue.',
  asideAriaLabel: 'Interactive Hydroelectric Power Calculator',
  tocItems: HYDROELECTRIC_POWER_TOC,
  GuideArticle: HydroelectricPowerGuideArticle,
  faqs: HYDROELECTRIC_POWER_FAQS,
  countryRules: null,
};
