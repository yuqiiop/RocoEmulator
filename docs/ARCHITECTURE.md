# 架构说明

RocoEmulator 是无需构建步骤的静态前端。`index.html` 按固定顺序加载脚本，所有规则计算在浏览器内完成，不发起网络请求。

## 运行时脚本

`index.html` 的加载顺序：

1. `assets/index.js`：WebP 素材索引 `webp`，键到相对路径的映射。
2. `data.js`：基础图鉴数据，导出 `D`、`M`、`T`、`E`、`info`、`gear`、`simple`、`passives`。
3. `leaders.js`：首领形态与关联数据，导出 `forms`、`links`、`prev`、`legend`、`bloods`。
4. `gear.js`、`effects.js`、`items.js`、`skills.js`：装备、效果、道具与技能规则。
5. `mechanics.js`：特性、印记、星陨、离场、巧变、迸发等机制实现。
6. `engine.js`：对战状态与回合结算核心。
7. `icons.js`、`art.js`、`dex.js`：图标、像素立绘与图鉴查询。
8. `panels.js`、`ui.js`：面板、提示、记录与导出。
9. `stage.js`、`meadow.js`、`signals.js`、`arena.js`：场景绘制、状态图标与备战/对战界面。

## 数据规模

- `D`：496 个基础形态。
- `forms`：44 条首领形态。
- `info`：608 条技能资料。
- `T`：18 个系别。
- `assets/`：1717 张 WebP 素材与 `index.js` 索引。

## 页面状态

- `home`：首页，选择 PvE 人机、EvE 观战或 PvP 双人。
- `preparing`：备战，配置双方阵容、道具与设置。
- `playing`：对战，显示场上状态、行动指令与战斗记录。

模式在首页确定；备战页显示当前模式，对战页不显示模式切换入口。

覆盖率报告位于 `docs/reports/`：

- `skills-v18.csv`：608 条技能的结算状态、系别、类别、能耗、威力与说明。
- `traits-v22.csv`：540 个形态的特性与接入状态。

## 测试

- `tools/run-tests.mjs`：按运行时顺序拼接引擎脚本与测试文件，通过 Node 执行。
- `tests/test.js`：引擎回归用例。
- `tests/examples.js`：固定场景的时序输出。
- `tests/coverage.js`、`tests/trait-coverage.js`：导出覆盖率 CSV。
- `tests/browser_check.py`：使用 Playwright 在断网模式下执行完整界面回归。
- `tests/visual_check.py`：多视口布局与触屏状态提示检查。

## 素材构建

`tools/build_assets.py` 从仓库根目录的 `附加图标.zip` 读取索引与 WebP，写入 `assets/` 并生成 `assets/index.js`。运行时素材已提交，构建脚本仅在更新素材时使用。

## 部署

`.github/workflows/pages.yml` 在推送到 `main` 时执行引擎回归，随后仅将 `index.html`、样式、运行时脚本与 `assets/` 打包为 Pages 产物并部署。测试、工具、文档与原始压缩包不进入线上站点。
