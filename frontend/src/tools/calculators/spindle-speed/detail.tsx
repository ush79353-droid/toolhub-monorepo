import type { ToolPageDetail } from '@/tools/page-detail';
import { SpindleSpeedGuideArticle } from './SpindleSpeedGuideArticle';
import { SPINDLE_SPEED_FAQS, SPINDLE_SPEED_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate spindle RPM and feed rate from cutting speed, diameter, and tooth feed. Educational estimate only.',
  asideAriaLabel: 'Interactive Spindle Speed Calculator',
  tocItems: SPINDLE_SPEED_TOC,
  GuideArticle: SpindleSpeedGuideArticle,
  faqs: SPINDLE_SPEED_FAQS,
  countryRules: null,
};
