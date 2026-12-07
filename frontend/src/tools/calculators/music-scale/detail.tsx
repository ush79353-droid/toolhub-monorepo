import type { ToolPageDetail } from '@/tools/page-detail';
import { MusicScaleGuideArticle } from './MusicScaleGuideArticle';
import { MS_FAQS, MS_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Build major, minor, modal, pentatonic, blues, and other scales from a root — with formulas, degrees, and piano highlighting.',
  asideAriaLabel: 'Interactive Music Scale Calculator',
  tocItems: MS_TOC_ITEMS,
  GuideArticle: MusicScaleGuideArticle,
  faqs: MS_FAQS,
  countryRules: null,
};
