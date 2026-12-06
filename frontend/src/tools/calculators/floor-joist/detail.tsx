import type { ToolPageDetail } from '@/tools/page-detail';
import { FloorJoistGuideArticle } from './FloorJoistGuideArticle';
import { FLOOR_JOIST_FAQS, FLOOR_JOIST_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate floor joist quantity/cost or deflection-limited span. Educational estimate only — not engineered design.',
  asideAriaLabel: 'Interactive Floor Joist Calculator',
  tocItems: FLOOR_JOIST_TOC,
  GuideArticle: FloorJoistGuideArticle,
  faqs: FLOOR_JOIST_FAQS,
  countryRules: null,
};
