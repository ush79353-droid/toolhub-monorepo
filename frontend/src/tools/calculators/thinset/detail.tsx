import type { ToolPageDetail } from '@/tools/page-detail';
import { ThinsetGuideArticle } from './ThinsetGuideArticle';
import { THINSET_FAQS, THINSET_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate thinset volume, bag count, and cost from tiled area and tile size.',
  asideAriaLabel: 'Interactive Thinset Calculator',
  tocItems: THINSET_TOC,
  GuideArticle: ThinsetGuideArticle,
  faqs: THINSET_FAQS,
  countryRules: null,
};
