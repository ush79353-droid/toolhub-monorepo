/**
 * Typical effective doses (mSv) for calculator dropdowns — sourced from the
 * xrayrisk.com catalog as embedded in Omni Calculator’s Medical Radiation tool
 * (Dec 2026 page snapshot). Population averages; technique and patient size vary.
 *
 * See also Mettler FA et al., Radiology 2008;248:254-263 for catalog lineage.
 */

export const ANNUAL_US_AVERAGE_MSV = 6.2;
export const NATURAL_BACKGROUND_MSV = 3.1;

export const DOSE_SOURCE_NOTE =
  'Typical effective doses from the xrayrisk.com catalog (cited by Omni Medical Radiation Calculator). Averages only — not individual exposure or risk.';

export const PROCEDURE_CATEGORIES = [
  { id: 'xray', label: 'X-ray' },
  { id: 'ct', label: 'CT scan' },
  { id: 'fluoroscopy', label: 'Fluoroscopy' },
  { id: 'nuclear', label: 'Nuclear medicine' },
  { id: 'interventional', label: 'Interventional' },
] as const;

export type ProcedureCategory = (typeof PROCEDURE_CATEGORIES)[number]['id'];

export interface ExamOption {
  id: string;
  label: string;
  /** mSv per exam; null only for Custom. */
  effectiveDoseMSv: number | null;
}

export const EXAMS_BY_PROCEDURE: Record<ProcedureCategory, ExamOption[]> = {
  xray: [
    { id: 'chest-xray-2-views', label: 'Chest x-ray (2 views)', effectiveDoseMSv: 0.1 },
    { id: 'abdomen-xrays', label: 'Abdomen x-rays', effectiveDoseMSv: 0.7 },
    { id: 'pelvis-xrays', label: 'Pelvis x-rays', effectiveDoseMSv: 0.6 },
    { id: 'hip-xrays-unilateral', label: 'Hip x-rays (unilateral)', effectiveDoseMSv: 0.7 },
    { id: 'neck-xrays', label: 'Neck x-rays', effectiveDoseMSv: 0.2 },
    { id: 'upper-back-xrays', label: 'Upper Back x-rays', effectiveDoseMSv: 1 },
    { id: 'lower-back-xrays', label: 'Lower Back x-rays', effectiveDoseMSv: 1.5 },
    {
      id: 'extremity-xrays',
      label: 'Extremity x-rays (Hands, Feet, etc)',
      effectiveDoseMSv: 0.001,
    },
    { id: 'mammogram-unilateral', label: 'Mammogram (unilateral)', effectiveDoseMSv: 0.4 },
    { id: 'dental-panoramic', label: 'Dental x-ray (panoramic)', effectiveDoseMSv: 0.01 },
    {
      id: 'dental-bitewings',
      label: 'Dental x-ray (4 intraoral bitewings)',
      effectiveDoseMSv: 0.005,
    },
    { id: 'skull-xrays', label: 'Skull x-rays', effectiveDoseMSv: 0.1 },
    { id: 'dexa-bone-density', label: 'DEXA Scan (Bone Density)', effectiveDoseMSv: 0.001 },
    { id: 'custom', label: 'Custom', effectiveDoseMSv: null },
  ],
  ct: [
    { id: 'brain-ct-standard', label: 'Brain CT (Standard)', effectiveDoseMSv: 2 },
    { id: 'brain-neck-cta-ctp', label: 'Brain and Neck CTA/CTP', effectiveDoseMSv: 16.4 },
    { id: 'neck-ct', label: 'Neck CT', effectiveDoseMSv: 6 },
    { id: 'thoracic-spine-ct', label: 'Thoracic Spine CT', effectiveDoseMSv: 10 },
    { id: 'lumbar-spine-ct', label: 'Lumbar Spine CT', effectiveDoseMSv: 5.6 },
    {
      id: 'chest-ct-ldct',
      label: 'Chest CT (Low Dose Screening)',
      effectiveDoseMSv: 2,
    },
    { id: 'chest-ct-pe', label: 'Chest CT (PE Study)', effectiveDoseMSv: 15 },
    { id: 'chest-ct-standard', label: 'Chest CT (Standard)', effectiveDoseMSv: 7 },
    { id: 'cardiac-cta', label: 'Cardiac CT (Coronary CTA)', effectiveDoseMSv: 16 },
    {
      id: 'cardiac-calcium-scoring',
      label: 'Cardiac CT (Calcium Scoring)',
      effectiveDoseMSv: 3,
    },
    { id: 'abdomen-ct', label: 'Abdomen CT', effectiveDoseMSv: 8 },
    {
      id: 'abdomen-ct-liver',
      label: 'Abdomen CT (Dedicated Liver)',
      effectiveDoseMSv: 15,
    },
    { id: 'abdomen-pelvis-ct', label: 'Abdomen and Pelvis CT', effectiveDoseMSv: 14 },
    {
      id: 'chest-abdomen-pelvis-ct',
      label: 'Chest, Abdomen and Pelvis CT',
      effectiveDoseMSv: 21,
    },
    { id: 'pelvis-ct', label: 'Pelvis CT', effectiveDoseMSv: 6 },
    { id: 'sinus-ct', label: 'Sinus CT', effectiveDoseMSv: 0.7 },
    { id: 'virtual-colonoscopy-ct', label: 'Virtual Colonoscopy CT', effectiveDoseMSv: 10 },
    { id: 'dental-ct', label: 'Dental CT', effectiveDoseMSv: 0.2 },
    { id: 'custom', label: 'Custom', effectiveDoseMSv: null },
  ],
  fluoroscopy: [
    { id: 'upper-gi-barium', label: 'Upper GI (Barium Swallow)', effectiveDoseMSv: 6 },
    {
      id: 'small-bowel-follow-through',
      label: 'Small Bowel Follow-through',
      effectiveDoseMSv: 5,
    },
    { id: 'barium-enema', label: 'Barium Enema', effectiveDoseMSv: 8 },
    { id: 'iv-pyelogram', label: 'IV Pyelogram', effectiveDoseMSv: 3 },
    { id: 'hysterosalpingogram', label: 'Hysterosalpingogram', effectiveDoseMSv: 2 },
    { id: 'custom', label: 'Custom', effectiveDoseMSv: null },
  ],
  nuclear: [
    {
      id: 'lung-vq-scan',
      label: 'Lung Scan (Ventilation Perfusion - VQ)',
      effectiveDoseMSv: 2.2,
    },
    {
      id: 'cardiac-stress-tc',
      label: 'Cardiac Stress Test (Technetium)',
      effectiveDoseMSv: 9.4,
    },
    {
      id: 'cardiac-stress-thallium',
      label: 'Cardiac Stress Test (Thallium)',
      effectiveDoseMSv: 40.7,
    },
    { id: 'liver-hida', label: 'Liver Scan (HIDA)', effectiveDoseMSv: 3.1 },
    { id: 'renal-scan', label: 'Renal Scan', effectiveDoseMSv: 2.6 },
    { id: 'pet-ct-whole-body', label: 'Whole Body PET/CT', effectiveDoseMSv: 14.1 },
    { id: 'bone-scan', label: 'Bone Scan', effectiveDoseMSv: 6.3 },
    { id: 'tagged-wbc', label: 'Tagged WBC Study', effectiveDoseMSv: 6.7 },
    { id: 'gastric-emptying', label: 'Gastric Emptying Study', effectiveDoseMSv: 0.4 },
    { id: 'gi-bleeding', label: 'GI Bleeding Study', effectiveDoseMSv: 7.8 },
    { id: 'thyroid-scan', label: 'Thyroid Scan', effectiveDoseMSv: 4.8 },
    { id: 'parathyroid-scan', label: 'Parathyroid Scan', effectiveDoseMSv: 6.7 },
    { id: 'brain-scan', label: 'Brain Scan', effectiveDoseMSv: 6.9 },
    { id: 'rvg', label: 'Radionuclide Ventriculogram (RVG)', effectiveDoseMSv: 7.8 },
    { id: 'urea-breath', label: 'Urea Breath Test', effectiveDoseMSv: 0.003 },
    { id: 'gallium-scan', label: 'Gallium Scan', effectiveDoseMSv: 15 },
    { id: 'custom', label: 'Custom', effectiveDoseMSv: null },
  ],
  interventional: [
    {
      id: 'coronary-angio-diagnostic',
      label: 'Coronary Angiogram (diagnostic)',
      effectiveDoseMSv: 7,
    },
    {
      id: 'coronary-angio-stent',
      label: 'Coronary Angiogram (stent, ablation)',
      effectiveDoseMSv: 15,
    },
    { id: 'pulmonary-angiogram', label: 'Pulmonary Angiogram', effectiveDoseMSv: 5 },
    { id: 'abdominal-angiogram', label: 'Abdominal Angiogram', effectiveDoseMSv: 12 },
    {
      id: 'head-neck-angiogram',
      label: 'Head and Neck Angiogram',
      effectiveDoseMSv: 5,
    },
    { id: 'tips', label: 'TIPS', effectiveDoseMSv: 70 },
    {
      id: 'pelvic-vein-embolization',
      label: 'Pelvic Vein Embolization',
      effectiveDoseMSv: 60,
    },
    { id: 'ercp', label: 'ERCP', effectiveDoseMSv: 4 },
    { id: 'endomyocardial-biopsy', label: 'Endomyocardial Biopsy', effectiveDoseMSv: 16 },
    { id: 'custom', label: 'Custom', effectiveDoseMSv: null },
  ],
};

export const DEFAULT_PROCEDURE: ProcedureCategory = 'xray';
export const DEFAULT_EXAM_ID = 'chest-xray-2-views';

export function getExamOption(
  procedure: ProcedureCategory,
  examId: string,
): ExamOption | undefined {
  return EXAMS_BY_PROCEDURE[procedure].find((e) => e.id === examId);
}

export function isCustomExam(examId: string): boolean {
  return examId === 'custom';
}

/** Teaching reference table (Omni article / xrayrisk lineage). */
export const REFERENCE_DOSE_ROWS = [
  {
    region: 'Abdominal region',
    procedure: 'CT – abdomen and pelvis',
    doseMSv: 10,
    backgroundEquivalent: '3 years',
  },
  {
    region: '',
    procedure: 'CT – abdomen and pelvis, repeated with and without contrast',
    doseMSv: 20,
    backgroundEquivalent: '7 years',
  },
  { region: '', procedure: 'CT – colonography', doseMSv: 6, backgroundEquivalent: '2 years' },
  { region: '', procedure: 'Intravenous pyelogram (IVP)', doseMSv: 3, backgroundEquivalent: '1 year' },
  {
    region: '',
    procedure: 'Barium enema (Lower GI X-ray)',
    doseMSv: 8,
    backgroundEquivalent: '3 years',
  },
  {
    region: '',
    procedure: 'Upper GI study with barium',
    doseMSv: 6,
    backgroundEquivalent: '2 years',
  },
  { region: 'Bone', procedure: 'Spine X-ray', doseMSv: 1.5, backgroundEquivalent: '6 months' },
  {
    region: '',
    procedure: 'Extremity (hand, foot, etc.) X-ray',
    doseMSv: 0.001,
    backgroundEquivalent: '3 hours',
  },
  {
    region: '',
    procedure: 'Bone densitometry (DEXA)',
    doseMSv: 0.001,
    backgroundEquivalent: '3 hours',
  },
  {
    region: 'Central nervous system',
    procedure: 'CT – Head',
    doseMSv: 2,
    backgroundEquivalent: '8 months',
  },
  {
    region: '',
    procedure: 'CT – head, repeated with and without contrast',
    doseMSv: 4,
    backgroundEquivalent: '16 months',
  },
  { region: '', procedure: 'CT – spine', doseMSv: 6, backgroundEquivalent: '2 years' },
  { region: 'Chest', procedure: 'CT – chest', doseMSv: 7, backgroundEquivalent: '2 years' },
  {
    region: '',
    procedure: 'CT – lung cancer screening',
    doseMSv: 1.5,
    backgroundEquivalent: '6 months',
  },
  { region: '', procedure: 'Chest X-ray', doseMSv: 0.1, backgroundEquivalent: '10 days' },
  { region: '', procedure: 'Mammography', doseMSv: 0.4, backgroundEquivalent: '7 weeks' },
  { region: 'Dental', procedure: 'Dental X-ray', doseMSv: 0.005, backgroundEquivalent: '1 day' },
  {
    region: 'Heart',
    procedure: 'Coronary CT Angiography (CTA)',
    doseMSv: 12,
    backgroundEquivalent: '4 years',
  },
  {
    region: '',
    procedure: 'Cardiac CT for calcium scoring',
    doseMSv: 3,
    backgroundEquivalent: '1 year',
  },
] as const;