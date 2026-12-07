import type { ToolPageDetail } from '@/tools/page-detail';
import { ExclusivePumpingGuideArticle } from './ExclusivePumpingGuideArticle';
import {
  EXCLUSIVE_PUMPING_FAQS,
  EXCLUSIVE_PUMPING_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate daily milk needs and plan how long to pump toward a freezer stash goal.',
  asideAriaLabel: 'Interactive Exclusive Pumping Calculator',
  tocItems: EXCLUSIVE_PUMPING_TOC_ITEMS,
  GuideArticle: ExclusivePumpingGuideArticle,
  faqs: EXCLUSIVE_PUMPING_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

