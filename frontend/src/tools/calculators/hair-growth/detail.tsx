import type { ToolPageDetail } from '@/tools/page-detail';
import { HairGrowthGuideArticle } from './HairGrowthGuideArticle';
import { HG_FAQS, HG_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate how much your hair may grow over a period, project future length, and calculate time to a target length using a customizable growth rate—approximate planning only, not medical guarantees.',
  asideAriaLabel: 'Interactive Hair Growth Calculator',
  tocItems: HG_TOC_ITEMS,
  GuideArticle: HairGrowthGuideArticle,
  faqs: HG_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

