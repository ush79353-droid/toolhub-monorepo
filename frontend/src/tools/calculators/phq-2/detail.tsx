import type { ToolPageDetail } from '@/tools/page-detail';
import { Phq2GuideArticle } from './Phq2GuideArticle';
import { PHQ2_FAQS, PHQ2_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the two-item PHQ-2 depression screener (0–6) with optional reference PPV and likelihood ratios from Kroenke et al. Educational mental-health screening — not a diagnosis.',
  asideAriaLabel: 'Interactive PHQ-2 depression screening calculator',
  tocItems: PHQ2_TOC_ITEMS,
  GuideArticle: Phq2GuideArticle,
  faqs: PHQ2_FAQS,
  countryRules: null,
};