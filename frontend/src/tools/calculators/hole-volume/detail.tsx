import type { ToolPageDetail } from '@/tools/page-detail';
import { HoleVolumeGuideArticle } from './HoleVolumeGuideArticle';
import { HOLE_VOLUME_FAQS, HOLE_VOLUME_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate circular and rectangular hole volumes and post-hole concrete with waste.',
  asideAriaLabel: 'Interactive Hole Volume Calculator',
  tocItems: HOLE_VOLUME_TOC,
  GuideArticle: HoleVolumeGuideArticle,
  faqs: HOLE_VOLUME_FAQS,
  countryRules: null,
};
