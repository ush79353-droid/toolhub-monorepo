import type { ToolPageDetail } from '@/tools/page-detail';
import { PortLengthGuideArticle } from './PortLengthGuideArticle';
import { PL_FAQS, PL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Size a bass-reflex port from enclosure volume, vent diameter, tuning frequency, and end correction.',
  asideAriaLabel: 'Interactive Port Length Calculator',
  tocItems: PL_TOC_ITEMS,
  GuideArticle: PortLengthGuideArticle,
  faqs: PL_FAQS,
  countryRules: null,
};
