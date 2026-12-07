import type { ToolPageDetail } from '@/tools/page-detail';
import { MeetingCostGuideArticle } from './MeetingCostGuideArticle';
import { MEETING_COST_FAQS, MEETING_COST_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate the estimated cost of meetings using attendee salaries, meeting duration, preparation time, and additional expenses.',
  asideAriaLabel: 'Interactive Meeting Cost Calculator',
  tocItems: MEETING_COST_TOC_ITEMS,
  GuideArticle: MeetingCostGuideArticle,
  faqs: MEETING_COST_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

