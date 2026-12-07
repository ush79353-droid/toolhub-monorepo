import type { ToolPageDetail } from '@/tools/page-detail';
import { RaidGuideArticle } from './RaidGuideArticle';
import { RAID_FAQS, RAID_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate usable RAID capacity, redundancy, storage efficiency, and fault tolerance for RAID 0/1/5/6/10/0+1/50/60/1E and JBOD.',
  asideAriaLabel: 'Interactive RAID Calculator',
  tocItems: RAID_TOC_ITEMS,
  GuideArticle: RaidGuideArticle,
  faqs: RAID_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

