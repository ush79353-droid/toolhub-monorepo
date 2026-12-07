import type { ToolPageDetail } from '@/tools/page-detail';
import { RebarGuideArticle } from './RebarGuideArticle';
import { REBAR_FAQS, REBAR_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate slab rebar grid, total length, stock pieces, and PKR cost. Educational estimate only.',
  asideAriaLabel: 'Interactive Rebar Calculator',
  tocItems: REBAR_TOC,
  GuideArticle: RebarGuideArticle,
  faqs: REBAR_FAQS,
  countryRules: null,
};
