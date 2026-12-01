import * as React from 'react';

/**
 * Editorial brand vector for the homepage About section.
 * Shows inputs, exact formula, worked step, proportional plot, and clear answer on one canvas
 * using locked Omega tokens and typography — not a specific tool screenshot.
 */
export function HomeAboutIllustration() {
  const uid = React.useId().replace(/:/g, '');
  const id = (name: string) => `${uid}-${name}`;

  const fontSans = 'var(--font-sans), ui-sans-serif, system-ui, sans-serif';
  const fontDisplay = 'var(--font-display), Georgia, serif';
  const fontMono = 'var(--font-mono), ui-monospace, monospace';
  const tabularNumStyle: React.CSSProperties = {
    fontVariantNumeric: 'lining-nums tabular-nums',
    fontFeatureSettings: '"lnum" 1, "tnum" 1',
  };

  return (
    <div className="relative mx-auto w-full max-w-[38rem] lg:max-w-none" aria-hidden="true">
      <svg
        className="h-auto w-full"
        viewBox="0 0 610 476"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
      >
        <title>Formula, worked example, and clear answer on one page</title>

        <defs>
          <radialGradient
            id={id('haloMint')}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(295 234) scale(250 210)"
          >
            <stop offset="0%" stopColor="#D9F0EF" stopOpacity="0.88" />
            <stop offset="56%" stopColor="#EAF7F6" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id={id('haloTeal')}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(435 282) scale(165 155)"
          >
            <stop offset="0%" stopColor="#087E8B" stopOpacity="0.14" />
            <stop offset="58%" stopColor="#087E8B" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#087E8B" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id={id('gridMaskGrad')}
            cx="302"
            cy="234"
            r="258"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="56%" stopColor="#C4C4C4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <mask id={id('gridMask')}>
            <rect width="610" height="476" fill={`url(#${id('gridMaskGrad')})`} />
          </mask>

          <pattern id={id('draftGrid')} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="#087E8B" strokeOpacity="0.075" strokeWidth="0.75" />
            <circle cx="0" cy="0" r="0.9" fill="#087E8B" fillOpacity="0.16" />
          </pattern>

          <linearGradient
            id={id('backSheetGrad')}
            x1="62"
            y1="54"
            x2="368"
            y2="416"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#DFF2F1" />
            <stop offset="100%" stopColor="#F4FAFA" />
          </linearGradient>

          <linearGradient
            id={id('mainSheetGrad')}
            x1="60"
            y1="44"
            x2="375"
            y2="420"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F9FCFC" />
          </linearGradient>

          <linearGradient
            id={id('omegaGrad')}
            x1="84"
            y1="70"
            x2="114"
            y2="100"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0A919F" />
            <stop offset="100%" stopColor="#066773" />
          </linearGradient>

          <linearGradient
            id={id('darkAnswerGrad')}
            x1="84"
            y1="296"
            x2="358"
            y2="400"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#163C43" />
            <stop offset="58%" stopColor="#114852" />
            <stop offset="100%" stopColor="#0A5964" />
          </linearGradient>

          <radialGradient
            id={id('darkSheen')}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(344 304) scale(135 90)"
          >
            <stop offset="0%" stopColor="#26ACB8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#26ACB8" stopOpacity="0" />
          </radialGradient>

          <clipPath id={id('darkAnswerClip')}>
            <rect x="84" y="298" width="272" height="102" rx="16" />
          </clipPath>

          <linearGradient
            id={id('sparkAreaGrad')}
            x1="471"
            y1="324"
            x2="471"
            y2="356"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#087E8B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#087E8B" stopOpacity="0.01" />
          </linearGradient>

          <filter id={id('mainShadow')} x="-16%" y="-12%" width="136%" height="136%">
            <feDropShadow
              dx="0"
              dy="20"
              stdDeviation="18"
              floodColor="#102F38"
              floodOpacity="0.11"
            />
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#102F38" floodOpacity="0.05" />
          </filter>

          <filter id={id('cardShadow')} x="-20%" y="-16%" width="144%" height="148%">
            <feDropShadow
              dx="0"
              dy="15"
              stdDeviation="14"
              floodColor="#102F38"
              floodOpacity="0.12"
            />
            <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#102F38" floodOpacity="0.05" />
          </filter>

          <filter id={id('floorBlur')} x="-25%" y="-80%" width="150%" height="260%">
            <feGaussianBlur stdDeviation="11" />
          </filter>
        </defs>

        {/* Seamless ambient radial atmosphere — dissolves cleanly inside viewBox */}
        <ellipse cx="295" cy="234" rx="250" ry="210" fill={`url(#${id('haloMint')})`} />
        <ellipse cx="435" cy="282" rx="165" ry="155" fill={`url(#${id('haloTeal')})`} />

        {/* Architectural blueprint grid & compass geometry masked to transparent */}
        <g mask={`url(#${id('gridMask')})`}>
          <rect width="610" height="476" fill={`url(#${id('draftGrid')})`} />
          <circle cx="295" cy="234" r="182" stroke="#087E8B" strokeOpacity="0.1" strokeWidth="1" />
          <circle
            cx="295"
            cy="234"
            r="222"
            stroke="#087E8B"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <path
            d="M 48 354 C 148 340, 212 246, 318 210 C 406 180, 484 152, 552 104"
            stroke="#087E8B"
            strokeOpacity="0.12"
            strokeWidth="1.25"
            strokeDasharray="3 5"
          />
          <g stroke="#087E8B" strokeOpacity="0.26" strokeWidth="1.2" strokeLinecap="round">
            <path d="M 60 88 H 68 M 64 84 V 92" />
            <path d="M 526 122 H 534 M 530 118 V 126" />
            <path d="M 520 406 H 528 M 524 402 V 410" />
          </g>
        </g>

        {/* Grounded contact shadow under sheet stack */}
        <ellipse
          cx="265"
          cy="434"
          rx="180"
          ry="11"
          fill="#102F38"
          fillOpacity="0.08"
          filter={`url(#${id('floorBlur')})`}
        />

        {/* Layer 1: Stacked companion reference folio */}
        <g transform="rotate(-4.2 220 234)">
          <rect
            x="64"
            y="54"
            width="314"
            height="366"
            rx="22"
            fill={`url(#${id('backSheetGrad')})`}
          />
          <rect
            x="64"
            y="54"
            width="314"
            height="366"
            rx="22"
            stroke="#087E8B"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
        </g>

        {/* Layer 2: Primary Calculation Worksheet */}
        <g filter={`url(#${id('mainShadow')})`}>
          <rect
            x="60"
            y="46"
            width="320"
            height="376"
            rx="22"
            fill={`url(#${id('mainSheetGrad')})`}
          />
          <rect
            x="60"
            y="46"
            width="320"
            height="376"
            rx="22"
            stroke="#C3C8D4"
            strokeOpacity="0.62"
            strokeWidth="1"
          />
        </g>
        <path
          d="M 82 47.2 H 358"
          stroke="#FFFFFF"
          strokeOpacity="0.95"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Sheet Header with precision geometric Omega mark */}
        <rect x="84" y="70" width="30" height="30" rx="9" fill={`url(#${id('omegaGrad')})`} />
        <path
          d="M 92.8 91.8 H 96.6 V 90.2 A 6.2 6.2 0 1 1 101.4 90.2 V 91.8 H 105.2"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="124"
          y="83"
          fill="#163C43"
          fontSize="13.5"
          fontWeight="600"
          style={{ fontFamily: fontSans }}
        >
          On one page
        </text>
        <text
          x="124"
          y="98"
          fill="#667477"
          fontSize="11"
          fontWeight="500"
          style={{ fontFamily: fontSans }}
        >
          Formula &amp; worked example
        </text>

        <rect
          x="288"
          y="74"
          width="68"
          height="22"
          rx="11"
          fill="#EAF7F6"
          stroke="#087E8B"
          strokeOpacity="0.16"
        />
        <circle cx="300" cy="85" r="2.5" fill="#087E8B" />
        <text
          x="308"
          y="88.5"
          fill="#087E8B"
          fontSize="10.5"
          fontWeight="600"
          style={{ fontFamily: fontSans }}
        >
          Verified
        </text>

        {/* Inputs: Two tactile fields */}
        <g>
          <rect
            x="84"
            y="122"
            width="130"
            height="60"
            rx="12"
            fill="#F7FAFA"
            stroke="#D3DDE2"
            strokeWidth="1"
          />
          <text
            x="98"
            y="141"
            fill="#667477"
            fontSize="11"
            fontWeight="500"
            style={{ fontFamily: fontSans }}
          >
            Value
          </text>
          <rect x="188" y="131" width="16" height="14" rx="4" fill="#E3F3F2" />
          <text
            x="196"
            y="141"
            textAnchor="middle"
            fill="#087E8B"
            fontSize="9.5"
            fontWeight="600"
            style={{ fontFamily: fontMono }}
          >
            V
          </text>
          <text
            x="98"
            y="168"
            fill="#163C43"
            fontSize="19"
            fontWeight="600"
            style={{ fontFamily: fontDisplay, ...tabularNumStyle }}
          >
            1,250
          </text>

          <rect
            x="226"
            y="122"
            width="130"
            height="60"
            rx="12"
            fill="#F7FAFA"
            stroke="#D3DDE2"
            strokeWidth="1"
          />
          <text
            x="240"
            y="141"
            fill="#667477"
            fontSize="11"
            fontWeight="500"
            style={{ fontFamily: fontSans }}
          >
            Rate
          </text>
          <rect x="330" y="131" width="16" height="14" rx="4" fill="#E3F3F2" />
          <text
            x="338"
            y="141"
            textAnchor="middle"
            fill="#087E8B"
            fontSize="9.5"
            fontWeight="600"
            style={{ fontFamily: fontMono }}
          >
            r
          </text>
          <text
            x="240"
            y="168"
            fill="#163C43"
            fontSize="19"
            fontWeight="600"
            style={{ fontFamily: fontDisplay, ...tabularNumStyle }}
          >
            4.8%
          </text>
        </g>

        <line x1="84" y1="199" x2="356" y2="199" stroke="#E2E8EE" strokeWidth="1" />

        {/* Formula Block */}
        <text
          x="84"
          y="222"
          fill="#667477"
          fontSize="11"
          fontWeight="600"
          style={{ fontFamily: fontSans }}
        >
          Formula
        </text>
        <text
          x="356"
          y="222"
          textAnchor="end"
          fill="#667477"
          fontSize="10.5"
          fontWeight="500"
          style={{ fontFamily: fontSans }}
        >
          Check the math
        </text>
        <rect
          x="84"
          y="232"
          width="272"
          height="46"
          rx="12"
          fill="#F1F8F8"
          stroke="#C5E0DF"
          strokeWidth="1"
        />
        <rect x="92" y="242" width="3" height="26" rx="1.5" fill="#087E8B" />
        <text x="106" y="260" fontSize="13" fontWeight="600" style={{ fontFamily: fontMono }}>
          <tspan fill="#163C43">result = </tspan>
          <tspan fill="#087E8B">V</tspan>
          <tspan fill="#667477"> × (</tspan>
          <tspan fill="#087E8B">r</tspan>
          <tspan fill="#667477"> / 100)</tspan>
        </text>

        {/* Layer 3: Rich Dark-Accent Answer Moment */}
        <g clipPath={`url(#${id('darkAnswerClip')})`}>
          <rect
            x="84"
            y="298"
            width="272"
            height="102"
            rx="16"
            fill={`url(#${id('darkAnswerGrad')})`}
          />
          <ellipse cx="344" cy="304" rx="135" ry="90" fill={`url(#${id('darkSheen')})`} />
          <circle cx="344" cy="392" r="56" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
          <circle cx="344" cy="392" r="82" stroke="#FFFFFF" strokeOpacity="0.04" strokeWidth="1" />
        </g>
        <rect x="84" y="298" width="272" height="102" rx="16" stroke="#0A5C67" strokeWidth="1" />

        <text
          x="104"
          y="323"
          fill="#A6E3DF"
          fontSize="11.5"
          fontWeight="600"
          style={{ fontFamily: fontSans }}
        >
          Clear answer
        </text>

        <rect
          x="276"
          y="310"
          width="60"
          height="20"
          rx="10"
          fill="#FFFFFF"
          fillOpacity="0.12"
          stroke="#FFFFFF"
          strokeOpacity="0.2"
          strokeWidth="0.75"
        />
        <path
          d="M 286 320 L 288.5 322.5 L 293 317.5"
          stroke="#8DE6DF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="299"
          y="323.5"
          fill="#E8F9F8"
          fontSize="10"
          fontWeight="600"
          style={{ fontFamily: fontSans }}
        >
          Exact
        </text>

        <text
          x="104"
          y="366"
          fill="#FFFFFF"
          fontSize="33"
          fontWeight="600"
          style={{ fontFamily: fontDisplay, ...tabularNumStyle }}
        >
          60.00
        </text>
        <text
          x="104"
          y="385"
          fill="#B6DFDD"
          fontSize="11"
          fontWeight="500"
          style={{ fontFamily: fontSans, ...tabularNumStyle }}
        >
          4.8% of 1,250
        </text>

        {/* Precision circular ratio gauge (4.8% arc) */}
        <g transform="translate(318 364)">
          <circle r="17" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="3.5" />
          <circle
            r="17"
            stroke="#5AD2CA"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="5.13 106.8"
            transform="rotate(-90)"
          />
          <circle cx="0" cy="-17" r="2" fill="#FFFFFF" />
        </g>

        {/* Layer 4: Companion Card — Worked Example & Proportional Plot */}
        <g filter={`url(#${id('cardShadow')})`}>
          <rect x="364" y="152" width="215" height="228" rx="18" fill="#FFFFFF" />
          <rect
            x="364"
            y="152"
            width="215"
            height="228"
            rx="18"
            stroke="#C3C8D4"
            strokeOpacity="0.68"
            strokeWidth="1"
          />
        </g>
        <path d="M 382 153.2 H 561" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />

        {/* Companion header */}
        <rect x="382" y="172" width="18" height="18" rx="5" fill="#EAF7F6" />
        <path
          d="M 387 178 H 395 M 387 181.5 H 393 M 387 185 H 395"
          stroke="#087E8B"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <text
          x="407"
          y="185"
          fill="#163C43"
          fontSize="12.5"
          fontWeight="600"
          style={{ fontFamily: fontSans }}
        >
          Worked example
        </text>
        <line x1="382" y1="200" x2="561" y2="200" stroke="#E5ECF0" strokeWidth="1" />

        {/* Step 1 */}
        <circle cx="391" cy="220" r="9" fill="#EAF7F6" />
        <text
          x="391"
          y="223.5"
          textAnchor="middle"
          fill="#087E8B"
          fontSize="10"
          fontWeight="700"
          style={{ fontFamily: fontSans }}
        >
          1
        </text>
        <text
          x="407"
          y="217"
          fill="#667477"
          fontSize="10.5"
          fontWeight="500"
          style={{ fontFamily: fontSans }}
        >
          Convert percent
        </text>
        <text
          x="407"
          y="233"
          fill="#163C43"
          fontSize="11"
          fontWeight="600"
          style={{ fontFamily: fontMono }}
        >
          4.8 ÷ 100 = 0.048
        </text>

        {/* Step 2 */}
        <circle cx="391" cy="260" r="9" fill="#EAF7F6" />
        <text
          x="391"
          y="263.5"
          textAnchor="middle"
          fill="#087E8B"
          fontSize="10"
          fontWeight="700"
          style={{ fontFamily: fontSans }}
        >
          2
        </text>
        <text
          x="407"
          y="257"
          fill="#667477"
          fontSize="10.5"
          fontWeight="500"
          style={{ fontFamily: fontSans }}
        >
          Multiply by value
        </text>
        <rect
          x="407"
          y="265"
          width="154"
          height="25"
          rx="7"
          fill="#EAF7F6"
          stroke="#087E8B"
          strokeOpacity="0.18"
        />
        <text
          x="415"
          y="281"
          fill="#066773"
          fontSize="10.5"
          fontWeight="600"
          style={{ fontFamily: fontMono }}
        >
          1,250 × 0.048 = 60.00
        </text>

        {/* Mini mathematical proportional chart (y = 0.048x) */}
        <rect
          x="382"
          y="306"
          width="179"
          height="58"
          rx="10"
          fill="#F7FAFA"
          stroke="#E2ECEF"
          strokeWidth="1"
        />
        <text
          x="394"
          y="320"
          fill="#667477"
          fontSize="9.5"
          fontWeight="500"
          style={{ fontFamily: fontMono }}
        >
          0 → 1,250
        </text>
        <text
          x="536"
          y="320"
          textAnchor="end"
          fill="#087E8B"
          fontSize="9.5"
          fontWeight="600"
          style={{ fontFamily: fontMono }}
        >
          60.00
        </text>
        <line x1="394" y1="354" x2="546" y2="354" stroke="#D3DFE4" strokeWidth="1" />
        <line
          x1="394"
          y1="327"
          x2="546"
          y2="327"
          stroke="#087E8B"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <path d="M 394 354 L 546 327 L 546 354 Z" fill={`url(#${id('sparkAreaGrad')})`} />
        <path d="M 394 354 L 546 327" stroke="#087E8B" strokeWidth="2" strokeLinecap="round" />
        <circle cx="394" cy="354" r="2.2" fill="#087E8B" />
        <circle cx="546" cy="327" r="4" fill="#FFFFFF" stroke="#087E8B" strokeWidth="2" />

        {/* Architectural connector looping Worked Example back to Clear Answer */}
        <path
          d="M 471 380 C 471 406, 424 398, 380 370"
          stroke="#087E8B"
          strokeOpacity="0.34"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <circle
          cx="471"
          cy="380"
          r="3"
          fill="#FFFFFF"
          stroke="#087E8B"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <circle
          cx="380"
          cy="370"
          r="3"
          fill="#FFFFFF"
          stroke="#087E8B"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
