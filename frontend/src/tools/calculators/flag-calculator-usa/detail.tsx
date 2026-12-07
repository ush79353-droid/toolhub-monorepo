import type { ToolPageDetail } from '@/tools/page-detail';
import { FlagGuideArticle } from './FlagGuideArticle';
import { FLAG_FAQS, FLAG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size a U.S. flag from official 10:19 proportions—hoist, fly, stripes, union, and star field—with a live SVG preview.',
  asideAriaLabel: 'Interactive Flag Calculator | USA',
  tocItems: FLAG_TOC_ITEMS,
  GuideArticle: FlagGuideArticle,
  faqs: FLAG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

