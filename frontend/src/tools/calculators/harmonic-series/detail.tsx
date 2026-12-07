import type { ToolPageDetail } from '@/tools/page-detail';
import { HarmonicSeriesGuideArticle } from './HarmonicSeriesGuideArticle';
import { HS_FAQS, HS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute harmonic numbers, generalized and alternating partial sums, and series terms with clear convergence notes.',
  asideAriaLabel: 'Interactive Harmonic Series Calculator',
  tocItems: HS_TOC_ITEMS,
  GuideArticle: HarmonicSeriesGuideArticle,
  faqs: HS_FAQS,
  countryRules: null,
};
