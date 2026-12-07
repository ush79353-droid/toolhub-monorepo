import type { ToolPageDetail } from '@/tools/page-detail';
import { HarryPotterCurrencyGuideArticle } from './HarryPotterCurrencyGuideArticle';
import {
  HARRY_POTTER_CURRENCY_FAQS,
  HARRY_POTTER_CURRENCY_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert Galleons, Sickles, and Knuts with exact wizarding ratios—normalize mixed purses and compare coin totals in one place.',
  asideAriaLabel: 'Interactive Harry Potter Currency Calculator',
  tocItems: HARRY_POTTER_CURRENCY_TOC_ITEMS,
  GuideArticle: HarryPotterCurrencyGuideArticle,
  faqs: HARRY_POTTER_CURRENCY_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

