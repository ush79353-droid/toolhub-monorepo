import type { ToolPageDetail } from '@/tools/page-detail';
import { AfptGuideArticle } from './AfptGuideArticle';
import { AFPT_FAQS, AFPT_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Score the legacy Air Force Fitness Assessment (abdominal circumference + muscular + 1.5-mile run). Educational only — not current PFRA standards.',
  asideAriaLabel: 'Interactive Air Force PT Calculator',
  tocItems: [...AFPT_TOC_ITEMS],
  GuideArticle: AfptGuideArticle,
  faqs: [...AFPT_FAQS],
  countryRules: null,
};
