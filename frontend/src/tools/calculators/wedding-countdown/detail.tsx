import type { ToolPageDetail } from '@/tools/page-detail';
import { WeddingCountdownGuideArticle } from './WeddingCountdownGuideArticle';
import {
  WEDDING_COUNTDOWN_FAQS,
  WEDDING_COUNTDOWN_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Count exactly how many days, hours, minutes, and seconds remain until your wedding day.',
  asideAriaLabel: 'Interactive Wedding Countdown Calculator',
  tocItems: WEDDING_COUNTDOWN_TOC_ITEMS,
  GuideArticle: WeddingCountdownGuideArticle,
  faqs: WEDDING_COUNTDOWN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

