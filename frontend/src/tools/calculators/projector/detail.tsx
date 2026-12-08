import type { ToolPageDetail } from '@/tools/page-detail';
import { ProjectorGuideArticle } from './ProjectorGuideArticle';
import { PROJECTOR_FAQS, PROJECTOR_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Plan home theater screen size, THX/SMPTE-style viewing distance, projector brightness in foot-lamberts, throw ratio and distance, and vertical offset — with formulas and worked examples.',
  asideAriaLabel: 'Interactive Projector Calculator',
  tocItems: PROJECTOR_TOC_ITEMS,
  GuideArticle: ProjectorGuideArticle,
  faqs: PROJECTOR_FAQS,
  countryRules: null,
};
