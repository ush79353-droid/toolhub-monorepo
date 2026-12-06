import type { ToolPageDetail } from '@/tools/page-detail';
import { FireGlassGuideArticle } from './FireGlassGuideArticle';
import { FIRE_GLASS_FAQS, FIRE_GLASS_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate fire glass weight from glass type, fire pit shape, size, and fill depth. Educational estimate only.',
  asideAriaLabel: 'Interactive Fire Glass Calculator',
  tocItems: FIRE_GLASS_TOC,
  GuideArticle: FireGlassGuideArticle,
  faqs: FIRE_GLASS_FAQS,
  countryRules: null,
};
