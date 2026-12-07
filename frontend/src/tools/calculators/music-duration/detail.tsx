import type { ToolPageDetail } from '@/tools/page-detail';
import { MusicDurationGuideArticle } from './MusicDurationGuideArticle';
import { MD_FAQS, MD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate piece length from tempo, time signature, beat unit, and measure count — including compound meters.',
  asideAriaLabel: 'Interactive Music Duration Calculator',
  tocItems: MD_TOC_ITEMS,
  GuideArticle: MusicDurationGuideArticle,
  faqs: MD_FAQS,
  countryRules: null,
};
