import type { ToolPageDetail } from '@/tools/page-detail';
import { ThreadPitchGuideArticle } from './ThreadPitchGuideArticle';
import { THREAD_PITCH_FAQS, THREAD_PITCH_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Find thread pitch, TPI, length, or thread count from any two linked values.',
  asideAriaLabel: 'Interactive Thread Pitch Calculator',
  tocItems: THREAD_PITCH_TOC,
  GuideArticle: ThreadPitchGuideArticle,
  faqs: THREAD_PITCH_FAQS,
  countryRules: null,
};
