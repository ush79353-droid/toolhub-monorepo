import type { ToolPageDetail } from '@/tools/page-detail';
import { AcftGuideArticle } from './AcftGuideArticle';
import { ACFT_FAQS, ACFT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the historical Army Combat Fitness Test with MOS Heavy/Significant/Moderate standards. Educational only — ACFT was replaced by AFT on 1 June 2025.',
  asideAriaLabel: 'Interactive ACFT Calculator',
  tocItems: ACFT_TOC_ITEMS,
  GuideArticle: AcftGuideArticle,
  faqs: ACFT_FAQS,
  countryRules: null,
};
