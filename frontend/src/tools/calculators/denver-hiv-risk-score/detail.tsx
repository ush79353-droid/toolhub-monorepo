import type { ToolPageDetail } from '@/tools/page-detail';
import { DenverHivRiskScoreGuideArticle } from './DenverHivRiskScoreGuideArticle';
import { DENVER_HIV_FAQS, DENVER_HIV_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational Denver HIV Risk Score for screening prioritization — not a diagnosis.',
  asideAriaLabel: 'Interactive Denver HIV Risk Score Calculator',
  tocItems: DENVER_HIV_TOC_ITEMS,
  GuideArticle: DenverHivRiskScoreGuideArticle,
  faqs: DENVER_HIV_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

