import type { ToolPageDetail } from '@/tools/page-detail';
import { WhiteChristmasGuideArticle } from './WhiteChristmasGuideArticle';
import {
  WHITE_CHRISTMAS_FAQS,
  WHITE_CHRISTMAS_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate historical White Christmas frequency from Dec 25 snow-on-ground observations, or check whether your own snow depth meets a chosen definition—clearly labeled as climatology, not a live forecast.',
  asideAriaLabel: 'Interactive White Christmas Calculator',
  tocItems: WHITE_CHRISTMAS_TOC_ITEMS,
  GuideArticle: WhiteChristmasGuideArticle,
  faqs: WHITE_CHRISTMAS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

