export const NAVY_PRT_TOC_ITEMS = [
  { id: 'how-to-use', label: 'How to use this Navy PRT calculator' },
  { id: 'faqs', label: 'FAQs' },
] as const;

export const NAVY_PRT_FAQS = [
  {
    question: 'What events are on the Navy PRT?',
    answer:
      'The PRT scores push-ups (2 minutes), a forearm plank hold, and one cardiorespiratory event — typically the 1.5-mile run. Commands may use alternate cardio (500-yard swim, 450-meter swim, or 2-km row) when approved.',
  },
  {
    question: 'How is the overall PRT score calculated?',
    answer:
      'Each event earns up to 100 points from age- and sex-specific tables. The three event scores add to a 300-point composite. PRIMS also maps performance categories from the composite average; this calculator shows both the total and category level from Guide 5 (JUN 2021).',
  },
  {
    question: 'Does altitude change PRT standards?',
    answer:
      'Yes. Guide 5 publishes separate tables for tests below 5,000 ft and at 5,000 ft or higher after acclimation. Choose the elevation that matches your official test site.',
  },
  {
    question: 'Is this calculator using the current Navy standard?',
    answer:
      'Tables are transcribed from Guide 5 (JUN 2021), matching the June 2021 PRT reference era. The Physical Readiness Program may issue newer Guide-5A editions; verify current tables with your command before official use.',
  },
] as const;