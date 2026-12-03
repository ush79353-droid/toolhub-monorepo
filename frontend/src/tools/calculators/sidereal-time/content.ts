import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is sidereal time?' },
  { id: 'why-important', label: 'Why is sidereal time important?' },
  { id: 'how-calculate', label: 'How to calculate sidereal time?' },
  {
    id: 'mean-apparent',
    label: 'How to calculate sidereal time: mean and apparent',
  },
  {
    id: 'local-sidereal',
    label: 'Where are your minutes? How to calculate local sidereal time?',
  },
  { id: 'how-to-use', label: 'How to use our sidereal time calculator' },
  { id: 'sidereal-faq', label: 'FAQs' },
];

export const ST_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate the local sidereal time?',
    answer:
      'Compute Greenwich Mean Sidereal Time from the Julian Date, then add longitude/15 hours (east positive): LMST = GMST + λ/15. Normalize to 0–24 hours.',
  },
  {
    question: 'What is the difference between GMST and GAST?',
    answer:
      'GMST is mean sidereal time. GAST (apparent) adds the equation of the equinoxes from nutation so it tracks the true equinox. This calculator approximates that correction with a Meeus-style nutation term.',
  },
  {
    question: 'Why does sidereal time change faster than solar time?',
    answer:
      'Earth must rotate slightly more than 360° relative to the stars to bring the Sun back to the meridian because Earth also orbits the Sun. A mean sidereal day is ~3m56s shorter than a mean solar day.',
  },
  {
    question: 'How long is a sidereal day?',
    answer:
      'A mean sidereal day is approximately 23 hours, 56 minutes, and 4.09 seconds (86164.0905 s).',
  },
  {
    question: 'What is the relationship between sidereal time and right ascension?',
    answer:
      'Hour angle HA = LST − RA (in hours), then normalize to 0–24. When HA = 0, the object is on the local meridian.',
  },
  {
    question: 'What is the difference between solar time and sidereal time?',
    answer:
      'Solar time is referenced to the Sun; sidereal time is referenced to the distant stars / equinox. Clocks and civil time follow solar days; telescopes often need sidereal time.',
  },
  {
    question: 'Is sidereal time the same everywhere on Earth?',
    answer:
      'GMST/GAST are defined at Greenwich. Local sidereal time depends on geographic longitude—observers at different longitudes see different LST at the same UT.',
  },
  {
    question: 'Do you use UT1 or UTC?',
    answer:
      'Inputs are converted with your UTC offset, then treated as UT1 for the GMST polynomial (ΔUT1 is not applied). That is standard for educational calculators.',
  },
  {
    question: 'Why is latitude optional?',
    answer:
      'GMST, GAST, and LMST do not require latitude. Latitude is shown for context and future altitude/azimuth tools; it does not change the sidereal-time value here.',
  },
  {
    question: 'J2000.0 check?',
    answer:
      'At JD 2451545.0 (2000-01-01 12:00 TT≈UT for this demo), GMST ≈ 18.697374558 hours using the IAU polynomial.',
  },
  {
    question: 'East vs west longitude?',
    answer:
      'East is positive, west is negative. +15° adds one hour to LMST; −15° subtracts one hour.',
  },
  {
    question: 'Leap seconds?',
    answer:
      'Not modeled. Civil UTC leap seconds are ignored in this educational UT1 approximation.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Moon Phase Calculator, Reverse Time Calculator, Day Counter, and other time tools when available.',
  },
  {
    question: 'Share Result?',
    answer:
      'Mode, primary sidereal time, JD, GMST/GAST/LMST lines, optional hour angle, and the page URL.',
  },
  {
    question: 'Reload vs Clear?',
    answer:
      'Reload restores today’s date at 12:00, UTC+0, longitude/latitude 0, LMST mode. Clear empties date/time/coordinates.',
  },
  {
    question: 'Invalid longitude?',
    answer: 'Must be finite and within −180° to +180°.',
  },
  {
    question: 'Invalid latitude?',
    answer: 'If provided, must be within −90° to +90°.',
  },
  {
    question: 'Fractional UTC offsets?',
    answer: 'Yes—e.g. +5.5 for India Standard Time.',
  },
  {
    question: 'Apparent mode accuracy?',
    answer:
      'GAST uses a short-series nutation approximation. It demonstrates mean vs apparent; it is not IAU 2000B.',
  },
  {
    question: 'Solar↔sidereal duration ratio?',
    answer:
      'A fixed day-length ratio (86400 / 86164.0905) is educational only and does not replace date-dependent GMST.',
  },
  {
    question: 'Midnight and day boundaries?',
    answer:
      'Offsets that cross midnight are stepped into the correct UTC civil day before Julian Date is formed.',
  },
  {
    question: 'Precision of display?',
    answer:
      'Primary time shows HH:MM:SS.s; Julian Date shows six decimal places internally sufficient for educational use.',
  },
  {
    question: 'NaN / Infinity?',
    answer: 'Invalid inputs produce field errors instead of non-finite results.',
  },
  {
    question: 'Keyboard accessibility?',
    answer:
      'Mode radios and numeric/date/time fields are labeled; results update in an aria-live region.',
  },
  {
    question: 'Educational disclaimer?',
    answer:
      'For learning and planning curiosity—not navigation or legal timekeeping.',
  },
  {
    question: 'Precession vs nutation?',
    answer:
      'Mean sidereal time follows the mean equinox (precession model in the GMST polynomial). Apparent adds nutation via the equation of the equinoxes.',
  },
  {
    question: 'Right ascension units?',
    answer: 'Enter RA in hours (0 ≤ RA < 24), not degrees.',
  },
  {
    question: 'Does Greenwich mode ignore longitude?',
    answer:
      'Primary GMST/GAST ignore longitude, but LMST is still listed in the details using your entered λ.',
  },
  {
    question: 'Browser timezone?',
    answer:
      'The explicit UTC offset is applied; the browser’s local zone is not silently mixed into the Julian Date.',
  },
  {
    question: 'Embed support?',
    answer:
      'When embed is enabled on the catalog row, the same calculator can load in an iframe.',
  },
  {
    question: 'Telescope pointing?',
    answer:
      'Use professional ephemerides and mount software for pointing. This tool teaches the definitions and workflow.',
  },
  {
    question: 'Year range?',
    answer: 'Dates from 1600 through 2499 are accepted for validation.',
  },
];
