import type { ToolPageDetail } from '@/tools/page-detail';
import { FlooringGuideArticle } from './FlooringGuideArticle';
import { FLOORING_FAQS, FLOORING_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate flooring material area with waste and optional PKR/m² cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Flooring Calculator',
  tocItems: FLOORING_TOC,
  GuideArticle: FlooringGuideArticle,
  faqs: FLOORING_FAQS,
  countryRules: null,
};
