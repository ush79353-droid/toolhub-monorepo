import type { ToolPageDetail } from '@/tools/page-detail';
import { LordOfTheRingsGuideArticle } from './LordOfTheRingsGuideArticle';
import {
  LORD_OF_THE_RINGS_FAQS,
  LORD_OF_THE_RINGS_TOC_ITEMS,
} from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate reading hours, movie marathon time, and completion dates for your Middle-earth adventure—with editable page counts and runtimes.',
  asideAriaLabel: 'Interactive The Lord of the Rings Calculator',
  tocItems: LORD_OF_THE_RINGS_TOC_ITEMS,
  GuideArticle: LordOfTheRingsGuideArticle,
  faqs: LORD_OF_THE_RINGS_FAQS,
  faqsOwnedByGuide: true,
  countryRules: null,
};

