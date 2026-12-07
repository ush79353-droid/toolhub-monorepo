import type { ToolPageDetail } from '@/tools/page-detail';
import { SaltDoughGuideArticle } from './SaltDoughGuideArticle';
import { SD_FAQS, SD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Scale classic or cup-based salt dough recipes—flour, salt, and water stay in proportion for craft projects.',
  asideAriaLabel: 'Interactive Salt Dough Calculator',
  tocItems: SD_TOC_ITEMS,
  GuideArticle: SaltDoughGuideArticle,
  faqs: SD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

