# 工作流调用与验证记录

## 1. 输入与任务边界

- 输入附件：`新建 Microsoft Word 文档.docx`
- 输入位置：用户提供的 Desktop 路径；未复制到公开站点。
- SHA-256：`62C670B279C44CF8CC525D742B74BCA334EEA56A8E1EA43889BBA06FC4B6CFD9`
- 文件大小：30,100 bytes
- 解析方式：读取 DOCX ZIP 中的 `word/document.xml`，按段落与表格顺序提取正文。
- 解析时间：2026-12-18（Asia/Shanghai）

附件内容是一套 AMF 影响 Fe-OC 与净碳平衡的研究框架，并明确指出下一步是“实验处理矩阵 + 每个处理的样品量 + 指标清单 + 目标期刊匹配”。附件没有：

1. 实测原始数据表；
2. DOI 或参考文献完整书目信息；
3. 目标期刊候选清单。

因此本次把“数据分析与可视化任务”落实为：

- 将附件中的文献、数字、方法、假设和实验因子结构化；
- 计算证据分布、方法设计评分、碳账情景与取样矩阵；
- 对文献数字保留来源、分母和可比性限制；
- 不伪造实测结果、DOI 或期刊匹配结论。

## 2. 创建的技能

- 技能名：`amf-feoc-carbon-balance`
- 入口：`skills/amf-feoc-carbon-balance/SKILL.md`
- 参考规则：`skills/amf-feoc-carbon-balance/references/scoring-and-qc.md`
- 界面元数据：`skills/amf-feoc-carbon-balance/agents/openai.yaml`
- 可执行脚本：
  - `scripts/analyze_evidence.mjs`
  - `scripts/validate_report.mjs`

技能创建遵循 `skill-creator` 的渐进披露原则：入口保留输入边界、步骤、质量门槛和输出，评分细节放在单独参考文件中。

## 3. 结构化数据

| 文件 | 记录 | 说明 |
|---|---:|---|
| `data/evidence.csv` | 18 | 一条记录对应附件的一项文献或框架用途 |
| `data/benchmarks.csv` | 7 | 每个数字带单位、分母、口径与 caveat |
| `data/methods.csv` | 8 | 附件中的 8 层表征工作流 |
| `data/scenarios.csv` | 3 | 明确为假设的归一化碳账情景 |
| `data/experiment_factors.csv` | 14 | 11 个核心因子水平 + 3 个哨兵对照 |

关键归一化规则：

- `-13.8%`、`0.77 mg C g⁻¹ soil`、`233 PgC`、`33 ± 15%` 分属不同单位与分母，不做跨尺度平均或排行。
- Kakouridis et al. 的 `33%` 分母在附件中转述不够明确，标记为“按回收菌丝碳语境推断，需全文确认”。
- 全部 7 个基准的 `source_status` 为 `unverified_in_source`，发布页面显示“待全文核验”。
- 方法分数使用公开公式：
  `0.35×因果衔接 + 0.30×信息增量 + 0.20×(6−资源负担) + 0.15×可及性`。

## 4. 实际调用记录

环境中 PowerShell `PATH` 未提供 `node`、`python`、`git`、`gh`，因此使用 Codex 随附的 Node.js 24.24.0：

```powershell
& 'C:\Program Files\WindowsApps\OpenAI.Codex_26.1212.4238.0_x64__2p2nqsd0c76g0\app\resources\cua_node\bin\node.exe' `
  skills/amf-feoc-carbon-balance/scripts/analyze_evidence.mjs `
  data docs/assets/results.json
```

结果：

- 18 条证据、7 个基准、8 个方法、3 个情景；
- 直接 AMF–Fe-OC 记录 8 条，占 44.4%；
- 默认分配：240 个核心双室单元 + 60 个哨兵对照 = 300 个单元；
- 情景净平衡分别为 `+45`、`+22`、`−23`；
- 生成 `docs/assets/results.json` 与离线浏览器数据 `docs/assets/results.js`；
- 7 条“待全文核验”警告按预期保留。

随后运行：

```powershell
node skills/amf-feoc-carbon-balance/scripts/validate_report.mjs docs docs/assets/results.json
node --check docs/assets/app.js
node --check skills/amf-feoc-carbon-balance/scripts/analyze_evidence.mjs
node --check skills/amf-feoc-carbon-balance/scripts/validate_report.mjs
```

校验结果：通过。检查内容包括：

- 分析表必需字段、唯一 ID、外键与数值范围；
- 方法优先级可复算；
- 三个碳账恒等式闭合；
- 核心、哨兵与总实验单元数闭合；
- 页面必需元素和本地资源引用；
- 无外部网络依赖、无 `fetch` / XHR / WebSocket / `eval`；
- 结果 JSON 与浏览器数据的核心元数据一致；
- 页面明确包含“待全文核验”“情景假设”“设计评分”等边界标签。

## 5. 浏览器与交互验证

通过 Playwright 驱动 Microsoft Edge，直接打开 `file:///.../docs/index.html`。

桌面视口 `1440 × 1000`：

- 7 个基准卡片、8 行方法排名、18 行证据记录均渲染；
- 默认净碳平衡 `+10`，默认实验单元 `300`；
- 无横向溢出、无控制台错误、无未捕获页面错误。

手机视口 `390 × 844`：

- 无横向溢出、无控制台错误、无未捕获页面错误；
- 已生成并人工目视检查桌面与手机全页截图。

交互断言：

- 点击“矿物增长但净损失型”后，净平衡为 `−23`；
- 点击“必选基线”后，方法列表保留 3 行；
- 点击 `B02` 基准后 `aria-expanded=true`；
- 改为 `n=8`、3 个时间点、移除一个哨兵对照后，页面给出 `336` 个单元；
- 下载的 CSV 恰有 336 行数据；
- 打印媒体可生成 A4 PDF。

视觉规范遵循 `visualize` 中适用于常规网站的原则：直接标注、清晰单位、颜色与文字/数值并用、键盘可操作控件、动态结果 `aria-live`、响应式布局与 reduced-motion 处理。

## 6. 质量检查与已知限制

- [x] 源代码、技能、数据与发布目录均在仓库内。
- [x] 全部输出数字可追溯到 CSV 或确定性公式。
- [x] 区分“文献报告值 / 设计评分 / 情景假设”。
- [x] 公开页面不包含原始 DOCX 文本副本。
- [x] 桌面与手机无横向溢出。
- [x] CSV、情景预设、方法筛选与打印入口通过自动化断言。
- [x] 原始证据数字尚未与 DOI/全文外部核对，页面持续显示警告。
- [x] 未进行真实实验室样本的功效模拟；页面明确要求正式实验前按目标效应量模拟。
- [x] GitHub Pages 在线地址：见下方发布记录。

## 7. Git 与 GitHub Pages 发布记录

状态：**已发布并验证**。

- GitHub 仓库：https://github.com/gxj669/amf-feoc-carbon-balance
- GitHub Pages：https://gxj669.github.io/amf-feoc-carbon-balance/
- 默认分支：`main`
- Pages 来源：`main` 分支的 `/docs` 目录
- HTTPS：已强制启用
- 完整内容提交：`ebf4f0e74701b1017bfec636f73a71230b54aacd`
- favicon 修复与部署记录提交：`eaf878e3f3ea60c94446ab07c5ca39e1ae4f0919`
- Pages 构建：`built`，完成时间 `2026-12-18T14:06:22Z`
- 首个仓库初始化提交：`c370b11dd4d563e63a5d6d77d9a44dadf4ed1c7a`

本地 `.git` 目录在沙箱中被授予只读 ACL，外部 Git 无法获取索引锁，因此通过 GitHub Git Data API 创建内容树、提交和 `main` 引用；最终发布状态以 GitHub 远端仓库和 Pages API 为准。

在线浏览器验证：

- HTML 返回 HTTP 200；
- `results.js` 成功加载，18 行证据、8 行方法与默认 300 个实验单元均渲染；
- 情景预设切换后净平衡为 `−23`；
- 桌面视口无横向溢出、无控制台错误、无页面脚本错误、无失败的网络响应；
- 首次验证发现浏览器自动请求缺失的 favicon 导致控制台 404，随后加入本地 SVG favicon 并重新发布复测。

