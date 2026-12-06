import type { ToolPageDetail } from '@/tools/page-detail';
import { LadderAngleGuideArticle } from './LadderAngleGuideArticle';
import { LADDER_ANGLE_FAQS, LADDER_ANGLE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Solve ladder reach, bottom distance, working length, and ground angle. Educational geometry only.',
  asideAriaLabel: 'Interactive Ladder Angle Calculator',
  tocItems: LADDER_ANGLE_TOC,
  GuideArticle: LadderAngleGuideArticle,
  faqs: LADDER_ANGLE_FAQS,
  countryRules: null,
};
