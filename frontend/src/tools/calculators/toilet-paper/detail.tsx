import type { ToolPageDetail } from '@/tools/page-detail';
import { ToiletPaperGuideArticle } from './ToiletPaperGuideArticle';
import { TP_FAQS, TP_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate household toilet paper rolls, packs, stock duration, and optional costs from people, usage presets, and product sheet counts—planning estimates, not universal consumption statistics.',
  asideAriaLabel: 'Interactive Toilet Paper Calculator',
  tocItems: TP_TOC_ITEMS,
  GuideArticle: ToiletPaperGuideArticle,
  faqs: TP_FAQS,
  countryRules: null,
};
