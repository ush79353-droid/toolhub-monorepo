import type { ToolPageDetail } from '@/tools/page-detail';
import { GlycemicLoadGuideArticle } from './GlycemicLoadGuideArticle';
import { GL_FAQS, GL_TOC_ITEMS } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Compute glycemic load from GI and available carbohydrate grams (GL = GI × carbs ÷ 100). Educational — not medical advice.',
  asideAriaLabel: 'Interactive Glycemic Load Calculator',
  tocItems: GL_TOC_ITEMS,
  GuideArticle: GlycemicLoadGuideArticle,
  faqs: GL_FAQS,
  countryRules: null,
};
