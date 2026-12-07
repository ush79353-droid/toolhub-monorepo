import type { ToolPageDetail } from '@/tools/page-detail';
import { WellVolumeGuideArticle } from './WellVolumeGuideArticle';
import { WELL_VOLUME_FAQS, WELL_VOLUME_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate cylindrical well water volume from diameter, total depth, and static water depth.',
  asideAriaLabel: 'Interactive Well Volume Calculator',
  tocItems: WELL_VOLUME_TOC_ITEMS,
  GuideArticle: WellVolumeGuideArticle,
  faqs: WELL_VOLUME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

