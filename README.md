# RocoEmulator

洛克王国世界回合制对战模拟器。纯静态前端，入口为 [index.html](index.html)，可离线运行。

在线页面：<http://bunny.new.tg/RocoEmulator/>

GitHub Pages 项目地址：<https://yuqiiop.github.io/RocoEmulator/>（会跳转到上面的自定义域）

![对战界面](docs/screenshots/battle.webp)

## 功能

- 三种模式：PvE 人机、EvE 观战、PvP 同设备双人。
- 图鉴数据：608 条技能资料，其中 606 条可参与结算，2 条仅展示；18 个系别；496 个基础形态与 44 条首领形态。
- 特性覆盖：540 个形态均有对应特性执行逻辑（496 个基础形态 + 44 个首领形态）。
- 本地素材：1717 张 WebP，包含立绘、头像、技能图标、系别图标与界面图标。
- 回合机制：先手、应对、蓄力、连击、星陨、异常、印记、传动、首领化、愿力冲击、巧变、迸发等。
- 复盘导出：逐回合记录双方提交、行动前与结算后的状态及事件顺序，支持导出 JSON。
- 本地存储：阵容、设置与音效开关保存在当前浏览器；对局记录仅在当前页面会话中保留。

## 运行

直接双击 `index.html` 即可离线运行，保持目录结构完整。

也可以在本目录启动静态服务器：

```sh
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

## 使用

1. 打开 `index.html`，选择 PvE 人机、EvE 观战或 PvP 双人。
2. 双方分别选择阵容。点击「编辑阵容」可调整成员、首发、配招、道具、血脉、性格、个体值与体重。
3. 点击「开始对战」。对战中可查看技能详情、克制关系、伤害预估、状态图标与队伍详情。
4. 通过「记录」「复盘」查看过程，使用「导出」保存当前对局 JSON。

## 项目结构

```text
.
├── index.html              入口页面
├── arena.css / meadow.css  界面样式
├── *.js                    运行时脚本（数据、规则、引擎、界面）
├── assets/                 本地 WebP 素材与索引
├── tests/                  引擎回归、覆盖率导出、浏览器回归
├── tools/                  测试运行器与素材重建脚本
├── docs/                   架构说明、覆盖率报告、截图
├── .github/workflows/      GitHub Pages 部署流程
├── package.json
└── run.sh
```

运行时脚本加载顺序见 `index.html`，模块说明见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 测试

引擎回归不依赖第三方包，需要 Node.js 18 或更高版本：

```sh
node tools/run-tests.mjs
# 或
npm test
# 或 POSIX shell
sh run.sh
```

固定场景示例：

```sh
node tools/run-tests.mjs examples.js
```

重新导出覆盖率报告：

```sh
node tools/run-tests.mjs coverage.js > docs/reports/skills-v18.csv
node tools/run-tests.mjs trait-coverage.js > docs/reports/traits-v22.csv
```

浏览器回归为可选测试，需要 Python Playwright 与本机 Chrome：

```sh
python -X utf8 tests/browser_check.py
python -X utf8 tests/visual_check.py
```

浏览器测试在断网模式下运行，截图输出到 `tests/artifacts/`（不纳入版本控制）。

## 素材重建

运行时素材已包含在 `assets/` 中，正常使用无需重建。若需从原始图标包重新生成：

```sh
python -X utf8 tools/build_assets.py
```

该脚本读取仓库根目录的 `附加图标.zip`。压缩包体积较大，未纳入 Git 仓库。

## 范围说明

这是试算版本。特性或技能「已接入」表示已有对应执行逻辑，不代表所有数值与结算顺序均已在游戏内逐项核验；复杂交互组合以实际结算为准。电脑采用启发式决策，PvP 双人模式仅支持同设备。

## 数据与素材

图鉴资料与图标素材来自公开资料及本地素材包，版权归原权利人所有。本项目为非官方同人作品，与游戏官方无关。
