import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'why-phases', label: 'Why do we have Moon phases?' },
  { id: 'how-to-use', label: 'How to use our Moon phase calculator?' },
  { id: 'how-to-calculate', label: 'How to calculate the Moon phase?' },
  { id: 'sample', label: 'Sample Moon phase calculation' },
  { id: 'eight-phases', label: 'Understanding the eight Moon phases' },
  { id: 'moon-faq', label: 'FAQs' },
];

export const MP_FAQS: readonly FAQItem[] = [
  {
    question: 'What are the different Moon phases?',
    answer:
      'There are eight principal named phases: New Moon, Waxing Crescent, First Quarter, Waxing Gibbous, Full Moon, Waning Gibbous, Last Quarter, and Waning Crescent. The illuminated fraction changes continuously between these labels.',
  },
  {
    question: 'What causes the Moon phases?',
    answer:
      'The Sun always lights roughly half of the Moon. As the Moon orbits Earth, we see different portions of that lit hemisphere—so the shape appears to change even though the Moon itself is not changing size.',
  },
  {
    question: 'How long does a Moon cycle take?',
    answer:
      'The synodic month—the average time from New Moon to New Moon—is about 29.53059 days. Actual intervals vary slightly because lunar and solar orbits are not perfectly circular.',
  },
  {
    question: 'What phase is the Moon in today?',
    answer:
      'Leave the date on today (the default) or pick today’s date. The result updates automatically. We do not hardcode a “today” phase in the article because it changes every day.',
  },
  {
    question: 'What phase of the Moon is a solar eclipse?',
    answer:
      'Solar eclipses occur near New Moon, when the Moon passes between Earth and the Sun. Not every New Moon produces an eclipse—orbital tilt usually keeps the Moon’s shadow off Earth.',
  },
  {
    question: 'What phase of the Moon is a lunar eclipse?',
    answer:
      'Lunar eclipses occur near Full Moon, when Earth lies between the Sun and Moon and Earth’s shadow can fall on the lunar disk.',
  },
  {
    question: 'What is the difference between waxing and waning?',
    answer:
      'Waxing means the visible illuminated portion is increasing night to night (after New toward Full). Waning means it is decreasing (after Full toward New).',
  },
  {
    question: 'How much of the Moon is illuminated?',
    answer:
      'Illumination here is the fraction of the lunar disk that appears lit from Earth (0% near New, ~100% near Full). It changes smoothly through the cycle; phase names are convenient labels along that continuum.',
  },
  {
    question: 'Can I calculate Moon phases for future dates?',
    answer:
      'Yes—dates from 1600 through 2499 are accepted. Results use a mean synodic (Meeus-style) approximation suitable for education, not a high-precision ephemeris for navigation or eclipse timing.',
  },
  {
    question: 'Does “New Moon” / “Full Moon” radio change today’s phase?',
    answer:
      'No. Those options only choose which upcoming phase event date to highlight. The phase name and illumination always describe the selected calendar date.',
  },
  {
    question: 'What does Display more information show?',
    answer:
      'Phase angle, previous and next New Moons, and previous and next Full Moons (UTC calendar days derived from mean lunation timing).',
  },
  {
    question: 'Are times exact to the minute?',
    answer:
      'No. We convert mean Julian dates to calendar days for display. True instantaneous New/Full can differ by hours from the mean model.',
  },
  {
    question: 'Is the Moon visualization scientific?',
    answer:
      'It is a geometric disk approximation (northern-hemisphere lighting convention). It is not a rendered lunar topography or limb-darkening model.',
  },
  {
    question: 'Timezone handling?',
    answer:
      'Inputs are treated as UTC calendar dates (YYYY-MM-DD at 00:00 UTC for Julian Day). That avoids shifting the civil date when converting timezones.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Date Calculator, Day Counter, Year tools, Leap Year Calculator, Lunar Age Calculator, and time-duration tools when available in the catalog.',
  },
  {
    question: 'Does Reload reset to today?',
    answer:
      'Yes—Reload restores today’s date, default Full Moon event focus, and clears the “more information” checkbox.',
  },
  {
    question: 'Does Clear keep me on the page?',
    answer:
      'Yes—Clear empties the date and resets options without navigating away.',
  },
  {
    question: 'Share Result contents?',
    answer:
      'Date, phase name, illumination, age, focused or expanded New/Full dates, model note, and the page URL.',
  },
  {
    question: 'Why not use an astronomy API?',
    answer:
      'The calculator stays fully client-side and deterministic with a documented mean-lunation model—no live ephemeris dependency.',
  },
  {
    question: 'First Quarter vs Last Quarter?',
    answer:
      'First Quarter is roughly half-lit and waxing; Last (Third) Quarter is roughly half-lit and waning.',
  },
  {
    question: 'Can the Moon be “upside down”?',
    answer:
      'Hemisphere and latitude change which side appears lit. This tool uses a simple northern-hemisphere diagram.',
  },
  {
    question: 'Distance from Earth?',
    answer:
      'Not shown—perigee/apogee need a fuller lunar theory than this mean-phase model provides.',
  },
  {
    question: 'Blue Moon?',
    answer:
      'A seasonal or calendar “Blue Moon” is a naming convention about which Full Moon falls in a month/season—not a different physical phase. Use Full Moon event dates to explore occurrences.',
  },
  {
    question: 'Supermoon?',
    answer:
      'A Full Moon near perigee. We do not classify supermoons here because distance is out of scope.',
  },
  {
    question: 'Invalid date message?',
    answer:
      'Incomplete or impossible dates show: “Please select a valid date to calculate the Moon phase.”',
  },
  {
    question: 'Keyboard accessibility?',
    answer:
      'Date, checkbox, and radios are native controls with labels; results update in an aria-live region.',
  },
  {
    question: 'Educational disclaimer?',
    answer:
      'For learning and planning curiosity only—not navigation, religious calendars requiring local sighting, or scientific ephemerides.',
  },
  {
    question: 'Synodic vs sidereal month?',
    answer:
      'Sidereal (~27.3 days) is one orbit relative to stars. Phases use the synodic month because they depend on the Sun–Earth–Moon angle.',
  },
  {
    question: 'Inclusive New Moon on the selected day?',
    answer:
      '“Next” events are strictly after the selected day’s 00:00 UTC Julian Day. A mean New Moon later the same civil day still counts as next when its JD is greater.',
  },
  {
    question: 'Is 29.53 days exact?',
    answer:
      'It is a long-term average. Individual cycles vary; the mean Meeus formula already includes small secular terms in T.',
  },
  {
    question: 'Why illumination ≠ phase name alone?',
    answer:
      'Names are angle bins; illumination is continuous. Near boundaries, a day can sit close to two labels—check illumination and age.',
  },
  {
    question: 'Embed / share?',
    answer:
      'When embed is enabled for the tool, the same calculator can load in an iframe; Share uses the Web Share API or clipboard fallback.',
  },
];
