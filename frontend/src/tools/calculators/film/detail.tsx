import type { ToolPageDetail } from '@/tools/page-detail';
import { FilmGuideArticle } from './FilmGuideArticle';
import { FILM_FAQS, FILM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert film runtime, frames, and length across gauges and perforation formats — then estimate ceilinged 400 ft and 1000 ft roll requirements.',
  asideAriaLabel: 'Interactive Film Calculator',
  tocItems: FILM_TOC_ITEMS,
  GuideArticle: FilmGuideArticle,
  faqs: FILM_FAQS,
  countryRules: null,
};
