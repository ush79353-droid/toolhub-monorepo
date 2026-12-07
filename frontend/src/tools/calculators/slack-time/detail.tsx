import type { ToolPageDetail } from '@/tools/page-detail';
import { SlackTimeGuideArticle } from './SlackTimeGuideArticle';
import { SLACK_TIME_FAQS, SLACK_TIME_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate project activity slack using earliest and latest start dates, understand scheduling flexibility, and identify potential timing conflicts.',
  asideAriaLabel: 'Interactive Slack Time Calculator',
  tocItems: SLACK_TIME_TOC_ITEMS,
  GuideArticle: SlackTimeGuideArticle,
  faqs: SLACK_TIME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

