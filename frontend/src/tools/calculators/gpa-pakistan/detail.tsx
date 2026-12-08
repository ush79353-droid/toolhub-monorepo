import type { ToolPageDetail } from '@/tools/page-detail';
import { GpaPakistanGuideArticle } from './GpaPakistanGuideArticle';
import { GPA_PAKISTAN_FAQS, GPA_PAKISTAN_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate Pakistani university semester GPA and CGPA on illustrative 4.0 / 5.0 or custom maps — confirm your institution’s official scale.',
  asideAriaLabel: 'Interactive GPA Calculator Pakistan',
  tocItems: GPA_PAKISTAN_TOC_ITEMS,
  GuideArticle: GpaPakistanGuideArticle,
  faqs: GPA_PAKISTAN_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};
