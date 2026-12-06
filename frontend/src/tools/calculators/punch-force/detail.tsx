import type { ToolPageDetail } from '@/tools/page-detail';
import { PunchForceGuideArticle } from './PunchForceGuideArticle';
import { PUNCH_FORCE_FAQS, PUNCH_FORCE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate sheet punching force from perimeter, thickness, and shear strength. Educational estimate only.',
  asideAriaLabel: 'Interactive Punch Force Calculator',
  tocItems: PUNCH_FORCE_TOC,
  GuideArticle: PunchForceGuideArticle,
  faqs: PUNCH_FORCE_FAQS,
  countryRules: null,
};
