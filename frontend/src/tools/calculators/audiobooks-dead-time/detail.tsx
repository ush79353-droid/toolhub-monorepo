import type { ToolPageDetail } from '@/tools/page-detail';
import { AudiobooksDeadTimeGuideArticle } from './AudiobooksDeadTimeGuideArticle';
import { AUDIOBOOKS_FAQS, AUDIOBOOKS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate reclaimable listening time from daily routines and project how many audiobooks you could finish each month or year.',
  asideAriaLabel: 'Interactive Audiobooks Dead Time Calculator',
  tocItems: AUDIOBOOKS_TOC_ITEMS,
  GuideArticle: AudiobooksDeadTimeGuideArticle,
  faqs: AUDIOBOOKS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
