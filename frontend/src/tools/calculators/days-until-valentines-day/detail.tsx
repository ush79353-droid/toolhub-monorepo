import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysUntilValentinesDayGuideArticle } from './DaysUntilValentinesDayGuideArticle';
import {
  DAYS_UNTIL_VALENTINES_DAY_FAQS,
  DAYS_UNTIL_VALENTINES_DAY_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    "Calculate how many days remain until the next Valentine's Day using our free Days Until Valentine's Day Calculator.",
  asideAriaLabel: "Interactive Days Until Valentine's Day Calculator",
  tocItems: DAYS_UNTIL_VALENTINES_DAY_TOC_ITEMS,
  GuideArticle: DaysUntilValentinesDayGuideArticle,
  faqs: DAYS_UNTIL_VALENTINES_DAY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

