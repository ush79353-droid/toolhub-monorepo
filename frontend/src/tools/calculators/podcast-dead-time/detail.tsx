import type { ToolPageDetail } from '@/tools/page-detail';
import { PodcastDeadTimeGuideArticle } from './PodcastDeadTimeGuideArticle';
import {
  PODCAST_DEAD_TIME_FAQS,
  PODCAST_DEAD_TIME_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate podcast listening during routine activities—weekly episodes, playback speed effects, and yearly capacity under clear assumptions.',
  asideAriaLabel: 'Interactive Podcast Calculator – Kill Your Dead Time',
  tocItems: PODCAST_DEAD_TIME_TOC_ITEMS,
  GuideArticle: PodcastDeadTimeGuideArticle,
  faqs: PODCAST_DEAD_TIME_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

