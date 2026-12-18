# AMF–Fe-OC 碳平衡实验室

把一份 AMF、反应性铁结合有机碳（Fe-OC）与净碳平衡研究构想，转成可复现的技能、结构化证据数据、定量分析、交互实验台和 GitHub Pages 静态站点。

核心判断：**Fe-OC 增加不等于生态系统净固碳增加**。报告把新碳形成、矿物保护、激发损失、铁还解释放与淋溶输出分开核算。

## 项目结构

```text
.
├─ skills/amf-feoc-carbon-balance/
│  ├─ SKILL.md                         # 自建工作流入口
│  ├─ agents/openai.yaml               # 技能界面元数据
│  ├─ references/scoring-and-qc.md     # 透明的设计评分与 QC 规则
│  └─ scripts/
│     ├─ analyze_evidence.mjs          # 数据校验、汇总、碳账与分配计算
│     └─ validate_report.mjs           # 静态报告与公式一致性校验
├─ data/
│  ├─ evidence.csv                     # 18 条文献/框架记录
│  ├─ benchmarks.csv                   # 7 个定量基准及分母/限制
│  ├─ methods.csv                      # 8 个表征层级与设计评分
│  ├─ scenarios.csv                    # 3 个明确标注的假设情景
│  └─ experiment_factors.csv           # 核心因子与哨兵对照
├─ analysis/WORKFLOW_LOG.md            # 工作流调用、校验与发布记录
├─ docs/                               # GitHub Pages 发布目录
└─ outputs/                            # 面向交付的 PDF 等摘要文件
```

## 本地复现

项目脚本只依赖 Node.js 18+，网页本身不依赖网络或第三方库。

```powershell
node skills/amf-feoc-carbon-balance/scripts/analyze_evidence.mjs data docs/assets/results.json
node skills/amf-feoc-carbon-balance/scripts/validate_report.mjs docs docs/assets/results.json
node --check docs/assets/app.js
```

也可以直接在浏览器打开 `docs/index.html`。页面通过 `docs/assets/results.js` 读取同一份分析结果，因此 `file://`、普通静态服务器和 GitHub Pages 子路径均可工作。

## 自建技能

技能定义位于 [`skills/amf-feoc-carbon-balance/SKILL.md`](skills/amf-feoc-carbon-balance/SKILL.md)。它规定：

- 输入表字段与证据边界；
- 文献记录、数字、单位和分母的规范化方式；
- 碳账、同位素质量平衡与实验单元计算方法；
- 方法优先级与质量检查规则；
- 静态交互报告的必需内容；
- 校验、发布与停止条件，包括认证不可用时不得虚报部署成功。

本次分析按该技能执行，具体命令和结果见 [`analysis/WORKFLOW_LOG.md`](analysis/WORKFLOW_LOG.md)。

## 数据边界

- 附件没有随附实测原始数据。本项目没有伪造样本观测。
- 18 条证据和 7 个数字基准来自附件文档的结构化提取，均标记为 `unverified_in_source`；正式引用前需核对 DOI、全文、单位与分母。
- 方法优先级是可复算的项目设计评分，不是文献效应量。
- 净碳计算器的预设与滑杆使用归一化假设通量，只用于解释账本结构。

## 发布

GitHub Pages 发布目录为 `docs/`。仓库内的 `.nojekyll` 让静态资源跳过 Jekyll 处理。发布地址与提交信息记录在 `analysis/WORKFLOW_LOG.md`。

- 在线页面：https://gxj669.github.io/amf-feoc-carbon-balance/
- GitHub 仓库：https://github.com/gxj669/amf-feoc-carbon-balance

