import type { ToolPageDetail } from '@/tools/page-detail';
import { EventRiskCoronavirusGuideArticle } from './EventRiskCoronavirusGuideArticle';
import {
  EVENT_RISK_CORONAVIRUS_FAQS,
  EVENT_RISK_CORONAVIRUS_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Historical illustration of expected infected attendees from attendance × local prevalence — not a transmission forecast.',
  asideAriaLabel: 'Interactive Event Risk Calculator - Coronavirus',
  tocItems: EVENT_RISK_CORONAVIRUS_TOC_ITEMS,
  GuideArticle: EventRiskCoronavirusGuideArticle,
  faqs: EVENT_RISK_CORONAVIRUS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

