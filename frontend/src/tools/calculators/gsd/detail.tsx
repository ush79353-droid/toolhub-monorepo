import type { ToolPageDetail } from '@/tools/page-detail';
import { GsdGuideArticle } from './GsdGuideArticle';
import { GSD_FAQS, GSD_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate ground sample distance from flight altitude, focal length, image width, and sensor width—plus ground coverage width.',
  asideAriaLabel: 'Interactive GSD Calculator',
  tocItems: GSD_TOC_ITEMS,
  GuideArticle: GsdGuideArticle,
  faqs: GSD_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

