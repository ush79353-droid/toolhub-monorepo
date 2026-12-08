import type { ToolPageDetail } from '@/tools/page-detail';
import { TimecodeToFramesGuideArticle } from './TimecodeToFramesGuideArticle';
import { TF_FAQS, TF_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert HH:MM:SS:FF timecode into a total frame count at your project fps — with rational fractional rates, NDF by default, and optional drop-frame for 29.97/59.94.',
  asideAriaLabel: 'Interactive Timecode to Frames Calculator',
  tocItems: TF_TOC_ITEMS,
  GuideArticle: TimecodeToFramesGuideArticle,
  faqs: TF_FAQS,
  countryRules: null,
};
