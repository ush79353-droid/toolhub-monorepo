---
trigger: always_on
---

# Calculator Copy / Share result (Antigravity)

ADR-029. Applies to every new or revised calculator that mounts `CalculatorActionsBar`.

## Locked behavior

1. **Label:** UI says **Copy result** (never “Copy link”). **Share result** stays Share result.
2. **Same payload:** `copyText` and `shareText` must both be the tool’s professional multi-line result summary (same string). The bar copies that text; share sends that text (+ page URL via `shareUrl` / live location).
3. **Never URL-only as the result body.** Do not pass `copyText={pageUrl}` or an empty summary that leaves Copy disabled while only the bare URL is “shared.” Page URL may be the **last line** of the summary, not the whole payload.
4. **`formatResultSummary` in pure `calculation.ts`:** export a helper that returns `''` when there is no ready result; otherwise multi-line text:
   - First line: `{Tool Title} | Omega Calculators`
   - Then key inputs the user entered (labels + values + units)
   - Then primary outputs shown on screen (not a dump of every internal field)
   - Optional last line: canonical page URL when the host has it
5. **Wire the host once** on the Calculator/Converter card (Auto Loan pattern): compute `summary = formatResultSummary(...)`, pass `copyText={summary}` and `shareText={summary}`, plus `shareUrl`, `shareTitle`, `toolSlug`, `onReload`.
6. **Reuse** `tools/shared/CalculatorActionsBar.tsx` only — no custom Copy/Share strip.
7. **Test:** `calculation.test.ts` asserts summary is empty without a result and contains title + at least one output when a result exists.
8. **Privacy exception (rare):** omit sensitive inputs from the summary only when the task explicitly requires it. Still ship a professional result summary (outputs + safe context) — do not fall back to URL-only unless the task says so.

## Forbidden

```tsx
// ❌ BAD
<CalculatorActionsBar copyText={pageUrl} shareText={pageUrl} />
<CalculatorActionsBar shareUrl={pageUrl} /> // no copyText/shareText summary
```

```tsx
// ✅ GOOD
const summary = formatResultSummary(metadata.title, input, result, pageUrl);
<CalculatorActionsBar copyText={summary} shareText={summary} shareUrl={pageUrl} … />
```
