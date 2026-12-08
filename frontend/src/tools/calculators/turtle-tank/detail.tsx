import type { ToolPageDetail } from '@/tools/page-detail';
import { TurtleTankGuideArticle } from './TurtleTankGuideArticle';
import { TURTLE_TANK_FAQS, TURTLE_TANK_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate minimum turtle tank volume from species and shell length.',
  asideAriaLabel: 'Interactive Turtle Tank Size Calculator',
  tocItems: TURTLE_TANK_TOC,
  GuideArticle: TurtleTankGuideArticle,
  faqs: TURTLE_TANK_FAQS,
  countryRules: null,
};
