import type { ToolPageDetail } from '@/tools/page-detail';
import { FramesToTimecodeGuideArticle } from './FramesToTimecodeGuideArticle';
import { TC_FAQS, TC_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert frame counts to HH:MM:SS:FF timecode (and back) with integer or rational fps, including drop-frame for 29.97 and 59.94.',
  asideAriaLabel: 'Interactive Frames to Timecode Calculator',
  tocItems: TC_TOC_ITEMS,
  GuideArticle: FramesToTimecodeGuideArticle,
  faqs: TC_FAQS,
  countryRules: null,
};
