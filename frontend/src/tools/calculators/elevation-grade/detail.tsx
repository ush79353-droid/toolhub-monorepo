import type { ToolPageDetail } from '@/tools/page-detail';
import { ElevationGradeGuideArticle } from './ElevationGradeGuideArticle';
import { ELEVATION_GRADE_FAQS, ELEVATION_GRADE_TOC } from './content';

export const toolPageDetail: ToolPageDetail = {
  subtitleLead:
    'Convert rise and run into grade, percent, elevation angle, and 1-in-N ratio.',
  asideAriaLabel: 'Interactive Elevation Grade Calculator',
  tocItems: ELEVATION_GRADE_TOC,
  GuideArticle: ElevationGradeGuideArticle,
  faqs: ELEVATION_GRADE_FAQS,
  countryRules: null,
};
