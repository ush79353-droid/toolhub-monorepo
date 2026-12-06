import type { ToolPageDetail } from '@/tools/page-detail';
import { HeatLossGuideArticle } from './HeatLossGuideArticle';
import { HEAT_LOSS_FAQS, HEAT_LOSS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate room transmission heat loss and heater power from dimensions, insulation, and temperatures. Educational estimate only.',
  asideAriaLabel: 'Interactive Heat Loss Calculator',
  tocItems: HEAT_LOSS_TOC,
  GuideArticle: HeatLossGuideArticle,
  faqs: HEAT_LOSS_FAQS,
  countryRules: null,
};
