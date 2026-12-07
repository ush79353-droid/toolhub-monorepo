import type { ToolPageDetail } from '@/tools/page-detail';
import { HyperfocalDistanceGuideArticle } from './HyperfocalDistanceGuideArticle';
import { HYPERFOCAL_FAQS, HYPERFOCAL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find hyperfocal distance, near focus limit, and far focus limit from sensor CoC, lens focal length, and aperture — with optional custom focus distance.',
  asideAriaLabel: 'Interactive Hyperfocal Distance Calculator',
  tocItems: HYPERFOCAL_TOC_ITEMS,
  GuideArticle: HyperfocalDistanceGuideArticle,
  faqs: HYPERFOCAL_FAQS,
  countryRules: null,
};
