# OMEGA Issued — Unresolved Blockers

## Remaining in `Tools/Issued` (1)

### Biology Rabbit Color Calculator

- **Classification:** `NOT_RESOLVABLE_WITH_AVAILABLE_EVIDENCE` / `UNVERIFIED_MODEL`
- **Mongo:** `_id` `6af46f16a27d8d1d4e9909fb`, slug `rabbit-color-calculator`, `isDeveloped=false`, no `componentKey`
- **Why unresolved:** Omni’s rabbit color engine depends on multi-locus phenotype probability tables that are **not** present in scraped `customJs` (opaque integer packing only). Inventing Mendelian maps would violate formula integrity rules.
- **Unblock requires:** Authoritative phenotype/genotype tables, owner-approved genetics reference covering all Omni colors/genes, or explicit scope reduction.

## Historical note (not in current Issued)

Construction Beam Load Quiz / Pipe Weight Quiz from older audits are **not** present in `Tools/Issued` today. Related developed tools (`beam-load-calculator`, `pipe-weight-calculator`) already exist in Mongo as active calculators (not quizzes).
