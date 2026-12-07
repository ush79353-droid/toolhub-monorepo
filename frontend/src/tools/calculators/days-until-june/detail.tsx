import type { ToolPageDetail } from '@/tools/page-detail';
import { DaysUntilJuneGuideArticle } from './DaysUntilJuneGuideArticle';
import { DAYS_UNTIL_JUNE_FAQS, DAYS_UNTIL_JUNE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate how many days remain until the next June using our free Days Until June Calculator.',
  asideAriaLabel: 'Interactive Days Until June Calculator',
  tocItems: DAYS_UNTIL_JUNE_TOC_ITEMS,
  GuideArticle: DaysUntilJuneGuideArticle,
  faqs: DAYS_UNTIL_JUNE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

