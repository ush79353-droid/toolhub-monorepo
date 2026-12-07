import type { ToolPageDetail } from '@/tools/page-detail';
import { RingSizeGuideArticle } from './RingSizeGuideArticle';
import { RING_SIZE_FAQS, RING_SIZE_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert ring sizes between US, UK, EU, Japan, and more using inside diameter, circumference, or a known regional size.',
  asideAriaLabel: 'Interactive Ring Size Converter',
  tocItems: RING_SIZE_TOC_ITEMS,
  GuideArticle: RingSizeGuideArticle,
  faqs: RING_SIZE_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

