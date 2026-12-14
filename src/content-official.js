/* Independently authored stock V16 guide. Sources distinguish the older PDF from the V16 release. */
(() => {
  const locales = {
  "zh": {
    "pages": [
      {
        "id": "quick-start",
        "group": "开始",
        "title": "快速开始",
        "summary": "先选音色、弹出声音，再录一段 4 步音序。适用于 FM-1 官方固件。",
        "keywords": "官方 原厂 开始 声音 录音 stock official first sound REC SEQ",
        "sources": [
          "controls",
          "sequence",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "before-start",
            "title": "先核对 V16",
            "body": "<p>本教程已更新到官方 <strong>V16</strong>，下载页发布于 2026-10-21，资料核对于 2026-12-02。按 GLO，在最后一页核对设备版本。V16 的 Voice 指一个音色部件，不等于一枚发声复音：八个 Voice 共享总计 20 个复音。</p><aside class=\"callout\"><p>旧的 31 页说明书仍可用于基础 FM 参数，但其中 12 复音、16 步、Chain、旧 CC 和统一保存说明已被 V16 发布说明取代。官方 FM1 Open 是另一套固件，不与此教程混用。</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "first-sound",
            "title": "选定部件后弹奏",
            "body": "<ol class=\"steps\"><li>先调低 MASTER，开机并按 HOME。</li><li>打开 PRESETS，在列表顶部选择 Voice1–Voice8 中要演奏的部件，再选择 001–128 中的音色。</li><li>普通模式中，KNOB 1–4 分别调整该 Voice 的 MIDI Ch、Level、Pan、On/Off。先确认目标开启且电平非零。</li><li>弹琴并慢慢增大 MASTER。若外接 MIDI，发送通道应与目标 Voice 的接收通道匹配；多个 Voice 设同一通道可叠音。</li><li>使用 OCT− / OCT+ 改八度；同时按两键可将八度和键盘移调归零。耳机插入后内置扬声器静音。</li></ol><p>选择框约三秒无操作后关闭；选择目标、切换音色或调整快速参数都会重新计时。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "first-loop",
            "title": "录制第一段 Pattern",
            "body": "<ol class=\"steps\"><li>先保存已有内容，关闭 ARP 并进入 SEQ。选择一个不用的 Pattern，池内共有 16 个，每个最多 64 步。</li><li>依照当前 V16 屏幕标签设置长度和音色；不要照旧版第一页 Chain 和 Step 的旋钮位置操作。</li><li>停止时按 REC 进入录制，输入一段短旋律，再按 REC 退出。按 PLAY/STOP 播放，再按停止。</li><li>停止时 ALGORITHM 选编辑步，SELECT 翻参数页。按住一个音并用 ALGORITHM 选结束步后松键，可输入长音。</li><li>完成后打开 SAVE，选择 Pattern 或 ALL，确认 Pattern Saved。若提示 More Unsaved，继续保存其他修改。</li></ol><aside class=\"callout\"><p>在编排视图录制前，所选单元格必须已分配 Pattern；空格不能开始录制。新录制从第 1 步开始。更多录制操作与旋钮说明见<a href=\"#/official/step-recording\">步进音序</a>。</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "controls",
        "group": "开始",
        "title": "面板与翻页",
        "summary": "先看模式和页码，再用对应旋钮调整。",
        "keywords": "面板 按键 旋钮 翻页 SELECT ALGORITHM MASTER OCT controls knobs page octave",
        "sources": [
          "controls",
          "edit",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "knobs",
            "title": "先区分当前模式",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"控件 / 模式 / V16 的作用\"><table><thead><tr><th scope=\"col\">控件 / 模式</th><th scope=\"col\">V16 的作用</th></tr></thead><tbody><tr><td>PRESETS（普通）</td><td>先选 FX 或 Voice1–Voice8，再选择对应目标的库内容。Voice 的四旋钮为 MIDI Ch、Level、Pan、On/Off。</td></tr><tr><td>PRESETS（SEQ）</td><td>先选 FX 或 Pattern1–Pattern16；预设列表属于所选 Pattern，隐藏 Voice 快速控制。</td></tr><tr><td>ALGORITHM（FM 编辑）</td><td>选择 32 种 FM 算法；不要把它与 Voice 编号混淆。</td></tr><tr><td>ALGORITHM（FX）</td><td>选共享 FX 组，FX128 与 FX001 循环。</td></tr><tr><td>ALGORITHM（SEQ 停止 / 录制）</td><td>选步，或为长音设结束步；播放时锁定步选择。</td></tr><tr><td>SELECT</td><td>翻当前模式的参数页；FX 中选效果，FX 改名时选字符位置。</td></tr><tr><td>KNOB 1–4</td><td>执行当前页显示的四个参数，V16 的布局已变化。</td></tr><tr><td>MASTER</td><td>调输出音量；V16 也支持外部 CC7 主音量。</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "gestures",
            "title": "进入页面与返回",
            "body": "<ul><li>按 FX、LFO、EDIT、GLO、ARP 或 SEQ 进入对应模式。按 <kbd>HOME</kbd> 返回示波器首页。</li><li>同一模式中的不同参数页，用 SELECT 切换，查看底部 1/2 等页码。</li><li>ENV 再按一次会关闭包络；ARP / SEQ 再按一次会关闭对应功能。返回首页和关闭功能是不同操作。</li><li>EDIT 中部分琴键用于 <kbd>OP1–OP6</kbd>、<kbd>PIT</kbd>、<kbd>GLO</kbd>、<kbd>MONO</kbd> / <kbd>POLY</kbd> 选择，先回 HOME 再正常演奏。</li></ul>"
          },
          {
            "id": "octave",
            "title": "八度与半音移调",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"操作 / 结果\"><table><thead><tr><th scope=\"col\">操作</th><th scope=\"col\">结果</th></tr></thead><tbody><tr><td><kbd>OCT−</kbd> / <kbd>OCT+</kbd></td><td>八度降低 / 升高，范围 −3 至 +3。</td></tr><tr><td>按住 OCT− / OCT+，转 ALGORITHM</td><td>设置向下 / 向上的键盘半音移调，最多各 12 个半音。</td></tr><tr><td>同时按 OCT− 和 OCT+</td><td>八度与键盘半音移调都归零。</td></tr></tbody></table></div><p>八度灯：0 时熄灭；±1 慢闪，±2 快闪，±3 常亮。旧说明书记载键盘移调会自动保存，V16 的写入方式未确认。重启后请核对移调值。</p>"
          },
          {
            "id": "panic",
            "title": "停止卡音",
            "body": "<p>长按 PLAY/STOP 执行 Panic：停止音序器和琶音器，清除卡住的音符。短按是常规播放 / 停止，长按不是清除 Pattern 或恢复出厂设置。</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "presets",
        "group": "声音",
        "title": "选择与管理音色",
        "summary": "128 个声音预设与 128 组共享 FX 分开管理。先选 Voice 或 Pattern，再选预设。",
        "keywords": "预设 音色 命名 复制 初始化 PRESETS Voice Rename Copy Init bank",
        "sources": [
          "controls",
          "edit",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "choose",
            "title": "音色属于哪个目标",
            "body": "<ol class=\"steps\"><li>普通模式打开 PRESETS，先选 Voice1–Voice8，再选预设。每个 Voice 有独立音色、开关、接收通道、电平与声像。</li><li>在 SEQ 中，顶部选择 Pattern1–Pattern16；此时列表为该 Pattern 选声音，普通 Voice 快速参数不显示。</li><li>顶部的 FX 项改的是共享效果组，不是声音预设。换 Voice 音色、Pattern 或编排列不会自动换共享 FX。</li><li>切换声音前用 SAVE → Preset 或 ALL 保存声音修改。</li></ol><p>复制窗口需核对源预设与目标预设，分别按屏幕提示确认或取消；复制覆盖目标，不等于保存一个完整的多音色演出配置。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "rename-copy",
            "title": "重命名与复制",
            "body": "<p>在 EDIT 内选琴键 GLO，查看屏幕是否显示 Rename 或 Copy Voice。旧 PDF 的页码、字符编辑与确认旋钮仅供旧版参考，V16 按当前屏幕提示操作。</p><ol class=\"steps\"><li>复制前保存要保留的声音，并查看当前设备 Copy Voice 对话框。</li><li>核对来源 Source 和目标 Destination 的编号与名称；来源是要读取的声音，目标是会被覆盖的位置。</li><li>只有目标确认无误时，按当前屏幕提示确认；要保留原目标则取消。</li><li>完成后核对声音和待保存状态，再用 SAVE → Preset 或 ALL 保留所需声音编辑。</li></ol><aside class=\"callout\"><p>V16 改进了复制窗口的源、目标和确认/取消显示，但没有公布新版具体旋钮映射。本教程不沿用旧版 KNOB 3/4 与 SELECT 的复制确认手势，以免误覆盖。</p></aside>",
            "sources": [
              "v16",
              "edit"
            ]
          },
          {
            "id": "init",
            "title": "从基础音色开始",
            "body": "<p>先保存要保留的音色。在 EDIT 内选琴键 <kbd>GLO</kbd>，只有屏幕明确显示 Init Voice 时，才按对应控件初始化当前音色。第二页右转 KNOB 1 是旧说明书的操作，V16 的具体位置和手势未确认。</p><p>完成后<a href=\"#/official/saving\">保存修改</a>。整组重置见<a href=\"#/official/settings/reset\">全局设置</a>。</p>"
          }
        ]
      },
      {
        "id": "sound-design",
        "group": "声音",
        "title": "FM 音色编辑",
        "summary": "六个运算器通过算法连接。先理解电平与频率，再调整包络。",
        "keywords": "FM 算法 运算器 载波 调制 音色 EDIT OP PIT GLO MONO POLY algorithm operator feedback frequency",
        "sources": [
          "edit",
          "parameters"
        ],
        "sections": [
          {
            "id": "basics",
            "title": "先理解三个词",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"名称 / 作用\"><table><thead><tr><th scope=\"col\">名称</th><th scope=\"col\">作用</th></tr></thead><tbody><tr><td>运算器 OP</td><td>一个正弦波振荡器。FM-1 有 OP1–OP6。</td></tr><tr><td>载波 / 调制器</td><td>载波直接输出声音；调制器改变其他运算器的声音。</td></tr><tr><td>算法 Algorithm</td><td>运算器的连接方式。ALGORITHM 旋钮选择 32 种算法。</td></tr></tbody></table></div><p>调制器电平常影响明亮度和金属感；载波电平常影响输出大小。先看算法图，再判断当前 OP 的作用。</p>"
          },
          {
            "id": "edit",
            "title": "编辑一个运算器",
            "body": "<ol class=\"steps\"><li>按 <kbd>EDIT</kbd>，短按标为 <kbd>OP1–OP6</kbd> 的琴键选择运算器。</li><li>SELECT 翻到第一页，用 KNOB 4 调 Out Level；每次少改一点并试听。</li><li>KNOB 2 的 FreqCoarse 调粗频率，KNOB 3 的 FreqFine 微调；KNOB 1 的 Detune 调失谐。</li><li>按 EDIT 或 HOME 返回。保留声音修改请使用 SAVE → Preset 或 ALL。</li></ol><p>长按 <kbd>OP</kbd> 键可静音该运算器；切换音色会恢复。按琴键上的 <kbd>MONO</kbd> 选单音、后按音优先；<kbd>POLY</kbd> 八个 Voice 共享总计 20 个复音。</p>"
          },
          {
            "id": "pages",
            "title": "运算器六页参数",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"页 / KNOB 1 → 4\"><table><thead><tr><th scope=\"col\">页</th><th scope=\"col\">KNOB 1 → 4</th></tr></thead><tbody><tr><td>1</td><td>Detune −7…7 / FreqCoarse 0…31 / FreqFine 0…99 / Out Level 0…99</td></tr><tr><td>2</td><td>Rate 1 / Rate 2 / Rate 3 / Rate 4（均 0…99）</td></tr><tr><td>3</td><td>Level 1 / Level 2 / Level 3 / Level 4（均 0…99）</td></tr><tr><td>4</td><td>A ModSens 0…3 / KeyVelocity 0…7 / OscMode Ratio 或 Fixed / —</td></tr><tr><td>5</td><td>L Depth / R Depth（0…99）/ BreakPoint（A-1…C7）/ —</td></tr><tr><td>6</td><td>L Curve / R Curve（−LN、−EX、+LN、+EX）/ RateScale 0…7 / —</td></tr></tbody></table></div><p>Rate 与 Level 构成运算器自己的四阶段包络，区别于 ENV 页的整体 ADSR。按琴键上的 <kbd>PIT</kbd>，两页分别编辑音高包络 Rate 1–4 和 Level 1–4。</p>"
          },
          {
            "id": "synthesis-global",
            "title": "EDIT 里的 GLO",
            "body": "<p>在 EDIT 内按琴键 <kbd>GLO</kbd>，旧说明书第一页列出 Algorithm、Feedback、Osc Sync、Transpose，第二页是音色管理。V16 请按当前屏幕标签查找。</p><aside class=\"callout\"><p>琴键 <kbd>GLO</kbd> 编辑当前音色。面板上的 GLO 按钮打开 MIDI、力度和滑音等设备设置；两者不同。</p></aside>"
          }
        ]
      },
      {
        "id": "effects",
        "group": "声音",
        "title": "效果与顺序",
        "summary": "128 组 FX 独立于音色，八个 Voice 混合后共用一条立体声效果链。",
        "keywords": "效果 滤波 混响 延迟 失真 合唱 相位 FX SEL filter reverb delay distortion chorus phaser",
        "sources": [
          "effects",
          "v16"
        ],
        "sections": [
          {
            "id": "enable",
            "title": "选择并开启效果",
            "body": "<ol class=\"steps\"><li>按 <kbd>FX</kbd>，转 <kbd>SELECT</kbd> 选效果；闪烁圆点表示当前选择。</li><li>用屏幕标明的 On/Off 控件开关当前效果。方块亮为开、暗为关。</li><li>按屏幕标签调整当前效果参数，从小幅度开始，边弹边听。</li><li>再按 FX 返回首页。</li></ol>"
          },
          {
            "id": "parameters",
            "title": "效果参数（旧版旋钮布局参考）",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"效果 / KNOB 1 / KNOB 2 / KNOB 3\"><table><thead><tr><th scope=\"col\">效果</th><th scope=\"col\">KNOB 1</th><th scope=\"col\">KNOB 2</th><th scope=\"col\">KNOB 3</th></tr></thead><tbody><tr><td>Filter</td><td>LowPass / BandPass / HighPass</td><td>Cutoff (100–20000 Hz)</td><td>Q (0–100)</td></tr><tr><td>Reverb</td><td>Room / Hall / Plate</td><td>Decay</td><td>Mix</td></tr><tr><td>Delay</td><td>Decay</td><td>Rate</td><td>Mix</td></tr><tr><td>Distortion</td><td>Gain</td><td>Tone</td><td>Level</td></tr><tr><td>Chorus</td><td>Freq</td><td>Depth</td><td>Mix</td></tr><tr><td>Phaser</td><td>Freq</td><td>Depth</td><td>Mix</td></tr></tbody></table></div><p>Mix 控制干声与效果声的比例。新手先试 Reverb 的少量 Mix，再试 Delay；旧 PDF 把效果开关列在 KNOB 4，V16 请核对当前屏幕标签。</p>"
          },
          {
            "id": "order",
            "title": "调整效果顺序",
            "body": "<ol class=\"steps\"><li>在 FX 中选择要移动的效果。</li><li>按 <kbd>SEL</kbd> 抓住效果，圆点变常亮、SEL 灯亮。</li><li>转 SELECT，让该效果与相邻效果交换位置。</li><li>再按 SEL 放下。先试把 Distortion 放在 Reverb 前，听顺序如何改变结果。</li></ol><p>这是旧 PDF 的排序手势。在 V16 上，先确认短按 SEL 后圆点变为常亮，再转 SELECT。长按 SEL 会进入共享 FX 组改名。</p>"
          },
          {
            "id": "library",
            "title": "选择、命名与保存 FX 组",
            "body": "<ol class=\"steps\"><li>按 FX，转 ALGORITHM 选 FX001–FX128；编号首尾循环。PRESETS 顶部 FX 选择的是同一组。</li><li>组内保留效果顺序、各效果开关、参数和最长 10 字符的名称。先选好组再改，避免改到常用设置。</li><li>在 FX 页长按 SEL 进入当前组改名。转 SELECT 选字符位置，KNOB 1 改字符，再按 SEL 确认返回。</li><li>用 SAVE → Globe 或 ALL 保存效果参数及名称；SAVE → Preset 不保存共享 FX 组。</li></ol><aside class=\"callout\"><p>所有 Voice 共用这一条立体声链。切换单个 Voice 的预设、Pattern 或编排列不会替换共享 FX。</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "modulation",
        "group": "声音",
        "title": "包络与 LFO",
        "summary": "ENV 控制起落，LFO 让音高或音量周期性变化。",
        "keywords": "包络 颤音 音量 调制 ENV LFO ADSR Attack Decay Sustain Release PMD AMD Sync",
        "sources": [
          "modulation",
          "parameters"
        ],
        "sections": [
          {
            "id": "envelope",
            "title": "ENV：声音的起落",
            "body": "<p>ENV 默认关闭。按 ENV 开启，灯亮后用四个旋钮编辑：</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"旋钮 / 参数 / 听感\"><table><thead><tr><th scope=\"col\">旋钮</th><th scope=\"col\">参数</th><th scope=\"col\">听感</th></tr></thead><tbody><tr><td>1</td><td>Attack</td><td>越高，起音越慢。</td></tr><tr><td>2</td><td>Decay</td><td>从峰值衰减到延音电平的过程。</td></tr><tr><td>3</td><td>Sustain</td><td>按住琴键时保持的电平；它不是时间。</td></tr><tr><td>4</td><td>Release</td><td>越高，松键后的尾音越长。</td></tr></tbody></table></div><p>均为 0–100%。先选持续音色，增大 Attack 和 Release，按住再松开琴键听变化。再次按 ENV 会关闭包络功能。</p>"
          },
          {
            "id": "lfo",
            "title": "LFO 第一页",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"旋钮 / 参数 / 作用\"><table><thead><tr><th scope=\"col\">旋钮</th><th scope=\"col\">参数</th><th scope=\"col\">作用</th></tr></thead><tbody><tr><td>1</td><td>Wave</td><td>Triangle / Saw Down / Saw Up / Square / Sine / Sample & Hold</td></tr><tr><td>2</td><td>Speed (0–99)</td><td>调制速度。</td></tr><tr><td>3</td><td>PMD (0–99)</td><td>音高调制深度。</td></tr><tr><td>4</td><td>AMD (0–99)</td><td>振幅调制深度。</td></tr></tbody></table></div><p>按 LFO，先用 Sine、较低 Speed 和少量 PMD；听不到变化时，再检查第二页的 Pitch Sens 和音色灵敏度。</p>"
          },
          {
            "id": "sync",
            "title": "LFO 第二页",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"旋钮 / 参数 / 作用\"><table><thead><tr><th scope=\"col\">旋钮</th><th scope=\"col\">参数</th><th scope=\"col\">作用</th></tr></thead><tbody><tr><td>1</td><td>Delay (0–99)</td><td>音符开始后，延迟多久再调制。</td></tr><tr><td>2</td><td>Pitch Sens (0–7)</td><td>音高调制灵敏度。</td></tr><tr><td>3</td><td>Lfo Sync</td><td>开启时，每个新音符重置 LFO；关闭时自由运行。</td></tr><tr><td>4</td><td>Osc Sync</td><td>开启时，新音符重置振荡器相位。</td></tr></tbody></table></div><aside class=\"callout\"><p>这里的 Sync 是随新音符重置，不是 ARP / SEQ 的外部 MIDI 时钟同步。</p></aside>"
          }
        ]
      },
      {
        "id": "arpeggiator",
        "group": "演奏与音序",
        "title": "琶音器",
        "summary": "按住和弦，让音符按规则依次播放。ARP 与 SEQ 不能同时开启。",
        "keywords": "琶音 锁定 速度 ARP Latch Sync Tempo Gate Swing arpeggiator",
        "sources": [
          "arp",
          "sequence",
          "v16"
        ],
        "sections": [
          {
            "id": "play",
            "title": "开始与停止",
            "body": "<ol class=\"steps\"><li>先关闭 SEQ；看到 Disable SEQ to enter 时，回到 SEQ 模式再次按 SEQ 关闭。</li><li>按 <kbd>ARP</kbd>，灯亮后按住两个或三个琴键。</li><li>按屏幕上的 Mode 标签选择 Up，再将 Tempo 调到 100 BPM 试听。</li><li>松键停止；若 Latch 已开，按屏幕标签关闭 Latch，或回 ARP 模式再按 ARP 关闭。</li></ol>"
          },
          {
            "id": "pages",
            "title": "ARP 参数（旧版布局参考）",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"页 / KNOB 1 / KNOB 2 / KNOB 3 / KNOB 4\"><table><thead><tr><th scope=\"col\">页</th><th scope=\"col\">KNOB 1</th><th scope=\"col\">KNOB 2</th><th scope=\"col\">KNOB 3</th><th scope=\"col\">KNOB 4</th></tr></thead><tbody><tr><td>1</td><td>Mode</td><td>Octave (1–4)</td><td>Rate</td><td>Tempo (30–300)</td></tr><tr><td>2</td><td>Gate (20–100%)</td><td>Swing (50–75%)</td><td>Latch</td><td>Sync</td></tr></tbody></table></div><p>Rate 是音符节奏细分；Gate 越低越短促；Swing 50% 为均匀节奏。Latch 松键后继续，按新键换音；Sync 开启后跟随外部 MIDI 时钟。</p>"
          },
          {
            "id": "modes",
            "title": "七种模式",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"模式 / 播放规则\"><table><thead><tr><th scope=\"col\">模式</th><th scope=\"col\">播放规则</th></tr></thead><tbody><tr><td>Up / Down</td><td>从低到高 / 从高到低。</td></tr><tr><td>Inclusive / Exclusive</td><td>上下往返，包含 / 排除重复端点。</td></tr><tr><td>Random</td><td>随机顺序。</td></tr><tr><td>Order</td><td>按下琴键的顺序。</td></tr><tr><td>Repeat</td><td>每个音符重复后再移到下一个。</td></tr></tbody></table></div>"
          },
          {
            "id": "external",
            "title": "外部键盘也能触发琶音",
            "body": "<p>V16 的 ARP 同时接受机身键盘和外部 MIDI 音符提供和弦，不必切换输入来源。先检查 MIDI 接收通道、ARP 状态、Latch 与 Sync；Latch 开启时松键仍会继续，长按 PLAY/STOP 可紧急停音。</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "multitimbral",
        "group": "演奏与音序",
        "title": "八部件与叠音",
        "summary": "把 Voice 当作独立音色部件，按通道组织叠音和分部演奏。",
        "keywords": "八部件 多音色 叠音 复音 Voice multitimbral layer Fine Tune 20",
        "sources": [
          "v16"
        ],
        "sections": [
          {
            "id": "voices",
            "title": "八部件不等于八个复音",
            "body": "<p>V16 有 Voice1–Voice8，每个可分配不同声音；整机共享 20 个合成复音，不是每部件 20 个。长释放、延音踏板和多层叠音都会增加同时占用的声音数，听到截音时先减少叠层和释放时间。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "layer",
            "title": "建立叠音",
            "body": "<ol class=\"steps\"><li>先在 PRESETS 选择一个 Voice，设置预设、Level、Pan、On/Off。</li><li>为另一个 Voice 选择不同预设，开启并设为相同 MIDI 接收通道。</li><li>发送该通道的音符，逐个调低 Level，检查叠加后是否过响；适度分开声像。</li><li>在 Voice Set 的 Pitch 页用 Fine Tune 设少量差值，听失谐厚度；范围为 −100…+100 cents。</li><li>分别保存声音编辑与 Globe / ALL 配置。切换单个声音不会自动召回另一套共享 FX。</li></ol>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "split-parts",
            "title": "按通道独立控制",
            "body": "<p>需要分别演奏时，把 Voice1–Voice8 分配到不同接收通道，在外部键盘 / DAW 各轨选择相应通道。静音用 Voice On/Off，不必删掉声音或编排格。发布说明未提供键盘分区上下限或完整 Performance 库，因此不能把多通道等同于已实现键区分割与多套演出记忆。</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "step-recording",
        "group": "演奏与音序",
        "title": "步进音序",
        "summary": "16 个 Pattern，每个最多 64 步；单 Pattern 播放与八轨编排各有独立规则。",
        "keywords": "步进 录音 录制 音序 空拍 长音 连奏 Pattern Chain Step SEQ REC PLAY STOP Voice",
        "sources": [
          "sequence",
          "parameters",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "record",
            "title": "录入、起播与停止",
            "body": "<ol class=\"steps\"><li>先开 SEQ，再用 REC / PLAY。选一个不需要保留内容的 Pattern，并按屏幕标签设长度，最多 64 步。</li><li>停止时按 REC 输入音符，再按 REC 退出。若在编排视图，先给当前单元格分配 Pattern；REC 用该行 Voice 监听，新的录制从第 1 步开始。</li><li>停止时 ALGORITHM 选择编辑步，SELECT 翻参数页。机身 PLAY/STOP 可从当前编辑步开始单 Pattern 播放，最后一步后回到第 1 步。</li><li>播放中换到另一个 Pattern 是排队切换：当前循环结束后才切换。播放时不能用 ALGORITHM 改编辑步。</li><li>短按 PLAY/STOP 停止；卡音时长按执行 Panic。编辑完成用 SAVE → Pattern 或 ALL 保存。</li></ol><aside class=\"callout\"><p>从编辑步起播只适用于机身单 Pattern 播放。编排与外部 MIDI 启动另有位置规则，不能据此推断都会从当前编辑步开始。</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "long-rest",
            "title": "长音、空步与反复触发",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"任务 / V16 操作与边界\"><table><thead><tr><th scope=\"col\">任务</th><th scope=\"col\">V16 操作与边界</th></tr></thead><tbody><tr><td>长音</td><td>停止或录制时按住琴键，用 ALGORITHM 选结束步后松开；SELECT 负责翻页，不再照旧版移动步。</td></tr><tr><td>改已有位置</td><td>停止或录制时先用 ALGORITHM 定位，检查屏幕游标后再输入；已有内容可能被修改。</td></tr><tr><td>留空</td><td>移动到需要的位置，未写入的步保持空白。如需删除单步，先确认设备明确显示删除范围。旧版的 Clear 旋钮位置不适用，V16 的单步删除手势未确认。</td></tr><tr><td>Ratchet</td><td>对含 Note On 的步设置 ×1 / ×2 / ×3 / ×4，在一步时长内反复触发；不增加总步数。</td></tr><tr><td>Ratchet 的限制</td><td>停止或录制时编辑；空步和只有 Note Off 的步不产生反复触发。</td></tr><tr><td>Rate</td><td>每步可保留自己的节奏细分；播放当前 Pattern 时，Rate 显示当前播放步所存的值。</td></tr></tbody></table></div><p>V16 发布说明确认了上述行为，但未给出所有新页的 K1–K4 分配。以当前设备的标签为准，不复制旧三页参数表。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "pages",
            "title": "读懂新版参数区",
            "body": "<p>SELECT 用来切换参数页。V16 重新组织了 64 步网格、编排单元格和 K1–K4 映射；旧版 Pattern / Clear / Chain / Step 四旋钮表不适用。</p><ul><li>PRESETS 在 SEQ 中仍可选择 FX 或 Pattern1–Pattern16，并为该 Pattern 选音色；“PRESETS 无效”仅是旧说明书的行为。</li><li>编排第 2 参数页的 K4：右转开启所选行 Voice，左转关闭。状态与 GLOBE Voice Set 共用，需 SAVE → Globe 或 ALL 保存。</li><li>关闭 Voice 保留 Pattern 分配；灰暗的格子也可能处于播放长度外，先分清原因。</li></ul>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "chain-save",
            "title": "从旧 Chain 迁移到编排",
            "body": "<p>V16 用八行、八列编排取代旧版顺序 Chain。Pattern 是共享素材，编排格只是引用；同一个 Pattern 可重复分配，编辑一次会影响所有引用。</p><p>操作流程和长度规则见<a href=\"#/official/arrangement\">八轨编排</a>。音序修改用 SAVE → Pattern 或 ALL，部件开关、共享 FX 等用 Globe 或 ALL；不要沿用旧 PDF 中自动写入或统一 Preset Saved 的推断。</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "arrangement",
        "group": "演奏与音序",
        "title": "八轨编排",
        "summary": "八个 Voice 行与最多八列组合，共享 16 个 Pattern。",
        "keywords": "编排 八轨 单元格 行 列 arrangement cell row column pattern",
        "sources": [
          "v16"
        ],
        "sections": [
          {
            "id": "grid",
            "title": "先理解行、列与引用",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"对象 / 含义\"><table><thead><tr><th scope=\"col\">对象</th><th scope=\"col\">含义</th></tr></thead><tbody><tr><td>行</td><td>对应 Voice1–Voice8，决定该行的发声部件。</td></tr><tr><td>列</td><td>编排顺序位置，播放长度可设 1–8 列。</td></tr><tr><td>单元格</td><td>指向 Pattern1–Pattern16 或留空；多行可同时播放。</td></tr><tr><td>Pattern</td><td>最多 64 步的共享素材，同一 Pattern 的所有引用随编辑一起变化。</td></tr></tbody></table></div><p>屏幕一次显示四行四列，选到可见范围外会自动滚动。编辑格有轮廓标记；编辑位置与当前播放位置独立。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "assign",
            "title": "搭建编排",
            "body": "<ol class=\"steps\"><li>先做好需要的 Pattern，并为各 Voice 选择声音、通道、Level 与开关。</li><li>进入设备的编排视图，按当前屏幕标签选择 Voice 行和列，为单元格分配 Pattern，或留空。</li><li>用 1–8 列的播放长度限定循环范围。检查灰暗格是 Voice 关闭还是超出播放长度。</li><li>先用两列验证顺序，再增加行和列。相同 Pattern 放在多格属于重复引用，不是复制出多个独立 Pattern。</li><li>编排的 Voice 开关可在第 2 参数页用 K4 右转开、左转关，和 GLOBE 状态共用。分别保存 Pattern 和 Globe，或用 ALL。</li></ol><aside class=\"callout\"><p>官方 V16 发布说明未写明“切换到编排视图”的完整手势、每列推进细则及行列选择旋钮映射。本次不能核实这些入口，不给出猜测组合键；先在实际设备确认页面入口再操作。</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "record",
            "title": "在编排格录制",
            "body": "<ol class=\"steps\"><li>选定一个已经分配 Pattern 的单元格，确认行 Voice 已开启。</li><li>按 REC，监听由该行 Voice 发声；录制从第 1 步开始。</li><li>结束录制后检查该 Pattern 的其他引用，同一内容也会出现在那些位置。</li><li>空单元格不会开始录制，先分配 Pattern；关闭 Voice 不会删除格子的引用。</li></ol>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "saving",
        "group": "演奏与音序",
        "title": "保存、导入与导出",
        "summary": "按修改类型选择 ALL、Globe、Preset 或 Pattern；DX7 库导出只保存声音数据。",
        "keywords": "保存 音色库 导入 备份 SAVE Preset Saved SysEx DX7 bank import",
        "sources": [
          "save",
          "midi",
          "settings",
          "v16"
        ],
        "sections": [
          {
            "id": "save-preset",
            "title": "分类保存当前修改",
            "body": "<ol class=\"steps\"><li>打开 SAVE 保存对话框，查看 ALL、Globe、Preset、Pattern；没有修改的项目变暗且不可用，完全无修改时不打开对话框。</li><li>声音参数选 Preset；Pattern 数据选 Pattern；共享 FX 及名称、Voice 配置与全局设置选 Globe；要一起保存则选 ALL。</li><li>使用设备当前显示的选择与确认控件执行。V16 发布说明没有交代保存菜单的完整短按 / 长按分工，不沿用旧版“长按即保存全部”的保证。</li><li>成功后窗口关闭并显示保存对象，音序为 Pattern Saved；More Unsaved 表示还有其他类型的修改没有写入。</li><li>失败时菜单保持打开并提示未保存；先记录错误、检查供电与版本，不把声音正常或灯亮当作写入成功。</li></ol><p>同样是 SAVE，Felucca / SLOOP / SKIFF 可能把长按用于撤销，必须先核对当前固件。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "import",
            "title": "导入 32 音色 DX7 库",
            "body": "<ol class=\"steps\"><li>先<a href=\"#/official/saving/export\">导出需要保留的 A–D 音色库</a>。准备标准 Yamaha DX7 32 音色 SysEx 文件，选择正确的 FM-1 MIDI 输出端口。</li><li>发送后等待设备的目标库选择界面。未选择 Bank 时不写入；先核对 A–D 对应的目标。</li><li>按屏幕控件选目标 Bank 后，设备自动执行写入。等待完成，期间保持连接和供电。</li><li>完成后对话框关闭；失败会显示原因，可另选 Bank 重试。不要连续快速重发或在失败提示未处理时断电。</li><li>回 PRESETS，选择相应 Voice / Pattern，再试听导入的声音。</li></ol><aside class=\"callout\"><p>一个 Bank 为 32 个已保存声音。V16 库导入 / 导出不包含整体 ENV 扩展、共享 FX、Voice 配置、Pattern、编排或全局设置。</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "reset",
            "title": "重置与降级前",
            "body": "<p>先导出声音库。如果 GLOBE 数据管理页显示 Reset Patches，核对屏幕上的恢复目标后再确认。V16 已调整全局页面，不再把 Reset Patches 固定写成旧版第二页 KNOB 1。</p><p>旧说明书将恢复对象描述为上一次导入的声音；V16 发布说明未重新解释此功能，不能保证恢复原始出厂库或修复所有保存失败。降级前另存当前库和配置，不能假定 V16 的编排、共享 FX 与旧固件互通。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "export",
            "title": "导出 Bank 与备份范围",
            "body": "<ol class=\"steps\"><li>先用 SAVE → Preset 或 ALL 写入要保留的声音编辑；Bank Export 导出已保存的 32 个预设。</li><li>在 GLOBE 的数据管理中找到 Bank Export，按屏幕提示选择 A–D 中要导出的库。</li><li>在电脑的 SysEx 接收工具选 FM-1 的输入端口并开始接收，再执行设备导出。将收到的数据保存为标准 .syx 文件。</li><li>分别导出 A、B、C、D，并在文件名记录固件版本、库号与日期。确认文件可被兼容工具读取后，再覆盖设备上的库。</li></ol><aside class=\"callout\"><p>发布说明确认 Bank Export 功能与数据范围，但没有列出它的精确旋钮与确认键。不要将 .syx 称作整机备份：FX 库、部件配置、ENV 扩展、音序、编排与全局设置需另作记录，当前一手资料未提供完整导出命令。</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "midi",
        "group": "连接与设置",
        "title": "MIDI 与音频连接",
        "summary": "按 Voice 配置接收通道，FX 使用 Effect Ch；USB 录音需区分 Loopback 开关。",
        "keywords": "连接 蓝牙 电脑 音频 录音 USB BLE MIDI BT Program Change SysEx audio",
        "sources": [
          "midi",
          "ports",
          "save",
          "settings",
          "v16"
        ],
        "sections": [
          {
            "id": "connect",
            "title": "MIDI 连接与通道",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"连接 / 设置 / 操作\"><table><thead><tr><th scope=\"col\">连接 / 设置</th><th scope=\"col\">操作</th></tr></thead><tbody><tr><td>USB MIDI</td><td>用数据线连接电脑，分别选择正确的输入与输出端口；MIDI 音轨本身不等于音频录音。</td></tr><tr><td>BLE MIDI</td><td>旧说明书用长按 HOME 开关蓝牙；V16 未宣布改变该手势，连接后仍需在支持 BLE MIDI 的应用中选择设备。</td></tr><tr><td>3.5 mm MIDI IN</td><td>从外部设备 MIDI OUT 接入兼容的转接线；这是 MIDI 数据输入，不是音频输入。</td></tr><tr><td>Voice MIDI Ch</td><td>每个 Voice 可独立配置。相同通道用于叠音，不同通道用于分部演奏。</td></tr><tr><td>Effect Ch</td><td>用于共享效果控制及特定键灯命令；与音符通道重合时 V16 已修正 CC7、CC11 与延音路由。</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "messages",
            "title": "V16 控制消息",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"消息 / 作用与限制\"><table><thead><tr><th scope=\"col\">消息</th><th scope=\"col\">作用与限制</th></tr></thead><tbody><tr><td>Note On / Off、力度、Pitch Bend</td><td>按各 Voice 接收通道演奏。多个 Voice 可响应同一个通道。</td></tr><tr><td>CC1 / CC2 / CC4</td><td>继续作为声音调制控制，不能沿用它们作新版 FX 控制。</td></tr><tr><td>CC7</td><td>主音量。</td></tr><tr><td>CC11（0–127）</td><td>Expression，作用于通道匹配的 Voice。</td></tr><tr><td>CC121</td><td>只将匹配 Voice 的 Expression 恢复到 127，不是完整控制器重置。</td></tr><tr><td>Program Change 0–127</td><td>旧 PDF 记录的预设切换范围为 0–127，对应屏幕编号 001–128。V16 在多部件和 SEQ 中的具体切换目标未确认。</td></tr><tr><td>时钟 / ARP</td><td>ARP 接受机身与外部 MIDI 和弦触发，不用切输入来源；跟随时钟时仍需正确连接和 Sync 设置。</td></tr></tbody></table></div><p>新版 FX 连续使用 CC70–93，按 Effect Ch 接收；旧版 CC0–23 已停用。完整对应表见下一节。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "audio",
            "title": "USB 音频与回送",
            "body": "<ol class=\"steps\"><li>用 USB 数据线连接电脑，在录音软件中选择 FM-1 可用的音频输入，建立音频轨；MIDI 轨只记录音符。</li><li>在 GLOBE 的连接设置核对 USB Loopback。Off：USB 录入机内合成与效果，不把电脑播放或蓝牙伴奏送回录音。</li><li>On：电脑播放和蓝牙伴奏也会混入 USB 录音。需要录整段伴奏时开启，只录合成器时关闭。</li><li>如果开启了软件监听，检查是否把收到的音频再次送回 FM-1；避免在 Loopback On 时形成反馈。先低音量测试。</li><li>也可从 3.5 mm 输出接到音频接口录制。耳机使用合适的 TRS 插头。</li></ol><aside class=\"callout\"><p>V16 发布说明明确确认 USB 录音与 Loopback；本次未核实采样率、位深和平台驱动要求，不能照搬其他固件的音频规格。</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "fx-cc",
            "title": "共享 FX 的 CC 范围",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"效果 / CC 范围\"><table><thead><tr><th scope=\"col\">效果</th><th scope=\"col\">CC 范围</th></tr></thead><tbody><tr><td>Filter</td><td>70–73</td></tr><tr><td>Reverb</td><td>74–77</td></tr><tr><td>Delay</td><td>78–81</td></tr><tr><td>Distortion</td><td>82–85</td></tr><tr><td>Chorus</td><td>86–89</td></tr><tr><td>Phaser</td><td>90–93</td></tr></tbody></table></div><p>每组四个控制对应效果开关及参数。先在 GLOBE 核对 Effect Ch，再更新外部控制器映射；不要按旧文档的 CC0–23 发送。V16 发布说明只列出了组范围，未明确每个编号内的参数顺序与量化方式，本教程不擅自推断。改动后如需保留效果，用 SAVE → Globe 或 ALL。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "key-leds",
            "title": "用 MIDI 控制键灯",
            "body": "<p>普通演奏模式下，在 Effect Ch 上发送音符编号 0–26，分别控制 27 个琴键 LED。非零力度 Note On 点亮；Note Off 或力度为零的 Note On 清除该键的外部点亮状态。位置不受 Octave 与 Transpose 影响，这些灯光命令不触发合成器。</p><aside class=\"callout\"><p>先区分 Effect Ch 的灯光命令与 Voice 通道的演奏音符。不要通过改变八度来“移动”灯位。</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "settings",
        "group": "连接与设置",
        "title": "全局设置",
        "summary": "GLOBE 的五类页面包含独立 Voice 配置、演奏连接、显示及数据管理。",
        "keywords": "全局 力度 滑音 弯音 重置 GLO Velocity Glide MIDI Channel Reset Patches",
        "sources": [
          "settings",
          "v16",
          "downloads",
          "flash-compatibility"
        ],
        "sections": [
          {
            "id": "midi-settings",
            "title": "GLOBE 页面与 Voice Set",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"主页面 / 内容\"><table><thead><tr><th scope=\"col\">主页面</th><th scope=\"col\">内容</th></tr></thead><tbody><tr><td>1</td><td>Voices 1–4</td></tr><tr><td>2</td><td>Voices 5–8</td></tr><tr><td>3</td><td>演奏 / 连接设置</td></tr><tr><td>4</td><td>显示设置</td></tr><tr><td>5</td><td>数据管理，末页可核对固件版本</td></tr></tbody></table></div><p>每个 Voice Set 另有 Basic、Pitch、Glide 三页。GLOBE 在本次开机期间记住上次主页面，所以不能假设按 GLO 总回第一页。各 Voice 的预设、开关、MIDI 接收通道、Level、Pan、上下弯音范围与滑音独立；Fine Tune 范围 −100…+100 cents。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "velocity-glide",
            "title": "逐部件调整滑音与音高",
            "body": "<p>先在 GLOBE 找到目标 Voice 的 Voice Set，再打开 Pitch 或 Glide 页面，按当前屏幕标签调节。Fine Tune 用于微小的音高偏移，Pitch Bend Up / Down 决定外部弯音行程，两者不同。</p><p>旧说明书的 Full Time（每个音触发）与 Fingered（连奏时触发）及 Glide Val 说明仍可帮助理解滑音；V16 将滑音设置分到各 Voice，不再照旧版“GLO 第二页 KNOB 3/4”定位。先用单音音色试听，检查 MONO / POLY 对滑音的影响。完成后用 SAVE → Globe 或 ALL 保存部件设置。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "reset",
            "title": "数据管理与旧版重置边界",
            "body": "<p>GLOBE 最后主页面用于数据管理，并显示固件版本。重置前先使用 Bank Export 保留声音，仅在屏幕显示 Reset Patches 并明确标出恢复对象时确认。旧说明书写的是恢复上一次导入的库，V16 没有重新明确这一功能的存储含义。</p><aside class=\"callout\"><p>不要将重置声音库当成复原所有 FX、Voice、编排和全局参数，也不要按旧第二页的位置盲转旋钮。具体备份与保存范围见<a href=\"#/official/saving\">保存与音色库</a>。</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "display",
            "title": "颜色和背光",
            "body": "<ul><li>显示页可分别编辑背景、参数控件、页脚、波形、正文、页面文字与边框的 RGB 颜色。</li><li>颜色即时预览，RGB 编辑使用编码器加速；退出颜色编辑后恢复正常旋钮行为。</li><li>Btn BL 与 Key BL 分别控制未激活功能键和琴键的微弱底光，不影响 OCT− / OCT+。</li><li>修改后用 SAVE → Globe 或 ALL 保留显示设置。</li></ul>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "update",
            "title": "更新与恢复边界",
            "body": "<ol class=\"steps\"><li>先在 GLOBE 末页记下当前固件版本，并导出需要保留的 A–D 声音库；另外记录 FX、Voice 与编排配置。</li><li>在官方 appdownload 的 PC Firmware 下核对 FM-1 V16（2026-10-21），下载原厂固件和匹配平台的 M-UPGRADE。PC Firmware 分类也用于选择 Mac 的固件文件，不是另一个合成器版本。</li><li>使用数据线并保持稳定供电，按 M-UPGRADE 当前界面和厂商指示更新。若提示 Failed to enter upgrade mode!，官方说明是保持更新软件打开，重新拔插 USB 后继续。</li><li>更新后核对末页版本、各 Voice 发声、保存结果和 USB/MIDI。保留原来的库与配置记录，以便逐项检查迁移。</li></ol><aside class=\"callout\"><p>以上只描述已核对的原厂更新入口，不保证从任意第三方 bootloader 都能直接用 M-UPGRADE 恢复。跨固件恢复先查当前固件及其安装器的兼容说明；不能用 FM1 Open 或其他固件的工程文件恢复 V16。</p></aside>",
            "sources": [
              "downloads",
              "v16",
              "flash-compatibility"
            ]
          }
        ]
      },
      {
        "id": "shortcuts",
        "group": "查阅",
        "title": "按键速查",
        "summary": "仅列官方固件操作。按键相同，不代表与 Felucca 功能相同。",
        "keywords": "快捷 按键 长按 组合 速查 HOME SAVE SELECT ALGORITHM REC SEQ SEL shortcuts controls",
        "sources": [
          "controls",
          "effects",
          "edit",
          "sequence",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "buttons",
            "title": "V16 常用操作",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"上下文 / 操作 / 作用\"><table><thead><tr><th scope=\"col\">上下文 / 操作</th><th scope=\"col\">作用</th></tr></thead><tbody><tr><td>HOME 短按</td><td>回首页；长按开关 BLE MIDI 的手势来自旧说明书。</td></tr><tr><td>SAVE</td><td>打开分类保存，选 ALL / Globe / Preset / Pattern；完全未修改时不弹窗。</td></tr><tr><td>PLAY/STOP 短按 / 长按</td><td>常规播放停止 / Panic，停止音序琶音并清卡音。</td></tr><tr><td>ALGORITHM（FX）</td><td>选 FX001–FX128。</td></tr><tr><td>ALGORITHM（SEQ 停止 / 录制）</td><td>选步或长音终点；播放中步选择锁定。</td></tr><tr><td>SELECT</td><td>翻参数页；FX 改名时选字符位置。</td></tr><tr><td>FX 内长按 SEL</td><td>改共享组名；SELECT 选字符位，KNOB 1 改字符，再按 SEL 确认。</td></tr><tr><td>FX → SEL → SELECT → SEL</td><td>旧说明书的效果抓取 / 重排 / 放下；新版未宣布替代手势。</td></tr><tr><td>编排参数页 2 的 K4</td><td>右转开 Voice，左转关；需 Globe / ALL 保存。</td></tr><tr><td>EDIT → OP 短按 / 长按</td><td>旧说明书的选运算器 / 静音。</td></tr><tr><td>OCT− + OCT+</td><td>复位八度与键盘移调；按住一侧并转 ALGORITHM 调相应方向移调。</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "context",
            "title": "避免把其他版本手势混进来",
            "body": "<ul><li>PRESETS 在 V16 SEQ 中有效：先选 FX 或 Pattern，不能继续写成一律停用。</li><li>SEQ 移动步用 ALGORITHM；SELECT 翻页，不照旧版 REC + SELECT 规则。</li><li>SAVE 按修改类型写入，不把 .syx Bank 当作完整整机备份。</li><li>ARP / SEQ 的互斥与 ENV / EDIT 基础手势来自旧 PDF；V16 没有逐项重述的部分已按来源边界标注。</li><li>官方闭源 V16、FM1 Open、Felucca、SLOOP、SKIFF、JIANT 是不同固件，不能互借菜单、槽位和撤销组合键。</li></ul>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "troubleshooting",
        "group": "查阅",
        "title": "常见问题",
        "summary": "先检查当前模式、开关和连接，再修改参数。",
        "keywords": "问题 没声音 无声 录不进 停不下 不工作 PRESETS Enable SEQ first Disable ARP no sound troubleshooting battery",
        "sources": [
          "controls",
          "modulation",
          "sequence",
          "midi",
          "ports",
          "v16"
        ],
        "sections": [
          {
            "id": "no-sound",
            "title": "某个部件没有声音",
            "body": "<ol class=\"steps\"><li>先调适量 MASTER；检查耳机和输出路径，必要时长按 PLAY/STOP 清卡音。</li><li>在普通 PRESETS 顶部选目标 Voice，检查 On/Off、Level、Pan 与 MIDI Ch。</li><li>外部控制器可能把 CC11 Expression 设为零；在相应通道恢复 CC11，或发送 CC121 将 Expression 回到 127。</li><li>关闭过强的效果、检查声音包络与运算器静音。八个 Voice 共享 20 复音，减少同时发声的层和长尾再测试。</li><li>若编排格变暗，检查 Voice 开关和播放长度；关 Voice 不会删 Pattern 引用。</li></ol>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "transport",
            "title": "音序和保存问题",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"现象 / 检查\"><table><thead><tr><th scope=\"col\">现象</th><th scope=\"col\">检查</th></tr></thead><tbody><tr><td>REC 不启动</td><td>先开 SEQ；编排中须选择已分配 Pattern 的格子。</td></tr><tr><td>换 Pattern 没立即变</td><td>单 Pattern 播放按当前循环结束后排队切换。</td></tr><tr><td>ALGORITHM 不能选步</td><td>播放时锁定，先停止或进入允许编辑状态。</td></tr><tr><td>Ratchet 无声</td><td>确认该步含 Note On，空步和 Note Off 不反复触发。</td></tr><tr><td>保存弹窗不出现 / 项灰暗</td><td>没有对应类型的待保存修改。</td></tr><tr><td>More Unsaved</td><td>本次只存了部分类型，继续保存剩余类型或选 ALL。</td></tr><tr><td>Save Failed / Unsaved</td><td>未写入成功。记录错误，不断言关机后仍有数据。</td></tr><tr><td>录不到伴奏 / 录入了电脑声音</td><td>分别检查 Loopback Off / On 与 DAW 路由。</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "power-audio",
            "title": "电量与连接",
            "body": "<ul><li>出现 LOW BATTERY 时先充电，等警告消失再继续。</li><li>耳机有噪声或插入后扬声器不停：检查是否使用说明书建议的 TRS 插头。</li><li>USB 已连但录不到声音：先区分 MIDI 与音频，再按音频输出的连接流程录制。</li></ul><p>参见<a href=\"#/official/midi\">MIDI 与音频连接</a>。</p>"
          }
        ]
      },
      {
        "id": "sources",
        "group": "查阅",
        "title": "资料与适用范围",
        "summary": "以官方 V16 发布说明为准，基础 FM 参数保留旧 PDF 的页码来源。",
        "keywords": "官方 说明书 资料 来源 修订 版本 FM-1-manual.pdf revision manual sources",
        "sources": [
          "controls",
          "parameters",
          "effects",
          "modulation",
          "edit",
          "settings",
          "save",
          "arp",
          "sequence",
          "midi",
          "ports",
          "v16",
          "downloads",
          "online-manual",
          "flash-compatibility"
        ],
        "sections": [
          {
            "id": "version",
            "title": "V16 与旧说明书的关系",
            "body": "<p>本教程 V16 版本依据<a href=\"https://www.m-vave.com/appdownload\" target=\"_blank\" rel=\"noopener noreferrer\">官方当前下载页</a>及<a href=\"https://forum.m-vave.com/topic/23\" target=\"_blank\" rel=\"noopener noreferrer\">官方 016 发布说明</a>（准备于 2026-10-20，发布于 2026-10-21），核对日期 2026-12-02。新版多音色、64 步、编排、FX 库、保存、MIDI 与 USB 功能以发布说明优先。</p><p>提供的 FM-1-manual.pdf 为 31 页中英文旧说明书，修订 2026-08-10，不是固件版本号。本次也读取了<a href=\"https://manualf.oss-cn-hongkong.aliyuncs.com/manual/MIDI-KEYBOARD/FM-1-manual.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">官方在线 PDF</a>，它仍显示 12 复音 / 16 步旧参数，不能作为 V16 新布局的证明。FM 参数等基础资料保留原 PDF 页码。</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "pages",
            "title": "说明书索引",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"主题 / 中文 PDF 页 / 英文 PDF 页\"><table><thead><tr><th scope=\"col\">主题</th><th scope=\"col\">中文 PDF 页</th><th scope=\"col\">英文 PDF 页</th></tr></thead><tbody><tr><td>旋钮、八度、预设</td><td>18–19</td><td>2–3</td></tr><tr><td>参数表</td><td>20–22</td><td>4–6</td></tr><tr><td>FX / SEL / ENV / LFO</td><td>22–23</td><td>7–8</td></tr><tr><td>EDIT / GLO</td><td>23–24、28</td><td>8–9、13</td></tr><tr><td>HOME / SAVE / ARP</td><td>25–26</td><td>9–10</td></tr><tr><td>SEQ / REC / PLAY</td><td>26–27</td><td>10–12</td></tr><tr><td>MIDI / 接口 / 电源</td><td>29–30</td><td>14–15</td></tr></tbody></table></div>"
          },
          {
            "id": "limits",
            "title": "已核实与仍未公开的细节",
            "body": "<ul><li>V16 是原厂闭源固件，本次未获得它的操作源码；不把开源 FM1 Open 的代码当作 V16 证据。</li><li>新版编排视图入口、全部 K1–K4 映射、保存菜单完整按压分工，以及 CC70–93 组内逐参数映射没有在已读取的一手资料中明确。对应章节保留边界，不编造。</li><li>旧 PDF 的 FM 运算器、ENV、LFO、ARP 基础说明用于没有被新版改写的部分，但不是逐操作硬件复测。</li><li>DX7 Bank Export 不含扩展 ENV、FX、Voice、Pattern、编排或全局设置，不能称作完整备份。</li><li>官方 FM1 Open 是另外一个项目；第三方固件新 Flash 兼容要逐版本检查，不以正常开机或 SAVED 文案认定持久保存成功。</li></ul>",
            "sources": [
              "v16"
            ]
          }
        ]
      }
    ],
    "sources": {
      "controls": {
        "title": "FM-1-manual.pdf / PDF 第 18, 19 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          18,
          19
        ]
      },
      "parameters": {
        "title": "FM-1-manual.pdf / PDF 第 20, 21, 22 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          20,
          21,
          22
        ]
      },
      "effects": {
        "title": "FM-1-manual.pdf / PDF 第 20, 22, 23 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          20,
          22,
          23
        ]
      },
      "modulation": {
        "title": "FM-1-manual.pdf / PDF 第 21, 23 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          21,
          23
        ]
      },
      "edit": {
        "title": "FM-1-manual.pdf / PDF 第 21, 23, 24, 28 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          21,
          23,
          24,
          28
        ]
      },
      "settings": {
        "title": "FM-1-manual.pdf / PDF 第 22, 24 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          22,
          24
        ]
      },
      "save": {
        "title": "FM-1-manual.pdf / PDF 第 25 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          25
        ]
      },
      "arp": {
        "title": "FM-1-manual.pdf / PDF 第 22, 25, 26 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          22,
          25,
          26
        ]
      },
      "sequence": {
        "title": "FM-1-manual.pdf / PDF 第 22, 26, 27 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          22,
          26,
          27
        ]
      },
      "midi": {
        "title": "FM-1-manual.pdf / PDF 第 29 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          29
        ]
      },
      "ports": {
        "title": "FM-1-manual.pdf / PDF 第 29, 30 页",
        "document": "FM-1-manual.pdf",
        "pages": [
          29,
          30
        ]
      },
      "v16": {
        "title": "官方 V16 发布说明",
        "url": "https://forum.m-vave.com/topic/23",
        "document": "Official V16 release notes",
        "publishedAt": "2026-10-21"
      },
      "downloads": {
        "title": "官方当前下载页",
        "url": "https://www.m-vave.com/appdownload",
        "document": "Official download page"
      },
      "online-manual": {
        "title": "官方旧版说明书 PDF",
        "url": "https://manualf.oss-cn-hongkong.aliyuncs.com/manual/MIDI-KEYBOARD/FM-1-manual.pdf",
        "document": "FM-1-manual.pdf",
        "pages": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          28,
          29,
          30,
          31
        ]
      },
      "flash-compatibility": {
        "title": "官方 Flash 兼容说明",
        "url": "https://forum.m-vave.com/topic/89",
        "document": "Official flash compatibility notice"
      }
    },
    "manualRevision": "2026-08-10",
    "checkedAt": "2026-12-02",
    "version": "V16",
    "releaseDate": "2026-10-21"
  },
  "en": {
    "pages": [
      {
        "id": "quick-start",
        "group": "Getting started",
        "title": "Quick start",
        "summary": "Choose a sound, play it, then record a four-step sequence. For the stock FM-1 firmware.",
        "keywords": "官方 原厂 开始 声音 录音 stock official first sound REC SEQ",
        "sources": [
          "controls",
          "sequence",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "before-start",
            "title": "Check V16 first",
            "body": "<p>This guide targets stock <strong>V16</strong>, published on the download page on 2026-10-21 and checked on 2026-12-02. Press GLO and check the firmware version on its last page. A Voice is a timbral part; eight parts share a total of 20 synthesis voices.</p><aside class=\"callout\"><p>The older 31-page manual still supplies basic FM parameters. Its 12-note limit, 16-step limit, Chain, old CC map and saving descriptions are superseded by V16. FM1 Open is a separate firmware.</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "first-sound",
            "title": "Choose a part and play",
            "body": "<ol class=\"steps\"><li>Lower MASTER, power on and press HOME.</li><li>Open PRESETS, choose Voice1–Voice8 at the top, then choose preset 001–128.</li><li>In normal mode KNOB 1–4 adjust that part’s MIDI Ch, Level, Pan and On/Off. Check that it is on and its level is nonzero.</li><li>Play and raise MASTER carefully. External MIDI must match the target part’s receive channel; assign several parts the same channel to layer them.</li><li>Use OCT− / OCT+ for octaves; press both to reset octave and keyboard transpose. Headphones mute the internal speaker.</li></ol><p>The popup closes after roughly three idle seconds. Target, preset and quick-control changes restart that timer.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "first-loop",
            "title": "Record a first pattern",
            "body": "<ol class=\"steps\"><li>Save existing work, disable ARP and enter SEQ. Choose an unused one of 16 patterns, each up to 64 steps.</li><li>Set length and sound using the current V16 screen labels; the old page-1 Chain and Step knob positions are obsolete.</li><li>While stopped press REC, enter a short phrase, then press REC again to leave recording. PLAY/STOP starts and stops playback.</li><li>While stopped ALGORITHM selects the edit step and SELECT changes parameter pages. To enter a sustained note, hold its key, turn ALGORITHM to its ending step and release.</li><li>Open SAVE and choose Pattern or ALL; confirm Pattern Saved. More Unsaved means other edits still need saving.</li></ol><aside class=\"callout\"><p>In arrangement view the selected cell must already reference a pattern before REC can record; an empty cell cannot record. New recording starts at step 1. See <a href=\"#/official/step-recording\">Step sequencer</a> for version and mapping limits.</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "controls",
        "group": "Getting started",
        "title": "Panel and pages",
        "summary": "Check the mode and page number before turning a parameter knob.",
        "keywords": "面板 按键 旋钮 翻页 SELECT ALGORITHM MASTER OCT controls knobs page octave",
        "sources": [
          "controls",
          "edit",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "knobs",
            "title": "Identify the mode first",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Control / context / V16 function\"><table><thead><tr><th scope=\"col\">Control / context</th><th scope=\"col\">V16 function</th></tr></thead><tbody><tr><td>PRESETS, normal</td><td>Choose FX or Voice1–Voice8 before selecting content. Voice quick knobs are MIDI Ch, Level, Pan and On/Off.</td></tr><tr><td>PRESETS, SEQ</td><td>Choose FX or Pattern1–Pattern16. The preset list belongs to that pattern; Voice quick controls are hidden.</td></tr><tr><td>ALGORITHM, FM editing</td><td>Select one of 32 FM algorithms, not the part number.</td></tr><tr><td>ALGORITHM, FX</td><td>Select a shared FX group, wrapping between FX128 and FX001.</td></tr><tr><td>ALGORITHM, SEQ stopped / recording</td><td>Select an edit step or a sustained note’s end step. Step selection is locked during playback.</td></tr><tr><td>SELECT</td><td>Change parameter pages; choose an effect in FX or a character position while renaming FX.</td></tr><tr><td>KNOB 1–4</td><td>Use the four labels on the current V16 page; the layout changed.</td></tr><tr><td>MASTER</td><td>Set output volume; external CC7 also controls master volume.</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "gestures",
            "title": "Open a page and return",
            "body": "<ul><li>Press FX, LFO, EDIT, GLO, ARP, or SEQ to enter its mode. Press <kbd>HOME</kbd> to return to the oscilloscope.</li><li>Turn SELECT for more parameter pages; check the footer indicator, such as 1/2.</li><li>Pressing ENV again disables the envelope. Pressing ARP or SEQ again in that mode disables it. Returning home and disabling a feature are separate actions.</li><li>In EDIT, labeled keys select <kbd>OP1–OP6</kbd>, <kbd>PIT</kbd>, <kbd>GLO</kbd>, or <kbd>MONO</kbd> / <kbd>POLY</kbd>. Return HOME for normal playing.</li></ul>"
          },
          {
            "id": "octave",
            "title": "Octaves and semitones",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Action / Result\"><table><thead><tr><th scope=\"col\">Action</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><td><kbd>OCT−</kbd> / <kbd>OCT+</kbd></td><td>Shift down / up by an octave, from −3 to +3.</td></tr><tr><td>Hold OCT− / OCT+ and turn ALGORITHM</td><td>Set downward / upward keyboard transpose, up to 12 semitones in either direction.</td></tr><tr><td>Press OCT− and OCT+ together</td><td>Reset both the octave and keyboard transpose.</td></tr></tbody></table></div><p>Octave indicator: off at 0, slow blinking at ±1, fast blinking at ±2, and solid at ±3. The older manual describes automatic saving for keyboard transpose. V16 persistence is unconfirmed. Check the transpose value after restarting.</p>"
          },
          {
            "id": "panic",
            "title": "Clear stuck notes",
            "body": "<p>Hold PLAY/STOP for Panic: stop sequencer and arpeggiator activity and clear stuck notes. A tap is normal transport control; holding does not erase patterns or reset the instrument.</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "presets",
        "group": "Sound",
        "title": "Presets",
        "summary": "Manage 128 sound presets separately from 128 shared FX groups. Choose a Voice or Pattern before choosing its preset.",
        "keywords": "预设 音色 命名 复制 初始化 PRESETS Voice Rename Copy Init bank",
        "sources": [
          "controls",
          "edit",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "choose",
            "title": "Which target owns the sound?",
            "body": "<ol class=\"steps\"><li>In normal PRESETS choose Voice1–Voice8, then its preset. Each part has independent sound, on/off state, receive channel, level and pan.</li><li>In SEQ select Pattern1–Pattern16 at the top; the list assigns that pattern’s sound and hides normal Voice quick controls.</li><li>The FX target selects the shared effects group. Changing a part preset, pattern or arrangement column does not automatically change shared FX.</li><li>Before changing sounds, save sound edits with SAVE → Preset or ALL.</li></ol><p>The copy dialog distinguishes source and destination. Check both and follow its confirmation/cancel controls. Copying overwrites the destination; it is not a complete multitimbral performance backup.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "rename-copy",
            "title": "Rename or copy",
            "body": "<p>In EDIT, select the keyboard GLO key and look for Rename or Copy Voice on screen. The older PDF’s page, character editing and confirmation controls apply to the old layout. Follow the prompts on V16.</p><ol class=\"steps\"><li>Save sounds you need to preserve and inspect the current Copy Voice dialog.</li><li>Check both Source and Destination numbers and names. Source is read; Destination is the location that will be overwritten.</li><li>Confirm using the currently displayed control only after checking the destination, or cancel to preserve it.</li><li>Check the resulting sound and unsaved state, then keep wanted sound edits with SAVE → Preset or ALL.</li></ol><aside class=\"callout\"><p>V16 changes the copy dialog’s source, destination and confirm/cancel presentation without publishing its revised knob mapping. The old KNOB 3/4 and SELECT copy-confirm gestures are therefore not asserted for V16.</p></aside>",
            "sources": [
              "v16",
              "edit"
            ]
          },
          {
            "id": "init",
            "title": "Start from a basic voice",
            "body": "<p>Save the voice you want to keep. In EDIT, select the keyboard <kbd>GLO</kbd> key and use the control labeled Init Voice only if it appears on screen. Turning KNOB 1 right on page 2 is from the older manual. The exact V16 location and gesture are unconfirmed.</p><p>Then <a href=\"#/official/saving\">save your edits</a>. For bank resets, see <a href=\"#/official/settings/reset\">Global settings</a>.</p>"
          }
        ]
      },
      {
        "id": "sound-design",
        "group": "Sound",
        "title": "FM voice editing",
        "summary": "Algorithms connect six operators. Start with level and frequency, then explore envelopes.",
        "keywords": "FM 算法 运算器 载波 调制 音色 EDIT OP PIT GLO MONO POLY algorithm operator feedback frequency",
        "sources": [
          "edit",
          "parameters"
        ],
        "sections": [
          {
            "id": "basics",
            "title": "Three useful terms",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Term / Meaning\"><table><thead><tr><th scope=\"col\">Term</th><th scope=\"col\">Meaning</th></tr></thead><tbody><tr><td>Operator (OP)</td><td>A sine-wave oscillator. FM-1 has OP1–OP6.</td></tr><tr><td>Carrier / modulator</td><td>A carrier outputs sound directly; a modulator changes another operator.</td></tr><tr><td>Algorithm</td><td>The connections between operators. ALGORITHM selects one of 32 arrangements.</td></tr></tbody></table></div><p>Modulator level often changes brightness and metallic character; carrier level often changes output level. Check the algorithm diagram to identify each role.</p>"
          },
          {
            "id": "edit",
            "title": "Edit an operator",
            "body": "<ol class=\"steps\"><li>Press <kbd>EDIT</kbd> and tap a keyboard key labeled <kbd>OP1–OP6</kbd>.</li><li>Turn SELECT to page 1 and adjust Out Level with KNOB 4. Make small changes and listen.</li><li>KNOB 2, FreqCoarse, sets coarse frequency; KNOB 3, FreqFine, fine-tunes it; KNOB 1 sets Detune.</li><li>Press EDIT or HOME to return. Use SAVE → Preset or ALL to keep sound edits.</li></ol><p>Holding an <kbd>OP</kbd> key mutes that operator; changing presets restores it. Press the keyboard <kbd>MONO</kbd> key for one note with last-note priority, or <kbd>POLY</kbd> for a shared pool of 20 synthesis voices across eight parts.</p>"
          },
          {
            "id": "pages",
            "title": "Six operator pages",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Page / KNOB 1 → 4\"><table><thead><tr><th scope=\"col\">Page</th><th scope=\"col\">KNOB 1 → 4</th></tr></thead><tbody><tr><td>1</td><td>Detune −7…7 / FreqCoarse 0…31 / FreqFine 0…99 / Out Level 0…99</td></tr><tr><td>2</td><td>Rate 1 / Rate 2 / Rate 3 / Rate 4 (all 0…99)</td></tr><tr><td>3</td><td>Level 1 / Level 2 / Level 3 / Level 4 (all 0…99)</td></tr><tr><td>4</td><td>A ModSens 0…3 / KeyVelocity 0…7 / OscMode Ratio or Fixed / —</td></tr><tr><td>5</td><td>L Depth / R Depth (0…99) / BreakPoint (A-1…C7) / —</td></tr><tr><td>6</td><td>L Curve / R Curve (−LN, −EX, +LN, +EX) / RateScale 0…7 / —</td></tr></tbody></table></div><p>Rate and Level form each operator’s four-stage envelope, separate from the overall ENV ADSR. Select the keyboard <kbd>PIT</kbd> key for two pages of pitch-envelope Rate 1–4 and Level 1–4.</p>"
          },
          {
            "id": "synthesis-global",
            "title": "GLO inside EDIT",
            "body": "<p>In EDIT, select the keyboard <kbd>GLO</kbd> function. The older manual lists Algorithm, Feedback, Osc Sync, and Transpose on page 1 and voice management on page 2. Follow the screen labels on V16.</p><aside class=\"callout\"><p>Keyboard <kbd>GLO</kbd> edits the voice. The panel GLO button opens device MIDI, velocity, and glide settings. They are separate controls.</p></aside>"
          }
        ]
      },
      {
        "id": "effects",
        "group": "Sound",
        "title": "Effects and routing",
        "summary": "128 FX groups are independent of sound presets. All eight parts mix into one shared stereo chain.",
        "keywords": "效果 滤波 混响 延迟 失真 合唱 相位 FX SEL filter reverb delay distortion chorus phaser",
        "sources": [
          "effects",
          "v16"
        ],
        "sections": [
          {
            "id": "enable",
            "title": "Choose and enable an effect",
            "body": "<ol class=\"steps\"><li>Press <kbd>FX</kbd> and turn <kbd>SELECT</kbd> to select an effect; the blinking dot marks it.</li><li>Use the control labeled On/Off on screen. Bright boxes are on and dim boxes are off.</li><li>Follow the screen labels and make small adjustments while playing.</li><li>Press FX again to return home.</li></ol>"
          },
          {
            "id": "parameters",
            "title": "Effect parameters (older knob layout reference)",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Effect / KNOB 1 / KNOB 2 / KNOB 3\"><table><thead><tr><th scope=\"col\">Effect</th><th scope=\"col\">KNOB 1</th><th scope=\"col\">KNOB 2</th><th scope=\"col\">KNOB 3</th></tr></thead><tbody><tr><td>Filter</td><td>LowPass / BandPass / HighPass</td><td>Cutoff (100–20000 Hz)</td><td>Q (0–100)</td></tr><tr><td>Reverb</td><td>Room / Hall / Plate</td><td>Decay</td><td>Mix</td></tr><tr><td>Delay</td><td>Decay</td><td>Rate</td><td>Mix</td></tr><tr><td>Distortion</td><td>Gain</td><td>Tone</td><td>Level</td></tr><tr><td>Chorus</td><td>Freq</td><td>Depth</td><td>Mix</td></tr><tr><td>Phaser</td><td>Freq</td><td>Depth</td><td>Mix</td></tr></tbody></table></div><p>Mix balances dry and processed sound. Try a little Reverb Mix first, then Delay. The older PDF assigns effect On/Off to KNOB 4. Check the current screen labels on V16.</p>"
          },
          {
            "id": "order",
            "title": "Reorder effects",
            "body": "<ol class=\"steps\"><li>Select an effect in FX.</li><li>Press <kbd>SEL</kbd> to grab it. The dot and SEL indicator become solid.</li><li>Turn SELECT to swap it with neighboring effects.</li><li>Press SEL again to release. Try Distortion before Reverb and listen to the difference.</li></ol><p>This is the reorder gesture from the older PDF. On V16, check that a tap of SEL makes the dot solid before turning SELECT. Holding SEL opens shared FX group renaming.</p>"
          },
          {
            "id": "library",
            "title": "Select, name and save an FX group",
            "body": "<ol class=\"steps\"><li>Press FX and turn ALGORITHM through FX001–FX128, wrapping at either end. The PRESETS FX target controls the same selection.</li><li>A group holds effect order, switches, parameters and a name of up to ten characters. Select the intended group before editing.</li><li>Hold SEL on the FX page to rename it. SELECT chooses the character position, KNOB 1 changes the character, and another SEL press confirms and returns.</li><li>Use SAVE → Globe or ALL for FX parameters and names; Preset does not save the shared FX group.</li></ol><aside class=\"callout\"><p>Every part uses the same shared stereo chain. Changing a part preset, pattern or arrangement column leaves the chosen FX group unchanged.</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "modulation",
        "group": "Sound",
        "title": "Envelope and LFO",
        "summary": "ENV shapes a note over time; LFO adds repeating pitch or volume changes.",
        "keywords": "包络 颤音 音量 调制 ENV LFO ADSR Attack Decay Sustain Release PMD AMD Sync",
        "sources": [
          "modulation",
          "parameters"
        ],
        "sections": [
          {
            "id": "envelope",
            "title": "ENV: shape the note",
            "body": "<p>ENV is off by default. Press ENV to enable it, then use the four knobs:</p><div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Knob / Parameter / What to listen for\"><table><thead><tr><th scope=\"col\">Knob</th><th scope=\"col\">Parameter</th><th scope=\"col\">What to listen for</th></tr></thead><tbody><tr><td>1</td><td>Attack</td><td>Higher values give a slower onset.</td></tr><tr><td>2</td><td>Decay</td><td>The fall from peak level to sustain.</td></tr><tr><td>3</td><td>Sustain</td><td>The level while holding the key; this is not a time.</td></tr><tr><td>4</td><td>Release</td><td>Higher values give a longer tail after release.</td></tr></tbody></table></div><p>All range from 0–100%. Choose a sustained voice, raise Attack and Release, then hold and release a key. Pressing ENV again disables the envelope.</p>"
          },
          {
            "id": "lfo",
            "title": "LFO page 1",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Knob / Parameter / Function\"><table><thead><tr><th scope=\"col\">Knob</th><th scope=\"col\">Parameter</th><th scope=\"col\">Function</th></tr></thead><tbody><tr><td>1</td><td>Wave</td><td>Triangle / Saw Down / Saw Up / Square / Sine / Sample & Hold</td></tr><tr><td>2</td><td>Speed (0–99)</td><td>Modulation speed.</td></tr><tr><td>3</td><td>PMD (0–99)</td><td>Pitch-modulation depth.</td></tr><tr><td>4</td><td>AMD (0–99)</td><td>Amplitude-modulation depth.</td></tr></tbody></table></div><p>Press LFO and start with Sine, a low Speed, and a small PMD. If nothing changes, check Pitch Sens on page 2 and the voice sensitivity settings.</p>"
          },
          {
            "id": "sync",
            "title": "LFO page 2",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Knob / Parameter / Function\"><table><thead><tr><th scope=\"col\">Knob</th><th scope=\"col\">Parameter</th><th scope=\"col\">Function</th></tr></thead><tbody><tr><td>1</td><td>Delay (0–99)</td><td>Delay before modulation starts after a note.</td></tr><tr><td>2</td><td>Pitch Sens (0–7)</td><td>Pitch-modulation sensitivity.</td></tr><tr><td>3</td><td>Lfo Sync</td><td>Reset LFO on each new note when on; free-run when off.</td></tr><tr><td>4</td><td>Osc Sync</td><td>Reset oscillator phase on each new note when on.</td></tr></tbody></table></div><aside class=\"callout\"><p>Sync here means restarting on a new note. It differs from external MIDI clock sync in ARP / SEQ.</p></aside>"
          }
        ]
      },
      {
        "id": "arpeggiator",
        "group": "Playing and sequencing",
        "title": "Arpeggiator",
        "summary": "Hold a chord to play its notes in a repeating order. ARP and SEQ cannot be enabled together.",
        "keywords": "琶音 锁定 速度 ARP Latch Sync Tempo Gate Swing arpeggiator",
        "sources": [
          "arp",
          "sequence",
          "v16"
        ],
        "sections": [
          {
            "id": "play",
            "title": "Start and stop",
            "body": "<ol class=\"steps\"><li>Disable SEQ first. If Disable SEQ to enter appears, return to SEQ mode and press SEQ again to disable it.</li><li>Press <kbd>ARP</kbd> and hold two or three keys once the indicator is lit.</li><li>Find Mode on screen and choose Up, then try a Tempo of 100 BPM.</li><li>Release the keys to stop. If Latch is on, find Latch on screen and turn it off, or return to ARP mode and press ARP again to disable it.</li></ol>"
          },
          {
            "id": "pages",
            "title": "ARP parameters (older layout reference)",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Page / KNOB 1 / KNOB 2 / KNOB 3 / KNOB 4\"><table><thead><tr><th scope=\"col\">Page</th><th scope=\"col\">KNOB 1</th><th scope=\"col\">KNOB 2</th><th scope=\"col\">KNOB 3</th><th scope=\"col\">KNOB 4</th></tr></thead><tbody><tr><td>1</td><td>Mode</td><td>Octave (1–4)</td><td>Rate</td><td>Tempo (30–300)</td></tr><tr><td>2</td><td>Gate (20–100%)</td><td>Swing (50–75%)</td><td>Latch</td><td>Sync</td></tr></tbody></table></div><p>Rate sets rhythmic subdivision. Lower Gate makes notes shorter; Swing 50% is even timing. Latch continues after release and new keys change the notes. Sync follows external MIDI clock.</p>"
          },
          {
            "id": "modes",
            "title": "Seven modes",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Mode / Order\"><table><thead><tr><th scope=\"col\">Mode</th><th scope=\"col\">Order</th></tr></thead><tbody><tr><td>Up / Down</td><td>Low to high / high to low.</td></tr><tr><td>Inclusive / Exclusive</td><td>Back and forth, including / excluding repeated endpoints.</td></tr><tr><td>Random</td><td>Random order.</td></tr><tr><td>Order</td><td>The order in which keys were pressed.</td></tr><tr><td>Repeat</td><td>Repeat each note before moving to the next.</td></tr></tbody></table></div>"
          },
          {
            "id": "external",
            "title": "Trigger ARP from external keys",
            "body": "<p>V16 accepts chord input from both onboard keys and external MIDI without selecting an input source. Check receive channel, ARP state, Latch and Sync. Latch can continue after release; hold PLAY/STOP for emergency silence.</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "multitimbral",
        "group": "Playing and sequencing",
        "title": "Eight parts and layers",
        "summary": "Treat each Voice as an independent timbral part and organize layers or separate parts by channel.",
        "keywords": "八部件 多音色 叠音 复音 Voice multitimbral layer Fine Tune 20",
        "sources": [
          "v16"
        ],
        "sections": [
          {
            "id": "voices",
            "title": "Parts are not polyphony",
            "body": "<p>Voice1–Voice8 can each use a different sound. The instrument shares 20 synthesis voices total, not 20 per part. Long releases, sustain and layered parts increase simultaneous demand; reduce layers or release times when notes are cut off.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "layer",
            "title": "Build a layer",
            "body": "<ol class=\"steps\"><li>Choose a Voice in PRESETS and set sound, level, pan and switch.</li><li>Choose another sound for another Voice, enable it and assign the same receive channel.</li><li>Send notes on that channel. Adjust levels individually to avoid an overly loud sum and optionally separate their pan positions.</li><li>Try small Fine Tune differences in Voice Set Pitch, within −100…+100 cents, to hear detuning.</li><li>Save sound edits and the Globe / ALL configuration separately. Changing a sound does not automatically recall different shared FX.</li></ol>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "split-parts",
            "title": "Address parts independently",
            "body": "<p>Assign different receive channels to parts and select matching channels on an external keyboard or DAW tracks. Use Voice On/Off to mute without deleting sound or arrangement assignments. The release does not establish keyboard split limits or a complete Performance library; multichannel operation alone does not imply those features.</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "step-recording",
        "group": "Playing and sequencing",
        "title": "Step sequencer",
        "summary": "Sixteen patterns of up to 64 steps each, with distinct single-pattern and eight-track arrangement rules.",
        "keywords": "步进 录音 录制 音序 空拍 长音 连奏 Pattern Chain Step SEQ REC PLAY STOP Voice",
        "sources": [
          "sequence",
          "parameters",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "record",
            "title": "Record, start and stop",
            "body": "<ol class=\"steps\"><li>Enable SEQ before REC / PLAY. Choose a pattern whose contents can be changed and set its length from the screen labels, up to 64 steps.</li><li>While stopped press REC to enter notes, then REC again to finish. In arrangement view assign a pattern to the selected cell first; recording monitors through that row’s Voice and starts at step 1.</li><li>While stopped ALGORITHM selects the edit step and SELECT changes pages. Onboard PLAY/STOP starts single-pattern playback there, wrapping from the final step to step 1.</li><li>Selecting another pattern while playing queues a switch at the end of the current cycle. ALGORITHM cannot change step selection during playback.</li><li>Tap PLAY/STOP to stop or hold it for Panic if notes stick. Save edits with Pattern or ALL in SAVE.</li></ol><aside class=\"callout\"><p>Selected-step start applies to onboard single-pattern playback. Arrangement and external-MIDI starts follow different position rules.</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "long-rest",
            "title": "Sustains, rests and ratchets",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Task / V16 operation and boundary\"><table><thead><tr><th scope=\"col\">Task</th><th scope=\"col\">V16 operation and boundary</th></tr></thead><tbody><tr><td>Sustained note</td><td>While stopped or recording, hold a key and turn ALGORITHM to its ending step before releasing. SELECT changes pages.</td></tr><tr><td>Edit an existing position</td><td>Locate with ALGORITHM while stopped or recording and check the cursor before entering notes; existing content can change.</td></tr><tr><td>Leave a rest</td><td>Move to the required position and leave unwritten steps empty. Before deleting one step, check that the device explicitly shows what will be erased. The older Clear knob assignment does not apply. A V16 gesture for deleting a single step is unconfirmed.</td></tr><tr><td>Ratchet</td><td>Set ×1 / ×2 / ×3 / ×4 on a step containing Note On events to retrigger within that step without increasing pattern length.</td></tr><tr><td>Ratchet limits</td><td>Edit while stopped or recording. Empty and Note-Off-only steps do not retrigger.</td></tr><tr><td>Rate</td><td>Steps retain their own rhythmic subdivisions. While viewing the playing pattern, Rate shows the current playback step’s stored value.</td></tr></tbody></table></div><p>The V16 release confirms these behaviors but does not publish every revised K1–K4 assignment. Follow the device labels instead of the obsolete three-page table.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "pages",
            "title": "Read the revised parameter area",
            "body": "<p>SELECT changes parameter pages. V16 reorganizes the 64-step grid, arrangement cells and K1–K4 mappings; the old Pattern / Clear / Chain / Step table does not apply.</p><ul><li>PRESETS in SEQ chooses FX or Pattern1–Pattern16 and that pattern’s preset. “PRESETS inactive” describes the older manual only.</li><li>On arrangement parameter page 2, turn K4 right to enable the selected row’s Voice or left to disable it. This is the same state as GLOBE Voice Set; save it with Globe or ALL.</li><li>Disabling a part retains its pattern assignments. A dim cell may instead be beyond the playback length; identify the reason before changing data.</li></ul>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "chain-save",
            "title": "From Chain to arrangement",
            "body": "<p>V16 replaces sequential Chain with an eight-row, eight-column arrangement. Patterns are shared material and cells are references. Reusing a pattern means one edit affects every referencing cell.</p><p>See <a href=\"#/official/arrangement\">Eight-track arrangement</a> for the workflow. Save sequence edits with Pattern or ALL, and part switches/shared FX with Globe or ALL. Do not rely on the old manual’s automatic-write or generic Preset Saved descriptions.</p>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "arrangement",
        "group": "Playing and sequencing",
        "title": "Eight-track arrangement",
        "summary": "Combine eight Voice rows and up to eight columns from a shared pool of sixteen patterns.",
        "keywords": "编排 八轨 单元格 行 列 arrangement cell row column pattern",
        "sources": [
          "v16"
        ],
        "sections": [
          {
            "id": "grid",
            "title": "Rows, columns and references",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Object / Meaning\"><table><thead><tr><th scope=\"col\">Object</th><th scope=\"col\">Meaning</th></tr></thead><tbody><tr><td>Row</td><td>Voice1–Voice8 identifies the part for that row.</td></tr><tr><td>Column</td><td>Arrangement order position; playback length is 1–8 columns.</td></tr><tr><td>Cell</td><td>References Pattern1–Pattern16 or is empty; rows can play together.</td></tr><tr><td>Pattern</td><td>Shared material of up to 64 steps. All references change when it is edited.</td></tr></tbody></table></div><p>The screen shows four rows and four columns at once and scrolls as selection moves out of view. An outline identifies the edit cell; edit and playback positions are independent.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "assign",
            "title": "Build an arrangement",
            "body": "<ol class=\"steps\"><li>Prepare patterns and choose each part’s sound, channel, level and switch.</li><li>Open the device’s arrangement view and use its displayed labels to select a Voice row and column, then assign a pattern or leave the cell empty.</li><li>Limit playback to 1–8 columns. Check whether a dim cell is outside that length or belongs to a disabled part.</li><li>Test two columns before adding rows/columns. Reusing a pattern is another reference, not an independent copy.</li><li>On arrangement parameter page 2 turn K4 right/left to enable/disable the selected row. It shares GLOBE state. Save Pattern and Globe separately or choose ALL.</li></ol><aside class=\"callout\"><p>The official V16 release omits the complete gesture for entering arrangement view, detailed column-advance rules and row/column knob mappings. These entry details remain unverified; no combination is guessed. Confirm the page entrance on the actual device first.</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "record",
            "title": "Record in a cell",
            "body": "<ol class=\"steps\"><li>Select a nonempty cell and enable its row’s Voice.</li><li>Press REC: monitoring uses that row’s part and recording starts at step 1.</li><li>After recording, check other references to that same pattern; their material changes too.</li><li>An empty cell cannot start recording. Assign a pattern first; disabling its part does not delete its reference.</li></ol>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "saving",
        "group": "Playing and sequencing",
        "title": "Saving, import and export",
        "summary": "Choose ALL, Globe, Preset or Pattern by edit type. DX7 bank export preserves sound data only.",
        "keywords": "保存 音色库 导入 备份 SAVE Preset Saved SysEx DX7 bank import",
        "sources": [
          "save",
          "midi",
          "settings",
          "v16"
        ],
        "sections": [
          {
            "id": "save-preset",
            "title": "Save edits by category",
            "body": "<ol class=\"steps\"><li>Open SAVE and inspect ALL, Globe, Preset and Pattern. Unchanged categories are dimmed and unavailable; with no changes the dialog does not open.</li><li>Choose Preset for sound parameters, Pattern for sequences, Globe for shared FX/names, Voice configuration and global settings, or ALL to save pending categories together.</li><li>Use the selection/confirmation controls shown on the device. The V16 release does not fully specify tap/hold menu entry, so the old “hold saves everything” guarantee is not carried forward.</li><li>On success the dialog closes and identifies the saved category; sequences show Pattern Saved. More Unsaved means another category is still pending.</li><li>On failure the menu remains open with unsaved status. Record the error and check power/version; normal sound and illuminated LEDs do not prove a successful write.</li></ol><p>Other firmwares can use a held SAVE for undo. Always check the installed firmware before applying a gesture.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "import",
            "title": "Import a 32-preset DX7 bank",
            "body": "<ol class=\"steps\"><li>First <a href=\"#/official/saving/export\">export banks A–D that you need</a>. Prepare a standard Yamaha DX7 32-preset SysEx file and select the correct FM-1 MIDI output.</li><li>After sending, wait for the destination-bank dialog. No writing occurs before a bank selection; check which A–D destination will change.</li><li>Select the destination using its displayed controls. Writing starts automatically; keep power and connection stable until completion.</li><li>The dialog closes when complete. Failure reports a reason and allows another bank selection to retry. Avoid repeated rapid sends or disconnecting at an unresolved failure.</li><li>Return to PRESETS, choose the relevant Voice / Pattern and audition the imported sounds.</li></ol><aside class=\"callout\"><p>A bank holds 32 saved sounds. V16 DX7 import/export does not include extra overall ENV data, shared FX, Voice configuration, patterns, arrangement or global settings.</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "reset",
            "title": "Before reset or downgrade",
            "body": "<p>Export the sound banks first. If Reset Patches appears in GLOBE data management, check the restoration target shown on screen before confirming. V16 reorganizes global pages, so the old page-2 KNOB 1 location is not asserted.</p><p>The older manual describes restoring the last imported sounds. The V16 release does not redefine this operation; a reset is not guaranteed to restore original factory banks or cure every write failure. Keep separate copies of banks and configuration before downgrading; V16 arrangement/shared-FX compatibility with older firmware is not assumed.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "export",
            "title": "Export banks and understand backup scope",
            "body": "<ol class=\"steps\"><li>Save wanted sound edits with Preset or ALL first: Bank Export sends the bank’s 32 saved presets.</li><li>Find Bank Export in GLOBE data management and select bank A–D using the device prompts.</li><li>Choose the FM-1 input in a computer SysEx receiver and start receiving, then execute the device export. Save the received standard .syx file.</li><li>Export A, B, C and D separately. Record firmware, bank and date in the filenames; check that a compatible tool can read them before overwriting device banks.</li></ol><aside class=\"callout\"><p>The release confirms Bank Export and its scope but does not list the exact knob/confirmation mapping. A .syx is not a full-device backup. Record FX, part configuration, extra ENV, patterns, arrangement and globals separately; current primary sources do not provide complete export commands for them.</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "midi",
        "group": "Connections and settings",
        "title": "MIDI and audio",
        "summary": "Configure receive channels per Voice; FX uses Effect Ch. Distinguish USB recording with Loopback off or on.",
        "keywords": "连接 蓝牙 电脑 音频 录音 USB BLE MIDI BT Program Change SysEx audio",
        "sources": [
          "midi",
          "ports",
          "save",
          "settings",
          "v16"
        ],
        "sections": [
          {
            "id": "connect",
            "title": "MIDI connections and channels",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Connection / setting / Action\"><table><thead><tr><th scope=\"col\">Connection / setting</th><th scope=\"col\">Action</th></tr></thead><tbody><tr><td>USB MIDI</td><td>Use a data cable and select the correct input/output ports. A MIDI track alone is not an audio recording.</td></tr><tr><td>BLE MIDI</td><td>The older manual toggles Bluetooth with held HOME; V16 announces no replacement gesture. Select the device in a BLE-MIDI-capable application after connection.</td></tr><tr><td>3.5 mm MIDI IN</td><td>Connect an external MIDI OUT using a compatible adapter. This is MIDI data input, not an audio input.</td></tr><tr><td>Voice MIDI Ch</td><td>Configure each part independently: a shared channel layers sounds, separate channels address parts independently.</td></tr><tr><td>Effect Ch</td><td>Controls shared FX and designated key-LED messages. V16 corrects CC7, CC11 and sustain routing when channels overlap.</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "messages",
            "title": "V16 control messages",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Message / Behavior and boundary\"><table><thead><tr><th scope=\"col\">Message</th><th scope=\"col\">Behavior and boundary</th></tr></thead><tbody><tr><td>Notes, velocity and pitch bend</td><td>Address parts on their receive channels; several parts can respond to one channel.</td></tr><tr><td>CC1 / CC2 / CC4</td><td>Remain sound-modulation controls, not the replacement FX map.</td></tr><tr><td>CC7</td><td>Master volume.</td></tr><tr><td>CC11, 0–127</td><td>Expression for parts matching the message channel.</td></tr><tr><td>CC121</td><td>Restores Expression to 127 for matching parts only; not a full controller reset.</td></tr><tr><td>Program Change 0–127</td><td>The older PDF documents 0–127 for preset changes, corresponding to display numbers 001–128. The exact V16 destination in multitimbral operation and SEQ is unconfirmed.</td></tr><tr><td>Clock / ARP</td><td>ARP accepts both onboard and external-MIDI chords without selecting an input source. External sync still requires actual clock and the appropriate Sync setting.</td></tr></tbody></table></div><p>Shared FX now receive continuous CC70–93 on Effect Ch. The previous CC0–23 FX map is inactive; see the next section.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "audio",
            "title": "USB audio and Loopback",
            "body": "<ol class=\"steps\"><li>Connect a USB data cable, choose the available FM-1 audio input in the recording application and create an audio track. A MIDI track records notes only.</li><li>Check USB Loopback in GLOBE connectivity settings. Off records internal synthesis and effects without returning computer playback or Bluetooth backing audio to USB recording.</li><li>On includes computer playback and Bluetooth backing audio in the USB recording mix. Enable it for that combined mix; disable it for synth-only recording.</li><li>With software monitoring enabled, check that received audio is not routed back into FM-1 repeatedly. Avoid a feedback loop with Loopback On and start at low volume.</li><li>Alternatively connect the 3.5 mm output to an audio interface. Use a suitable TRS headphone plug.</li></ol><aside class=\"callout\"><p>The V16 release explicitly confirms USB recording and Loopback. Sample rates, bit depth and platform-driver requirements were not established in this audit; other firmwares’ specifications are not copied here.</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "fx-cc",
            "title": "Shared-FX CC ranges",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Effect / CC range\"><table><thead><tr><th scope=\"col\">Effect</th><th scope=\"col\">CC range</th></tr></thead><tbody><tr><td>Filter</td><td>70–73</td></tr><tr><td>Reverb</td><td>74–77</td></tr><tr><td>Delay</td><td>78–81</td></tr><tr><td>Distortion</td><td>82–85</td></tr><tr><td>Chorus</td><td>86–89</td></tr><tr><td>Phaser</td><td>90–93</td></tr></tbody></table></div><p>Each four-message group controls that effect’s switch and parameters. Check Effect Ch in GLOBE and update controller mappings instead of sending the old CC0–23 map. The V16 release gives group ranges but not the individual parameter order or quantization, so those are not inferred here. Save wanted FX edits with Globe or ALL.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "key-leds",
            "title": "Control keyboard LEDs over MIDI",
            "body": "<p>In normal performance mode, notes 0–26 on Effect Ch address the 27 key LEDs. Nonzero-velocity Note On lights an LED; Note Off or zero-velocity Note On clears its external lighting state. Octave and Transpose do not move these positions, and lighting commands do not trigger synthesis.</p><aside class=\"callout\"><p>Distinguish Effect Ch lighting messages from musical notes on Voice channels. Changing octaves does not move the LED addresses.</p></aside>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "settings",
        "group": "Connections and settings",
        "title": "Global settings",
        "summary": "GLOBE has five main pages for Voice configuration, performance/connectivity, display and data management.",
        "keywords": "全局 力度 滑音 弯音 重置 GLO Velocity Glide MIDI Channel Reset Patches",
        "sources": [
          "settings",
          "v16",
          "downloads",
          "flash-compatibility"
        ],
        "sections": [
          {
            "id": "midi-settings",
            "title": "GLOBE pages and Voice Set",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Main page / Contents\"><table><thead><tr><th scope=\"col\">Main page</th><th scope=\"col\">Contents</th></tr></thead><tbody><tr><td>1</td><td>Voices 1–4</td></tr><tr><td>2</td><td>Voices 5–8</td></tr><tr><td>3</td><td>Performance / connectivity</td></tr><tr><td>4</td><td>Display</td></tr><tr><td>5</td><td>Data management, including firmware version on the last page</td></tr></tbody></table></div><p>Each Voice Set has Basic, Pitch and Glide subpages. GLOBE remembers its last main page during the current power session, so GLO does not necessarily return to page 1. Each part independently owns preset, switch, receive channel, level, pan, bend ranges and glide. Fine Tune ranges from −100 to +100 cents.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "velocity-glide",
            "title": "Per-part pitch and glide",
            "body": "<p>Find the intended part’s Voice Set in GLOBE, open Pitch or Glide and use its current labels. Fine Tune makes small tuning offsets; Bend Up / Down sets external pitch-wheel ranges. These are different controls.</p><p>The older Full Time (every note), Fingered (overlapping notes) and Glide Val explanations help interpret glide. V16 stores glide per part, so the old global page-2 KNOB 3/4 location is not used. Audition with a monophonic sound and check MONO / POLY behavior. Save part settings with Globe or ALL.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "reset",
            "title": "Data management and reset boundaries",
            "body": "<p>The last GLOBE main page provides data management and the firmware version. Export sound banks before resetting and confirm only if the screen shows Reset Patches and identifies the restoration target. The older manual describes the last imported bank; V16 does not restate the storage semantics.</p><aside class=\"callout\"><p>A bank reset is not assumed to restore every FX group, part, arrangement and global parameter. Do not turn knobs blindly using obsolete page positions. See <a href=\"#/official/saving\">Saving and banks</a> for scope.</p></aside>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "display",
            "title": "Colors and lighting",
            "body": "<ul><li>Display settings independently edit RGB colors for background, parameter widgets, footer, waveform, text, page text and borders.</li><li>Changes preview immediately. RGB editing uses encoder acceleration; ordinary knob behavior resumes after leaving it.</li><li>Btn BL and Key BL control dim inactive-button and keyboard backlights independently, excluding OCT− / OCT+.</li><li>Keep display changes with SAVE → Globe or ALL.</li></ul>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "update",
            "title": "Updating and recovery boundaries",
            "body": "<ol class=\"steps\"><li>Record the current firmware on GLOBE’s last page and export wanted sound banks A–D. Separately record FX, Voice and arrangement configuration.</li><li>On the official appdownload page, find FM-1 V16 (2026-10-21) under PC Firmware and obtain the stock image plus M-UPGRADE for your platform. The category also identifies the firmware used with the Mac updater.</li><li>Use a data cable and stable power, following the current M-UPGRADE interface and manufacturer instructions. For Failed to enter upgrade mode!, the official instruction is to keep the updater open, unplug/reconnect USB and continue.</li><li>Afterward check the version, each part, saving and USB/MIDI. Keep previous banks and configuration notes for migration checks.</li></ol><aside class=\"callout\"><p>This identifies the established stock update route, not universal recovery from any third-party bootloader. Check the installed firmware and installer’s compatibility instructions first. FM1 Open or other firmware project files do not restore stock V16 data.</p></aside>",
            "sources": [
              "downloads",
              "v16",
              "flash-compatibility"
            ]
          }
        ]
      },
      {
        "id": "shortcuts",
        "group": "Reference",
        "title": "Control reference",
        "summary": "Stock-firmware controls only. Identical labels can have different functions in Felucca.",
        "keywords": "快捷 按键 长按 组合 速查 HOME SAVE SELECT ALGORITHM REC SEQ SEL shortcuts controls",
        "sources": [
          "controls",
          "effects",
          "edit",
          "sequence",
          "save",
          "v16"
        ],
        "sections": [
          {
            "id": "buttons",
            "title": "V16 common controls",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Context / action / Result\"><table><thead><tr><th scope=\"col\">Context / action</th><th scope=\"col\">Result</th></tr></thead><tbody><tr><td>Tap HOME</td><td>Return home; held-HOME BLE toggle is retained from the older manual.</td></tr><tr><td>SAVE</td><td>Open category save: ALL / Globe / Preset / Pattern; no dialog when unchanged.</td></tr><tr><td>Tap / hold PLAY/STOP</td><td>Normal transport / Panic to stop sequence/ARP and clear stuck notes.</td></tr><tr><td>ALGORITHM in FX</td><td>Choose FX001–FX128.</td></tr><tr><td>ALGORITHM in stopped / recording SEQ</td><td>Select a step or sustained-note end; locked during playback.</td></tr><tr><td>SELECT</td><td>Change pages or select a character position when naming FX.</td></tr><tr><td>Hold SEL in FX</td><td>Rename the shared group: SELECT selects position, KNOB 1 edits, SEL confirms.</td></tr><tr><td>FX → SEL → SELECT → SEL</td><td>Older-manual effect grab / reorder / release; V16 announces no replacement gesture.</td></tr><tr><td>Arrangement page 2 K4</td><td>Right enables the selected Voice; left disables it. Save with Globe / ALL.</td></tr><tr><td>EDIT → tap / hold OP</td><td>Older-manual operator selection / mute.</td></tr><tr><td>OCT− + OCT+</td><td>Reset octave and keyboard transpose. Hold one side and turn ALGORITHM for directional transpose.</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "context",
            "title": "Avoid mixing firmware gestures",
            "body": "<ul><li>PRESETS remains active in V16 SEQ: choose FX or a Pattern first.</li><li>ALGORITHM moves the SEQ step and SELECT changes pages; do not copy the old REC + SELECT rule.</li><li>SAVE writes selected categories. A DX7 bank .syx is not a full-device backup.</li><li>ARP / SEQ mutual exclusion and basic ENV / EDIT gestures come from the older PDF; un-restated behavior is identified by source.</li><li>Stock V16, FM1 Open, Felucca, SLOOP, SKIFF and JIANT are separate firmwares. Their menus, slots and undo gestures are not interchangeable.</li></ul>",
            "sources": [
              "v16"
            ]
          }
        ]
      },
      {
        "id": "troubleshooting",
        "group": "Reference",
        "title": "Troubleshooting",
        "summary": "Check the mode, feature switches, and connections before changing parameters.",
        "keywords": "问题 没声音 无声 录不进 停不下 不工作 PRESETS Enable SEQ first Disable ARP no sound troubleshooting battery",
        "sources": [
          "controls",
          "modulation",
          "sequence",
          "midi",
          "ports",
          "v16"
        ],
        "sections": [
          {
            "id": "no-sound",
            "title": "A part is silent",
            "body": "<ol class=\"steps\"><li>Check MASTER, headphones and output routing. Hold PLAY/STOP if stuck notes need clearing.</li><li>Choose the target Voice in normal PRESETS and inspect On/Off, Level, Pan and MIDI Ch.</li><li>A controller may have set Expression to zero. Restore CC11 on the matching channel or send CC121 to return Expression to 127.</li><li>Check excessive FX, envelopes and muted operators. Eight parts share 20 voices; reduce layers and long tails to test voice stealing.</li><li>For dim arrangement cells, inspect part switches and playback length. Muting a part does not erase its pattern references.</li></ol>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "transport",
            "title": "Sequencing and saving issues",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Symptom / Check\"><table><thead><tr><th scope=\"col\">Symptom</th><th scope=\"col\">Check</th></tr></thead><tbody><tr><td>REC does not start</td><td>Enable SEQ; arrangement recording requires a cell assigned to a pattern.</td></tr><tr><td>Pattern does not switch immediately</td><td>Single-pattern changes queue at the current cycle’s end.</td></tr><tr><td>ALGORITHM cannot select a step</td><td>Selection is locked during playback. Stop or use a permitted editing state.</td></tr><tr><td>Ratchet does not retrigger</td><td>The step must contain Note On; empty and Note-Off-only steps do not retrigger.</td></tr><tr><td>No save dialog / dim category</td><td>There are no pending edits in that category.</td></tr><tr><td>More Unsaved</td><td>Only some categories were saved. Save the remaining category or ALL.</td></tr><tr><td>Save Failed / Unsaved</td><td>Writing did not succeed. Record the error; persistence after power-off is not established.</td></tr><tr><td>Backing not recorded / computer sound recorded</td><td>Check Loopback Off / On and DAW routing.</td></tr></tbody></table></div>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "power-audio",
            "title": "Power and audio",
            "body": "<ul><li>When LOW BATTERY appears, charge until the warning clears.</li><li>For headphone noise or a speaker that does not mute, check for the TRS plug recommended in the manual.</li><li>USB connected but no recorded sound: distinguish MIDI from audio and use the audio-output recording workflow.</li></ul><p>See <a href=\"#/official/midi\">MIDI and audio</a>.</p>"
          }
        ]
      },
      {
        "id": "sources",
        "group": "Reference",
        "title": "Sources and scope",
        "summary": "V16 release notes take precedence; basic FM parameters retain older PDF page references.",
        "keywords": "官方 说明书 资料 来源 修订 版本 FM-1-manual.pdf revision manual sources",
        "sources": [
          "controls",
          "parameters",
          "effects",
          "modulation",
          "edit",
          "settings",
          "save",
          "arp",
          "sequence",
          "midi",
          "ports",
          "v16",
          "downloads",
          "online-manual",
          "flash-compatibility"
        ],
        "sections": [
          {
            "id": "version",
            "title": "V16 and the older manual",
            "body": "<p>V16 is established by the <a href=\"https://www.m-vave.com/appdownload\" target=\"_blank\" rel=\"noopener noreferrer\">official current download page</a> and <a href=\"https://forum.m-vave.com/topic/23\" target=\"_blank\" rel=\"noopener noreferrer\">official 016 release announcement</a>, prepared on 2026-10-20 and published on 2026-10-21; checked on 2026-12-02. The release takes precedence for multitimbrality, 64 steps, arrangement, FX libraries, saving, MIDI and USB.</p><p>The supplied 31-page bilingual FM-1-manual.pdf is revised 2026-08-10, a document date rather than a firmware version. The <a href=\"https://manualf.oss-cn-hongkong.aliyuncs.com/manual/MIDI-KEYBOARD/FM-1-manual.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">official hosted PDF</a> was also inspected and still describes the older 12-note / 16-step layout. It cannot establish V16’s new knob positions. Basic FM references retain their original PDF pages.</p>",
            "sources": [
              "v16"
            ]
          },
          {
            "id": "pages",
            "title": "Manual index",
            "body": "<div class=\"table-scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Topic / Chinese PDF pages / English PDF pages\"><table><thead><tr><th scope=\"col\">Topic</th><th scope=\"col\">Chinese PDF pages</th><th scope=\"col\">English PDF pages</th></tr></thead><tbody><tr><td>Knobs, octave, presets</td><td>18–19</td><td>2–3</td></tr><tr><td>Parameter tables</td><td>20–22</td><td>4–6</td></tr><tr><td>FX / SEL / ENV / LFO</td><td>22–23</td><td>7–8</td></tr><tr><td>EDIT / GLO</td><td>23–24, 28</td><td>8–9, 13</td></tr><tr><td>HOME / SAVE / ARP</td><td>25–26</td><td>9–10</td></tr><tr><td>SEQ / REC / PLAY</td><td>26–27</td><td>10–12</td></tr><tr><td>MIDI / ports / power</td><td>29–30</td><td>14–15</td></tr></tbody></table></div>"
          },
          {
            "id": "limits",
            "title": "Established facts and unpublished details",
            "body": "<ul><li>Stock V16 is closed-source; its input implementation was not obtained. FM1 Open code is not substituted as V16 evidence.</li><li>Retrieved primary material does not specify the full arrangement-entry gesture, all K1–K4 assignments, exact save-menu press/hold behavior or individual mappings within FX CC groups. Chapters state those boundaries rather than invent controls.</li><li>Older FM-operator, ENV, LFO and ARP descriptions are retained where not superseded, but were not re-exercised on hardware.</li><li>DX7 export excludes extra ENV, FX, part configuration, patterns, arrangement and globals; it is not a full backup.</li><li>FM1 Open is separate. Third-party support for newer flash must be checked per version; a successful boot or SAVED display alone does not prove persistent storage.</li></ul>",
            "sources": [
              "v16"
            ]
          }
        ]
      }
    ],
    "sources": {
      "controls": {
        "title": "FM-1-manual.pdf / PDF pp. 2, 3",
        "document": "FM-1-manual.pdf",
        "pages": [
          2,
          3
        ]
      },
      "parameters": {
        "title": "FM-1-manual.pdf / PDF pp. 4, 5, 6",
        "document": "FM-1-manual.pdf",
        "pages": [
          4,
          5,
          6
        ]
      },
      "effects": {
        "title": "FM-1-manual.pdf / PDF pp. 4, 5, 7",
        "document": "FM-1-manual.pdf",
        "pages": [
          4,
          5,
          7
        ]
      },
      "modulation": {
        "title": "FM-1-manual.pdf / PDF pp. 5, 7, 8",
        "document": "FM-1-manual.pdf",
        "pages": [
          5,
          7,
          8
        ]
      },
      "edit": {
        "title": "FM-1-manual.pdf / PDF pp. 5, 6, 8, 9, 13",
        "document": "FM-1-manual.pdf",
        "pages": [
          5,
          6,
          8,
          9,
          13
        ]
      },
      "settings": {
        "title": "FM-1-manual.pdf / PDF pp. 6, 9",
        "document": "FM-1-manual.pdf",
        "pages": [
          6,
          9
        ]
      },
      "save": {
        "title": "FM-1-manual.pdf / PDF pp. 9, 10",
        "document": "FM-1-manual.pdf",
        "pages": [
          9,
          10
        ]
      },
      "arp": {
        "title": "FM-1-manual.pdf / PDF pp. 6, 10",
        "document": "FM-1-manual.pdf",
        "pages": [
          6,
          10
        ]
      },
      "sequence": {
        "title": "FM-1-manual.pdf / PDF pp. 6, 10, 11, 12",
        "document": "FM-1-manual.pdf",
        "pages": [
          6,
          10,
          11,
          12
        ]
      },
      "midi": {
        "title": "FM-1-manual.pdf / PDF pp. 14",
        "document": "FM-1-manual.pdf",
        "pages": [
          14
        ]
      },
      "ports": {
        "title": "FM-1-manual.pdf / PDF pp. 14, 15",
        "document": "FM-1-manual.pdf",
        "pages": [
          14,
          15
        ]
      },
      "v16": {
        "title": "Official V16 release notes",
        "url": "https://forum.m-vave.com/topic/23",
        "document": "Official V16 release notes",
        "publishedAt": "2026-10-21"
      },
      "downloads": {
        "title": "Official current downloads",
        "url": "https://www.m-vave.com/appdownload",
        "document": "Official download page"
      },
      "online-manual": {
        "title": "Official older manual PDF",
        "url": "https://manualf.oss-cn-hongkong.aliyuncs.com/manual/MIDI-KEYBOARD/FM-1-manual.pdf",
        "document": "FM-1-manual.pdf",
        "pages": [
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          28,
          29,
          30,
          31
        ]
      },
      "flash-compatibility": {
        "title": "Official flash compatibility notice",
        "url": "https://forum.m-vave.com/topic/89",
        "document": "Official flash compatibility notice"
      }
    },
    "manualRevision": "2026-08-10",
    "checkedAt": "2026-12-02",
    "version": "V16",
    "releaseDate": "2026-10-21"
  }
};
  for (const locale of Object.values(locales)) Object.freeze(locale);
  window.FM1OfficialLocales = Object.freeze(locales);
})();
