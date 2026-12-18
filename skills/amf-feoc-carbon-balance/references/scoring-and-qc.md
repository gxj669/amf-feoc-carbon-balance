# Scoring and quality-control rubric

These values are transparent **project-design judgments**. They are not extracted measurements and must be labeled as ratings wherever displayed.

## Characterization method priority

Each method receives four ratings from 1 to 5:

- `causal_link`: how directly the method closes the AMF-to-net-carbon causal chain.
- `information_gain`: how much new attribution the measurement adds beyond routine stocks.
- `resource_burden`: labor, instrument access, and sample consumption; higher is more burdensome.
- `accessibility`: near-term feasibility for a typical university laboratory; higher is easier.

Compute:

`priority = 0.35 * causal_link + 0.30 * information_gain + 0.20 * (6 - resource_burden) + 0.15 * accessibility`

Do not present the result as statistical evidence. Use it to structure tiers:

- `必选基线`: necessary for a defensible minimum claims set.
- `主轴增强`: substantially improves causal attribution.
- `机制深化`: selective, high-information mechanism test.
- `旗舰证据`: high-cost validation for representative contrasts.

## Planning tolerances

For an actual experiment, pre-specify and report:

- analytical duplicates; suggested action threshold: RSD above 10% triggers rerun review;
- extraction replicates; suggested action threshold: relative difference above 15% triggers review;
- isotope mass-balance closure; report recovery and the unexplained residual; do not discard a residual;
- split-sample/spike recovery; use the laboratory's validated acceptance window, or state 80–120% as a provisional planning window;
- missingness; report by pool, treatment, and time before any imputation;
- random effects; include experimental block/batch and ideally site or soil as grouping terms when available.

## Interpretation boundaries

- Fe-OC is operationally defined and method-dependent.
- GRSP is an operational extractable fraction and is not identical to a single protein.
- Prediction importance from tree models is not causal attribution.
- A positive Fe-OC balance does not imply positive total-SOC balance.
- Do not convert stocks (PgC), concentrations (mg C g-1), percentages, and annual fluxes into one ranked chart.

