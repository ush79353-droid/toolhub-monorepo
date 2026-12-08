import type { ToolPageDetail } from '@/tools/page-detail';
import { TileGuideArticle } from './TileGuideArticle';
import { TILE_FAQS, TILE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate tiles for a floor, wall, or other surface—including grout gap or overlap, wastage, boxes, and optional material cost.',
  asideAriaLabel: 'Interactive Tile Calculator',
  tocItems: TILE_TOC_ITEMS,
  GuideArticle: TileGuideArticle,
  faqs: TILE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
