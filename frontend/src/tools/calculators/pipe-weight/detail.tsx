import type { ToolPageDetail } from '@/tools/page-detail';
import { PipeWeightGuideArticle } from './PipeWeightGuideArticle';
import { PIPE_WEIGHT_FAQS, PIPE_WEIGHT_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate hollow-cylinder pipe volume, linear density, and weight.',
  asideAriaLabel: 'Interactive Pipe Weight Calculator',
  tocItems: PIPE_WEIGHT_TOC,
  GuideArticle: PipeWeightGuideArticle,
  faqs: PIPE_WEIGHT_FAQS,
  countryRules: null,
};
