# FM-1 学习手册

面向 M-VAVE FM-1 新手。以目录—正文—本页目录布局，支持选择 **Felucca**、**SLOOP**、**SKIFF**、**JIANT** 或 **官方固件** 教程，五套内容均有完整中英文、双语全文搜索和按键速查。

当前基线为 **Felucca v1.8.4**、**SLOOP v2.8.5**、**SKIFF v2.7.2**、**JIANT V10.8.78** 和 **原厂 V16**，核对日期为 **2026-12-02**。这是非官方学习资料。最新版本按公开发布频道核对；SLOOP 上游仍自述 beta，发布标记不代表对硬件稳定性的保证。

| 固件 | 版本 | 章节 | 小节（每种语言） |
| --- | --- | ---: | ---: |
| Felucca | 1.8.4 | 22 | 128 |
| SLOOP | 2.8.5 | 18 | 86 |
| SKIFF | 2.7.2 | 34 | 110 |
| JIANT | V10.8.78 | 16 | 46 |
| 原厂 | V16 | 16 | 57 |

开源教程固定到各自 release 提交，逐项核对输入处理、快捷层、参数、录音音序、工程存储、MIDI/USB 和引擎源码，并补充操作前提、短按/长按/组合键、结果、保存及撤销边界。各版本与覆盖矩阵见 [docs/version-baselines.md](docs/version-baselines.md)。SKIFF 指 illuminus5/skiff 的六轨固件，具有自己的 SHIFT、PERFORM 和存储工作流。

原厂 V16 以厂商发布说明更新：八个 Voice 共用 20 个复音、64 步 Pattern、八轨编排、独立共享 FX 库、分类保存、Bank Export 和 USB Loopback。原厂 V16 闭源；旧 PDF 仍显示 12 复音/16 步等旧布局，因此仅保留未被取代的基础 FM 参数及原页码。未公开的新页面入口、完整旋钮映射与 CC 组内顺序有明确说明，不借用 FM1 Open 或第三方源码填空。详见 [docs/official-manual-source.md](docs/official-manual-source.md)。

## 阅读与开发

直接用现代浏览器打开 `index.html` 即可离线阅读。正文、样式和搜索均不请求外部服务；官方链接及 M-VAVE 官网标识需联网，标识无法加载时显示 M 图标。

在左侧目录顶部选择固件；手机端先打开“目录”。选择会保存在本机，重新切换时恢复该固件上次阅读的章节。目录、搜索、快捷操作和资料随固件切换，搜索同时匹配该固件的中英文内容。

右上角切换中文 / English，切换时保留章节和阅读位置。搜索支持 `Ctrl K` / `⌘ K` 或 `/`；上下键选择、Enter 打开、Esc 关闭。查询内容会保留，中文输入法组词期间不会触发跳转。

搜索入口在页头居中，搜索框保持固定位置和尺寸，结果区域独立滚动。手机与触屏布局隐藏 Ctrl K、Esc、方向键等提示，保留可点击的关闭操作。语言选择左侧的图标随固件切换：Felucca / SLOOP / SKIFF 进入各自 GitHub 仓库，官方固件进入 M-VAVE FM-1 产品页。

FM-1 Docs 标识使用方波与合成器面板细节。目录分组标题为 16px，明显大于章节链接；左右目录滚动条空闲时透明，滚动时显示，停止约 700ms 后隐藏，悬停不会触发。

可分享固件专属链接，例如 `#/official/step-recording/record`、`#/sloop/live-recording/free-take`、`#/skiff/quick-start` 和 `#/felucca/saving/save-project`。浏览器前进 / 后退同时恢复固件与章节。旧链接 `#/saving/save-project` 仍指向 Felucca，不受本机固件偏好影响。

也可以使用 Node.js 20+ 启动预览，无需安装依赖：

```bash
npm run dev
```

默认地址：`http://127.0.0.1:4173`。支持 `--host`、`--port` 和 `--strictPort` 参数，端口占用时直接失败：

```bash
npm run dev -- --host 0.0.0.0 --port 4173 --strictPort
npm test
npm run build
npm run test:sites
npm run preview
```

构建输出在 `dist/client/`，可用于静态托管或 GitHub Pages；使用 hash 路由，刷新章节无需服务器重写。保留的 Product Design Worker 与 Sites 元数据在 `dist/server/` 和 `dist/.openai/`。

## 文件结构

- `index.html`：文档布局、导航与搜索对话框。
- `src/content.js`：章节、步骤、术语和来源链接。
- `src/content-en.js`：与中文章节对应的完整英文内容。
- `src/content-official.js`：原厂 V16 的中英文教程、发布说明及基础 PDF 页码来源。
- `src/content-sloop.js`：依据 SLOOP 2.8.5 源码独立编写的中英文教程。
- `src/content-skiff.js`：依据 SKIFF 2.7.2 源码独立编写的中英文教程。
- `src/content-jiant.js`：依据 JIANT V10.8.78 资料与源码编写的中英文教程。
- `src/firmwares.js`：五套固件的内容入口、版本信息和搜索建议。
- `src/locales.js`：中英文界面文案。
- `src/core.js`：路由解析、搜索与统一实体按键图标。
- `src/app.js`：章节渲染、目录、主题与键盘操作。
- `src/styles.css`：文档样式、移动端和打印布局。
- `scripts/`：无依赖开发服务器与构建。
- `tests/`：章节链接、搜索、请求处理和托管测试。
- `docs/official-manual-source.md`：官方说明书文件指纹、页码索引和核对范围。
- `docs/sloop-source.md`：SLOOP 2.8.5 文档/源码冲突、版本边界与覆盖矩阵。
- `docs/skiff-source.md`：SKIFF 2.7.2 操作与引擎源码覆盖矩阵。
- `docs/jiant-source.md`：JIANT V10.8.78 版本证据与教程覆盖矩阵。
- `docs/version-baselines.md`：当前五套教程的版本、提交及验证边界。
- `docs/felucca-fact-check.md`、`docs/other-guides-fact-check.md`：按已声明版本核对操作说明的记录。

## 内容维护

新增章节时提供唯一 `id`、章节组、摘要、搜索关键词、小节和来源。各开源固件先核对对应版本基线及源码；JIANT 以公共安装通道的 V10.8.78 为准，勿用 beta 或开发构建替代。原厂 V16 以当前官方发布说明优先，基础 FM 保留旧 PDF 页码，集中在“资料与适用范围”说明证据和缺口；各章不显示“本页来源”。未说明的操作不补造，修改教程时同步检查按键速查。

同一固件的两种语言保持相同的章节、小节 ID 和来源主题。当前开放五套教程；后续固件可扩展注册表与对应内容，不使用其他固件的教程代替。各固件分别核对 SEL/SELECT、层锁定、录音模式、Pattern/Section/Song 与工程格式，不互换手势或槽位含义。按键标签通过底色与细边框区分，不代表网页能遥控硬件。界面不使用入场、位移或缩放动效。

文案只保留操作、结果和必要提示；使用机身英文标签并给出中文含义。保持目录—正文—本页目录结构，不加入营销首屏、学习积分或装饰性硬件图。

实体音阶按键写作 **SEL**，编码器写作 **SELECT**；Felucca 屏幕中的 **SCL** 标签按实际显示保留。正文、标题、提示和表格中的实体按键及旋钮统一使用 Quick start 的按键图标，已有 `kbd` 不重复嵌套；屏幕参数值和源码标识可用 `code` 标记，保持原样。此处理覆盖四套固件的中英文页面，搜索索引和路由不受影响。

## 版本管理

远端：<https://github.com/itoyohane/fm1-learning-web>（原名 `felucca-learning-web`），主分支为 `main`。更改后运行测试和构建，再提交并推送；同步前先拉取远端历史，避免覆盖他人的修改。仓库包含自动验证工作流。

## 验证范围

自动检查覆盖四套固件的中英文结构与内部链接、固件路由兼容、阅读目的地、搜索隔离、SLOOP / SKIFF / 原厂操作差异、静态资源和托管 Worker。2026-10-28 已按 Radix Slate / Indigo 色阶统一浅深主题，字号收敛为 12 / 16 / 24px，边框为 0.5px，移除冗余页头标签、装饰阴影和入场动效。当前环境没有可用浏览器，且启动预览端口返回 EPERM；无法确认真实渲染、移动端交互或视觉效果。截图环节已按用户要求跳过，见 `design-qa.md`。
