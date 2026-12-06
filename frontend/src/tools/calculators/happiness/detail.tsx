import type { ToolPageDetail } from '@/tools/page-detail';
import { HappinessGuideArticle } from './HappinessGuideArticle';
import { HAPPINESS_FAQS, HAPPINESS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the four-item Subjective Happiness Scale (SHS) with Lyubomirsky reverse-keying on item 4. Educational comparative self-report — not a diagnosis.',
  asideAriaLabel: 'Interactive Subjective Happiness Scale calculator',
  tocItems: HAPPINESS_TOC_ITEMS,
  GuideArticle: HappinessGuideArticle,
  faqs: HAPPINESS_FAQS,
  countryRules: null,
};