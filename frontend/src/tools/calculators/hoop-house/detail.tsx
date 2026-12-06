import type { ToolPageDetail } from '@/tools/page-detail';
import { HoopHouseGuideArticle } from './HoopHouseGuideArticle';
import { HOOP_HOUSE_FAQS, HOOP_HOUSE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate greenhouse cover area, conductive heat loss, heater capacity, and optional material cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Hoop House Calculator',
  tocItems: HOOP_HOUSE_TOC,
  GuideArticle: HoopHouseGuideArticle,
  faqs: HOOP_HOUSE_FAQS,
  countryRules: null,
};
