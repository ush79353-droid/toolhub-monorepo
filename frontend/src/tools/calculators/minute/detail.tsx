import type { ToolPageDetail } from '@/tools/page-detail';
import { MinuteGuideArticle } from './MinuteGuideArticle';
import { MN_FAQS, MN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert minutes to seconds, hours, days, weeks, and average months/years—or add multiple time durations—with the free Minute Calculator.',
  asideAriaLabel: 'Interactive Minute Calculator',
  tocItems: MN_TOC_ITEMS,
  GuideArticle: MinuteGuideArticle,
  faqs: MN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

