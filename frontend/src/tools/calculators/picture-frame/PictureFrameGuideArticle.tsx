import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  FrameStructureDiagram,
  MatDimensionsDiagram,
  OuterFrameDiagram,
} from './PictureFrameDiagrams';
import { PICTURE_FRAME_FAQS } from './content';

export function PictureFrameGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="overview" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          A picture frame calculator turns artwork size, mat margins, and moulding
          width into clear opening, mat, and outer-frame dimensions. Correct
          measurements avoid buying a frame that is too tight or a mat that
          crops the image. Mat borders change the overall size even when the
          picture stays the same. Use the tool to plan custom frames or check
          whether a ready-made size will fit. Related:{' '}
          <Link
            href="/tools/linear-inches-calculator"
            className="text-primary hover:underline"
          >
            Linear Inches Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/unit-price-calculator"
            className="text-primary hover:underline"
          >
            Unit Price Calculator
          </Link>
          .
        </p>
      </section>

      <section id="about-calculator" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          About the picture frame calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter picture width, height, and optional depth; choose a unit; set
          mat margins (equal or unequal); and set moulding width. Optional
          clearances enlarge the opening, the space around the mat, or the outer
          size—each applied once. The visible picture size is not the same as
          the physical outer frame: mats and moulding sit outside the artwork
          opening.
        </p>
        <div className="mt-4">
          <FrameStructureDiagram />
        </div>
      </section>

      <section id="how-to-measure" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to measure a picture frame using our picture frame size calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select Picture or Collage.</li>
          <li>Enter picture width (or each collage picture width).</li>
          <li>Enter picture height.</li>
          <li>Enter picture depth if relevant for glazing/rabbet planning.</li>
          <li>Choose mm, cm, m, inches, or feet.</li>
          <li>Configure mat margins (uniform or per side).</li>
          <li>Enter frame moulding width under Additional size.</li>
          <li>Optionally set fitting and frame clearances.</li>
          <li>Review opening, mat outer, frame opening, and outer size.</li>
        </ol>
        <div className="mt-4">
          <MatDimensionsDiagram />
        </div>
      </section>

      <section id="formulas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Picture frame calculation formulas
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Picture area: A = W_picture × H_picture
          </li>
          <li>
            Opening: W_opening = W_picture + 2×C_pic (same for height)
          </li>
          <li>
            Mat outer: W_mat = W_opening + M_L + M_R (height uses M_T + M_B)
          </li>
          <li>
            Frame opening: W_fo = W_mat + 2×C_mat
          </li>
          <li>
            Outer: W_outer = W_fo + 2×F + 2×C_frame
          </li>
          <li>
            Perimeter: P = 2(W_outer + H_outer)
          </li>
          <li>
            Collage grid: W = C×W_p + (C−1)×S_h ; H = R×H_p + (R−1)×S_v
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Lengths convert through exact inch factors (1 in = 2.54 cm = 25.4 mm;
          1 ft = 12 in; 1 m = 100/2.54 in) before summing, then display in your
          unit. Clearances are never applied twice to the same layer.
        </p>
        <div className="mt-4">
          <OuterFrameDiagram />
        </div>
      </section>

      <section id="examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Examples for manually calculating custom picture frame sizes
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Equal mat:</strong> 8×10 in picture, 2
          in mat each side, 0.75 in moulding → opening 8×10; mat outer 12×14;
          outer 13.5×15.5 in.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Unequal mat:</strong> 10×8 in with mats
          L1 R3 T2 B4 and 1 in moulding → mat outer 14×14; outer 16×16 in.
        </p>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Collage:</strong> 2×2 of 4×6 in with
          0.5 in gaps → grid 8.5×12.5; +1 in mat → 10.5×14.5; +0.5 in moulding →
          11.5×15.5 in.
        </p>
      </section>

      <section id="collage-sizes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Collage picture frame sizes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Collage mode assumes a uniform grid: same picture size in every cell,
          constant horizontal and vertical gaps. Rows and columns must be
          integers ≥ 1. After the grid width and height are known, outer mat
          margins and moulding apply exactly as in Picture mode.
        </p>
      </section>

      <section id="size-standards" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Picture frame size standards
        </h2>
        <p className="mt-3 text-muted-foreground">
          Ready-made frame openings (for example common US retail sizes such as
          5×7, 8×10, or 11×14 inches) are market conventions, not universal
          engineering standards. Metric markets often list centimetre openings.
          Always confirm the manufacturer’s opening versus outer size, and
          measure your artwork before ordering.
        </p>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/linear-inches-calculator"
              className="text-primary hover:underline"
            >
              Linear Inches Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/unit-price-calculator"
              className="text-primary hover:underline"
            >
              Unit Price Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/cost-of-having-a-baby-calculator"
              className="text-primary hover:underline"
            >
              Cost of Having a Baby Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...PICTURE_FRAME_FAQS]} />
        </div>
      </section>
    </article>
  );
}
