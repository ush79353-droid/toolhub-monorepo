import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WPM_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent sm:text-2xl';
const p = 'mt-3 text-[15px] leading-7 text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1 pl-5 text-[15px] leading-7 text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 p-3 text-sm text-accent';

export function WordsPerMinuteGuideArticle() {
  return (
    <article className="max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Words per Minute Calculator?
      </h2>
      <p className={p}>
        A words per minute (WPM) calculator estimates how long a script takes to
        speak or a document takes to read, measures pace from word count and
        elapsed time, or projects how many words fit a time slot at a chosen
        speed.
      </p>

      <h2 id="what-wpm" className={h2}>
        What Does WPM Mean?
      </h2>
      <p className={p}>
        WPM means words per minute—the average number of words processed in one
        minute. Speaking WPM and reading WPM are different skills and usually
        different numbers.
      </p>

      <h2 id="how-calc" className={h2}>
        How to Calculate Words per Minute
      </h2>
      <p className={p}>
        Divide the number of words by the number of minutes, or multiply words by
        60 and divide by seconds.
      </p>

      <h2 id="formula" className={h2}>
        Words per Minute Formula
      </h2>
      <pre className={pre}>{`Duration (min) = Words ÷ WPM
Duration (sec) = (Words ÷ WPM) × 60
WPM = Words ÷ Minutes
Words ≈ WPM × Minutes`}</pre>

      <h2 id="speaking-speed" className={h2}>
        How to Calculate Speaking Speed
      </h2>
      <p className={p}>
        Time a passage you speak aloud, count the words, then apply WPM = words ÷
        minutes. Or pick a preset (100 / 130 / 160) and estimate duration from
        script length.
      </p>

      <h2 id="reading-speed" className={h2}>
        How to Calculate Reading Speed
      </h2>
      <p className={p}>
        Use the same formulas with a reading WPM. This tool’s presets are Slow
        170, Average 200, and Fast 230 WPM for silent reading estimates.
      </p>

      <h2 id="avg-speak" className={h2}>
        What Is an Average Speaking Speed?
      </h2>
      <p className={p}>
        Omega’s Average speaking preset is 130 WPM. Real presentations often land
        nearby when pauses and emphasis are included.
      </p>

      <h2 id="avg-read" className={h2}>
        What Is an Average Reading Speed?
      </h2>
      <p className={p}>
        The Average reading preset is 200 WPM. Skimming, dense academic prose, and
        non-native language text can move that number substantially.
      </p>

      <h2 id="speak-tiers" className={h2}>
        Slow vs. Average vs. Fast Speaking
      </h2>
      <ul className={ul}>
        <li>Slow — 100 WPM: careful, instructional tone.</li>
        <li>Average — 130 WPM: common presentation middle.</li>
        <li>Fast — 160 WPM: brisk delivery; watch clarity.</li>
      </ul>

      <h2 id="read-tiers" className={h2}>
        Slow vs. Average vs. Fast Reading
      </h2>
      <ul className={ul}>
        <li>Slow — 170 WPM</li>
        <li>Average — 200 WPM</li>
        <li>Fast — 230 WPM</li>
      </ul>

      <h2 id="read-500" className={h2}>
        How Long Does It Take to Read 500 Words?
      </h2>
      <p className={p}>At 200 WPM: 2 minutes 30 seconds.</p>

      <h2 id="read-1000" className={h2}>
        How Long Does It Take to Read 1,000 Words?
      </h2>
      <p className={p}>At 200 WPM: 5 minutes even.</p>

      <h2 id="read-2000" className={h2}>
        How Long Does It Take to Read 2,000 Words?
      </h2>
      <p className={p}>At 200 WPM: 10 minutes.</p>

      <h2 id="speak-500" className={h2}>
        How Long Does It Take to Speak 500 Words?
      </h2>
      <p className={p}>At 130 WPM ≈ 3 minutes 51 seconds.</p>

      <h2 id="speak-1000" className={h2}>
        How Long Does It Take to Speak 1,000 Words?
      </h2>
      <p className={p}>At 130 WPM ≈ 7 minutes 42 seconds.</p>

      <h2 id="words-5" className={h2}>
        How Many Words Are in a 5-Minute Speech?
      </h2>
      <p className={p}>At 130 WPM: about 650 words.</p>

      <h2 id="words-10" className={h2}>
        How Many Words Are in a 10-Minute Speech?
      </h2>
      <p className={p}>At 130 WPM: about 1,300 words; at 140 WPM: 1,400 words.</p>

      <h2 id="words-15" className={h2}>
        How Many Words Are in a 15-Minute Speech?
      </h2>
      <p className={p}>At 130 WPM: about 1,950 words.</p>

      <h2 id="words-20" className={h2}>
        How Many Words Are in a 20-Minute Speech?
      </h2>
      <p className={p}>At 130 WPM: about 2,600 words.</p>

      <h2 id="words-30" className={h2}>
        How Many Words Are in a 30-Minute Speech?
      </h2>
      <p className={p}>At 130 WPM: about 3,900 words.</p>

      <h2 id="presentation" className={h2}>
        How to Estimate Presentation Duration
      </h2>
      <p className={p}>
        Count (or paste) your script, choose a speaking WPM, read the speaking
        time, then add pause/intro buffers in the advanced speech panel.
      </p>

      <h2 id="public" className={h2}>
        How to Estimate Public Speaking Time
      </h2>
      <p className={p}>
        Prefer a slightly slower WPM than your private rehearsal pace, and leave
        margin for applause, questions, or slides.
      </p>

      <h2 id="reading-time" className={h2}>
        How to Calculate Reading Time
      </h2>
      <p className={p}>
        Enter the document word count and a reading speed. Articles, essays,
        reports, and books all use the same formula—only the WPM changes.
      </p>

      <h2 id="improve-read" className={h2}>
        How to Improve Reading Speed
      </h2>
      <p className={p}>
        Practice regularly on suitable material, expand vocabulary, and check
        comprehension. Faster WPM without understanding is not useful progress.
      </p>

      <h2 id="improve-speak" className={h2}>
        How to Improve Speaking Pace
      </h2>
      <p className={p}>
        Record yourself, trim filler words, mark breath points, and edit the
        script to the slot instead of rushing.
      </p>

      <h2 id="vs" className={h2}>
        Reading vs. Speaking Speed
      </h2>
      <p className={p}>
        Silent reading is typically faster than speaking the same text. For 1,000
        words, Average reading (200 WPM) is 5 minutes while Average speaking (130
        WPM) is about 7 minutes 42 seconds.
      </p>

      <h2 id="factors-read" className={h2}>
        Factors Affecting Reading Speed
      </h2>
      <ul className={ul}>
        <li>Language proficiency and vocabulary</li>
        <li>Topic familiarity and text density</li>
        <li>Purpose (skim vs deep study)</li>
        <li>Typography, fatigue, and distractions</li>
      </ul>

      <h2 id="factors-speak" className={h2}>
        Factors Affecting Speaking Speed
      </h2>
      <ul className={ul}>
        <li>Audience and formality</li>
        <li>Accent, clarity goals, and nerves</li>
        <li>Technical vocabulary and quotes</li>
        <li>Slides, demos, and intentional pauses</li>
      </ul>

      <h2 id="examples" className={h2}>
        WPM Examples
      </h2>
      <pre className={pre}>{`650 words ÷ 130 WPM = 5.00 min speaking
1,000 words ÷ 200 WPM = 5.00 min reading
600 words ÷ 4 min = 150 WPM
140 WPM × 10 min = 1,400 words`}</pre>

      <h2 id="mistakes" className={h2}>
        Common WPM Calculation Mistakes
      </h2>
      <ul className={ul}>
        <li>Confusing decimal minutes with mm:ss clock notation</li>
        <li>Using reading WPM for spoken delivery (or the reverse)</li>
        <li>Ignoring pauses, Q&amp;A, and slide transitions</li>
        <li>Counting punctuation or URLs inconsistently</li>
        <li>Treating presets as universal human averages</li>
      </ul>

      <h2 id="wpm-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...WPM_FAQS]} />
      </div>
    </article>
  );
}
