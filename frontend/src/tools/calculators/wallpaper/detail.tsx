import type { ToolPageDetail } from '@/tools/page-detail';
import { WallpaperGuideArticle } from './WallpaperGuideArticle';
import { WALLPAPER_FAQS, WALLPAPER_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate wallpaper rolls from room size, openings, roll dimensions, and pattern repeat. Educational estimate only.',
  asideAriaLabel: 'Interactive Wallpaper Calculator',
  tocItems: WALLPAPER_TOC,
  GuideArticle: WallpaperGuideArticle,
  faqs: WALLPAPER_FAQS,
  countryRules: null,
};
