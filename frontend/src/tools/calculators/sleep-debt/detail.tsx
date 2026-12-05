import type { ToolPageDetail } from '@/tools/page-detail';
import { SleepDebtGuideArticle } from './SleepDebtGuideArticle';
import { SD_FAQS, SD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compare seven nightly sleep durations to your desired sleep and see weekly sleep debt or surplus. Educational — not a clinical diagnosis.',
  asideAriaLabel: 'Interactive Sleep Debt Calculator',
  tocItems: SD_TOC_ITEMS,
  GuideArticle: SleepDebtGuideArticle,
  faqs: SD_FAQS,
  countryRules: null,
};
