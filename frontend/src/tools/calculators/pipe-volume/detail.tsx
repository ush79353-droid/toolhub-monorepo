import type { ToolPageDetail } from '@/tools/page-detail';
import { PipeVolumeGuideArticle } from './PipeVolumeGuideArticle';
import { PIPE_VOLUME_FAQS, PIPE_VOLUME_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Calculate pipe inner volume in litres and liquid mass from diameter, length, and density.',
  asideAriaLabel: 'Interactive Pipe Volume Calculator',
  tocItems: PIPE_VOLUME_TOC,
  GuideArticle: PipeVolumeGuideArticle,
  faqs: PIPE_VOLUME_FAQS,
  countryRules: null,
};
