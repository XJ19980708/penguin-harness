/**
 * The release notes the App info dialog lists under "What's new", one entry per released version
 * (the shape and the rules for writing one are in `release-notes.ts`).
 *
 * Edited only at release preparation, in the commit that writes the release's `RELEASE.md`: add
 * one entry for the new version. Newest first by convention; the dialog sorts them either way.
 */
import type { ReleaseNote } from "./release-notes";

export const RELEASE_NOTES: readonly ReleaseNote[] = [
  {
    // A local build: upstream 0.2.23 plus the 16 commits landed on 12-28 and 12-29, packed host-only.
    // Its version compares equal to 0.2.23 (the suffix is ignored), so it lists beside 0.2.23.
    version: "0.2.23-merge15",
    date: "2026-12-30",
    zh: [
      "本地构建：同步上游 0.2.23 之后的 16 个提交（12-28 至 12-29）。架构重构：内置 library 改为从 npm 包入口加载，数据库采用 typed expand-only 的 DbModule.schemas（PRFC-0035），活动插件统一从同一 prefix 加载并把启动清单记入 plugins.lock，发布改为按目标平台从固定版本包组装 Harness manifest。",
      "服务端与鉴权：新增 AppInitializers、ChannelEnvelope 与 MachineIdentityModule，ApiModule 拆为薄领域模块并折叠 api/types.ts 门面；library/auth 拆分为 Authenticator、Authorizer 与 AuthSessions，Admin 编排与 LiveStreamRegistry 一并分离。",
      "修复与性能：Windows 下 SSH 超时会终止完整进程树，热更新重命名模块后仍可重启并正确统计磁盘用量；工作台 ifaces 分片与编译校验缓存加快启动，pek 新增 JavaScript 体积构成分析。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传、Windows 文件移动重试；桌面打包仍只带本机平台的 gix 原生后备包，安装包继续内置 MinGit。",
    ],
    en: [
      "A local build: the 16 commits that followed upstream 0.2.23 on 12-28 and 12-29. Architecture: built-in libraries load from their npm package entries, the database switches to typed expand-only DbModule.schemas (PRFC-0035), active plugins load from one prefix and record the boot list in plugins.lock, and releases compose a target-specific Harness manifest from pinned packages.",
      "Server and auth: AppInitializers, ChannelEnvelope and MachineIdentityModule land, ApiModule splits into thin domain modules with the api/types.ts facade collapsed, and library/auth splits into Authenticator, Authorizer and AuthSessions while Admin orchestration and LiveStreamRegistry move out.",
      "Fixes and performance: an SSH timeout on Windows now stops the full process tree, restarts and disk-usage measurement survive a hot update, workbench ifaces are sliced with verified compiler checks cached, and pek reports what contributes to JavaScript size across builds.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin, verbatim provider error bodies and the Windows file-move retry; desktop packing still carries only this platform's gix native backing package, and the installer keeps bundling MinGit.",
    ],
  },
  {
    // A local build: upstream 0.2.23 plus the 7 commits that followed merge13, packed host-only.
    // Its version compares equal to 0.2.23 (the suffix is ignored), so it lists beside 0.2.23.
    version: "0.2.23-merge14",
    date: "2026-12-23",
    zh: [
      "本地构建：同步上游 0.2.23 之后的 7 个提交。Agent State 历史新增内置的 gitoxide 原生引擎（agent-state-gix），同时提供纯 Git 命令实现的 agent-state-gitcl 引擎，可在「设置 › 通用 › Agent State 引擎」中切换并热生效。",
      "服务器数据根改为单实例系统文件锁，每个数据根只允许一个存活服务器；启动时先绑定监听端口与根锁，再加载应用；服务器身份与 Scope 节点持久化到共享数据库；Setting 改为通过共享插件加载器加载。",
      "性能与界面：切回窗口不再整页重绘长对话，接口叶子类型检查改用纯 JavaScript 直接判定；构建元数据迁入独立模块，发布打标保持同步。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传、Windows 文件移动重试；依赖里 @types/hast 收敛到 3.0.5，桌面打包仍只带本机平台的 gix 原生后备包，安装包继续内置 MinGit。",
    ],
    en: [
      "A local build: the 7 commits that followed upstream 0.2.23 in this round. Agent State history gains a built-in gitoxide native engine (agent-state-gix) and a pure Git command-line engine (agent-state-gitcl), switchable in Settings › General › Agent State engine and taking effect without a restart.",
      "The server data root now uses a single-instance OS file lock, so only one live server may own a root; startup binds the listener and root lock before loading the application; server identity and Scope nodes persist in the shared database; Setting loads through the shared plugin loader.",
      "Performance and interface: returning to the window no longer re-renders a long chat, leaf-type checks in the interface layer are decided in plain JavaScript, and build metadata moves into its own module while release stamping stays in sync.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin, verbatim provider error bodies and the Windows file-move retry; @types/hast collapses to 3.0.5 again, desktop packing still carries only this platform's gix native backing package, and the installer keeps bundling MinGit.",
    ],
  },
  {
    // A local build: upstream 0.2.23 plus the 16 commits that followed it, packed host-only.
    // Its version compares equal to 0.2.23 (the suffix is ignored), so it lists beside 0.2.23.
    version: "0.2.23-merge13",
    date: "2026-12-19",
    zh: [
      "本地构建：同步上游 0.2.23 之后的 16 个提交。子代理消息不再阻塞，长等待转入后台；默认提示词让长任务走后台，追问延续同一子代理；服务重启后可从 Trace 恢复后台子代理报告；Agent API 的 run 与 CLI 的 penguin run 在后台工作回报后返回最终答案；新增 penguin session subagents 命令。",
      "输入与界面：聊天输入框可向支持音频的模型发送语音；可选择 Enter 或 Ctrl/Command+Enter 发送消息；恢复被中断的消息后仍保留「编辑」；默认使用精简推理强度并按界面语言显示货币。",
      "插件市场统一列表与卡片的操作按钮，把操作与摘要放到截图之前；连接 Penguin Go 或 TokenDance 时自动配置 DeepSeek 的 chat、voice 与 web 工具；工作台在由 Skill 负责任务时按 AI 助手方式设计，写作技能用于 PR 描述、文档与博客。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传、Windows 文件移动重试；依赖里 @types/hast 的双版本收敛到 3.0.5，安装镜像仍只带本机平台的原生 Git。",
    ],
    en: [
      "A local build: the 16 commits that followed upstream 0.2.23. Messaging a subagent never blocks and long waits go to the background, the default prompt sends long work to the background and follow-ups continue the same subagent, background subagent reports recover from Traces after a restart, Agent API runs and penguin run return the final answer after background work reports, and penguin session subagents lists a Session's subagents.",
      "Input and interface: send audio from the chat input to models that hear it, choose Enter or Ctrl/Command+Enter to send messages, Edit stays available after restoring an interrupted message, and display defaults use compact reasoning and follow the interface language for currency.",
      "The plugin market shares one action across rows and cards and puts actions and summaries before screenshots; connecting Penguin Go or TokenDance sets up DeepSeek chat, voice and web tools; workbenches are designed as AI assistants when a Skill handles the task, and the writing skill covers PR descriptions, documentation and blog posts.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin, verbatim provider error bodies and the Windows file-move retry; the duplicate @types/hast lockfile entries are collapsed to 3.0.5 again, and the install image still carries only this platform's native Git.",
    ],
  },
  {
    // A local build: upstream 0.2.23 plus the 28 commits that led to it, packed host-only.
    // Its version compares equal to 0.2.23 (the suffix is ignored), so it lists beside 0.2.23.
    version: "0.2.23-merge12",
    date: "2026-12-17",
    zh: [
      "本地构建：同步上游 0.2.23 的 28 个提交。Agent 操作浏览器时可在悬浮卡片上点「接管」，用完再点「交还给 Agent」；下载面板悬浮在右下角并支持续传，文件浏览可直接播放视频和音频。",
      "插件与备份：插件市场安装前即显示图标并默认启用镜像，插件安装可中途取消并精确回滚；「设置 › 服务器 › 备份与迁移」可按部分备份与恢复；模型目录更新了 OpenRouter 与 TokenDance 条目。",
      "界面与输入：输入图片存入会话暂存区并在 Trace 中记录引用，实时流以链接形式发送会话图片，新增「上传原始图片」账号级设置；进入会话时光标自动落到输入框；浏览器页面脚本运行在隔离世界，Agent 浏览器支持元素引用扫描。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传、Windows 文件移动重试；依赖里 @types/hast 的双版本收敛到 3.0.5，安装镜像仍只带本机平台的原生 Git。",
    ],
    en: [
      "A local build: the 28 commits of upstream 0.2.23. When the agent drives the browser, select Take control on the floating card and Hand back to Agent when done; downloads float in the bottom-right corner and can resume, and Files plays video and audio directly.",
      "Plugins and backup: the market shows icons before installation and uses download mirrors by default, a plugin install can be cancelled midway with an exact rollback, Backup & move backs up and restores by part, and the model catalog updates OpenRouter and TokenDance rows.",
      "Interface and input: input images land in the Session scratchpad and are recorded as references in the Trace, the live stream sends a conversation's images as links, Upload original images is a per-account setting, the keyboard lands in the composer on entering a Session, and page scripts run in an isolated world while browser scans can reference elements.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin, verbatim provider error bodies and the Windows file-move retry; the duplicate @types/hast lockfile entries are collapsed to 3.0.5 again, and the install image still carries only this platform's native Git.",
    ],
  },
  {
    version: "0.2.23",
    date: "2026-12-16",
    zh: [
      "Agent 操作浏览器时，你可以在页面顶部的悬浮卡片上点「接管」，用完再点「交还给 Agent」。",
      "下载面板悬浮在窗口右下角，下载中断后可以续传。「文件浏览」可以直接播放视频和音频。",
      "插件市场在安装前就能显示图标，下载默认启用镜像。旧版安装的应用如果缺图或没有声音，在原 Agent 上重装即可补齐素材，存档会保留。",
      "在「设置 › 服务器 › 备份与迁移」里，可以分别备份和恢复模型与设置、插件列表、Agent 和对话。",
      "桌面应用首次启动不再要求管理员密码。任务管理器默认关闭 CPU 和内存采集，管理员可在页面上开启。",
    ],
    en: [
      "Select Take control on the floating card in the browser, then Hand back to Agent when you are done.",
      "Downloads appear in the bottom-right corner and can resume after an interruption. Play audio and video directly in Files.",
      "The market shows icons before installation and uses download mirrors by default. Reinstall an app on the same agent to restore missing images or music and keep your progress.",
      "Back up and restore models and settings, the plugin list, Agents and conversations separately in Settings › Server › Backup & move.",
      "The desktop app starts without asking for an administrator password. Administrators can turn on CPU and memory collection in Task Manager.",
    ],
  },
  {
    // A local build: upstream 0.2.22 plus the 13 commits that followed it, packed host-only.
    // Its version compares equal to 0.2.22 (the suffix is ignored), so it lists beside 0.2.22.
    version: "0.2.22-merge11",
    date: "2026-12-16",
    zh: [
      "本地构建：同步上游 0.2.22 之后的 13 个提交。思考等级选择器只列出各模型自身能区分的档位；用量与费用按模态分别统计与计价；图片生成支持参考图。",
      "内置模型目录新增 GPT-6.3 Astra（OpenAI 与 OpenRouter）；steering 消息显示为普通用户消息气泡；有声应用可点击喇叭静音；账号旁新增更新按钮，更新后显示一次性提示。",
      "插件与桌面：打开 Agent 设置里的插件页不再反复读取；桌面应用内可直接选择“在文件夹中显示”；Keenable Search 插件移出仓库（迁至 PenguinHarness Apps），不再随产品发布；统一了 monorepo 的 tsconfig 与 vitest 配置。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传；依赖里 @types/hast 的双版本再次收敛到 3.0.5，安装镜像仍只带本机平台的原生 Git。",
    ],
    en: [
      "A local build: the 13 commits that followed upstream 0.2.22. Thinking-level pickers list only the levels each model tells apart, usage and costs are tracked and priced by modality, and image generation accepts reference images.",
      "The built-in catalog gains GPT-6.3 Astra on OpenAI and OpenRouter; steering messages show as ordinary user bubbles; apps that make sound show a speaker that mutes them; the account menu gains an update button and a one-time notice after updating.",
      "Plugins and desktop: opening the Plugins tab in agent settings no longer rereads everything; Show in folder appears inside the desktop app window; Keenable Search moves out of the repository to PenguinHarness Apps and no longer ships with the product; monorepo tsconfig and vitest configs are unified.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin and verbatim provider error bodies; the duplicate @types/hast lockfile entries are collapsed to 3.0.5 again, and the install image still carries only this platform's native Git.",
    ],
  },
  {
    // A local build: upstream 0.2.22 plus the 39 commits that followed it, packed host-only.
    // Its version compares equal to 0.2.22 (the suffix is ignored), so it lists beside 0.2.22.
    version: "0.2.22-merge10",
    date: "2026-12-15",
    zh: [
      "本地构建：同步上游 0.2.22 之后的 39 个提交。文件预览与工作区可直接播放视频和音频，下载支持流式与断点续传并集中到一个下载面板；回复、工具输出、提示行和自己消息里的网页链接都能用内置浏览器打开，Agent 的浏览器支持校验点击与输入，并可由人接管。",
      "Web 界面：停止的回合旁新增编辑按钮；上下文面板不再遮挡阈值确认；历史记录一次只加载约 16 MB，其余按需点击“加载更早”；1024 px 宽度下成本中心不再被截断，费用最多显示三位小数。",
      "模型与安全：内置目录新增 DeepSeek V4.1 Flash 1214 的 OpenRouter 与 TokenDance 条目并按非高峰时段计价；收紧 Chrome 中继策略、飞书凭据测试与 bwrap 沙箱配置，服务端文件路由限制在所属目录内，插件安装只写入有变化的文件，删除会话或 Project 不再因无权限文件而失败。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传；安装镜像仍只带本机平台的原生 Git，并重新解析依赖锁文件保持工作区一致。",
    ],
    en: [
      "A local build: the 39 commits that followed upstream 0.2.22. File previews and the workspace play video and audio inline, downloads are streamed and resumable in one panel, and web links in replies, tool output, notice lines and your own messages open in the built-in browser. The agent's browser verifies clicks and typing and can be taken over by hand.",
      "Web interface: a stopped turn gets an Edit button beside Retry, the context panel no longer covers its threshold confirmation, long history loads about 16 MB at a time with the rest behind Load earlier, and the Cost Center no longer cuts anything off at 1024 px and shows costs with at most three decimals.",
      "Models and security: catalog rows for DeepSeek V4.1 Flash 1214 on OpenRouter and TokenDance with off-peak pricing; the Chrome relay policy, Feishu credential test and bwrap confinement are tightened, server file routes stay inside their folders, plugin installs write only changed files, and deleting a chat or Project no longer fails on files the server may not remove.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin and verbatim provider error bodies; the install image still carries only this platform's native Git, and the dependency lockfile is re-resolved to keep the workspace consistent.",
    ],
  },
  {
    // A local build: the same source as 0.2.22-merge8, repacked from the main checkout with the
    // Keenable Search plugin's interface table confirmed present. Its version compares equal to
    // 0.2.22 (the suffix is ignored), so it lists beside 0.2.22.
    version: "0.2.22-merge9",
    date: "2026-12-14",
    zh: [
      "本地构建：与 0.2.22-merge8 同一份源码重新打包，并确认可选的 Keenable Search 插件随包完整发出。",
      "插件市场列表与给 Agent 安装插件不再因为缺一张接口表而一直加载或报错。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传。",
    ],
    en: [
      "A local build: the same source as 0.2.22-merge8, repacked, with the opt-in Keenable Search plugin confirmed to ship complete.",
      "The plugin market list and installing plugins for an agent no longer load forever or fail over one missing interface table.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin and verbatim provider error bodies.",
    ],
  },
  {
    // A local build: upstream 0.2.22 plus the 56 commits that followed it, packed host-only.
    // Its version compares equal to 0.2.22 (the suffix is ignored), so it lists beside 0.2.22.
    version: "0.2.22-merge8",
    date: "2026-12-14",
    zh: [
      "本地构建：同步上游 0.2.22 之后的 56 个提交。输入框里贴很多张图不再卡死标签页或发不出去；没有 Project 时显示空状态，不再一直转圈。",
      "桌面应用更新前会先停掉本次安装的所有进程，避免旧进程占着文件。首次启动不再索要权限，CPU 与内存采集改为可选项。",
      "会话输入框支持 Markdown 高亮，发送的内容与输入的完全一致。浏览器起始页显示各站点自己的图标，应用也换了一枚更好看的默认图标。",
      "CLI 在模型跑不起来时立刻说明并给出修复用的命令，模型的 max_tokens 预设为 128000。新增可选的 Keenable Search 插件与内置 ripgrep 的 PATH 兜底，依赖安全告警已清空。",
      "保留本地定制：主题底纹层、memsearch 记忆插件、模型错误原文透传；Windows 上移动旧版顶层 Project 时，内部的路径会跟着重定位。",
    ],
    en: [
      "A local build: the 56 commits that followed upstream 0.2.22. Pasting many images into the composer no longer freezes the tab or fails the send, and having no Project shows an empty state instead of loading forever.",
      "The desktop app stops every process of its own install before updating, so no old process holds a file. A first launch asks for no permissions, and CPU and memory collection is opt-in.",
      "The conversation composer highlights Markdown and sends exactly what was typed. The browser start page shows each site's own icon, and apps have a nicer default icon.",
      "The CLI says at once when its model cannot run and gives the command that fixes it, and models seed max_tokens at 128000. An opt-in Keenable Search plugin and a bundled ripgrep PATH fallback are new, and the open dependency alerts are cleared.",
      "Local customizations stay: the theme texture layer, the memsearch memory plugin and verbatim provider error bodies, and moving a legacy top-level Project on Windows relocates the paths inside it.",
    ],
  },
  {
    // A local build: upstream 0.2.22 with its 51-commit release batch merged in, packed host-only.
    // Its version compares equal to 0.2.22 (the suffix is ignored), so it lists beside 0.2.22.
    version: "0.2.22-merge7",
    date: "2026-12-10",
    zh: [
      "本地构建：同步上游 0.2.22 的 51 个提交——插件一次安装完成、应用与插件的全彩图标、Agent 做的应用即插件包、远程机器离线遮罩。",
      "上游移除了插件市场封面图机制，改为统一封面；打包校验相应改为只核对文档包。",
      "偏好同步新增背景预设、背景预设透明度与插件市场视图三项，都会跟随账号。",
      "保留本地定制：memsearch 记忆插件、模型错误原文透传、插件打包只带本机平台并带超时重试。",
    ],
    en: [
      "A local build: the 51 commits of upstream 0.2.22 — plugins install in one run, full-colour icons for apps and plugins, agent-built apps as plugin packages, and a cover while a remote machine is away.",
      "Upstream removed the plugin market cover images in favour of one calm cover, so the packaging check now verifies only the docs bundle.",
      "Preference sync adds the background preset, its opacity and the plugin market view, each following the account.",
      "Local customizations stay: the memsearch memory plugin, verbatim provider error bodies, and plugin packing for this machine's platform only with a build timeout and retry.",
    ],
  },
  {
    version: "0.2.22",
    date: "2026-12-10",
    zh: [
      "安装插件从「安装」到「打开」一次走完，每一步的进度都看得到，失败后从那一步接着重试。插件市场以列表打开，卸载插件时保留它的工作台数据。",
      "每个应用和插件都有了全彩图标。应用中心可以搜索，有「最近使用」一行，其他机器的应用放在「远程机器应用」文件夹里。",
      "让 Agent 做一个应用，它会做成插件包，装到 Agent 上并放进应用中心。",
      "远程机器连不上时，停靠栏和文件夹会盖上状态卡，等机器回来；机器上的对话显示机器实际计费的费用。",
      "Project 的命令策略改为默认关闭；如果你依赖它，请在 Project 设置的「安全策略」页打开「启用策略」。",
    ],
    en: [
      "Installing a plugin is one run from Install to Open, with every step shown and Retry picking up where it failed. The plugin market opens as a list, and uninstalling a plugin keeps its workbench data.",
      "Every app and plugin has a full-colour icon. The App Center has search, a Recently used row, and a Remote machine apps folder for other machines' apps.",
      "Ask an agent for an app and it builds a plugin package, adds it to the agent and puts it in the App Center.",
      "When a remote machine is out of reach, the dock and folders wait under a cover until it is back, and a conversation on a machine shows the cost that machine bills.",
      "The Project command policy is now off by default; if you rely on it, turn on Enable policy in the Security policy tab of Project settings.",
    ],
  },
  {
    version: "0.2.21",
    date: "2026-12-04",
    zh: [
      "远程机器上的对话可以使用你自己的浏览器：桌面应用的内置浏览器，或你配对的 Chrome。在「机器管理」里把机器更新到本版本即可使用。Agent 浏览器还可以设定固定的页面尺寸。",
      "自进化工作台改为内置插件，每个 Agent 有自己的 Benchmark；已有的 Benchmark 会在首次启动时迁移过去。",
      "插件下载的进度显示在右下角的下载面板里；应用中心新增「任务管理器」，显示当前正在运行的内容。",
      "较旧的 Linux 系统上终端恢复可用，服务端启动时收到连接不再退出，连不上的机器上的对话照常可读，QQ 和微信也能收发图片和文件。",
    ],
    en: [
      "A conversation on a remote machine can use your own browser: the desktop app's built-in browser, or your paired Chrome. Update the machine from Machines to use it. The agent browser can also take a fixed page size.",
      "The Self-Evolution Workbench now comes as a built-in plugin, and each agent keeps its own Benchmarks; existing Benchmarks move over at the first start.",
      "Plugin downloads show their progress in a download panel at the bottom right, and the App Center has a Task Manager that shows what is running right now.",
      "Terminals work again on older Linux systems, the server no longer exits when a connection arrives while it starts, a conversation on an unreachable machine stays readable, and QQ and WeChat carry images and files.",
    ],
  },
  {
    // A local build: upstream 0.2.21 with its release batch merged in, packed host-only. Its
    // version compares equal to 0.2.21 (the suffix is ignored), so it lists beside 0.2.21.
    version: "0.2.21-merge6",
    date: "2026-12-07",
    zh: [
      "本地构建：同步上游 0.2.21 的 8 个提交——远程机器可用你自己的浏览器、Agent 浏览器可设页面尺寸、自进化工作台改为内置插件。",
      "插件打包只带本机平台的 Git，镜像不再重复携带同一份插件负载；插件构建加了超时与重试，工具链偶发卡死时自动重跑。",
      "保留本地定制：memsearch 记忆插件、模型错误原文透传、@types/node 与 undici-types 打包资源。",
    ],
    en: [
      "A local build: the 8 commits of upstream 0.2.21 — your own browser on remote machines, a page size for the agent browser, and the Self-Evolution Workbench as a built-in plugin.",
      "The plugin pack carries only this machine's Git, so the image no longer ships a second copy of the same plugin payload; a plugin build now times out and retries when the toolchain stalls.",
      "Local customizations stay: the memsearch memory plugin, verbatim provider error bodies, and the @types/node and undici-types packaging assets.",
    ],
  },
  {
    // A local build: upstream 0.2.20 with 44 upstream commits merged into it. Its version
    // compares equal to 0.2.20 (the suffix is ignored), so it lists beside 0.2.20.
    version: "0.2.20-merge4",
    date: "2026-12-03",
    zh: [
      "本地构建：在 0.2.20 上累计同步 44 个上游提交，安装包约 189 MB（此前约 318 MB）。",
      "服务端内部转发层由 62 个转发文件收敛为直接引用库包，server 与 web 的领域单测迁入对应库包。",
      "持续集成按受影响包细分，新增每日夜间构建（三平台加浏览器端到端测试）。",
      "保留本地定制：memsearch 记忆插件、模型错误原文透传、@types/node 与 undici-types 打包资源。",
    ],
    en: [
      "A local build: 44 upstream commits merged on top of 0.2.20, with the installer at about 189 MB (previously about 318 MB).",
      "The server's internal forwarding layer shrinks from 62 re-export files to direct library imports, and server and web domain tests move into their library packages.",
      "Continuous integration narrows to affected packages and adds a nightly run across three platforms plus browser end-to-end tests.",
      "Local customizations stay: the memsearch memory plugin, verbatim provider error bodies, and the @types/node and undici-types packaging assets.",
    ],
  },
  {
    // A local build: upstream 0.2.20 plus the 18-commit batch that brought it to 42 upstream
    // commits (plugin admission checks, the domain-library split, the shared web runtime).
    version: "0.2.20-merge18",
    date: "2026-12-03",
    zh: [
      "本地构建：在 0.2.20 上同步 18 个上游提交（累计 42 个），涵盖插件准入校验与领域库化。",
      "插件静态解析自身特性并校验随包资源，插件下载显示各步骤进度，新增 task-manager 工作台插件。",
      "Agent、Project、Workspace、Chat、Session、Dock、Workbench 等领域服务迁入独立库包，Web 共享运行时改为 ESM。",
      "保留本地定制：memsearch、模型错误原文透传，Windows 文件重命名继续自动重试。",
    ],
    en: [
      "A local build: 18 upstream commits on top of 0.2.20 (42 in total), covering plugin admission checks and the domain-library split.",
      "Plugins declare their features statically and validate the assets they carry, plugin downloads show each step's progress, and a task-manager workbench plugin is added.",
      "Agent, Project, Workspace, Chat, Session, Dock and Workbench services move into their own library packages, and the shared web runtime becomes ESM.",
      "Local customizations stay: memsearch, verbatim provider error bodies, and the Windows rename retry.",
    ],
  },
  {
    // A local build: the first 22 upstream commits merged onto 0.2.20 (self-evolution workbench
    // externalized, iframe contribution pages, QQ/WeChat media messages).
    version: "0.2.20-merge22",
    date: "2026-12-03",
    zh: [
      "本地构建：在 0.2.20 上同步首批 22 个上游提交。",
      "自我进化工作台改为外部 rsi-workbench 包，评测中心随之从应用内移除。",
      "插件贡献页面统一用 iframe 渲染；浏览器可通过 hub 接管远程机器上的浏览器。",
      "QQ 与微信通道支持图片、文件与语音转写；Penguin Go 新增 Nano Banana 2.1。",
      "修复远程会话重连后的输入框状态、Dock 关闭最后一个标签后回到开始页等一批问题。",
    ],
    en: [
      "A local build: the first 22 upstream commits merged onto 0.2.20.",
      "The self-evolution workbench becomes the external rsi-workbench package, and the Evaluation Center leaves the app with it.",
      "Plugin contribution pages render through one iframe, and a browser can be taken over on a remote machine through the hub.",
      "The QQ and WeChat channels accept images, files and voice transcripts, and Penguin Go adds Nano Banana 2.1.",
      "Fixes cover the composer after a remote reconnection, the Dock returning to its start page after the last tab closes, and more.",
    ],
  },
  {
    version: "0.2.20",
    date: "2026-11-26",
    zh: [
      "桌面应用里的工作台恢复正常加载。",
      "工作台加载失败时，除了「重新加载」，还可以「用 AI 修复」：确认后会打开一个新对话，修复说明已填好，由你决定是否发送。也可以直接报告问题。",
      "压缩或切换模型没能生成完整摘要时，展开「压缩完毕」一行即可查看交接说明：没有摘要的原因、Trace 文件和新上下文开头的交接内容。",
      "插件市场恢复列出发布的插件索引。有插件来源读取失败时，点「详情」可以看到每个来源的地址和失败原因。插件安装失败时，显示的是 npm 给出的错误。",
      "连接远程机器时会等它的服务端启动完成，提示气泡里的长路径会在气泡内折行。",
    ],
    en: [
      "Workbenches load again in the desktop app.",
      "A workbench that fails to load offers Fix with AI beside Reload: after you confirm, it opens a new chat with the repair request filled in, for you to send. You can also report the problem directly.",
      "When a compaction or a model switch could not produce a full summary, its Compacted row opens to the hand-off note: why there is no summary, the Trace file, and the text the next context starts with.",
      "The plugin market lists the published plugin index again. When a plugin source cannot be read, Details shows each source's address and the reason. A failed plugin install shows npm's own error.",
      "Connecting a remote machine waits for its server to finish starting, and long paths wrap inside tooltips.",
    ],
  },
  {
    version: "0.2.19",
    date: "2026-11-26",
    zh: [
      "「应用中心」是主屏幕。Project 的每个应用都有一个图标，可以拖进文件夹。点击图标，应用会在独立窗口打开。「模型库」「插件市场」等系统页面也有图标。",
      "「新建对话页」上的「构建新应用」「优化已有应用」「发布应用」各自填入一条对应的消息，让 Agent 构建、优化或发布应用。",
      "「插件市场」页面有封面卡片或紧凑列表两种视图，还有搜索和筛选。安装时有一条进度条显示各个步骤。更新会先显示已安装版本和目标版本。",
      "主题就是主题包，管理员往服务器添加一个文件即可，每个账号都可以选用。新的 Doodle（卡通）主题与 Frost（白领）、Console（极客）、Primer（朴素）并列。有三种方式可以跟踪对话中的思考过程和工具步骤。",
      "选定语音模型后，可以用麦克风把语音听写成消息草稿，回复消息上的扬声器会朗读最终答案。「计划模式」让 Agent 先定下方案再执行。「存储空间」页显示数据占用情况，可以审查后再清理缓存和临时工作文件。",
    ],
    en: [
      "The App Center is the home screen: every app of the Project is a tile, tiles drag into folders, a click opens an app in its own window, and Models, Plugins and the other system pages are tiles too.",
      "Build New App, Optimize App and Publish App on the new chat page each fill a message that asks the agent to build, improve or publish an app.",
      "The Plugins page is a market with cover cards or a compact list, search and filters; installing runs through one progress bar that shows its steps, and updates show the installed and target versions first.",
      "Themes are packs an administrator adds to the server as one file and every account can pick; the new Doodle theme joins Frost, Console and Primer; and there are three ways to follow a conversation's reasoning and tool steps.",
      "With a voice model chosen, the microphone dictates into the message draft and the speaker on a reply reads the final answer aloud; Plan mode asks the agent to settle on an approach before carrying it out; and the Storage page shows what the data takes up and cleans up caches and temporary work after a review.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-24 through 2026-11-26 batch. Its version
    // compares equal to 0.2.18 and it sits first, so the dialog shows it as the newest note.
    version: "0.2.18-local.8",
    date: "2026-11-26",
    zh: [
      "同步 11 月 24–26 日上游更新：外部内置插件固定到最终发布版，Continual Learning 不再预装。",
      "App Center、Session dock、侧栏和移动端布局继续调整，应用窗口与工作区切换更统一。",
      "模型目录新增 GLM-5.4 和 DeepSeek TTS，TokenDance 预设同步更新。",
      "Windows 安装器可迁移隐藏的数据文件；library 的 messaging、session、observability 和 trace 服务迁入独立域包。",
      "本地补丁：安装包保留 @types/node 与 undici-types，工作台编译不再因 TS2688 失败。",
    ],
    en: [
      "Includes the November 24–26 upstream batch: external built-ins are pinned to their final releases, and Continual Learning is no longer preinstalled.",
      "App Center, Session dock, sidebar and mobile layouts continue to align, with more consistent app-window and workspace switching.",
      "The model catalog adds GLM-5.4 and DeepSeek TTS, and the TokenDance presets are updated.",
      "The Windows installer can relocate hidden data files; the library's messaging, session, observability and trace services move into their own domain packages.",
      "Local patch: the installer keeps @types/node and undici-types, so workbench compilation no longer fails with TS2688.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-22 through 2026-11-24 batch. Its version
    // compares equal to 0.2.18 and it sits first, so the dialog shows it as the newest note.
    version: "0.2.18-local.7",
    date: "2026-11-24",
    zh: [
      "同步 11 月 22–24 日上游更新：默认 Agent 的离线基线随包提供，新 Project 开箱即用。",
      "会话旁可直接打开应用面板与完整 App Center；工作台恢复历史、下载和删除，终端与浏览器会定位到当前会话。",
      "内容插件与自我进化工具包改为固定版本随包分发；工作台历史内置原生 Git，memsearch 继续随包。",
      "Windows 安装器支持选择并迁移数据目录，安装向导会保护程序路径；升级前请退出旧版本。",
      "语音听写支持 Gemini 音频输入，可只朗读选中轮次的最终回复；子 Agent 历史、资源限制和离线会话读取得到改进。",
    ],
    en: [
      "Includes the November 22–24 upstream batch: the default Agent's offline baseline ships in the package, so new Projects are ready immediately.",
      "Open an app panel or the full App Center beside a conversation; workbench history, downloads and removal return, and terminals and browsers follow the selected Session.",
      "Content plugins and self-evolution toolkits ship as pinned packages; workbench history bundles native Git, and memsearch remains included.",
      "The Windows installer can choose and migrate the data directory and protects the program path; quit the old version before upgrading.",
      "Dictation accepts Gemini audio input and can read aloud only the selected turn's final reply; subagent history, resource limits and offline Session loading improve.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-20 through 2026-11-22 batch (each Project's
    // system Agent, the plugin platform, the data-root layout migration, …). Its version compares
    // equal to 0.2.18 (the pre-release suffix is ignored) and it sits first, so the dialog shows
    // it as the newest note while 0.2.18 keeps the running-version pill.
    version: "0.2.18-local.6",
    date: "2026-11-23",
    zh: [
      "每个项目现在有自己的系统 Agent：右栏直接开应用（不再占用对话标签页），系统应用以窗口形式进 App Center，窗口可最小化。",
      "插件平台大改：免 npm 安装、Web 半边随构建一并产出、命令行模块启动即用；新增电脑操作、多模态、Image Studio、Bento Slides、Reading Desk 等工作台插件。",
      "数据目录换新布局：项目文件夹归入 projects/，基准迁入评测中心；首次启动自动迁移，旧位置留链接，降级再升级也安全。升级前请先退出旧版本再装新版。",
      "模型协议升级 MMSP 0.5.12，新增 Gemini 4 Neon、Nano Banana 2.1、腾讯 Hy4，Penguin Go 阵容扩充；新建项目不再预置默认模型，首次进入有引导。",
      "侧边栏可以拖宽、消息密度三档可选；修复插件安装卡页、命令行密码回显、日志管道关闭后进程退出等问题。",
    ],
    en: [
      "Every project now has its own system Agent: apps open straight from the right rail (no chat tab taken), and system apps open as windows in the App Center with a minimize control.",
      "The plugin platform reworks installation (no npm required), builds a plugin's web half with the app, and starts CLI modules at boot; new workbench plugins include computer operation, multimodality, Image Studio, Bento Slides and Reading Desk.",
      "The data root has a new layout: project folders move under projects/ and benchmarks into the Evaluation Center, migrated automatically on first start with links left at the old places (downgrade and upgrade again stays safe). Quit the old version before installing this one.",
      "The model protocol moves to MMSP 0.5.12, adding Gemini 4 Neon, Nano Banana 2.1 and Tencent Hy4 and widening Penguin Go; new projects start without a default model and walk you through picking one.",
      "The sidebar resizes by dragging and message density has three levels; fixed plugin installs stalling, the CLI echoing passwords, and processes exiting when the log pipe closes.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-19 batch (Plan mode, the library domain
    // packages, Doodle 2.0, …) and the memsearch long-term-memory plugin. Its version compares
    // equal to 0.2.18 (the pre-release suffix is ignored) and it sits first, so the dialog shows
    // it as the newest note while 0.2.18 keeps the running-version pill.
    version: "0.2.18-local.5",
    date: "2026-11-20",
    zh: [
      "输入框新增「计划」模式开关：先让 Agent 拟好方案、你确认后再动手执行。",
      "Doodle 主题升级到 2.0：钢笔、马克笔、草地、蜡笔、葡萄五种手绘材质，切页有过渡动画，卡片圆角与悬停底色更柔和。",
      "Runtime 页可以直接编辑长对话压缩的轮次、提醒与交接说明；压缩被服务商拒绝时会写明原因；工作台可开一个禁用全部工具的纯对话 Session。",
      "浏览器导入经扩展读取 Chrome Cookie，每条跳过的 Cookie 都给出原因；对话框、表单与页面里的失败处处提供「[报告问题]」入口。",
      "新增 memsearch 长期记忆插件（本地向量检索）；App Center 列出项目内各机器上的应用；修复 Windows 下 penguin 命令无法从控制台输入的问题；成本中心单独统计隔离请求的成功率。",
    ],
    en: [
      "The composer gains a Plan toggle: the agent drafts a plan first and only executes after you confirm it.",
      "Doodle 2.0: five hand-drawn materials (ink, marker, grass, crayon, grape), page-transition animations, and softer card corners and hover fills.",
      "The Runtime page edits a compaction's rounds, reminders and handoff notes inline; a provider's compaction refusal states its reason; a workbench can open a chat-only session with every tool denied.",
      "Browser import reads Chrome cookies through the extension and explains every skipped cookie; failures in dialogs, forms and pages all offer a [Report issue] link.",
      "New memsearch long-term-memory plugin (local vector recall); the App Center lists apps across the project's machines; the penguin command reads console input on Windows again; the cost center tracks isolated-request success separately.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-17 through 2026-11-19 batches and the
    // Windows first-launch rename fix. Its version compares equal to 0.2.18 (the pre-release
    // suffix is ignored) and it sits first, so the dialog shows it as the newest note while
    // 0.2.18 keeps the running-version pill.
    version: "0.2.18-local.4",
    date: "2026-11-19",
    zh: [
      "提示词缓存按会话路由：支持缓存的服务商更省钱、响应更快；工具调用的数字与格式在流式和历史回放中保持原样。",
      "命令面板可以打开第二个窗口；长对话压缩用文件交接上下文；Workspace 分组能改名和删除；退出全屏工作台有悬浮球。",
      "插件索引支持多个来源，每个来源可配 CDN 镜像；Agent 插件页拆成四个子页；默认头像换成戴配饰的小企鹅。",
      "侧边栏会话标题用满宽度，悬停才显示活动时间、头像与行操作；工作区文件夹悬停显示新对话与更多操作，触屏长按可打开菜单。",
      "修复首启被杀毒软件按住文件导致的崩溃：技能安装、基准写入、配置保存都会自动重试；另修复大文件卡死界面、删除会话不停子 Agent 等一批问题。",
    ],
    en: [
      "Prompt caching routes per conversation: providers that support it get cheaper and faster, and tool-call numbers and formatting stay faithful in streaming and history replay.",
      "The command palette opens a second window; a long conversation's compaction hands its context over as a file; workspace groups rename and delete; leaving a full-screen workbench has a floating ball.",
      "The plugin index takes several sources, each with its own CDN mirror; an agent's plugin page splits into four sub-pages; the default avatar is a little penguin wearing accessories.",
      "Sidebar conversation titles use the full width and reveal the activity time, avatar and row actions on hover; workspace folders show new-chat and more actions on hover, and a long press opens the menu on touch.",
      "First launch no longer crashes when antivirus software holds a fresh file: skill installs, benchmark writes and config saves all retry on their own; large files no longer freeze the interface, and deleting a conversation stops its sub-agents.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-11/11-12 batches. Its version compares
    // equal to 0.2.18 (the pre-release suffix is ignored) and it sits first, so the dialog shows
    // it as the newest note while 0.2.18 keeps the running-version pill.
    version: "0.2.18-local.3",
    date: "2026-11-12",
    zh: [
      "Agent 有了自己的头像：每个主题把它画成一只微笑的球企鹅，用 Agent 自己的色相。",
      "App Center 变成首页：图标与名称、拖拽排序、文件夹、窗口化、右键菜单和安装状态。",
      "插件可以直接从索引的 GitHub Release 渠道安装，并校验完整性。",
      "主题包体系上线：首个 Doodle（卡通）主题基于 Frost，导入的主题包会列在外观页。",
      "记忆的脚本存进以其命名的文件夹；风险操作会停下来等你确认。",
    ],
    en: [
      "An agent has a picture of its own: every theme draws it as a smiling ball penguin in the agent's hue.",
      "The App Center is a home screen: icons and names, drag to sort, folders, windows, a context menu and install status.",
      "Plugins install straight from the index's GitHub Release channels, with integrity verification.",
      "Theme packs arrive: Doodle, the first pack, is built on Frost, and imported packs list on the Appearance page.",
      "A memory keeps its scripts in a folder of its name, and risky actions wait for your go-ahead.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-11-04 through 2026-11-09 batches.
    version: "0.2.18-local.2",
    date: "2026-11-09",
    zh: [
      "工作台（Workbench）迁入 Agent State，版本以 git commit 记录，并支持 zip 导入导出。",
      "插件体系改为声明式（读取各自的 ifaces.json），A2UI 语法拆为独立包；桌面菜单与 DevTools 走 host command。",
      "侧边栏改为插槽组合，路由从 page 插槽取；ChatPage 拆分为工具栏 / 正文 / 会话模块。",
      "删除公司会连带删除它的 Agents；文档语言跟随界面语言，Workbench 标签页与 Chat 并排。",
      "站点新增插件、基准、榜单页面。",
    ],
    en: [
      "Workbenches live in Agent State with git-commit versions, and import and export as zips.",
      "Plugins declare themselves (their built ifaces.json) and the A2UI grammar is its own package; desktop menus and DevTools go through the host command API.",
      "The sidebar is filled from slots and every route comes from the pages slot; ChatPage splits into toolbar, body and session modules.",
      "Deleting a company now deletes its agents, the document language follows the interface, and a workbench tab sits beside Chat.",
      "The site adds Plugins, Benchmarks and Leaderboards pages built from their sources.",
    ],
  },
  {
    // A local build: upstream 0.2.18 plus the 2026-10-30 and 2026-11-02 batches. Its version
    // compares equal to 0.2.18 (the pre-release suffix is ignored) and it sits first, so the
    // dialog shows it as the newest note while 0.2.18 keeps the running-version pill.
    version: "0.2.18-local.1",
    date: "2026-11-02",
    zh: [
      "运行中发送新增「打断」：模型正在回答时可以立刻叫停，与「引导」「排队」并列。",
      "远程对话的历史按最新优先加载并显示进度；hub 会缓存各机器的 Trace 历史，机器不在线时也能流式提供。",
      "机器之间改用节奏化的 socket 流，机器应答压缩传输，没变化的应答直接复用（304）。",
      "工作区选择器可以直接新建文件夹并选中；导入模型组时可以勾选要导入的模型。",
      "终端在断网、切网后会话存活；单美元行内公式（$x$）正常渲染，shell 变量与价格保持文本。",
    ],
    en: [
      "A running answer can be interrupted at once: Interrupt joins Steer and Queue as a mid-run send mode.",
      "A remote conversation's history loads newest first with progress, and the hub keeps each machine's Trace lines so that history still streams while the machine is away.",
      "Machines exchange paced socket streams, and a machine's answers cross the link compressed — an unchanged one as a 304.",
      "The Workspace picker creates a folder and selects it, and importing a model group lets you tick which models to import.",
      "The terminal survives a dropped or switched network, single-dollar inline math renders, and shell variables and prices stay text.",
    ],
  },
  {
    version: "0.2.18",
    date: "2026-10-27",
    zh: [
      "设置和未发送的草稿跟着账号走，主题、语言和草稿在每个浏览器和桌面应用里都一致。",
      "工作台页面能实时跟随 Agent，PenguinHarness 问答助手边写边显示答案。",
      "页面先显示本服务器保存的内容，不用等远程机器或互联网。",
      "机器重连和模型请求重试合并到一行，随时可以停止。",
      "删除大型 Agent 不再卡死应用，连接 TokenDance 后会回到你之前打开的地址。",
    ],
    en: [
      "Settings and unsent drafts follow your account, so every browser and the desktop app show the same theme, language and drafts.",
      "Workbench pages can follow their agent live, and PenguinHarness Support shows the answer as it is written.",
      "Pages show what this server holds first, without waiting for remote machines or the internet.",
      "Machine reconnects and model request retries share one row, and you can stop them at any time.",
      "Deleting a large agent no longer freezes the app, and connecting TokenDance returns you to the address you opened.",
    ],
  },
  {
    version: "0.2.17",
    date: "2026-10-26",
    zh: [
      "Agent API 边记录对话边流式传输，你的程序可以跟进不是自己发起的对话。",
      "回复可以显示统计图与表单，填过的表单重新加载后仍显示答案。",
      "轨迹观测面板重新构建，核心是固定在顶部的工具栏、轮次导航和每轮的精确 Token 数据。",
      "远程机器上的对话读取该机器自己的 Agent、记忆和模型，机器连不上时明确告知。",
      "Kimi K3.1 Pro 和 MiniMax M3.1 Flash 加入模型库；Markdown 文档在 Markdown 阅读器中打开，内置目录和在文档中查找。",
    ],
    en: [
      "The Agent API streams a conversation as it is recorded, and your programs can follow conversations they did not start.",
      "Replies can show charts and forms, and an answered form still shows its answers after a reload.",
      "The Trajectories panel is rebuilt around a sticky toolbar, a turn index and each turn's exact token figures.",
      "A conversation on a remote machine reads that machine's own agents, memory and models, and says plainly when the machine is out of reach.",
      "Kimi K3.1 Pro and MiniMax M3.1 Flash join the model catalog, and Markdown documents open in a reader with an outline and in-page find.",
    ],
  },
  {
    version: "0.2.16",
    date: "2026-10-14",
    zh: [
      "一句话创建 Agent 和专属工作台；工作台随插件安装，并在 Agent 设置中管理。",
      "默认 Project 内置 PenguinHarness 问答助手，支持问题列表、追问和来源引用。",
      "模型库新增 Gemini 4 Argon、GPT-6 Luna，并更新 OpenCode Go 预置模型。",
      "外观设置支持本地背景图片，可调整透明度、显示方式和对齐位置。",
      "浏览器标签页按对话隔离，登录状态按 Project 隔离；切换页面时媒体继续播放。",
    ],
    en: [
      "Create an Agent and its workbench from one request. Install workbenches through plugins and manage them in Agent settings.",
      "The default Project includes a PenguinHarness support Agent with question lists, follow-ups and source citations.",
      "Gemini 4 Argon and GPT-6 Luna join the model catalog, alongside refreshed OpenCode Go presets.",
      "Appearance settings support local background images with transparency, layout and alignment controls.",
      "Browser tabs are isolated by conversation and sign-ins by Project. Media keeps playing when you switch pages.",
    ],
  },
  {
    version: "0.2.15",
    date: "2026-10-13",
    zh: [
      "Agent 自进化：五个 RSI 算法以插件提供，每个新建 Project 自带七个内置 Benchmark。",
      "Agent 能用浏览器：桌面端的内置浏览器，或通过 PenguinHarness Browser 扩展接入你自己的 Chrome。",
      "回复里可以带可交互的界面；Agent 还能在对话旁搭建自己的页面，改动即时生效。",
      "对话可以在另一台机器上运行，你的程序也能通过 API 调用 Agent。",
      "三套主题，默认改为 Frost。",
    ],
    en: [
      "Agent self-evolution: five RSI algorithms ship as plugins, and every new Project comes with seven built-in Benchmarks.",
      "Agents can use a browser: the desktop app's built-in one, or your own Chrome through the PenguinHarness Browser extension.",
      "Replies can carry interactive UI, and an agent can build its own page beside the chat that updates as it edits.",
      "Conversations can run on another machine, and your programs can call an agent through its API.",
      "Three themes, with Frost as the new default.",
    ],
  },
  {
    version: "0.2.13",
    date: "2026-09-15",
    zh: [
      "公司模式（Beta）：把一个 Project 的 Agent 组织成一家公司，有 CEO、汇报树、日程、工单板与频道。",
      "评估中心重建：Benchmark 升为 Project 级，一个 Benchmark 可评估多个 Agent。",
      "文件面板成为完整的文件管理器，支持右键菜单。",
      "桌面应用关闭窗口后常驻系统托盘，后台任务继续运行。",
      "运行中的工具调用可转入后台；Shell 命令可通过插件受限运行。",
    ],
    en: [
      "Company mode (Beta): organize a Project's agents into a company with a CEO, a reporting tree, a calendar, a ticket board and channels.",
      "The Evaluation Center is rebuilt: Benchmarks are Project-level and one can evaluate several agents.",
      "The Files panel is a full file manager with a context menu.",
      "The desktop app keeps running in the system tray when its window closes.",
      "Send a running tool call to the background; shell commands can be confined through plugins.",
    ],
  },
  {
    version: "0.2.11",
    date: "2026-09-10",
    zh: [
      "重新构建 0.2.10，补发它未能产出的安装包，含签名的 macOS 版本。",
      "功能内容与 0.2.10 相同。",
    ],
    en: [
      "Rebuilds 0.2.10 and ships the installers it never got, with signed macOS builds.",
      "The same feature set as 0.2.10.",
    ],
  },
  {
    version: "0.2.10",
    date: "2026-09-10",
    zh: [
      "文件面板升级为双栏浏览器，支持就地编辑与拖放上传。",
      "上下文圆环按压缩阈值填充，阈值可直接拖动调整。",
      "快捷球展开工作台，定时任务进入 Dock。",
      "Hook 成为运行循环的能力，目标模式与持续学习改为插件；新增「用 AI 创建」。",
      "官方 Docker 镜像；新增 DeepSeek V4.1 Flash、Gemini 3.8 Flash、GPT-6 Astra 等模型。",
    ],
    en: [
      "The Files panel becomes a two-pane browser with in-place editing and drag-and-drop uploads.",
      "The context ring fills against the compaction threshold, and the threshold is draggable.",
      "A shortcuts ball fans out the workbench; scheduled tasks move into the dock.",
      "Hooks become a capability of the loop; goal mode and continual learning become plugins; Create with AI arrives.",
      "An official Docker image, and DeepSeek V4.1 Flash, Gemini 3.8 Flash, GPT-6 Astra and more in the catalog.",
    ],
  },
  {
    version: "0.2.9",
    date: "2026-08-28",
    zh: [
      "模型库显示实际计费价格与折扣；DeepSeek 高峰与空闲价按每次请求计费。",
      "新增微信渠道，扫码即可绑定。",
      "新增「机器」页：把当前版本安装到 SSH 配置中的其他主机。",
      "每个有待更新项的页面提供一键全部更新。",
      "新建 Project 的默认模型可直接读取截图。",
    ],
    en: [
      "The model library shows the billed price and discounts; DeepSeek peak and off-peak rates are billed per request.",
      "WeChat joins as a channel, bound by scanning a QR code.",
      "A Machines page installs this build onto another host from your SSH config.",
      "One update-all button on every page with updates waiting.",
      "A new Project's default model reads pasted screenshots.",
    ],
  },
  {
    version: "0.2.8",
    date: "2026-08-27",
    zh: [
      "飞书与 Telegram 渠道可双向收发图片与文件。",
      "回复按各渠道自己的格式渲染，不再显示 Markdown 源码。",
      "新增 QQ 渠道，扫码即可绑定。",
      "penguin auth 支持终端登录；首次登录改用链接，不再打印固定密码。",
      "所有 Markdown 界面支持 LaTeX 公式。",
    ],
    en: [
      "Pictures and files travel both ways on Feishu and Telegram.",
      "Replies render in each channel's own formatting instead of raw Markdown.",
      "QQ joins as a channel, bound by scanning a QR code.",
      "penguin auth signs in from a terminal; first login uses a link instead of a printed password.",
      "LaTeX on every Markdown surface.",
    ],
  },
  {
    version: "0.2.7",
    date: "2026-08-27",
    zh: [
      "修复桌面端的飞书绑定，以及 Telegram 轮询冲突后的恢复。",
      "被渠道重复投递的消息只执行一次。",
      "桌面端自动把 penguin 命令放上 PATH。",
      "Workspace 已被删除时，命令会给出明确提示。",
    ],
    en: [
      "Fixes Feishu binding from the desktop app and Telegram's recovery from a poller conflict.",
      "A redelivered chat message runs once, not twice.",
      "The desktop app puts the penguin command on PATH by itself.",
      "A command whose Workspace was deleted now says so plainly.",
    ],
  },
  {
    version: "0.2.6",
    date: "2026-08-27",
    zh: [
      "新增 TokenDance 网关分组，一键授权密钥；新增 GLM-5.3 Flash 与 Qwen 3.8 Flash。",
      "子 Agent 运行中可插话、可停止，它的审批请求会交给你。",
      "Session 可绑定飞书应用或 Telegram 机器人，无需公网地址。",
      "点击上下文圆环查看上下文的构成。",
      "侧边栏分组与模型分组可拖动排序；penguin CLI 改为服务端的客户端。",
    ],
    en: [
      "A TokenDance gateway group with one-click key authorization; GLM-5.3 Flash and Qwen 3.8 Flash join the catalog.",
      "Talk to a running subagent, stop it, and approve its requests yourself.",
      "Bind a Session to a Feishu app or a Telegram bot, with no public URL.",
      "Click the context ring to see what the context is made of.",
      "Drag sidebar and provider groups into your own order; the penguin CLI becomes a client of the server.",
    ],
  },
  {
    version: "0.2.5",
    date: "2026-08-27",
    zh: ["本版本仅发布到 npm，没有安装包；内容与 0.2.6 相同。"],
    en: ["Published to npm only, with no installers; the same set as 0.2.6."],
  },
  {
    version: "0.2.4",
    date: "2026-08-21",
    zh: [
      "会读图的 DeepSeek 模型，并补上直连的 Claude Opus 5 预设。",
      "聊天页改为右侧与底部两个标签式 Dock，终端画面刷新后原样恢复。",
      "命令与子 Agent 可后台运行，完成后自动回报。",
      "Project 级命令策略：任何审批模式下都拒绝破坏性命令。",
      "系统设置合并为一个对话框；用量图表改为时间序列。",
    ],
    en: [
      "A DeepSeek model that reads images, plus a direct Claude Opus 5 preset.",
      "The chat page gets two tabbed docks; terminals survive a reload intact.",
      "Commands and subagents can run in the background and report back when done.",
      "A Project-level command policy blocks destructive shell commands under every approval mode.",
      "One Settings dialog; usage charts become time series.",
    ],
  },
  {
    version: "0.2.3",
    date: "2026-08-19",
    zh: [
      "从任意已完成的回复分叉出新 Session。",
      "排队中的插话与追问可召回输入框重新编辑。",
      "侧边栏实时显示每个 Session 在做什么。",
      "压缩过程可见；切换思考等级前说明代价，新增 max 档位。",
      "自定义模型自动探测协议与视觉能力；附件支持拖放上传。",
    ],
    en: [
      "Fork a new Session from any completed reply.",
      "Recall a queued steering or follow-up message back into the composer.",
      "The sidebar shows what every Session is doing, live.",
      "Compaction is visible as it runs; switching the thinking level states its cost, and a max tier arrives.",
      "Custom models detect their protocol and vision support; attachments drag and drop.",
    ],
  },
  {
    version: "0.2.2",
    date: "2026-08-11",
    zh: [
      "跨 Session 的长期 Memory，分用户与 Workspace 两个作用域。",
      "支持 MCP Server（stdio、Streamable HTTP、SSE），可在应用内管理。",
      "Skills、Vault 与 Schedules 的提示词可编辑、可开关。",
      "Agent 配置带日期的内核版本，更新时保留你的改动。",
    ],
    en: [
      "Long-term Memory across Sessions, with user and Workspace scopes.",
      "MCP Server support over stdio, Streamable HTTP and SSE, managed in the app.",
      "Editable, switchable prompts for Skills, Vault and Schedules.",
      "Dated kernel versions for agent configs, with an update that keeps your changes.",
    ],
  },
  {
    version: "0.2.1",
    date: "2026-08-04",
    zh: [
      "桌面应用：打开即登录，提供三平台安装包。",
      "官网新增下载页，自动选择更快的下载源。",
      "压缩失败可自动重试，压缩成本在成本中心可见。",
      "管理员密码随机生成并有登录节流；Skill 可在 Agent 设置中管理。",
    ],
    en: [
      "The desktop app: signed in on open, with installers for all three platforms.",
      "A download page on the website that picks the faster source.",
      "Compaction retries after a malformed summary, and its cost shows in the cost center.",
      "A random admin password with login throttling; skills are managed from agent settings.",
    ],
  },
  {
    version: "0.2.0",
    date: "2026-08-03",
    zh: [
      "安装包镜像到阿里云 OSS，自动回退到 GitHub。",
      "长对话导航：↑ 召回历史输入、粘性运行标题、带预览的缩略轨。",
      "被截断的工具输出可从 Session 草稿区恢复。",
      "插话消息在刷新后仍保留，并可携带文件附件。",
      "模型目录刷新，新建 Project 默认使用 deepseek-v4-flash。",
    ],
    en: [
      "Installers mirrored to Alibaba Cloud OSS with automatic fallback to GitHub.",
      "Navigate long conversations: ↑ recalls earlier inputs, run headers stick, a minimap rail previews on hover.",
      "Truncated tool output can be recovered from the Session scratchpad.",
      "Steering messages survive reloads and carry file attachments.",
      "A refreshed model catalog; new Projects default to deepseek-v4-flash.",
    ],
  },
  {
    version: "0.1.5",
    date: "2026-07-30",
    zh: [
      "全部五个平台提供自包含的离线安装包。",
      "输入区可附加任意类型的文件，图片可用于插话与目标陈述。",
      "除凭证被拒之外的 LLM 失败都能在运行内自动恢复。",
      "web-design Skill 新增纸质编辑风主题。",
    ],
    en: [
      "Self-contained offline installers for all five platforms.",
      "Attach files of any type in the composer; images reach steering and goal objectives.",
      "Every LLM failure short of a rejected credential now recovers inside the run.",
      "The web-design skill gains a paper-editorial theme.",
    ],
  },
  {
    version: "0.1.4",
    date: "2026-07-27",
    zh: ["将 0.1.3 的全部功能发布到 npm（0.1.3 自身未能完成发布）。", "博客图片改由社区仓库托管。"],
    en: [
      "Brings the whole 0.1.3 feature set to npm, which 0.1.3 itself never reached.",
      "Blog images are now hosted in the community repository.",
    ],
  },
  {
    version: "0.1.3",
    date: "2026-07-27",
    zh: [
      "支持 Windows：自动选择 shell，提供 install.ps1 安装脚本。",
      "目标模式：给出目标后持续运行 Task 直到完成。",
      "子 Agent 面板：实时调用图，点击节点查看子会话。",
      "LLM 出错自动重连并显示倒计时；应用内显示版本、检查更新，管理员可自更新。",
    ],
    en: [
      "Windows support: a real shell is picked automatically, with an install.ps1 installer.",
      "Goal mode keeps running Tasks until the objective is done.",
      "A subagents panel with a live call graph; click a node to watch that conversation.",
      "LLM errors reconnect with a visible countdown; the app shows its version, checks for updates and lets an admin self-update.",
    ],
  },
  {
    version: "0.1.2",
    date: "2026-07-26",
    zh: [
      "内置文件工具：读取、编辑与写入文件，编辑以 git 风格 diff 展示。",
      "运行中可随时插话，或排队为后续消息。",
      "/model 交接式切换模型；思考等级可按请求选择。",
      "预置三个免费的 OpenRouter 模型；Workspace 的 HTML 预览可正常渲染。",
    ],
    en: [
      "Built-in file tools: read, edit and write files, with edits shown as git-style diffs.",
      "Steer a running agent mid-task, or queue a follow-up for when it finishes.",
      "/model hands a conversation over to another model; the thinking level is chosen per request.",
      "Three free OpenRouter models in the catalog, and Workspace HTML previews that render properly.",
    ],
  },
  {
    version: "0.1.1",
    date: "2026-07-22",
    zh: [
      "模型目录新增 Gemini 3.6 Flash 与 3.5 Flash-Lite，条目增至 70 个。",
      "新增 vLLM、Ollama、LlamaFactory Skill：用自然语言部署并微调自己的模型。",
      "penguin update 原地升级现有安装，不触碰数据目录。",
      "侧边栏按 Workspace 或 Agent 分组，分组可置顶，长列表分页加载。",
    ],
    en: [
      "Gemini 3.6 Flash and 3.5 Flash-Lite join the model catalog, now 70 entries.",
      "New vLLM, Ollama and LlamaFactory skills: serve and fine-tune your own models by asking.",
      "penguin update upgrades an existing install in place, never touching your data.",
      "The sidebar groups conversations by Workspace or agent, pins groups and pages long lists.",
    ],
  },
  {
    version: "0.1.0",
    date: "2026-07-21",
    zh: [
      "首个功能版本：Web App、CLI、官网与文档站。",
      "一句话生成完整的 Agent 应用，内置可自我评估与改进的 Skill 库。",
      "通过一个网关接入 1000+ 模型，预置 DeepSeek、Anthropic、OpenAI、Google 等分组。",
      "多会话对话、工具审批、Workspace 文件浏览、Trace 视图与成本中心。",
    ],
    en: [
      "First feature release: the Web App, the CLI, the website and the docs.",
      "Build a complete agent application from one sentence, with a skill library that evaluates and improves itself.",
      "Bring any model: 1000+ through one gateway, with preset groups for DeepSeek, Anthropic, OpenAI, Google and more.",
      "Multi-session chat with tool approval, a Workspace file browser, the Trace view and a cost center.",
    ],
  },
];
