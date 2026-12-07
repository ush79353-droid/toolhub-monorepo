import type { ToolPageDetail } from '@/tools/page-detail';
import { MusicIntervalGuideArticle } from './MusicIntervalGuideArticle';
import { MI_FAQS, MI_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Identify spelling-aware intervals between two notes — quality, semitones, direction, and piano highlighting.',
  asideAriaLabel: 'Interactive Music Interval Calculator',
  tocItems: MI_TOC_ITEMS,
  GuideArticle: MusicIntervalGuideArticle,
  faqs: MI_FAQS,
  countryRules: null,
};
