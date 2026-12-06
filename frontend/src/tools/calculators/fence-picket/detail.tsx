import type { ToolPageDetail } from '@/tools/page-detail';
import { FencePicketGuideArticle } from './FencePicketGuideArticle';
import { FENCE_PICKET_FAQS, FENCE_PICKET_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many fence pickets you need from length, width, and spacing. Educational estimate only.',
  asideAriaLabel: 'Interactive Fence Picket Calculator',
  tocItems: FENCE_PICKET_TOC,
  GuideArticle: FencePicketGuideArticle,
  faqs: FENCE_PICKET_FAQS,
  countryRules: null,
};
