import type { ToolPageDetail } from '@/tools/page-detail';
import { VolunteerEngagementGuideArticle } from './VolunteerEngagementGuideArticle';
import { VOLUNTEER_FAQS, VOLUNTEER_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Explore how your volunteering duration, activities, hours, connections, and interests combine into an engagement profile — a self-assessment, not a certification.',
  asideAriaLabel: 'Interactive Volunteer Engagement Profile Calculator',
  tocItems: VOLUNTEER_TOC_ITEMS,
  GuideArticle: VolunteerEngagementGuideArticle,
  faqs: VOLUNTEER_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
