import type { ToolPageDetail } from '@/tools/page-detail';
import { Co2GrowRoomGuideArticle } from './Co2GrowRoomGuideArticle';
import { CO2_GROW_ROOM_FAQS, CO2_GROW_ROOM_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate grow-room CO₂ enrichment volume and tank flow from ppm targets.',
  asideAriaLabel: 'Interactive CO₂ Grow Room Calculator',
  tocItems: CO2_GROW_ROOM_TOC,
  GuideArticle: Co2GrowRoomGuideArticle,
  faqs: CO2_GROW_ROOM_FAQS,
  countryRules: null,
};
