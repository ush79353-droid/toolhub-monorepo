import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysUntilDecemberGuideArticle } from './DaysUntilDecemberGuideArticle';
import {
  DAYS_UNTIL_DECEMBER_FAQS,
  DAYS_UNTIL_DECEMBER_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many days remain until the next December using our free Days Until December Calculator.',
  asideAriaLabel: 'Interactive Days Until December Calculator',
  tocItems: DAYS_UNTIL_DECEMBER_TOC_ITEMS,
  GuideArticle: DaysUntilDecemberGuideArticle,
  faqs: DAYS_UNTIL_DECEMBER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

