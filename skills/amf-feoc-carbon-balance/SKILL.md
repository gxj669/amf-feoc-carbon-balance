---
name: amf-feoc-carbon-balance
description: Build evidence-backed quantitative analyses and interactive reports for arbuscular mycorrhizal fungi (AMF), iron-bound organic carbon (Fe-OC), and net soil carbon balance. Use when a source protocol, literature table, or experimental dataset must be converted into a reproducible workflow, risk-aware carbon accounting, sampling plan, visual dashboard, and GitHub Pages report.
---

# AMF–Fe-OC Carbon Balance

Turn an AMF/Fe-OC research framework or dataset into a traceable analysis and an online decision tool. The central rule is **balance, not stock alone**: new Fe-OC formation can coexist with priming, iron reduction, and carbon loss.

## Inputs and boundaries

- Treat the supplied research document as the scientific brief. Extract claims and numeric benchmarks from it; never invent a DOI, sample size, unit, denominator, or result that is absent.
- Required project tables live under `data/`:
  - `evidence.csv`: one row per source claim (`id`, `year`, `authors`, `journal`, `theme`, `claim_scope`, `direct_amf_feoc`, `main_claim`, `transfer_use`).
  - `benchmarks.csv`: one row per quantitative benchmark (`id`, `evidence_id`, `metric`, `value`, `uncertainty`, `unit`, `denominator`, `comparison_group`, `caveat`, `source_status`).
  - `methods.csv`: characterization approaches and transparent design ratings.
  - `scenarios.csv`: explicitly illustrative carbon-ledger scenarios using one declared unit.
  - `experiment_factors.csv`: factor levels used to calculate experimental units.
- If the user supplies a real dataset, keep its raw file unchanged; record its hash, schema, missingness, exclusions, transformations, and analysis version. Never mix empirical measurements with illustrative scenarios.
- Use the scoring rubric in [references/scoring-and-qc.md](references/scoring-and-qc.md) only when evaluating method portfolios or planning experiments. Its ratings are design judgments, not literature measurements.

## Workflow

1. **Inventory the brief**
   - Separate the attachment's scientific content from the user's execution instructions.
   - Record source filename, SHA-256, extraction date, extracted claims, and unresolved items in `analysis/WORKFLOW_LOG.md`.
   - Distinguish conceptual claims, method evidence, global estimates, and study-specific numeric results.

2. **Normalize evidence**
   - Put references and claims in `evidence.csv`; put every numeric result in `benchmarks.csv` with its unit and denominator.
   - Keep distinct benchmarks separate. Do not average percentages whose denominators differ.
   - Mark document-only sources as `unverified_in_source` until a DOI or full text is checked.

3. **Run deterministic checks and summaries**
   - Run `node skills/amf-feoc-carbon-balance/scripts/analyze_evidence.mjs data docs/assets/results.json`.
   - The script validates required columns, unique IDs, foreign keys, declared units, numeric bounds, and thematic coverage. It computes theme/year/journal counts, method-priority scores, scenario carbon ledgers, and the experimental-unit formula.
   - Stop on validation errors. Warnings require an explicit limitation in the report.

4. **Analyze the carbon balance**
   - Use the signed ledger: `net = new_FeOC + protected_MAOC - priming_loss - reductive_release - leaching_loss`.
   - Show formation and loss separately. Label scenario inputs as hypothetical normalized fluxes and never interpret them as observed stocks or fluxes.
   - Report Fe-OC formation efficiency, retention, priming, mass-balance closure, and net sequestration as separate quantities when real observations exist.
   - For isotope data, calculate new carbon with the control-corrected mixing equation:
     `C_new,pool = C_pool * (at%_labeled - at%_control) / (at%_source - at%_control)`.

5. **Plan the minimum defensible experiment**
   - Use a core factorial and a small set of sentinel controls. Calculate units before budgeting:
     `core = AMF_levels * P_levels * redox_levels * timepoints * replicates`.
   - Add barrier, inactivated-hyphae, and blank-mineral sentinels and report them separately.
   - Treat sample-size calculations as planning assumptions. State effect size, alpha, power, allocation, and destructive-sampling assumptions.
   - Separate must-have measurements from mechanism-deepening analyses. The minimum portfolio must include isotope tracing, AMF function, Fe speciation, Fe-OC quantification, and carbon-loss accounting.

6. **Build the online report**
   - Keep all computed display data in `docs/assets/results.json`; do not hard-code counts that the analysis script can derive.
   - Provide: an executive answer, four-path conceptual model, benchmark cards, evidence map, method-priority matrix, interactive carbon ledger, experimental-unit calculator, sampling-plan CSV export, QC gates, limitations, and reproducibility links.
   - Use plain HTML/CSS/JavaScript so GitHub Pages needs no build service. Include alt text, keyboard-operable controls, visible focus, responsive layout, and a reduced-motion mode.
   - Prominently distinguish `文献报告值`, `设计评分`, and `情景假设` beside every chart that uses them.

7. **Validate and publish**
   - Run `node skills/amf-feoc-carbon-balance/scripts/validate_report.mjs docs docs/assets/results.json`.
   - Manually inspect desktop and mobile layouts, interaction states, offline loading, CSV export, and print/PDF layout.
   - For GitHub Pages, publish the tracked `docs/` directory from the default branch. Record commit/repository/Pages URL in `analysis/WORKFLOW_LOG.md`; if authentication is unavailable, leave deployment status as blocked rather than claiming it succeeded.

## Quality gates

- Every quantitative statement maps to a row in `benchmarks.csv` or a computed field in `results.json`.
- Units and denominators are visible; incomparable percentages are not averaged or compared as equivalent.
- Source-document numbers and simulated values have different visual treatments and labels.
- Ledger identities reconcile exactly after rounding; negative net carbon balance is allowed and explained.
- Experimental allocation enumerates core units and sentinel controls; destructive sampling and biological replication are explicit.
- Method priority totals can be recomputed from the published rubric and ratings.
- The site works from `file://` and a subpath deployment, has no missing local assets, and contains no secret or unpublished manuscript text.

## Outputs

- `skills/amf-feoc-carbon-balance/`: reusable skill, rubric, analyzer, validator, and UI metadata.
- `data/`: normalized evidence, benchmark, method, scenario, and factor tables.
- `analysis/WORKFLOW_LOG.md`: commands, decisions, validation, provenance, and deployment record.
- `docs/`: static GitHub Pages report and interactive tools.
- `docs/assets/results.json`: computed, auditable analysis artifact.

