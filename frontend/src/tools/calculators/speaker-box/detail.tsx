import type { ToolPageDetail } from '@/tools/page-detail';
import { SpeakerBoxGuideArticle } from './SpeakerBoxGuideArticle';
import { SB_FAQS, SB_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size a rectangular speaker cabinet: internal volume, wall thickness, and assembly-aware panel cut dimensions.',
  asideAriaLabel: 'Interactive Speaker Box Calculator',
  tocItems: SB_TOC_ITEMS,
  GuideArticle: SpeakerBoxGuideArticle,
  faqs: SB_FAQS,
  countryRules: null,
};
