import type { ToolPageDetail } from '@/tools/page-detail';
import { TimeZoneGuideArticle } from './TimeZoneGuideArticle';
import { TZ_FAQS, TZ_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'This Time Zone Calculator converts between different time zones. To determine time zones for various locations, use this page as a reference.',
  asideAriaLabel: 'Interactive time zone calculator',
  tocItems: TZ_TOC_ITEMS,
  GuideArticle: TimeZoneGuideArticle,
  faqs: TZ_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
