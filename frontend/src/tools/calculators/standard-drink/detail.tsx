import type { ToolPageDetail } from '@/tools/page-detail';
import { StandardDrinkGuideArticle } from './StandardDrinkGuideArticle';
import {
  STANDARD_DRINK_FAQS,
  STANDARD_DRINK_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert beers, wine, spirits, cocktails, and custom drinks into regional standard drinks.',
  asideAriaLabel: 'Interactive Standard Drink calculator',
  tocItems: STANDARD_DRINK_TOC_ITEMS,
  GuideArticle: StandardDrinkGuideArticle,
  faqs: STANDARD_DRINK_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

