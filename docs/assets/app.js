(function () {
  "use strict";

  const R = window.AMF_RESULTS;
  if (!R) {
    document.body.insertAdjacentHTML(
      "afterbegin",
      '<div role="alert" style="padding:16px;background:#9f3528;color:white">未找到分析数据，请先运行分析脚本生成 results.js。</div>',
    );
    return;
  }

  const byId = (id) => document.getElementById(id);
  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const fmt = (value, digits = 0) =>
    new Intl.NumberFormat("zh-CN", {
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    }).format(value);

  const scopeLabels = {
    amf_mechanism: "直接 AMF 机制",
    mechanism: "Fe-OC 机制",
    conceptual: "概念框架",
    method: "方法与操作",
    global_estimate: "全球估算",
  };

  const themeLabels = {
    "AMF-mineral coupling": "AMF–矿物耦合",
    "AMF-carbon fate": "AMF 碳去向",
    "AMF-SOC framework": "AMF–SOC 框架",
    "AMF-SOC coupling": "AMF–SOC 耦合",
    "Fe-OC foundation": "Fe-OC 理论基础",
    "Fe-OC quantification": "Fe-OC 定量方法",
    "Fe-OC process": "Fe-OC 过程与脆弱性",
    "Fe-OC global synthesis": "Fe-OC 全球综合",
    "Fe-OC spatial evidence": "Fe-OC 空间证据",
    "Fe-rich substrate evidence": "富铁基质证据",
    "rhizosphere iron process": "根际铁过程",
    "Fe-OC molecular evidence": "Fe-OC 分子证据",
    "AMF-SOC framework ": "AMF–SOC 框架",
  };

  const claimsZh = {
    E01: "反应性铁与 DOC 增加时，矿物结合有机碳可能反而下降。",
    E02: "单一 AMF 处理改变总 SOC，同时真菌源碳仍可进入 MAOC。",
    E03: "双室空气隔断、同位素、NanoSIMS、密度分组与 SIP 追踪菌丝碳进入多个土壤库。",
    E04: "AMF 介导 SOM 经历生成、再加工、重组与稳定。",
    E05: "Meta 分析指出初始 SOC、pH 与根系类型调节 AMF 相关的 SOC 周转。",
    E06: "¹³C/¹⁵N 双标记凋落物研究与 meta 分析区分养分获取和有机质碳损失。",
    E07: "“锈汇”概念把反应性铁与有机碳保存联系起来。",
    E08: "水合铁氧化物可通过吸附稳定有机质。",
    E09: "森林土壤 Fe-OC 定量联合 CBD、ATR-FTIR、NEXAFS 与 δ¹³C。",
    E10: "CBD 提取条件会改变 Fe-OC 可提取性，不同方案不能直接横向比较。",
    E11: "静态好氧下铁可保护有机质；低氧与氧化还原波动促进矿化。",
    E12: "3,395 个全球剖面综合估算表层 OC-Fe 库存及其占 SOC 比例。",
    E13: "根际过程可沿“脆弱性谱”破坏矿物–有机质结合。",
    E14: "NanoSIMS 与同位素示踪显示亚微米热点和矿物表面参与的空间异质性。",
    E15: "AMF 处理铁矿石尾矿，连接羧基富集有机质与 Fe/Si 矿物结合。",
    E16: "原位根箱将根际铁、Fe-OC 与铁还原菌联系起来。",
    E17: "改良 CBD、光谱、FT-ICR-MS 与稳定同位素联用表征湿地 Fe-OC。",
    E18: "将 AMF 多样性、GRSP、氨基糖、木质素酚与 POC/MAOC 相连接。",
  };

  const usesZh = {
    E01: "构建“矿物增加但碳未净增加”的竞争性假设。",
    E02: "把形成与损失并列入账。",
    E03: "双室培养与多证据链的直接模板。",
    E04: "用于引言与过程模型骨架。",
    E05: "用于调节因素与情境分层。",
    E06: "检验养分收益与碳损失能否脱耦。",
    E07: "作为 Fe-OC 理论起点。",
    E08: "支撑吸附态 Fe-OC 假设。",
    E09: "建立操作定量与光谱联合路线。",
    E10: "作为必读方法学与可比性限制。",
    E11: "设置氧化还原与水分处理对比。",
    E12: "提供全球尺度背景，不与局地百分数混比。",
    E13: "把 Fe-OC 视作动态脆弱性连续体。",
    E14: "支持亚微米 C–Fe 共定位验证。",
    E15: "借鉴富铁基质上的机制验证链。",
    E16: "指导根际/非根际野外对比。",
    E17: "借鉴分子与同位素联用流程。",
    E18: "借鉴植物源与微生物源碳贡献拆分。",
  };

  const benchmarkTitles = {
    B01: ["单一 AMF 处理下总 SOC 变化", "总 SOC", "原文报告的处理结果"],
    B02: ["土壤中回收的菌丝源碳", "干土", "实验回收浓度"],
    B03: ["菌丝碳进入闭蓄态或矿物结合态", "回收菌丝碳*", "上下文推断，待全文确认"],
    B04: ["Fe-OC 占 TOC 的比例", "TOC", "森林土壤均值"],
    B05: ["全球综合纳入的土壤剖面", "纳入剖面", "样本量，不是效应量"],
    B06: ["全球表层 OC-Fe 库存", "全球表层估算", "库存，不是浓度或年通量"],
    B07: ["全球表层 OC-Fe 占 SOC 比例", "全球表层 SOC", "33 ± 15% 报告值"],
  };

  const generated = new Date(R.meta.generated_at);
  byId("generatedAt").textContent = generated.toLocaleString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // Core evidence metrics
  byId("kpiEvidence").textContent = fmt(R.meta.evidence_count);
  byId("kpiJournals").textContent = fmt(R.evidence_summary.by_journal.length);
  byId("kpiDirect").textContent = fmt(R.meta.direct_amf_feoc_count);
  byId("kpiDirectShare").textContent = `${fmt(R.evidence_summary.direct_share * 100, 1)}%`;
  byId("kpiUnits").textContent = fmt(R.allocation.total_units);
  byId("kpiCore").textContent = fmt(R.allocation.core_units);
  byId("kpiSentinel").textContent = fmt(R.allocation.sentinel_units);
  byId("kpiWarnings").textContent = fmt(R.validation.warnings.length);

  // Evidence scope chart
  const scopeOrder = ["amf_mechanism", "mechanism", "method", "conceptual", "global_estimate"];
  const scopeMap = Object.fromEntries(
    R.evidence_summary.by_scope.map((item) => [item.label, item.count]),
  );
  const maxScope = Math.max(...scopeOrder.map((key) => scopeMap[key] || 0));
  byId("scopeChart").innerHTML = scopeOrder
    .map((key) => {
      const count = scopeMap[key] || 0;
      const width = Math.max(4, (count / maxScope) * 100);
      return `
        <div class="scope-row">
          <span class="scope-label">${esc(scopeLabels[key] || key)}</span>
          <div class="scope-track" aria-hidden="true"><div class="scope-fill" style="width:${width}%"></div></div>
          <span class="scope-value">${count}</span>
        </div>`;
    })
    .join("");
  byId("scopeChart").setAttribute(
    "aria-label",
    scopeOrder.map((key) => `${scopeLabels[key]} ${scopeMap[key] || 0} 条`).join("；"),
  );

  // Year chart
  const maxYear = Math.max(...R.evidence_summary.by_year.map((item) => item.count));
  byId("yearChart").innerHTML = R.evidence_summary.by_year
    .map((item) => {
      const height = Math.max(9, (item.count / maxYear) * 100);
      return `
        <div class="year-column" aria-label="${item.label} 年 ${item.count} 篇">
          <div class="year-bar-wrap"><div class="year-bar" data-count="${item.count}" style="height:${height}%"></div></div>
          <small>${esc(item.label)}</small>
        </div>`;
    })
    .join("");

  // Benchmark cards
  function formatBenchmark(item) {
    if (item.id === "B07") {
      return `33 <small>± ${item.uncertainty} ${esc(item.unit)}</small>`;
    }
    return `${esc(item.value)} <small>${esc(item.unit)}</small>`;
  }

  byId("benchmarkGrid").innerHTML = R.benchmarks
    .map((item, index) => {
      const featured = index === 0;
      const copy = benchmarkTitles[item.id] || [item.metric, item.denominator, item.comparison_group];
      return `
        <button class="benchmark-card${featured ? " featured" : ""}" type="button"
          data-benchmark="${esc(item.id)}" aria-expanded="${featured ? "true" : "false"}">
          <div class="benchmark-main">
            <span class="benchmark-id">${esc(item.id)} · ${esc(item.evidence_id)}</span>
            <strong class="benchmark-value">${formatBenchmark(item)}</strong>
            <span class="benchmark-title">${esc(copy[0])}</span>
          </div>
          <div class="benchmark-copy"${featured ? "" : " hidden"}>
            <p class="benchmark-detail"><strong>分母：</strong>${esc(copy[1])}<br><strong>口径：</strong>${esc(copy[2])}<br>${esc(item.caveat)}</p>
            <div class="benchmark-source">
              <span>附件转述</span>
              <span>DOI / 全文待核验</span>
              ${featured ? `<span>${esc(item.comparison_group)}</span>` : ""}
            </div>
          </div>
        </button>`;
    })
    .join("");

  document.querySelectorAll(".benchmark-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (card.classList.contains("featured")) return;
      const open = card.classList.toggle("is-open");
      card.setAttribute("aria-expanded", String(open));
      const copy = card.querySelector(".benchmark-copy");
      if (copy) copy.hidden = !open;
    });
  });

  // Evidence table
  const scopeFilter = byId("scopeFilter");
  const evidenceSearch = byId("evidenceSearch");

  function matchesFilter(row) {
    const filter = scopeFilter.value;
    if (filter === "amf") {
      return row.claim_scope === "amf_mechanism" || row.direct_amf_feoc === "yes";
    }
    if (filter === "mechanism") {
      return ["mechanism", "method", "conceptual"].includes(row.claim_scope);
    }
    if (filter === "global") return row.claim_scope === "global_estimate";
    return true;
  }

  function renderEvidenceTable() {
    const query = evidenceSearch.value.trim().toLowerCase();
    const rows = R.tables.evidence.filter((row) => {
      if (!matchesFilter(row)) return false;
      if (!query) return true;
      return [
        row.id,
        row.authors,
        row.year,
        row.journal,
        row.theme,
        row.main_claim,
        claimsZh[row.id],
        usesZh[row.id],
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });

    byId("evidenceCount").textContent = `显示 ${rows.length} / ${R.tables.evidence.length} 条记录`;
    byId("evidenceRows").innerHTML = rows.length
      ? rows
          .map(
            (row) => `
          <tr>
            <td>
              <div class="paper-meta">
                <strong>${esc(row.authors)}</strong>
                <span>${esc(row.year)} · ${esc(row.journal)}</span>
                ${row.direct_amf_feoc === "yes" ? '<span class="direct-chip">直接 AMF / 矿物证据</span>' : ""}
              </div>
            </td>
            <td><div class="paper-theme">${esc(themeLabels[row.theme] || row.theme)}</div></td>
            <td>${esc(claimsZh[row.id] || row.main_claim)}</td>
            <td>${esc(usesZh[row.id] || row.transfer_use)}</td>
          </tr>`,
          )
          .join("")
      : '<tr class="empty-row"><td colspan="4">没有符合当前筛选条件的记录。</td></tr>';
  }

  scopeFilter.addEventListener("change", renderEvidenceTable);
  evidenceSearch.addEventListener("input", renderEvidenceTable);
  renderEvidenceTable();

  // Methods
  let activeTier = "all";
  let selectedMethodLevel = null;

  function methodSorted() {
    return [...R.methods].sort((a, b) => b.priority_score - a.priority_score || a.level - b.level);
  }

  function renderMethodDetails(level) {
    const method = R.methods.find((item) => item.level === level);
    const container = byId("methodDetails");
    if (!method) {
      container.innerHTML = "";
      return;
    }
    container.innerHTML = `
      <div class="detail-cell">
        <span>回答的问题</span>
        <strong>${esc(method.name)}</strong>
        <p>${esc(method.question)}</p>
      </div>
      <div class="detail-cell">
        <span>关键输出</span>
        <p>${esc(method.primary_output)}</p>
      </div>
      <div class="detail-cell">
        <span>设计评分与边界 · ${esc(method.recommended_tier)}</span>
        <div class="detail-ratings">
          <div><span>因果衔接</span><strong>${method.causal_link}/5</strong></div>
          <div><span>信息增量</span><strong>${method.information_gain}/5</strong></div>
          <div><span>资源负担</span><strong>${method.resource_burden}/5</strong></div>
          <div><span>可及性</span><strong>${method.accessibility}/5</strong></div>
        </div>
        <p style="margin-top:10px">${esc(method.role_note)}</p>
      </div>`;
  }

  function renderMethods() {
    const methods = methodSorted().filter(
      (method) => activeTier === "all" || method.recommended_tier === activeTier,
    );
    if (!methods.some((method) => method.level === selectedMethodLevel)) {
      selectedMethodLevel = methods[0]?.level ?? null;
    }
    byId("methodChart").innerHTML = methods
      .map((method, index) => {
        const causal = (0.35 * method.causal_link) / 5;
        const info = (0.3 * method.information_gain) / 5;
        const feasibility =
          (0.2 * (6 - method.resource_burden) + 0.15 * method.accessibility) / 5;
        const selected = method.level === selectedMethodLevel;
        return `
          <button class="method-row${selected ? " is-selected" : ""}" type="button"
            data-level="${method.level}" aria-expanded="${selected}">
            <span class="method-rank">${String(index + 1).padStart(2, "0")}</span>
            <span class="method-name-wrap">
              <span class="method-name">${esc(method.name)}</span>
              <span class="method-tier">${esc(method.recommended_tier)}</span>
            </span>
            <span class="method-track" aria-hidden="true">
              <span class="method-segment causal" style="width:${causal * 100}%"></span>
              <span class="method-segment info" style="width:${info * 100}%"></span>
              <span class="method-segment feasibility" style="width:${feasibility * 100}%"></span>
            </span>
            <span class="method-score">${method.priority_score.toFixed(2)}</span>
          </button>`;
      })
      .join("");

    byId("methodChart")
      .querySelectorAll(".method-row")
      .forEach((button) => {
        button.addEventListener("click", () => {
          selectedMethodLevel = Number(button.dataset.level);
          renderMethods();
          renderMethodDetails(selectedMethodLevel);
        });
      });
    renderMethodDetails(selectedMethodLevel);
  }

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeTier = button.dataset.tier;
      document.querySelectorAll(".filter-button").forEach((peer) => {
        const active = peer === button;
        peer.classList.toggle("is-active", active);
        peer.setAttribute("aria-pressed", String(active));
      });
      renderMethods();
    });
  });
  renderMethods();

  // Carbon ledger lab
  const ledgerDefaults = {
    newFeoc: 30,
    protectedMaoc: 25,
    priming: 22,
    reductive: 18,
    leaching: 5,
  };
  const ledgerKeys = Object.keys(ledgerDefaults);
  const ledgerFields = {
    newFeoc: ["newFeoc", "newFeocOut"],
    protectedMaoc: ["protectedMaoc", "protectedMaocOut"],
    priming: ["priming", "primingOut"],
    reductive: ["reductive", "reductiveOut"],
    leaching: ["leaching", "leachingOut"],
  };

  function ledgerValues() {
    return Object.fromEntries(
      ledgerKeys.map((key) => [key, Number(byId(ledgerFields[key][0]).value)]),
    );
  }

  function setLedger(values) {
    ledgerKeys.forEach((key) => {
      byId(ledgerFields[key][0]).value = values[key];
    });
    updateLedger();
  }

  function updateLedger() {
    const values = ledgerValues();
    ledgerKeys.forEach((key) => {
      byId(ledgerFields[key][1]).textContent = values[key];
    });
    const gains = values.newFeoc + values.protectedMaoc;
    const losses = values.priming + values.reductive + values.leaching;
    const net = gains - losses;
    const efficiency = gains > 0 ? (net / gains) * 100 : 0;
    const netElement = byId("netResult");
    netElement.textContent = `${net > 0 ? "+" : ""}${fmt(net)}`;
    netElement.classList.toggle("is-negative", net < 0);
    byId("netVerdict").textContent =
      net > 0 ? "净固存情景" : net < 0 ? "净损失情景" : "碳账平衡情景";
    byId("gainResult").textContent = fmt(gains);
    byId("lossResult").textContent = fmt(losses);
    byId("efficiencyResult").textContent = `${fmt(efficiency, 0)}%`;
    byId("equationCheck").textContent = `${gains} − ${losses} = ${net}`;

    const scale = Math.max(gains, losses, 1);
    const gainWidth = (gains / scale) * 100;
    const lossWidth = (losses / scale) * 100;
    byId("ledgerBars").innerHTML = `
      <div class="ledger-bar-row">
        <span>形成</span>
        <div class="ledger-track"><div class="ledger-segment gain" style="width:${gainWidth}%"></div></div>
      </div>
      <div class="ledger-bar-row">
        <span>损失</span>
        <div class="ledger-track"><div class="ledger-segment loss" style="width:${lossWidth}%"></div></div>
      </div>`;
    byId("ledgerBars").setAttribute(
      "aria-label",
      `形成端为 ${gains}，损失端为 ${losses}，净碳平衡为 ${net}`,
    );

    document.querySelectorAll(".preset-button").forEach((button) => {
      const scenario = R.scenarios.find((item) => item.id === button.dataset.scenario);
      const matches =
        scenario &&
        values.newFeoc === scenario.new_feoc &&
        values.protectedMaoc === scenario.protected_maoc &&
        values.priming === scenario.priming_loss &&
        values.reductive === scenario.reductive_release &&
        values.leaching === scenario.leaching_loss;
      button.classList.toggle("is-active", Boolean(matches));
      button.setAttribute("aria-pressed", String(Boolean(matches)));
    });
  }

  byId("scenarioPresets").innerHTML = R.scenarios
    .map(
      (scenario) =>
        `<button class="preset-button" type="button" data-scenario="${esc(scenario.id)}" aria-pressed="false">${esc(scenario.name)}</button>`,
    )
    .join("");

  document.querySelectorAll(".preset-button").forEach((button) => {
    button.addEventListener("click", () => {
      const scenario = R.scenarios.find((item) => item.id === button.dataset.scenario);
      if (!scenario) return;
      setLedger({
        newFeoc: scenario.new_feoc,
        protectedMaoc: scenario.protected_maoc,
        priming: scenario.priming_loss,
        reductive: scenario.reductive_release,
        leaching: scenario.leaching_loss,
      });
    });
  });
  byId("resetLedger").addEventListener("click", () => setLedger(ledgerDefaults));
  ledgerKeys.forEach((key) => {
    byId(ledgerFields[key][0]).addEventListener("input", updateLedger);
  });
  updateLedger();

  // Experiment planner
  const timeLabels = R.tables.factors.filter((row) => row.factor === "time").map((row) => row.level);
  const sentinelLabels = R.tables.factors
    .filter((row) => row.role === "sentinel")
    .map((row) => row.level);
  const amfLabels = R.tables.factors
    .filter((row) => row.factor === "AMF")
    .map((row) => row.level);
  const pLabels = R.tables.factors.filter((row) => row.factor === "P").map((row) => row.level);
  const redoxLabels = R.tables.factors
    .filter((row) => row.factor === "redox")
    .map((row) => row.level);

  const sentinelInputs = [
    ["sentinelBarrier", "菌丝屏障对照"],
    ["sentinelKilled", "灭活菌丝对照"],
    ["sentinelBlank", "空白铁矿物对照"],
  ];

  function plannerState() {
    const replicates = Number(byId("replicateCount").value);
    const timeCount = Number(byId("timepointCount").value);
    const sentinels = sentinelInputs
      .filter(([id]) => byId(id).checked)
      .map(([, label]) => label);
    const corePerTime = amfLabels.length * pLabels.length * redoxLabels.length;
    const core = corePerTime * timeCount * replicates;
    const sentinel = sentinels.length * timeCount * replicates;
    return { replicates, timeCount, sentinels, core, sentinel, total: core + sentinel };
  }

  function updatePlanner() {
    const state = plannerState();
    byId("unitTotal").textContent = fmt(state.total);
    byId("unitEquation").textContent = `核心 ${fmt(state.core)} + 哨兵 ${fmt(state.sentinel)}`;
    byId("coreUnits").textContent = fmt(state.core);
    byId("sentinelUnits").textContent = fmt(state.sentinel);
    const coreWidth = state.total > 0 ? (state.core / state.total) * 100 : 100;
    const sentinelWidth = 100 - coreWidth;
    byId("unitBar").innerHTML = `
      <span class="split-core" style="width:${coreWidth}%"></span>
      <span class="split-sentinel" style="width:${sentinelWidth}%"></span>`;
    byId("unitBar").setAttribute(
      "aria-label",
      `核心单元 ${state.core}，哨兵对照 ${state.sentinel}`,
    );
  }

  ["replicateCount", "timepointCount", ...sentinelInputs.map(([id]) => id)].forEach((id) => {
    byId(id).addEventListener("change", updatePlanner);
  });
  updatePlanner();

  function csvCell(value) {
    const string = String(value ?? "");
    return /[",\r\n]/.test(string) ? `"${string.replaceAll('"', '""')}"` : string;
  }

  function buildPlanRows() {
    const state = plannerState();
    const times = timeLabels.slice(0, state.timeCount);
    const rows = [];
    let index = 0;
    for (const time of times) {
      for (const amf of amfLabels) {
        for (const p of pLabels) {
          for (const redox of redoxLabels) {
            for (let replicate = 1; replicate <= state.replicates; replicate += 1) {
              index += 1;
              rows.push({
                unit_id: `C-${String(index).padStart(3, "0")}`,
                role: "核心因子",
                AMF: amf,
                phosphorus: p,
                redox,
                time,
                replicate,
                plant_chamber: "是",
                hyphal_chamber: "是",
                baseline: "核心碳铁账全套指标",
                deep_samples: replicate <= 2 ? "按极端对比留样：13C-PLFA、铁形态、分子子样" : "不预设机制子样",
                flagship: replicate === 1 && (time === times[0] || time === times[times.length - 1]) ? "候选：NanoSIMS/STXM 或 Mössbauer/XAS" : "",
              });
            }
          }
        }
      }
    }
    for (const time of times) {
      for (const sentinel of state.sentinels) {
        for (let replicate = 1; replicate <= state.replicates; replicate += 1) {
          index += 1;
          rows.push({
            unit_id: `S-${String(index).padStart(3, "0")}`,
            role: "哨兵对照",
            AMF: sentinel,
            phosphorus: "按匹配方案",
            redox: "按匹配方案",
            time,
            replicate,
            plant_chamber: sentinel === "空白铁矿物对照" ? "否" : "按匹配方案",
            hyphal_chamber: "是",
            baseline: "背景、空白、呼吸与铁矿物",
            deep_samples: "只保留匹配对照所需子样",
            flagship: "",
          });
        }
      }
    }
    return rows;
  }

  byId("downloadPlan").addEventListener("click", () => {
    const rows = buildPlanRows();
    const headers = Object.keys(rows[0] || {});
    const headerLabels = [
      "单元编号",
      "角色",
      "AMF 处理",
      "磷处理",
      "氧化还原",
      "时间点",
      "生物学重复",
      "植物室",
      "菌丝室",
      "基础测量",
      "机制子样建议",
      "旗舰验证候选",
    ];
    const lines = [
      headerLabels.map(csvCell).join(","),
      ...rows.map((row) =>
        headers.map((header) => csvCell(row[header])).join(","),
      ),
    ];
    const blob = new Blob([`\uFEFF${lines.join("\r\n")}`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `amf-feoc-experiment-plan-${rows.length}units.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  byId("printReport").addEventListener("click", () => window.print());
})();
