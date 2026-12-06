import type { ToolPageDetail } from '@/tools/page-detail';
import { AcRoomSizeGuideArticle } from './AcRoomSizeGuideArticle';
import { AC_ROOM_SIZE_FAQS, AC_ROOM_SIZE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Estimate room air conditioner size in watts and BTU/h from ENERGY STAR square-footage guidance. Educational only — not Manual J.',
  asideAriaLabel: 'Interactive Air Conditioner Room Size Calculator',
  tocItems: AC_ROOM_SIZE_TOC,
  GuideArticle: AcRoomSizeGuideArticle,
  faqs: AC_ROOM_SIZE_FAQS,
  countryRules: null,
};
