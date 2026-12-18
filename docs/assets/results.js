window.AMF_RESULTS = {
  "meta": {
    "generated_at": "2026-12-18T14:05:45.195Z",
    "title": "AMF–Fe-OC 碳平衡证据与实验设计分析",
    "data_dir": "data",
    "evidence_count": 18,
    "benchmark_count": 7,
    "direct_amf_feoc_count": 8,
    "method_count": 8,
    "scenario_count": 3,
    "source_document_numbers": "unverified_in_source"
  },
  "evidence_summary": {
    "by_year": [
      {
        "label": "2007",
        "count": 1
      },
      {
        "label": "2012",
        "count": 1
      },
      {
        "label": "2014",
        "count": 1
      },
      {
        "label": "2016",
        "count": 1
      },
      {
        "label": "2020",
        "count": 2
      },
      {
        "label": "2021",
        "count": 1
      },
      {
        "label": "2022",
        "count": 1
      },
      {
        "label": "2023",
        "count": 3
      },
      {
        "label": "2024",
        "count": 3
      },
      {
        "label": "2025",
        "count": 4
      }
    ],
    "by_theme": [
      {
        "label": "AMF-carbon fate",
        "count": 2
      },
      {
        "label": "AMF-SOC coupling",
        "count": 2
      },
      {
        "label": "AMF-SOC framework",
        "count": 2
      },
      {
        "label": "Fe-OC foundation",
        "count": 2
      },
      {
        "label": "Fe-OC process",
        "count": 2
      },
      {
        "label": "Fe-OC quantification",
        "count": 2
      },
      {
        "label": "AMF-mineral coupling",
        "count": 1
      },
      {
        "label": "Fe-OC global synthesis",
        "count": 1
      },
      {
        "label": "Fe-OC molecular evidence",
        "count": 1
      },
      {
        "label": "Fe-OC spatial evidence",
        "count": 1
      },
      {
        "label": "Fe-rich substrate evidence",
        "count": 1
      },
      {
        "label": "rhizosphere iron process",
        "count": 1
      }
    ],
    "by_scope": [
      {
        "label": "amf_mechanism",
        "count": 6
      },
      {
        "label": "mechanism",
        "count": 5
      },
      {
        "label": "conceptual",
        "count": 3
      },
      {
        "label": "method",
        "count": 3
      },
      {
        "label": "global_estimate",
        "count": 1
      }
    ],
    "by_journal": [
      {
        "label": "Nature Communications",
        "count": 4
      },
      {
        "label": "New Phytologist",
        "count": 4
      },
      {
        "label": "Biogeosciences",
        "count": 2
      },
      {
        "label": "Biology and Fertility of Soils",
        "count": 1
      },
      {
        "label": "Communications Earth & Environment",
        "count": 1
      },
      {
        "label": "Geochimica et Cosmochimica Acta",
        "count": 1
      },
      {
        "label": "Geoderma",
        "count": 1
      },
      {
        "label": "Global Change Biology",
        "count": 1
      },
      {
        "label": "Nature",
        "count": 1
      },
      {
        "label": "Soil Biology and Biochemistry",
        "count": 1
      },
      {
        "label": "Water Research X",
        "count": 1
      }
    ],
    "direct_share": 0.444
  },
  "benchmarks": [
    {
      "id": "B01",
      "evidence_id": "E02",
      "metric": "Change in total SOC under one AMF treatment",
      "value": -13.8,
      "uncertainty": null,
      "unit": "%",
      "denominator": "Total SOC",
      "comparison_group": "Single AMF treatment vs comparator reported by the study",
      "caveat": "Study-specific result; do not generalize to all AMF systems.",
      "source_status": "unverified_in_source"
    },
    {
      "id": "B02",
      "evidence_id": "E03",
      "metric": "Hyphal-derived carbon recovered in soil",
      "value": 0.77,
      "uncertainty": null,
      "unit": "mg C g-1 soil",
      "denominator": "Dry soil",
      "comparison_group": "Hyphal carbon recovery in the experiment",
      "caveat": "Concentration, not an annual flux or total stock.",
      "source_status": "unverified_in_source"
    },
    {
      "id": "B03",
      "evidence_id": "E03",
      "metric": "Hyphal carbon entering occluded or mineral-associated pools",
      "value": 33,
      "uncertainty": null,
      "unit": "%",
      "denominator": "Recovered hyphal carbon (context inferred; verify full text)",
      "comparison_group": "Occluded + mineral-associated pools",
      "caveat": "Denominator requires full-text confirmation before external citation.",
      "source_status": "unverified_in_source"
    },
    {
      "id": "B04",
      "evidence_id": "E09",
      "metric": "Fe-OC share of total organic carbon",
      "value": 37.8,
      "uncertainty": null,
      "unit": "%",
      "denominator": "TOC",
      "comparison_group": "Forest-soil mean reported in the study",
      "caveat": "Protocol-specific operational Fe-OC and forest-soil sample.",
      "source_status": "unverified_in_source"
    },
    {
      "id": "B05",
      "evidence_id": "E12",
      "metric": "Global soil profiles synthesized",
      "value": 3395,
      "uncertainty": null,
      "unit": "profiles",
      "denominator": "Included global soil profiles",
      "comparison_group": "Global synthesis coverage",
      "caveat": "Sample size, not a response metric.",
      "source_status": "unverified_in_source"
    },
    {
      "id": "B06",
      "evidence_id": "E12",
      "metric": "Global surface OC-Fe stock",
      "value": 233,
      "uncertainty": null,
      "unit": "PgC",
      "denominator": "Global surface soil estimate",
      "comparison_group": "Surface OC-Fe stock",
      "caveat": "Stock estimate; do not compare numerically with concentrations.",
      "source_status": "unverified_in_source"
    },
    {
      "id": "B07",
      "evidence_id": "E12",
      "metric": "Global surface OC-Fe share of SOC",
      "value": 33,
      "uncertainty": 15,
      "unit": "%",
      "denominator": "Global surface SOC",
      "comparison_group": "Mean ± reported spread",
      "caveat": "The source reports 33±15%; do not combine with study-specific percentages.",
      "source_status": "unverified_in_source"
    }
  ],
  "methods": [
    {
      "level": 1,
      "name": "13C/14C 标记与呼吸质量平衡",
      "question": "新碳有多少进入各库？多少以呼吸或淋溶离开？",
      "primary_output": "新碳回收率；激发效应；净碳平衡",
      "recommended_tier": "必选基线",
      "causal_link": 5,
      "information_gain": 5,
      "resource_burden": 4,
      "accessibility": 2,
      "role_note": "区分新近光合碳与原有 SOC，并闭合损失账。",
      "priority_score": 3.95,
      "priority_rating": 0.79
    },
    {
      "level": 2,
      "name": "AMF 功能与群落表征",
      "question": "哪类 AMF、何种菌丝状态与 Fe-OC 形成有关？",
      "primary_output": "侵染率；根外菌丝长度；PLFA/NLFA；群落组成",
      "recommended_tier": "必选基线",
      "causal_link": 5,
      "information_gain": 4,
      "resource_burden": 2,
      "accessibility": 4,
      "role_note": "解释 AMF 处理为何有效，避免把接种液效应误认作菌丝效应。",
      "priority_score": 4.35,
      "priority_rating": 0.87
    },
    {
      "level": 3,
      "name": "菌丝碳去向 SIP/组学",
      "question": "菌丝来源碳被哪些微生物利用，是否进入 Fe-OC？",
      "primary_output": "13C-PLFA；SIP；宏组学",
      "recommended_tier": "机制深化",
      "causal_link": 4,
      "information_gain": 5,
      "resource_burden": 4,
      "accessibility": 2,
      "role_note": "连接菌丝碳输入与食物网再加工。",
      "priority_score": 3.6,
      "priority_rating": 0.72
    },
    {
      "level": 4,
      "name": "铁形态与相变",
      "question": "铁是短程有序、络合、还原还是结晶态？",
      "primary_output": "Feo/Fep/FeR；Fe(II)/Fe(III)；Mössbauer；XAS",
      "recommended_tier": "主轴增强",
      "causal_link": 5,
      "information_gain": 5,
      "resource_burden": 4,
      "accessibility": 2,
      "role_note": "没有铁形态，就无法判断反应性铁矿物是否只是总量变化。",
      "priority_score": 3.95,
      "priority_rating": 0.79
    },
    {
      "level": 5,
      "name": "Fe-OC 操作定量",
      "question": "有多少 OC 与反应性铁结合？方法回收率如何？",
      "primary_output": "Fe-OC；fFe-OC；OC:Fe；空白与回收率",
      "recommended_tier": "必选基线",
      "causal_link": 5,
      "information_gain": 4,
      "resource_burden": 2,
      "accessibility": 4,
      "role_note": "这是核心响应变量，但必须固定 CBD 方案与干燥方式。",
      "priority_score": 4.35,
      "priority_rating": 0.87
    },
    {
      "level": 6,
      "name": "分子选择性",
      "question": "哪些分子优先与铁结合？",
      "primary_output": "FT-ICR-MS；NMR；FTIR；NEXAFS；靶向 MS",
      "recommended_tier": "机制深化",
      "causal_link": 4,
      "information_gain": 3,
      "resource_burden": 4,
      "accessibility": 2,
      "role_note": "解释选择性，但不能把提取 DOM 直接当作原位矿物表面组成。",
      "priority_score": 3,
      "priority_rating": 0.6
    },
    {
      "level": 7,
      "name": "纳米尺度共定位",
      "question": "新碳与铁是否在亚微米尺度真实共定位？",
      "primary_output": "NanoSIMS；STXM-NEXAFS；纳米 CT；TEM-EDS/EELS",
      "recommended_tier": "旗舰证据",
      "causal_link": 5,
      "information_gain": 5,
      "resource_burden": 5,
      "accessibility": 1,
      "role_note": "代表样品上验证真实结合与空间异质性，不宜全样本铺开。",
      "priority_score": 3.6,
      "priority_rating": 0.72
    },
    {
      "level": 8,
      "name": "原位微环境",
      "question": "菌丝际是否出现低氧、酸化或 Fe(II) 富集？",
      "primary_output": "DGT；平面光极；微电极；根箱/菌丝室",
      "recommended_tier": "机制深化",
      "causal_link": 3,
      "information_gain": 4,
      "resource_burden": 3,
      "accessibility": 3,
      "role_note": "解释 Fe-OC 为什么在看似形成之后又被释放。",
      "priority_score": 3.3,
      "priority_rating": 0.66
    }
  ],
  "method_summary": {
    "by_tier": [
      {
        "label": "必选基线",
        "count": 3
      },
      {
        "label": "机制深化",
        "count": 3
      },
      {
        "label": "旗舰证据",
        "count": 1
      },
      {
        "label": "主轴增强",
        "count": 1
      }
    ],
    "top_three": [
      "AMF 功能与群落表征",
      "Fe-OC 操作定量",
      "13C/14C 标记与呼吸质量平衡"
    ],
    "scoring_formula": "0.35×causal_link + 0.30×information_gain + 0.20×(6−resource_burden) + 0.15×accessibility",
    "rating_type": "transparent_design_judgment_not_measurement"
  },
  "scenarios": [
    {
      "id": "S01",
      "name": "形成主导型",
      "new_feoc": 45,
      "protected_maoc": 35,
      "priming_loss": 20,
      "reductive_release": 10,
      "leaching_loss": 5,
      "interpretation": "新 Fe-OC 与矿物保护均较强，且损失受限；净平衡为正。",
      "gains": 80,
      "losses": 35,
      "net": 45,
      "retention_efficiency": 0.563
    },
    {
      "id": "S02",
      "name": "保护抵消型",
      "new_feoc": 20,
      "protected_maoc": 50,
      "priming_loss": 15,
      "reductive_release": 25,
      "leaching_loss": 8,
      "interpretation": "新 Fe-OC 较低，但非铁结合的矿物保护较强；总量仍可能净增加。",
      "gains": 70,
      "losses": 48,
      "net": 22,
      "retention_efficiency": 0.314
    },
    {
      "id": "S03",
      "name": "矿物增长但净损失型",
      "new_feoc": 30,
      "protected_maoc": 10,
      "priming_loss": 35,
      "reductive_release": 20,
      "leaching_loss": 8,
      "interpretation": "Fe-OC 可以增加，但激发效应、铁还原与淋溶叠加后净平衡为负。",
      "gains": 40,
      "losses": 63,
      "net": -23,
      "retention_efficiency": -0.575
    }
  ],
  "allocation": {
    "amf_levels": 2,
    "p_levels": 2,
    "redox_levels": 3,
    "time_levels": 4,
    "sentinel_levels": 3,
    "default_replicates": 5,
    "core_units": 240,
    "sentinel_units": 60,
    "total_units": 300,
    "formula": "(AMF × P × redox + sentinels) × time × replicates"
  },
  "tables": {
    "evidence": [
      {
        "id": "E01",
        "year": "2023",
        "authors": "Li et al.",
        "journal": "Global Change Biology",
        "theme": "AMF-mineral coupling",
        "claim_scope": "amf_mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "Increased reactive iron and DOC may coincide with lower mineral-associated organic carbon.",
        "transfer_use": "Competing hypothesis: mineral gain does not guarantee net carbon gain."
      },
      {
        "id": "E02",
        "year": "2023",
        "authors": "Horsch et al.",
        "journal": "New Phytologist",
        "theme": "AMF-carbon fate",
        "claim_scope": "amf_mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "A single AMF treatment changed total SOC while fungal carbon still entered MAOC.",
        "transfer_use": "Design paired loss and formation accounting."
      },
      {
        "id": "E03",
        "year": "2024",
        "authors": "Kakouridis et al.",
        "journal": "New Phytologist",
        "theme": "AMF-carbon fate",
        "claim_scope": "amf_mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "A two-compartment air gap, isotope tracing, NanoSIMS, density fractions, NMR, and SIP tracked hyphal carbon into soil pools.",
        "transfer_use": "Core design and analytical-chain precedent."
      },
      {
        "id": "E04",
        "year": "2023",
        "authors": "Wu et al.",
        "journal": "New Phytologist",
        "theme": "AMF-SOC framework",
        "claim_scope": "conceptual",
        "direct_amf_feoc": "yes",
        "main_claim": "AMF-mediated soil organic matter follows generation, reprocessing, restructuring, and stabilization.",
        "transfer_use": "Use as introduction and process-model structure."
      },
      {
        "id": "E05",
        "year": "2024",
        "authors": "Tao & Liu",
        "journal": "Biology and Fertility of Soils",
        "theme": "AMF-SOC coupling",
        "claim_scope": "amf_mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "Meta-analysis identifies initial SOC, pH, and root type as moderators of AMF-associated SOC turnover.",
        "transfer_use": "Use for moderator analysis and context stratification."
      },
      {
        "id": "E06",
        "year": "2025",
        "authors": "Xiao et al.",
        "journal": "New Phytologist",
        "theme": "AMF-SOC coupling",
        "claim_scope": "amf_mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "A dual-label litter study and meta-analysis separated plant nutrient acquisition from organic-matter carbon loss.",
        "transfer_use": "Test whether nutrient benefits and carbon losses can be decoupled."
      },
      {
        "id": "E07",
        "year": "2012",
        "authors": "Lalonde et al.",
        "journal": "Nature",
        "theme": "Fe-OC foundation",
        "claim_scope": "conceptual",
        "direct_amf_feoc": "no",
        "main_claim": "The rusty-sink concept links reactive iron to organic-carbon preservation.",
        "transfer_use": "Theoretical origin."
      },
      {
        "id": "E08",
        "year": "2007",
        "authors": "Wagai & Mayer",
        "journal": "Geochimica et Cosmochimica Acta",
        "theme": "Fe-OC foundation",
        "claim_scope": "mechanism",
        "direct_amf_feoc": "no",
        "main_claim": "Hydrous iron oxides can stabilize organic matter through adsorption.",
        "transfer_use": "Support the adsorption Fe-OC hypothesis."
      },
      {
        "id": "E09",
        "year": "2016",
        "authors": "Zhao et al.",
        "journal": "Biogeosciences",
        "theme": "Fe-OC quantification",
        "claim_scope": "method",
        "direct_amf_feoc": "no",
        "main_claim": "Forest-soil Fe-OC was quantified with CBD and ATR-FTIR, NEXAFS, and delta-13C.",
        "transfer_use": "Operational Fe-OC measurement precedent."
      },
      {
        "id": "E10",
        "year": "2021",
        "authors": "Fisher et al.",
        "journal": "Biogeosciences",
        "theme": "Fe-OC quantification",
        "claim_scope": "method",
        "direct_amf_feoc": "no",
        "main_claim": "CBD extraction conditions affect Fe-OC extractability, limiting direct comparison across protocols.",
        "transfer_use": "Mandatory method and comparability caveat."
      },
      {
        "id": "E11",
        "year": "2020",
        "authors": "Chen et al.",
        "journal": "Nature Communications",
        "theme": "Fe-OC process",
        "claim_scope": "mechanism",
        "direct_amf_feoc": "no",
        "main_claim": "Iron can protect organic matter under static oxic conditions, while low oxygen and redox fluctuation promote mineralization.",
        "transfer_use": "Design redox and moisture contrasts."
      },
      {
        "id": "E12",
        "year": "2024",
        "authors": "Jia et al.",
        "journal": "Nature Communications",
        "theme": "Fe-OC global synthesis",
        "claim_scope": "global_estimate",
        "direct_amf_feoc": "no",
        "main_claim": "A 3,395-profile global synthesis estimated surface OC-Fe stocks and share of SOC.",
        "transfer_use": "Global background and stock-scale comparison."
      },
      {
        "id": "E13",
        "year": "2025",
        "authors": "Bolscher et al.",
        "journal": "Nature Communications",
        "theme": "Fe-OC process",
        "claim_scope": "conceptual",
        "direct_amf_feoc": "no",
        "main_claim": "Rhizosphere processes can disrupt mineral-organic associations along a vulnerability spectrum.",
        "transfer_use": "Treat Fe-OC as a dynamic vulnerability continuum."
      },
      {
        "id": "E14",
        "year": "2014",
        "authors": "Vogel et al.",
        "journal": "Nature Communications",
        "theme": "Fe-OC spatial evidence",
        "claim_scope": "mechanism",
        "direct_amf_feoc": "no",
        "main_claim": "NanoSIMS and isotope tracing show submicron hotspots and heterogeneous mineral-surface participation.",
        "transfer_use": "Support submicron colocalization design."
      },
      {
        "id": "E15",
        "year": "2022",
        "authors": "Li et al.",
        "journal": "Geoderma",
        "theme": "Fe-rich substrate evidence",
        "claim_scope": "mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "AMF treatment of iron-ore tailings linked carboxyl-rich organic matter and Fe/Si mineral associations.",
        "transfer_use": "Precedent for Fe-rich substrate mechanism chains."
      },
      {
        "id": "E16",
        "year": "2020",
        "authors": "Duan et al.",
        "journal": "Soil Biology and Biochemistry",
        "theme": "rhizosphere iron process",
        "claim_scope": "mechanism",
        "direct_amf_feoc": "no",
        "main_claim": "In situ rhizobox sampling linked rhizosphere iron, Fe-OC, and iron-reducing bacteria.",
        "transfer_use": "Guide rhizosphere/non-rhizosphere field contrasts."
      },
      {
        "id": "E17",
        "year": "2025",
        "authors": "Zheng et al.",
        "journal": "Water Research X",
        "theme": "Fe-OC molecular evidence",
        "claim_scope": "method",
        "direct_amf_feoc": "no",
        "main_claim": "Modified CBD, spectroscopy, FT-ICR-MS, and stable isotopes characterized wetland Fe-OC.",
        "transfer_use": "Template for molecular characterization in restored systems."
      },
      {
        "id": "E18",
        "year": "2025",
        "authors": "Ao et al.",
        "journal": "Communications Earth & Environment",
        "theme": "AMF-SOC framework",
        "claim_scope": "amf_mechanism",
        "direct_amf_feoc": "yes",
        "main_claim": "AMF diversity, GRSP, amino sugars, and lignin phenols were connected to POC/MAOC.",
        "transfer_use": "Borrow plant- and microbial-source contribution partitioning."
      }
    ],
    "methods": [
      {
        "level": 1,
        "name": "13C/14C 标记与呼吸质量平衡",
        "question": "新碳有多少进入各库？多少以呼吸或淋溶离开？",
        "primary_output": "新碳回收率；激发效应；净碳平衡",
        "recommended_tier": "必选基线",
        "causal_link": 5,
        "information_gain": 5,
        "resource_burden": 4,
        "accessibility": 2,
        "role_note": "区分新近光合碳与原有 SOC，并闭合损失账。",
        "priority_score": 3.95,
        "priority_rating": 0.79
      },
      {
        "level": 2,
        "name": "AMF 功能与群落表征",
        "question": "哪类 AMF、何种菌丝状态与 Fe-OC 形成有关？",
        "primary_output": "侵染率；根外菌丝长度；PLFA/NLFA；群落组成",
        "recommended_tier": "必选基线",
        "causal_link": 5,
        "information_gain": 4,
        "resource_burden": 2,
        "accessibility": 4,
        "role_note": "解释 AMF 处理为何有效，避免把接种液效应误认作菌丝效应。",
        "priority_score": 4.35,
        "priority_rating": 0.87
      },
      {
        "level": 3,
        "name": "菌丝碳去向 SIP/组学",
        "question": "菌丝来源碳被哪些微生物利用，是否进入 Fe-OC？",
        "primary_output": "13C-PLFA；SIP；宏组学",
        "recommended_tier": "机制深化",
        "causal_link": 4,
        "information_gain": 5,
        "resource_burden": 4,
        "accessibility": 2,
        "role_note": "连接菌丝碳输入与食物网再加工。",
        "priority_score": 3.6,
        "priority_rating": 0.72
      },
      {
        "level": 4,
        "name": "铁形态与相变",
        "question": "铁是短程有序、络合、还原还是结晶态？",
        "primary_output": "Feo/Fep/FeR；Fe(II)/Fe(III)；Mössbauer；XAS",
        "recommended_tier": "主轴增强",
        "causal_link": 5,
        "information_gain": 5,
        "resource_burden": 4,
        "accessibility": 2,
        "role_note": "没有铁形态，就无法判断反应性铁矿物是否只是总量变化。",
        "priority_score": 3.95,
        "priority_rating": 0.79
      },
      {
        "level": 5,
        "name": "Fe-OC 操作定量",
        "question": "有多少 OC 与反应性铁结合？方法回收率如何？",
        "primary_output": "Fe-OC；fFe-OC；OC:Fe；空白与回收率",
        "recommended_tier": "必选基线",
        "causal_link": 5,
        "information_gain": 4,
        "resource_burden": 2,
        "accessibility": 4,
        "role_note": "这是核心响应变量，但必须固定 CBD 方案与干燥方式。",
        "priority_score": 4.35,
        "priority_rating": 0.87
      },
      {
        "level": 6,
        "name": "分子选择性",
        "question": "哪些分子优先与铁结合？",
        "primary_output": "FT-ICR-MS；NMR；FTIR；NEXAFS；靶向 MS",
        "recommended_tier": "机制深化",
        "causal_link": 4,
        "information_gain": 3,
        "resource_burden": 4,
        "accessibility": 2,
        "role_note": "解释选择性，但不能把提取 DOM 直接当作原位矿物表面组成。",
        "priority_score": 3,
        "priority_rating": 0.6
      },
      {
        "level": 7,
        "name": "纳米尺度共定位",
        "question": "新碳与铁是否在亚微米尺度真实共定位？",
        "primary_output": "NanoSIMS；STXM-NEXAFS；纳米 CT；TEM-EDS/EELS",
        "recommended_tier": "旗舰证据",
        "causal_link": 5,
        "information_gain": 5,
        "resource_burden": 5,
        "accessibility": 1,
        "role_note": "代表样品上验证真实结合与空间异质性，不宜全样本铺开。",
        "priority_score": 3.6,
        "priority_rating": 0.72
      },
      {
        "level": 8,
        "name": "原位微环境",
        "question": "菌丝际是否出现低氧、酸化或 Fe(II) 富集？",
        "primary_output": "DGT；平面光极；微电极；根箱/菌丝室",
        "recommended_tier": "机制深化",
        "causal_link": 3,
        "information_gain": 4,
        "resource_burden": 3,
        "accessibility": 3,
        "role_note": "解释 Fe-OC 为什么在看似形成之后又被释放。",
        "priority_score": 3.3,
        "priority_rating": 0.66
      }
    ],
    "benchmarks": [
      {
        "id": "B01",
        "evidence_id": "E02",
        "metric": "Change in total SOC under one AMF treatment",
        "value": "-13.8",
        "uncertainty": "",
        "unit": "%",
        "denominator": "Total SOC",
        "comparison_group": "Single AMF treatment vs comparator reported by the study",
        "caveat": "Study-specific result; do not generalize to all AMF systems.",
        "source_status": "unverified_in_source"
      },
      {
        "id": "B02",
        "evidence_id": "E03",
        "metric": "Hyphal-derived carbon recovered in soil",
        "value": "0.77",
        "uncertainty": "",
        "unit": "mg C g-1 soil",
        "denominator": "Dry soil",
        "comparison_group": "Hyphal carbon recovery in the experiment",
        "caveat": "Concentration, not an annual flux or total stock.",
        "source_status": "unverified_in_source"
      },
      {
        "id": "B03",
        "evidence_id": "E03",
        "metric": "Hyphal carbon entering occluded or mineral-associated pools",
        "value": "33",
        "uncertainty": "",
        "unit": "%",
        "denominator": "Recovered hyphal carbon (context inferred; verify full text)",
        "comparison_group": "Occluded + mineral-associated pools",
        "caveat": "Denominator requires full-text confirmation before external citation.",
        "source_status": "unverified_in_source"
      },
      {
        "id": "B04",
        "evidence_id": "E09",
        "metric": "Fe-OC share of total organic carbon",
        "value": "37.8",
        "uncertainty": "",
        "unit": "%",
        "denominator": "TOC",
        "comparison_group": "Forest-soil mean reported in the study",
        "caveat": "Protocol-specific operational Fe-OC and forest-soil sample.",
        "source_status": "unverified_in_source"
      },
      {
        "id": "B05",
        "evidence_id": "E12",
        "metric": "Global soil profiles synthesized",
        "value": "3395",
        "uncertainty": "",
        "unit": "profiles",
        "denominator": "Included global soil profiles",
        "comparison_group": "Global synthesis coverage",
        "caveat": "Sample size, not a response metric.",
        "source_status": "unverified_in_source"
      },
      {
        "id": "B06",
        "evidence_id": "E12",
        "metric": "Global surface OC-Fe stock",
        "value": "233",
        "uncertainty": "",
        "unit": "PgC",
        "denominator": "Global surface soil estimate",
        "comparison_group": "Surface OC-Fe stock",
        "caveat": "Stock estimate; do not compare numerically with concentrations.",
        "source_status": "unverified_in_source"
      },
      {
        "id": "B07",
        "evidence_id": "E12",
        "metric": "Global surface OC-Fe share of SOC",
        "value": "33",
        "uncertainty": "15",
        "unit": "%",
        "denominator": "Global surface SOC",
        "comparison_group": "Mean ± reported spread",
        "caveat": "The source reports 33±15%; do not combine with study-specific percentages.",
        "source_status": "unverified_in_source"
      }
    ],
    "scenarios": [
      {
        "id": "S01",
        "name": "形成主导型",
        "new_feoc": 45,
        "protected_maoc": 35,
        "priming_loss": 20,
        "reductive_release": 10,
        "leaching_loss": 5,
        "interpretation": "新 Fe-OC 与矿物保护均较强，且损失受限；净平衡为正。",
        "gains": 80,
        "losses": 35,
        "net": 45,
        "retention_efficiency": 0.563
      },
      {
        "id": "S02",
        "name": "保护抵消型",
        "new_feoc": 20,
        "protected_maoc": 50,
        "priming_loss": 15,
        "reductive_release": 25,
        "leaching_loss": 8,
        "interpretation": "新 Fe-OC 较低，但非铁结合的矿物保护较强；总量仍可能净增加。",
        "gains": 70,
        "losses": 48,
        "net": 22,
        "retention_efficiency": 0.314
      },
      {
        "id": "S03",
        "name": "矿物增长但净损失型",
        "new_feoc": 30,
        "protected_maoc": 10,
        "priming_loss": 35,
        "reductive_release": 20,
        "leaching_loss": 8,
        "interpretation": "Fe-OC 可以增加，但激发效应、铁还原与淋溶叠加后净平衡为负。",
        "gains": 40,
        "losses": 63,
        "net": -23,
        "retention_efficiency": -0.575
      }
    ],
    "factors": [
      {
        "factor": "AMF",
        "level": "活性 AMF 接种",
        "role": "core",
        "notes": "与过滤接种液对照匹配养分和非目标微生物背景。"
      },
      {
        "factor": "AMF",
        "level": "过滤接种液对照",
        "role": "core",
        "notes": "提供 AMF 效应减去背景接种液效应的比较基线。"
      },
      {
        "factor": "P",
        "level": "低磷",
        "role": "core",
        "notes": "与高磷成对设置，区分 AMF 磷获取效应。"
      },
      {
        "factor": "P",
        "level": "高磷",
        "role": "core",
        "notes": "所用磷形态、剂量与缓冲方式必须在方案中预注册。"
      },
      {
        "factor": "redox",
        "level": "持续好氧",
        "role": "core",
        "notes": "作为静态好氧参照。"
      },
      {
        "factor": "redox",
        "level": "干湿交替",
        "role": "core",
        "notes": "用于检验氧化还原波动。"
      },
      {
        "factor": "redox",
        "level": "低氧/淹水",
        "role": "core",
        "notes": "用于检验 Fe(III) 还原与 Fe-OC 释放。"
      },
      {
        "factor": "time",
        "level": "T0 基线",
        "role": "core",
        "notes": "破坏性取样前的初始库存；是否建模为独立因子需锁定分析计划。"
      },
      {
        "factor": "time",
        "level": "T1 小时级",
        "role": "core",
        "notes": "捕捉快速根际与菌丝响应。"
      },
      {
        "factor": "time",
        "level": "T2 天级",
        "role": "core",
        "notes": "捕捉早期 Fe-OC 形成与呼吸损失。"
      },
      {
        "factor": "time",
        "level": "T3 周级",
        "role": "core",
        "notes": "捕捉矿物转化与净平衡趋势。"
      },
      {
        "factor": "sentinel",
        "level": "菌丝屏障对照",
        "role": "sentinel",
        "notes": "阻断根外菌丝进入菌丝室。"
      },
      {
        "factor": "sentinel",
        "level": "灭活菌丝对照",
        "role": "sentinel",
        "notes": "区分活体菌丝过程与残体/吸附背景。"
      },
      {
        "factor": "sentinel",
        "level": "空白铁矿物对照",
        "role": "sentinel",
        "notes": "无植物的铁矿物侧背景与灭菌/非生物过程对照。"
      }
    ]
  },
  "validation": {
    "errors": [],
    "warnings": [
      "B01 is document-derived and still requires full-text/DOI verification.",
      "B02 is document-derived and still requires full-text/DOI verification.",
      "B03 is document-derived and still requires full-text/DOI verification.",
      "B04 is document-derived and still requires full-text/DOI verification.",
      "B05 is document-derived and still requires full-text/DOI verification.",
      "B06 is document-derived and still requires full-text/DOI verification.",
      "B07 is document-derived and still requires full-text/DOI verification."
    ],
    "passed": true
  }
};
