import type { ToolPageDetail } from '@/tools/page-detail';
import { GlycemicIndexGuideArticle } from './GlycemicIndexGuideArticle';
import { GI_FAQS, GI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Look up curated glycemic index values by food category. Educational extracts from International Tables — not an exhaustive database.',
  asideAriaLabel: 'Interactive Glycemic Index Calculator',
  tocItems: GI_TOC_ITEMS,
  GuideArticle: GlycemicIndexGuideArticle,
  faqs: GI_FAQS,
  countryRules: null,
};
