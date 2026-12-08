import type { ToolPageDetail } from '@/tools/page-detail';
import { TvMountingHeightGuideArticle } from './TvMountingHeightGuideArticle';
import { TVH_FAQS, TVH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan wall-mount height from screen diagonal, seated eye height, viewing angle, tilt, and optimal or custom watching distance.',
  asideAriaLabel: 'Interactive TV Mounting Height Calculator',
  tocItems: TVH_TOC_ITEMS,
  GuideArticle: TvMountingHeightGuideArticle,
  faqs: TVH_FAQS,
  countryRules: null,
};
