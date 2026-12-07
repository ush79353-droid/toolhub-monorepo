import type { ToolPageDetail } from '@/tools/page-detail';
import { EngagementGuideArticle } from './EngagementGuideArticle';
import { ER_FAQS, ER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Measure social engagement rate by reach, impressions, followers, views, or average across posts—with weighted aggregate when comparing multiple posts.',
  asideAriaLabel: 'Interactive Engagement Rate Calculator',
  tocItems: ER_TOC_ITEMS,
  GuideArticle: EngagementGuideArticle,
  faqs: ER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

