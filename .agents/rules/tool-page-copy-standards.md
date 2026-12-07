---
trigger: always_on
---

# Tool page copy & media parity (Antigravity)

ADR-028. Applies to every new or revised calculator `/tools/[slug]` page: intro, `GuideArticle`, FAQs, helper text, and in-guide figures.

## Short, tool-related copy only

1. **Reference density wins.** Match the reference screenshot / Omni page: short sections, few paragraphs, tool-specific wording. Do not write long essays, filler history, or generic “what is X” blogs the reference does not show.
2. **Keep it short.** Prefer 1–2 short paragraphs per section. Intro description: one or two sentences. FAQ answers: 1–3 short sentences. Cut repeated explanations of the same formula.
3. **On-topic only.** Every sentence must help use *this* tool (inputs, formula, units, worked example, limits). No loan/BMI boilerplate pasted into unrelated tools. No unrelated SEO keyword stuffing in the visible guide.
4. **Do not invent sections.** Only add guide/TOC/FAQ blocks that the reference (or explicit task) needs. Prefer fewer sections over a full textbook outline.
5. **Published SEO drafts (ADR-027)** may replace the file guide later — still ship a **thin** file guide at delivery. Do not pre-write campaign-length copy into `GuideArticle.tsx`.

## Images / diagrams when the reference has them

6. **If the reference shows an image, diagram, chart, table figure, or illustration that explains the tool, include an equivalent on our page** (SVG diagram, simple figure, or original asset under the design system).
7. **If the reference has no figure, do not force decorative images.**
8. **Never copy copyrighted photos, logos, ads, or article art from the reference** (ADR-023). Recreate meaning with original SVG/markup or approved assets.
9. Place figures next to the related short section; caption briefly when needed. Prefer lightweight inline SVG / existing diagram components over heavy bitmaps.

## Checklist before calling the guide done

- [ ] Visible copy length and section count roughly match the reference (not 3× longer)
- [ ] No filler paragraphs
- [ ] Reference figures covered with original equivalents (or explicitly N/A)
- [ ] FAQs short and tool-specific
- [ ] Auto Loan visual shell unchanged; functional scope still ADR-023
