import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeToHoursGuideArticle } from './TimeToHoursGuideArticle';
import { TTH_FAQS, TTH_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert hours, minutes, and seconds into decimal hours instantly—with optional step-by-step solutions.',
  asideAriaLabel: 'Interactive Time to Hours Calculator',
  tocItems: TTH_TOC_ITEMS,
  GuideArticle: TimeToHoursGuideArticle,
  faqs: TTH_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

