import type { ToolPageDetail } from '@/tools/page-detail';
import { FagerstromGuideArticle } from './FagerstromGuideArticle';
import { FAGERSTROM_FAQS, FAGERSTROM_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the six-item Fagerström Test for Nicotine Dependence (FTND) — educational screening only.',
  asideAriaLabel: 'Interactive Fagerstrom Test for Nicotine Dependence Calculator',
  tocItems: FAGERSTROM_TOC_ITEMS,
  GuideArticle: FagerstromGuideArticle,
  faqs: FAGERSTROM_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

