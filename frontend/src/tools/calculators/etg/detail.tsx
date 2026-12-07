import type { ToolPageDetail } from '@/tools/page-detail';
import { EtgGuideArticle } from './EtgGuideArticle';
import { ETG_FAQS, ETG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Educational EtG urine-test explainer — quantitative drink-to-EtG estimates are unavailable without verified coefficients.',
  asideAriaLabel: 'Interactive EtG Calculator',
  tocItems: ETG_TOC_ITEMS,
  GuideArticle: EtgGuideArticle,
  faqs: ETG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

