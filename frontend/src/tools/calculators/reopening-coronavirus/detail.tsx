import type { ToolPageDetail } from '@/tools/page-detail';
import { ReopeningCoronavirusGuideArticle } from './ReopeningCoronavirusGuideArticle';
import { REOPENING_FAQS, REOPENING_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Archived COVID-19 reopening scenario page — live projections retired; see the related SIR model.',
  asideAriaLabel: 'Reopening Calculator archival notice',
  tocItems: REOPENING_TOC_ITEMS,
  GuideArticle: ReopeningCoronavirusGuideArticle,
  faqs: REOPENING_FAQS,
  countryRules: null,
};
