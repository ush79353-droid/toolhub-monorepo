import type { ToolPageDetail } from '@/tools/page-detail';
import { TrumpsWallGuideArticle } from './TrumpsWallGuideArticle';
import { TRUMPS_WALL_FAQS, TRUMPS_WALL_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Illustrative USD cost model for a precast border wall — manufacturing, transport, assembly, and upkeep.',
  asideAriaLabel: "Interactive Trump's Wall Calculator",
  tocItems: TRUMPS_WALL_TOC,
  GuideArticle: TrumpsWallGuideArticle,
  faqs: TRUMPS_WALL_FAQS,
  countryRules: null,
};
