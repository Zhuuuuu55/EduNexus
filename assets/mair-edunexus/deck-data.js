window.eduDeck = {
  diagrams: {
    infra: {
      zh: [["请求限域", "课程、资料、写入对象"], ["Host / Pi 分层", "工具执行前核验当前权限"], ["可验证完成", "持久化回执与产物"], "模型给出操作意图，Host 用权限、终态与提交回执判定完成。"],
      en: [["Scope the Request", "Courses, assets and writable targets"], ["Host / Pi Boundary", "Recheck access before tool execution"], ["Verifiable Completion", "Persist receipts and artifacts"], "The model proposes actions. Host verifies access, terminal state and committed receipts."]
    },
    rsi: {
      zh: [["选尾部，建索引", "先取末尾 8 条合格消息"], ["校准与留出验证", "逐字节等价，权限约束不变"], ["投影器局部计数", "访问 823,808 → 3,977"], "5 个固定合成留出场景。数据来自历史投影器，整条请求耗时需单独测量。"],
      en: [["Select Tail and Index", "Select the last 8 eligible messages"], ["Calibration and Holdout", "Byte equality and access invariants"], ["Local Projection Counts", "Journal visits 823,808 → 3,977"], "Five fixed synthetic holdout cases. These counts cover projection only. End-to-end latency requires a separate measurement."]
    },
    classroom: {
      zh: [["课件时间树", "按物理页解析 p:timing"], ["后台双路径", "能解析时用解析，复杂页用 Impress"], ["完整帧组才可见", "有效步数等于计划步数"], "同一帧组校验源哈希、渲染代际、步骤和 PNG。缺步时继续读已发布的预览。"],
      en: [["Slide Timing Tree", "Parse p:timing per physical page"], ["Background Render Paths", "Parse first, fall back to Impress"], ["Publish Only Complete Packs", "Valid step count equals the plan"], "Check source hash, renderer fingerprint, step IDs and PNGs. Serve the published preview while steps are missing."]
    },
    notes: {
      zh: [["选中对话块", "会话、消息和内容块标识"], ["提交动作与回执", "分离来源引用和所有者权限"], ["个人库条目", "原始引用随正文一起保存"], "用户触发保存后记录 actionReceiptId。打开个人资产时检查 ownerUserId。"],
      en: [["Select a Message Block", "Session, message and block IDs"], ["Commit and Record Receipt", "Separate provenance and ownership"], ["Personal Library Entry", "Persist citations with content"], "An explicit save records actionReceiptId. Opening the entry verifies ownerUserId."]
    },
    avatar: {
      zh: [["Qwen PCM 流", "stream_id 与片段序号控制队列"], ["媒体与字幕对齐", "按 SSRC 匹配 48 kHz RTP"], ["接收端确认尾包", "播放头越过尾帧才确认完成"], "同一 PCM 驱动口型和 WebRTC 音轨。实线为媒体，虚线为播放回执。"],
      en: [["Qwen PCM Stream", "Queue by stream ID and sequence"], ["Media and Caption Alignment", "Match SSRC on a 48 kHz RTP clock"], ["Receiver Tail Acknowledgment", "Wait until playout passes the tail"], "One PCM stream drives lip motion and WebRTC audio. Solid lines carry media. Dashed lines carry playback receipts."]
    },
    algorithm: {
      zh: [["可复现的状态快照", "数据结构和 activeLine"], ["讲解请求绑定步骤", "requestId 关联当前讲授"], ["匹配的完成事件", "问答和中止有独立状态"], "当前讲授的完成回执驱动推进。暂停保留位置，追问使用当前代码和状态。"],
      en: [["Reproducible State Snapshots", "Data state and activeLine"], ["Bind Narration to Its Step", "requestId tracks the active lecture"], ["Match the Completion Event", "Questions and stops have separate states"], "The active lecture receipt advances playback. Pausing retains position. Questions use the current code and state."]
    },
    ppt: {
      zh: [["大纲与内容确认", "确认绑定用户、会话与版本"], ["逐页生产与核验", "SVG 定稿，检查缺页与版式"], ["交付 PPTX", "修改后检查状态重置"], "检查不通过时返回对应诊断，修订后重新核验，再生成交付文件。"],
      en: [["Confirm Outline and Content", "Bind confirmation to user, session and revision"], ["Build and Check Individual Slides", "Finalize SVG and check coverage and layout"], ["Deliver Editable PPTX", "Edits invalidate the prior check"], "Failed checks return diagnostics. Recheck amended slides before creating the deliverable."]
    }
  },
  chapters: [
    ["intro", "开场"], ["problem", "教学挑战"], ["infra", "技术基座"],
    ["demo", "功能演示"], ["outlook", "展望"], ["appendix", "实测附录"]
  ],
  slides: [
    {
      id: "cover", chapter: "intro", type: "cover", label: "智联教枢",
      title: "MAIR·EduNexus\n智联教枢",
      statement: "推动“结果评价”到“体验式学习”",
      subtitle: "Agentic Infra 时代的计算机教学智能平台与实践探索",
      artwork: "story-vision",
      bullets: ["可交互的课堂", "可复盘的过程", "可校验的教学产物"]
    },
    {
      id: "opening", chapter: "intro", type: "opening", label: "开场演示",
      title: "先看体验｜从工作台走进课堂",
      subtitle: "用一个入口发起学习任务，跟着代码推演，也能在课件上听讲和追问。",
      scenes: [
        {
          label: "学习工作台", poster: "opening-workbench.png",
          heading: "从一个问题开始学习",
          description: "打开学习工作台，可以解释课程资料、整理复习卡片或制定复习计划。任务和产物在同一处继续查看。",
          url: "https://zhuuuuu55.github.io/EduNexus/workspace-preview.html?rev=production-shell", linkLabel: "打开工作台预览",
          campusUrl: "http://222.20.95.156:41448/",
          jump: "knowledge-home", jumpLabel: "看知识学习实录"
        },
        {
          label: "公共事务", poster: window.eduZyh.affairs[1][3],
          heading: "查培养方案，找到对应原页",
          description: "先确认年级、专业和班型，再查课程、学分或办事要求。结果标出所用文件和对应出处。",
          url: "https://zhuuuuu55.github.io/EduNexus/#domain-affairs", linkLabel: "打开事务体验入口",
          jump: "affairs-home", jumpLabel: "看校务案例"
        },
        {
          label: "算法导师", poster: "a2-step-sync.png",
          heading: "把代码运行过程停在眼前",
          description: "跟着代码高亮、变量状态和可视化推演逐步理解算法。遇到疑问时，在当前步骤暂停并追问。",
          url: "http://222.20.95.156:41448/algorithm-oj/labs", linkLabel: "进入算法实验室（校园网）",
          jump: "tutor-home", jumpLabel: "看算法导师演示"
        },
        {
          label: "模拟课堂", poster: "opening-classroom.png",
          heading: "在不懂的地方停下来问",
          description: "打开课件听流式讲解，遇到跟不上的地方可以插话。问清楚后，从原处继续听课。",
          url: "http://222.20.95.156:41448/classroom", linkLabel: "进入模拟课堂（校园网）",
          jump: "classroom-home", jumpLabel: "看模拟课堂演示"
        }
      ]
    },
    {
      id: "policy", chapter: "problem", type: "policy", label: "政策与教学目标",
      title: "让过程评价有可观察的证据",
      subtitle: "保留结果评价，把练习中的解释、验证和修订带回教学过程。",
      foot: "课堂里的提问、推演和修订，可以成为教师给出反馈的依据。",
      cards: [
        ["2020 · 教育评价改革", "强化过程评价", "课堂追问、代码推演和笔记修订都可以成为教学反馈的依据。", "https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202010/t20201013_494381.html"],
        ["2025 · 教育强国建设规划纲要", "智能技术支持评价", "以教学场景为单位验证 AI 的作用，观察学生如何完成具体学习任务。", "https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202501/t20250119_1176193.html"],
        ["2025 · 教育数字化意见", "应用导向，治理为基", "使用受授权的课程资料，记录可复核的产物，支持教师审阅。", "https://www.moe.gov.cn/srcsite/A01/s7048/202504/t20250416_1187476.html"]
      ]
    },
    {
      id: "challenges", chapter: "problem", type: "challenge", label: "计算机本科教学挑战",
      title: "一道题做对了，学生理解了哪一步？",
      subtitle: "以二分查找找第一个满足条件的位置为例。",
      artwork: "story-pain",
      alt: "学生得到程序结果时，状态变化、代码位置和推理依据可能未被保留",
      steps: [
        ["看概念", "为什么更新的是右边界？", "结合当前代码行、区间和元素状态逐步讲解。"],
        ["试边界", "重复元素和全空区间会怎样？", "暂停推演，指出当前不变量，并验证一个反例。"],
        ["留证据", "下次还能解释自己的选择吗？", "把出错样本、修正理由和课堂来源存进笔记。"]
      ],
      footer: "让教师看到学生卡在哪个推理步骤，让学生能重走这一步。"
    },
    {
      id: "teaching-innovation", chapter: "problem", type: "story", label: "体验式学习设计",
      title: "把一次课堂追问变成可以重走的学习过程",
      subtitle: "从课件上一个具体位置出发，听解释、做验证，再把自己的理解留下来。",
      artwork: "story-innovation",
      alt: "同一课件页上的分步画面、语音互动、可运行演示与学习笔记",
      cards: [
        ["定位", "指着当前页发问", "课堂上下文跟随课件页和可见帧。切页时更新讲授内容，追问可以回到正在讨论的位置。"],
        ["验证", "把解释放进演示", "把易混淆的概念转成可以观察的中间状态。学生可以暂停、逐步推演，再针对某一步追问。"],
        ["回看", "留下自己的理解", "课堂笔记保留课件或对话来源，供学生改写、归档和回看。"]
      ]
    },
    {
      id: "architecture", chapter: "infra", type: "tech", label: "Agentic Infra 架构",
      title: "Agentic Infra｜给教学行动加上权限与回执",
      subtitle: "学生指着一页课件发问，系统要先确定能读什么，再验证实际完成了什么。",
      figure: "infra", alt: "多层教学智能体基座的科研概念插图",
      cards: [
        ["请求限域", "授权随任务传播", "ResourceEnvelope 携带用户、课程、可读资料和可写对象。检索缓存命中也要核验当前 ACL 与资料代际。"],
        ["执行控制", "Host 裁决，Pi 组织循环", "Pi 组织模型和工具结果。Host 校验 Tool Call 的权限、预算和用户确认，再执行实际操作。"],
        ["提交证据", "用持久化回执判定完成", "长任务记录状态与回执。失败、取消和未提交结果有独立终态，只有已提交产物发布到工作台。"]
      ],
      source: "实现依据 · enterprise-acceptance.md · agent-artifacts-jobs-rag.md"
    },
    {
      id: "rsi", chapter: "infra", type: "tech", label: "创新与 RSI",
      title: "RSI｜优化会话历史投影，用等价性约束改进",
      subtitle: "以最近对话进入模型上下文的实现为例，展示两轮受控的递归改进。",
      figure: "rsi", alt: "最近历史投影、校准与留出数据隔离、局部成本对比",
      cards: [
        ["两次迭代", "先复用索引，再缩小构造范围", "先为证据统一建立索引，再取末尾 8 个可读候选。只对进入窗口的消息构造回答。"],
        ["验证约束", "校准筛候选，留出集做终验", "最终候选只在留出集做终验。逐字节比较 JSON，并复核权限、来源撤回和失败终态。"],
        ["局部实测", "构造回答次数 229 → 9", "5 个合成留出场景与基线输出逐字节等价。通过人工审阅后在代码中固定策略。"]
      ],
      source: "实现与数据 · docs/guides/harness-rsi.md · npm run rsi:evaluate"
    },
    {
      id: "classroom-home", chapter: "demo", type: "feature-cover", label: "模拟课堂 · 首页",
      name: "模拟课堂", title: "遇到不懂的地方，\n先停下来问一句",
      subtitle: "学生可以听讲、追问再继续，老师可以把课件、讲稿和互动演示交给学生使用。",
      demo: "classroom", poster: "classroom/02.jpg", alt: "模拟课堂的课件讲解与提问界面",
      demoPages: [
        ["classroom", "流式讲解与随堂互动", "从打开课件，到追问、批注和续讲"],
        ["classroom-resources", "教学资源与师生交互", "从教师发布，到学生查看和使用"],
        ["classroom-library", "课程书架与资料", "继续上次学习，或按课程打开资料"],
        ["classroom-canvas", "画布、分步和跳页", "调节画布，按步骤和目录阅读"]
      ]
    },
    {
      id: "classroom", chapter: "demo", type: "demo", label: "模拟课堂 · 流式讲解",
      title: "模拟课堂｜让讲解跟着学生的节奏走",
      subtitle: "打开课件开始听讲，遇到问题随时打断，问清楚再继续。",
      items: [
        ["open", "课件即课堂", "classroom/05.mp4", "classroom/05.jpg", "选一份资料，就可以开始上课", "从课程资料中打开文件。对照下载原件和进入课堂两个入口，看看同一份教学资料怎样用于课堂讲解。", []],
        ["interrupt", "打断再续讲", "classroom/02.mp4", "classroom/02.jpg", "讲到不懂的地方，随时插一句", "听流式讲解如何回应当前页的问题。留意提问出现后课件的位置，以及这一段讲授怎样继续。", [["讲授与问答独立", "两类语音各自记录进度，打断时可以回到原讲授。"], ["流式回应", "语音可边生成边播放，缩短等到第一句话的时间。"]]],
        ["generate", "问答与演示", "classroom/01.mp4", "classroom/01.jpg", "问清原理，再做成一段可交互演示", "从课堂中的多轮追问出发，让 Agent 生成一段 Demo。看讲解如何从口头解释过渡到可以在课堂里查看的演示。", [["沿用课堂上下文", "围绕当前讲授内容追问，并在同一课堂发起演示生成。"]]],
        ["voice", "讲解声音", "", "classroom/figure-3.png", "给课堂选一种听得顺的声音", "截图展示教师音色和讲解语气的入口。在同一页课件上，可以按听课偏好调整讲解声音。", []],
        ["annotation", "页内标注", "", "classroom/figure-1.png", "让知识重点落在课件上", "观察课件上的编号、标注范围，以及下方对应的重难点说明。学生也可以使用框选工具关注特定内容。", [["标注对应可见位置", "图上编号与课件下方说明对应，讲解可以回到具体内容。"]]],
        ["note", "随手记一笔", "", "classroom/figure-2.png", "听到关键处，就在课堂里记下来", "课堂侧栏可以边看课件边写笔记，也可以保存后归档到个人笔记本。截图中笔记与课件页同时可见。", []],
        ["autopage", "自动翻页", "classroom/12.mp4", "classroom/12.jpg", "让讲解自然接到下一页", "观察托管模式下讲解结束后的页面切换。连续听课时不必逐页点击，想自己控制时仍可手动翻页。", [["按播放状态推进", "当前段落播完后，课堂才推进到下一页。"]]]
      ]
    },
    {
      id: "classroom-resources", chapter: "demo", type: "demo", label: "模拟课堂 · 资源与师生交互",
      title: "模拟课堂｜让教师的资源走进学生课堂",
      subtitle: "从课上使用演示和讲稿，到教师发布、学生接收与后续修订。",
      tech: "classroom-tech",
      items: [
        ["bubble", "冒泡推演", "classroom/13.mp4", "classroom/13.jpg", "看得见每一次比较和交换", "用冒泡排序 Demo 做课堂例子。跟着画面观察元素怎样比较、什么时候交换，以及一轮结束后哪些位置已经确定。", [["把过程变成教学材料", "用可视化呈现中间状态，方便学生针对某一步提问。"]]],
        ["scripts", "切换讲稿", "classroom/04.mp4", "classroom/04.jpg", "同一份课件，可以换一种讲法", "在课堂的讲稿入口查看可用讲稿，选择和切换适合本次听课的版本。留意课件与讲稿是分别选择的。", [["讲稿与课件关联", "同一课件可以关联不同讲稿，在课堂中切换。"]]],
        ["share-demo", "共享演示", "classroom/06.mp4", "classroom/06.jpg", "把教师的互动演示分享给学生", "先看教师如何发布和导入 Demo，再切到学生端，查看已发布的演示怎样出现在课堂中。", [["同一资源，两端使用", "教师负责发布，学生在课堂使用发布后的 Demo。"]], ["classroom/10.png", "从学生端找到教师发布的演示", "截图展示学生进入课堂后可以看到的 Demo。在同一个演示项里对照教师端操作，核对资源如何到达学生。"]],
        ["share-course", "共享课程", "classroom/07.mp4", "classroom/07.jpg", "教师发布，学生有入口可学", "教师端录屏展示课程发布过程。切到学生端可以对照发布结果，看看学生如何进入课程。", [["发布后才进入学习视图", "教师发布和学生查看从各自入口完成。"]], ["classroom/09.png", "学生在课程列表中找到已发布课程", "截图展示学生侧的课程入口。与教师发布录屏相对照，看到课程从教师管理走到学生使用。"]],
        ["edit-script", "修订讲稿", "classroom/08.mp4", "classroom/08.jpg", "把讲稿改成适合自己课堂的版本", "观察教师打开已有讲稿、修改内容并保存的操作。课程需要更新讲法时，可以从已有讲稿继续修订。", []]
      ]
    },
    {
      id: "classroom-library", chapter: "demo", type: "demo", label: "模拟课堂 · 课件入口",
      title: "从最近打开继续学，也能按课程找资料",
      subtitle: "lyc 实景记录覆盖课堂首页、课程书架与跨课程资料下载。",
      items: window.eduLyc.classroomLibrary
    },
    {
      id: "classroom-canvas", chapter: "demo", type: "demo", label: "模拟课堂 · 画布与页面",
      title: "看清画布细节，也能跳到想学的那一页",
      subtitle: "切换四种画布状态，再看广播链路的动画分步与数据结构的目录跳页。",
      zoomStills: true, tech: "classroom-design", items: window.eduLyc.classroomCanvas
    },
    {
      id: "classroom-inquiry", chapter: "demo", type: "demo", label: "模拟课堂 · 互动推演",
      title: "用可以操作的 Demo 验证课堂解释",
      subtitle: "二分查找看区间如何缩小，TCP 看拥塞窗口如何变化。冒泡排序演示见师生交互页。",
      tech: "classroom-design", items: window.eduLyc.classroomDemos
    },
    {
      id: "classroom-design", chapter: "demo", type: "demo", label: "模拟课堂 · 教学控制",
      title: "用页面、播放状态和权限组织课堂互动",
      subtitle: "lyc 技术图覆盖打断接续、页内推进、交互演示隔离与课程资源流转。",
      zoomStills: true, items: window.eduLyc.classroomDesign
    },
    {
      id: "classroom-tech", chapter: "demo", type: "tech", label: "模拟课堂 · 技术",
      title: "模拟课堂｜让翻页与后台生成解耦",
      subtitle: "课件更新时，学生仍能打开当前页。后台准备完成后，课堂按页读取新帧。",
      figure: "classroom", alt: "静态课件预览与分步动画组合为课堂页上下文的科研概念插图",
      cards: [
        ["预存代际", "源文件和工具链共同定位", "缓存按原件哈希、工具链指纹、课件 ID、页码和步号定位。解析分步优先，复杂动画使用 Impress 帧组。"],
        ["读侧完整性", "完整步集合才进入课堂", "核对路径、文件哈希、PNG 和覆盖步数。新帧组缺步时，运行态仍可读同源的有效旧预览或静态页。"],
        ["生成隔离", "课上读成品，后台补缺项", "课堂动画口只读登记帧。工作目录保留到渲染结束，发布与播放期间用租约保护成品。"]
      ],
      source: "实现依据 · presentation-build-preview.ts · courseware-preprocessing.ts"
    },
    {
      id: "notes-home", chapter: "demo", type: "feature-cover", label: "学习笔记 · 首页",
      name: "学习笔记", title: "把课堂里弄懂的事，\n留在自己的笔记里",
      subtitle: "从对话摘录解释，从课堂归档学习内容，也可以从空白开始写。复习时还能找回出处。",
      demo: "notes", poster: window.eduLyc.notesBrowse[2][3], alt: "按课程和主题组织的笔记本书架",
      demoPages: [
        ["notes", "三个记录入口", "课堂归档、自主写作、对话来源"],
        ["notes-browse", "笔记书架与回看", "筛选、打开与编辑"],
        ["notes-classroom-flow", "课堂内的归档过程", "边看课件边写，选定笔记本再保存"],
        ["notes-storage", "笔记保存和访问控制", "区分可编辑正文、来源与归属"]
      ]
    },
    {
      id: "notes", chapter: "demo", type: "demo", label: "学习笔记 · 演示",
      title: "学习笔记｜把课堂理解留下来",
      subtitle: "从提问、课堂复盘或个人整理进入同一个个人工作区。",
      items: [
        ["dialog", "对话来源", "", window.eduLyc.knowledge.sources, "对话中的解释保留资料来源", "这里展示知识学习的回答与来源卡片。课堂归档和自己写有各自的实录。", [["演示范围", "主对话素材覆盖回答与出处，独立的保存和回访录屏待补。"]]],
        ["archive", "课堂归档", "archive.mp4", "archive.jpg", "从课堂归档到个人空间", "演示如何把本次课堂中的学习内容保存到可回看的笔记条目。", [["个人所有，保留出处", "笔记归本人所有，课程和课堂可追溯。"]]],
        ["write", "自主写作", "write.mp4", "write.jpg", "把理解写成自己的话", "打开笔记编辑器，用自己的话整理概念或把错题的修正过程记下来，稍后可以继续修改。", []]
      ]
    },
    {
      id: "notes-browse", chapter: "demo", type: "demo", label: "学习笔记 · 回看与管理",
      title: "从最近笔记回到课堂，也能按主题整理",
      subtitle: "五个实际界面覆盖筛选、书架、笔记内容和管理编辑。",
      zoomStills: true, tech: "notes-storage", items: window.eduLyc.notesBrowse
    },
    {
      id: "notes-classroom-flow", chapter: "demo", type: "demo", label: "学习笔记 · 课堂归档",
      title: "课件保持在眼前，笔记归入自己的空间",
      subtitle: "看课堂浮窗、填写、选择目标笔记本、回看与后续编辑。",
      zoomStills: true, tech: "notes-storage", items: window.eduLyc.notesClassroom
    },
    {
      id: "notes-storage", chapter: "demo", type: "demo", label: "学习笔记 · 记录与保存",
      title: "可修改的正文，保留清楚的归属和出处",
      subtitle: "技术图解释笔记结构，以及用户、目标笔记本与内容来源各自如何参与保存。",
      zoomStills: true, tech: "notes-tech", items: window.eduLyc.notesStorage
    },
    {
      id: "notes-tech", chapter: "demo", type: "tech", label: "学习笔记 · 技术",
      title: "学习笔记｜个人资产与出处分开建模",
      subtitle: "可编辑的学习成果有自己的归属，课堂与资料提供追溯线索。",
      figure: "notes", alt: "课堂证据层、来源标签和笔记编辑面板组成的科研概念插图",
      cards: [
        ["对话保存", "草稿先于写入", "从已选 messageId、blockId 投影出学习草稿。用户保存后建立动作回执和个人资产条目。"],
        ["来源关系", "回看时能定位原消息", "资产保留 sourceSessionId、sourceMessageId 及 citations。正文随后能独立修订。"],
        ["对象授权", "用所有者核验个人条目", "同步到个人库后按 ownerUserId 查回条目，并把 libraryEntryId 与 actionReceiptId 回填到来源块。"]
      ],
      source: "实现依据 · action-plane/conversation-learning-drafts.ts"
    },
    {
      id: "classroom-avatar-home", chapter: "demo", type: "feature-cover", label: "课堂数字人 · 首页",
      name: "课堂数字人", title: "让讲者和课件\n出现在同一个课堂",
      subtitle: "在课件旁同时看到讲者和当前页。翻页时继续讲新内容，遇到公式或疑问可以停下来互动。",
      demo: "classroom-avatar", poster: "c1-intro.png", alt: "课件与课堂数字人同屏"
    },
    {
      id: "classroom-avatar", chapter: "demo", type: "demo", label: "课堂数字人 · 演示",
      title: "课堂数字人｜课件与讲者同屏",
      subtitle: "以整页讲授为主，展示翻页、公式解释和互动。",
      items: [
        ["intro", "进入课堂", "c1-intro.mp4", "c1-intro.png", "让讲者和资料一起出现", "看课件、数字人画面与语音如何在同一课堂出现。听到讲解时，讲者的口型和声音同步呈现。", [["共享课件上下文", "讲解围绕课堂当前可见页组织。"], ["单路声源驱动", "同一 PCM 流用于口型驱动和 WebRTC 音轨。"]]],
        ["pages", "逐页同步", "c2-pages.mp4", "c2-pages.png", "切到下一页就讲下一页", "观察页码变化和讲解内容的对应关系，讲者画面延续在同一课堂。", [["切页替换讲解", "旧页语音流可取消，已有媒体连接可复用。"]]],
        ["formula", "公式讲解", "c3-formula.mp4", "c3-formula.png", "解释公式里的关键项", "在含公式的课件里看数字人如何结合当前资料解释符号和推理。", [["讲解上下文落到页", "讲授围绕该页内容，不把相邻页混在一起。"]]],
        ["question", "课堂互动", "c5-question.mp4", "c5-question.png", "对当前课堂追问", "展示学生结合当前教学内容进行互动的路径，观察课堂讲者的回答。", []]
      ]
    },
    {
      id: "classroom-avatar-tech", chapter: "demo", type: "tech", label: "课堂数字人 · 技术",
      title: "课堂数字人｜用浏览器播放回执驱动课堂",
      subtitle: "数字人模式统一媒体输出，课堂控制按实际播放推进。",
      figure: "avatar", alt: "PCM 音频、数字人口型与 WebRTC 媒体同步的科研概念插图",
      cards: [
        ["有序队列", "背压重试保留序号", "LiveTalking 消费跟不上时，重试同一音频片段。切页、打断会取消旧流和等待，WebRTC 可以继续复用。"],
        ["播放时钟", "用同一 SSRC 对齐字幕", "根据接收端 RTP 时间戳与进度标记计算显示游标。暂停时冻结，空闲 RTP 不计入讲解进度。"],
        ["完成判定", "尾包到达后等待持续播放", "尾帧跨度是 960 ticks（20 ms）。同一接收源越过尾帧后，还需连续保持 150 ms 才确认完成。"]
      ],
      source: "实现依据 · avatar-bridge.mjs · avatar-playout.ts（digital 原型）"
    },
    {
      id: "algorithm-avatar-home", chapter: "demo", type: "feature-cover", label: "算法数字人 · 首页",
      name: "算法数字人", title: "让程序跑到哪一步，\n讲解就跟到哪一步",
      subtitle: "在同一个执行步骤看数据、代码和讲解。可以暂停并追问当前行，再继续推演。",
      demo: "algorithm-avatar", poster: "a2-step-sync.png", alt: "算法推演、代码高亮与数字人讲解"
    },
    {
      id: "algorithm-avatar", chapter: "demo", type: "demo", label: "算法数字人 · 演示",
      title: "算法数字人｜逐步讲清程序状态",
      subtitle: "把抽象算法变成可以停住、可以追问的执行过程。",
      items: [
        ["sync", "步骤与代码", "a2-step-sync.mp4", "a2-step-sync.png", "同时看数据、代码和解释", "观察数据状态、高亮代码行和语音讲解如何对应到同一步，找出变化是由哪行代码引起的。", [["以步骤绑定数据与代码", "同一执行步骤提供数据状态和当前行。"], ["匹配回执才推进", "只用当前讲授请求的完成事件驱动下一步。"]]],
        ["pause", "暂停与恢复", "a3-pause-resume.mp4", "a3-pause-resume.png", "停在这一步想清楚", "在推演中暂停，确认变化发生的原因后恢复到原来的学习位置。", [["暂停保留游标", "恢复操作延续当前播放位置和算法步骤。"]]],
        ["question", "对代码追问", "a4-code-question.mp4", "a4-code-question.png", "向数字人追问这一行", "围绕当前代码行和状态提问，借具体输入理解分支条件和执行结果。", [["问答与讲授分开", "问答读取当前代码和步骤，其完成事件不推进讲授。"]]],
        ["entry", "进入演示", "a1-entry.mp4", "a1-entry.png", "选择算法演示场景", "查看算法演示入口、代码区域和可视化区域，进入逐步讲授。", []]
      ]
    },
    {
      id: "algorithm-avatar-tech", chapter: "demo", type: "tech", label: "算法数字人 · 技术",
      title: "算法数字人｜同一步骤同时约束代码、画面和语音",
      subtitle: "把可复现的算法执行状态作为教学依据。",
      figure: "algorithm", alt: "数组状态、代码行和语音时间点互相对齐的科研概念插图",
      cards: [
        ["教学状态", "上下文显式绑定代码行", "AlgorithmNarration 携带 code、activeLine、text 和 requestId。当前高亮和生成讲解来自同一执行位置。"],
        ["事件隔离", "讲授和问题分别记活动流", "活动流记录 lecture 或 question 及响应身份。讲授完成回传本次 requestId，供算法演示推进。"],
        ["暂停和追问", "流程保留当前推演位置", "暂停保留请求与播放位置。追问携带当前代码和步骤，需要时可继续原有讲授。"]
      ],
      source: "实现依据 · algorithm-narration.ts · AlgorithmNarrator.tsx（digital 原型）"
    },
    {
      id: "knowledge-home", chapter: "demo", type: "feature-cover", label: "课程知识 · 首页",
      name: "课程知识学习", title: "从一个概念出发，\n问到会举例、会辨误",
      subtitle: "沿数据结构课程的「栈与队列」展开四轮真实对话。可以逐段播放，也可以放大回答与来源页。",
      demo: "knowledge", poster: window.eduLyc.knowledge.poster, alt: "栈与队列学习模式的实际对话入口",
      demoPages: [
        ["knowledge", "四轮问答原声", "概念、应用、辨误与复习提纲"]
      ]
    },
    {
      id: "knowledge", chapter: "demo", type: "demo", label: "课程知识 · 栈与队列",
      title: "从栈与队列的区别，学到怎样判断出栈次序",
      subtitle: "11 月 28 日原声实录 · 46.5 秒。右侧可按提问阶段跳播。",
      zoomStills: true,
      videoCues: [[0, "概念解释"], [14, "应用追问"], [29, "例题辨误"], [38, "复习提纲"]],
      items: [
        ["live", "连续问答", window.eduLyc.knowledge.conversation, window.eduLyc.knowledge.poster,
          "同一个概念，连续追问到会用", "比较栈和队列，连到函数调用和打印任务，再用 1、2、3 验证出栈顺序。", [["已展示", "概念、追问、辨误和对话中的复习提纲。"], ["演示边界", "保存、回访和实际生成自测题另待录制。"]]],
        ["scope", "课程范围", "", window.eduLyc.knowledge.scope,
          "问题从选中的课程出发", "在工作台选择数据结构课程，再提问栈和队列。可以看到学习模式与输入内容。", []],
        ["answer", "概念与例子", "", window.eduLyc.knowledge.answer,
          "用同一组数据对照先进先出、后进先出", "在真实回答里看规则、操作过程和对应教材页码。", []],
        ["sources", "辨误与引用", "", window.eduLyc.knowledge.sources,
          "把出栈次序写成一串可核对的操作", "核对 3、1、2 这组输出，并查看回答下方的课程资料来源卡片。", []]
      ]
    },
    {
      id: "knowledge-tech", chapter: "demo", type: "evidence", label: "课程知识 · 依据与上下文",
      title: "从课程资料找到依据，再讲清概念",
      subtitle: "实录展示连续提问和引用卡片。实现路径与本次录屏的覆盖范围分别列出。",
      sideBySide: true,
      shots: [[window.eduLyc.knowledge.answer, "带页码的规则解释"], [window.eduLyc.knowledge.sources, "辨误后展示课程来源"]],
      cards: [
        ["授权与定位", "先确定可使用的资料", "限定课程和附件的可读范围，解析文本后保留章节、页码或片段定位。"],
        ["混合检索", "同时查术语和含义", "关键词检索匹配明确术语，向量检索找近义表达。候选通过 RRF 合并，并按需重排。"],
        ["答案与出处", "保留课程引用和前文", "实录可核对回答中的页码与引用卡。打开原文、保存后回访与自测生成为后续验收项。"]
      ],
      actions: [["notes", "查看学习笔记"]]
    },
    {
      id: "affairs-home", chapter: "demo", type: "feature-cover", label: "公共事务 · 首页",
      name: "公共事务", title: "先核对适用规定，\n再确定怎么办",
      subtitle: "培养方案、项目政策和办事流程各有适用条件。用可追溯的答案帮学生从问题走到原文。",
      demo: "affairs", poster: window.eduZyh.affairs[1][3], alt: "跨专业查培养方案的实际对话",
      demoPages: [
        ["affairs", "培养方案", "查课程、班型和学分"],
        ["affairs-policy", "政策与办事", "查适用条件和办理入口"],
        ["affairs-records", "样例复测", "查看原问题和结果"]
      ]
    },
    {
      id: "affairs", chapter: "demo", type: "demo", label: "公共事务 · 培养方案",
      title: "同一句课程问题，先确定是哪一届、哪个班",
      subtitle: "五段实录覆盖补问、跨专业核对、同名班型、课程字段和学分认定。",
      items: window.eduZyh.affairs.slice(0, 5)
    },
    {
      id: "affairs-policy", chapter: "demo", type: "demo", label: "公共事务 · 政策与办事",
      title: "办事答案要交代适用对象和下一步",
      subtitle: "五段实录涵盖项目、考试、学生证、复学和交流入口。",
      tech: "affairs-tech", items: window.eduZyh.affairs.slice(5)
    },
    {
      id: "affairs-tech", chapter: "demo", type: "evidence", label: "公共事务 · 技术",
      title: "补齐适用范围，再沿两条资料路径查证",
      subtitle: "校务录制样例来自本地 Pi 标准模式，资料和结果以该轮复测为准。",
      sideBySide: true,
      shots: [[window.eduZyh.affairs[0][3], "缺少专业，先补问"], [window.eduZyh.affairs[1][3], "两份课程表，分别指到原页"]],
      cards: [
        ["适用范围", "保留已知条件后补问", "就「25 级课程」追问专业和班型，收到补充后沿用原年级与问题。"],
        ["检索分流", "培养方案查表，政策回读原文", "课程按届别、专业与班型定位行页。政策与流程按配置查本地知识包或 WeKnora。"],
        ["证据交付", "结论带出处与适用条件", "对照案例找到 32 门共同选修，两份原表分别定位到 PDF 第 7、8 页及第 39、40 页。"]
      ],
      actions: [["affairs-records", "查看复测记录"]]
    },
    {
      id: "affairs-records", chapter: "appendix", type: "records", label: "公共事务 · 复测记录",
      title: "逐条核对校务答案与原始问题",
      subtitle: "分支记录包括 10 个录制案例和 1 条模式切换观察。选择类别和用例查看实测摘要。",
      records: window.eduZyh.affairsRecords
    },
    {
      id: "tutor-home", chapter: "demo", type: "feature-cover", label: "算法带学 · 首页",
      name: "算法带学", title: "从学生卡住的地方，\n把解法一步步想明白",
      subtitle: "原始对话覆盖澄清、调试、推导、反例和复盘。每个案例可直接读完整长图。",
      demo: "tutor", poster: window.eduZyh.oj[8][3], alt: "EduNexus 算法导师诊断案例",
      demoPages: [
        ["tutor", "提问与调试", "从题意到边界条件"],
        ["tutor-reasoning", "推导与复盘", "用反例和步骤验证理解"]
      ]
    },
    {
      id: "tutor", chapter: "demo", type: "demo", label: "算法带学 · 提问与调试",
      title: "从题意、现有思路和错误出发",
      subtitle: "五个原始带学案例。左侧选择案例，中间可滚动阅读完整对话。",
      longShots: true, items: window.eduZyh.tutor.slice(0, 5)
    },
    {
      id: "tutor-reasoning", chapter: "demo", type: "demo", label: "算法带学 · 推导与验证",
      title: "把状态、反例和递归过程讲清楚",
      subtitle: "五个原始带学案例。每项保留真实提问、讲解重点和理解检查。",
      longShots: true, tech: "tutor-tech", items: window.eduZyh.tutor.slice(5)
    },
    {
      id: "tutor-tech", chapter: "demo", type: "evidence", label: "算法带学 · 教学设计",
      title: "用最小样例让学生亲自验证推理",
      subtitle: "把带学分成澄清、手推、验证和迁移。题目的理解目标决定提示深度。",
      shots: [[window.eduZyh.oj[5][3], "按需展开提示"], [window.eduZyh.oj[8][3], "用失败上下文定位卡点"]],
      cards: [
        ["题意澄清", "确认条件会不会改变解法", "先问 k 的范围、是否连续、能否复用元素。学生先说清问题，再选择算法。"],
        ["反例与推导", "算一遍具体例子", "用面值 [1,3,4] 凑 6，比一比 4+1+1 和 3+3。让学生找出贪心在哪一步失效。"],
        ["迁移检查", "把错误对应到可复用的检查点", "将二分死循环归到区间收缩，将背包重复选取归到状态依赖，再用新题检验。"]
      ],
      actions: [["oj-home", "查看 OJ 评测与复盘"]]
    },
    {
      id: "oj-home", chapter: "demo", type: "feature-cover", label: "OJ 评测 · 首页",
      name: "算法导师与 OJ", title: "从一次真实提交，\n走到一次有依据的修正",
      subtitle: "在评测发现问题，向导师追问卡点，再回到代码修正、复盘和实验室。",
      demo: "oj", poster: window.eduZyh.oj[1][3], alt: "算法题提交后显示通过结果",
      demoPages: [
        ["oj", "运行与评测", "样例、提交、差异与历史"],
        ["oj-coach", "导师带学", "分层提示、问答和卡点诊断"],
        ["oj-review", "复盘与实验室", "修复重交、错题和预测挑战"],
        ["oj-records", "实机复测", "44 项分组记录"]
      ]
    },
    {
      id: "oj", chapter: "demo", type: "demo", label: "OJ 评测 · 运行与提交",
      title: "用公开样例读懂判定，再用提交验证",
      subtitle: "覆盖题单进度、运行样例、答案不符、编译错误和提交历史。",
      items: window.eduZyh.oj.slice(0, 5)
    },
    {
      id: "oj-coach", chapter: "demo", type: "demo", label: "OJ 评测 · 导师带学",
      title: "提示跟着学生当前的代码和卡点走",
      subtitle: "从第一层提示到按需参考答案，也可结合最近一次失败提交追问。",
      tech: "oj-tech", items: window.eduZyh.oj.slice(5, 9)
    },
    {
      id: "oj-review", chapter: "demo", type: "demo", label: "OJ 评测 · 复盘与实验室",
      title: "修正的过程可以回看，也可以再次推演",
      subtitle: "展示重交修复、Notebook 归档和算法实验室的预测挑战。",
      tech: "oj-tech", items: window.eduZyh.oj.slice(9)
    },
    {
      id: "oj-tech", chapter: "demo", type: "evidence", label: "OJ 评测 · 技术",
      title: "从判定回执连接源码差异和错题复盘",
      subtitle: "以「最高分」为例，公开样例通过仍可能漏掉全负数边界。",
      shots: [[window.eduZyh.oj[8][3], "导师解释零初始化为何失败"], [window.eduZyh.oj[9][3], "修复后重交并核对记录"]],
      cards: [
        ["评测隔离", "公开样例与正式提交范围不同", "程序进入独立执行环境。正式提交汇总隐藏点判定，导师基于可用的评测证据解释。"],
        ["修复链路", "把失败和下一次提交对上", "回看该次提交的源码、输出和改动。将 best 初始化为首项，再提交核验。"],
        ["学习留痕", "按回执追查复盘和错题卡", "Notebook 保存判定和修正记录。复盘要求复述最大值不变量，并用下一题检验迁移。"]
      ],
      actions: [["oj-records", "查看 44 项复测"]]
    },
    {
      id: "oj-records", chapter: "appendix", type: "records", label: "OJ 与算法实验室 · 复测记录",
      title: "评测、带学、沉淀和实验室的原始记录",
      subtitle: "44 项分组证据来自 zyh 分支的 11 月 25–26 日实录与复测。",
      records: window.eduZyh.ojRecords
    },
    {
      id: "ppt-home", chapter: "demo", type: "feature-cover", label: "PPT 生成 · 首页",
      name: "PPT 生成", title: "从教学目标出发，\n交付一份可编辑的课件",
      subtitle: "先确认教学需求和内容结构，再逐页预览和修订，最后导出 PPTX 继续备课。",
      demo: "ppt", poster: "ppt-preview.png", alt: "已生成课件的在线预览"
    },
    {
      id: "ppt", chapter: "demo", type: "demo", label: "PPT 生成 · 演示",
      title: "PPT 生成｜从教学需求到可编辑课件",
      subtitle: "示例覆盖教学需求确认、课件编辑、在线预览与导出。",
      items: [
        ["complete", "完整生成", "ppt-complete.mp4", "ppt-complete.jpg", "用主题和教学目标启动课件", "录屏从工作台发起请求，查看教学任务确认和课件大纲，最后打开可编辑的导出文件。", [["结构分段确认", "先确定受众和目标，再确认大纲与内容。"], ["交付前核验", "页齐、检查通过后才允许调用导出。"]]],
        ["edit", "编辑稿件", "", "ppt-edit.png", "生成后还可以逐页修订", "查看课件工作区。可以针对某一页继续提出修改要求，保留对内容的控制。", [["按页定位修改", "写入或重做会清除原检查结论。"]]],
        ["preview", "在线预览", "", "ppt-preview.png", "按最终画面校对", "浏览页面缩略图和当前课件页，检查内容层次、版式及教学顺序。", []],
        ["export", "导出课件", "", "ppt-export.png", "交付后可继续备课", "查看导出的课件在办公软件中的展示，教师可以继续编辑并用于备课。", []]
      ]
    },
    {
      id: "ppt-tech", chapter: "demo", type: "tech", label: "PPT 生成 · 技术",
      title: "PPT 生成｜教学意图、版面与文件分别验收",
      subtitle: "用结构化计划和可检查产物控制生成过程。",
      figure: "ppt", alt: "课件计划、版式检查和版本化产物叠层的科研概念插图",
      cards: [
        ["任务与版本", "大纲和内容分阶段确认", "Brief 保存教学目标，SlidePlan 组织顺序。确认键绑定用户、会话和版本，计划规范化后用 SHA-256 校验。"],
        ["逐页生产", "SVG 定稿后检查完整性", "PPT-Master 接收逐页片段并定稿。运行检查前确认页已齐，质量模块报告文本溢出、重叠等可定位问题。"],
        ["交付条件", "修改使既有检查失效", "工具写入后重置 checked。失败返回可重试的结构化诊断，重新检查后完成 PPTX 交付。"]
      ],
      source: "实现依据 · ppt-brief.ts · ppt-master-authoring-tools.ts · ppt-quality.ts"
    },
    {
      id: "roles", chapter: "outlook", type: "roles", label: "四类使用角色",
      title: "同一工作台，按角色使用资料与产物",
      subtitle: "按 zyh 分支的角色场景组织试点。各类入口和资料按课程权限开放。",
      cards: [
        ["学生", "用资料理解问题，留下个人记录", "从课程提问进入课堂或练习，把重要解释和错题整理成自己的笔记。"],
        ["教师", "备课、审阅，再供学生使用", "用课件生成和讲稿辅助备课，审阅后通过共享课程让学生自主学习。"],
        ["助教", "把重复提问整理成答疑材料", "围绕学生容易卡住的例题与实验问题整理 FAQ 和典型误区，用于下一轮辅导。"],
        ["事务维护人员", "维护来源、版本和适用范围", "统一接入培养方案与手册，资料更新时核对年级、专业和可读权限。"]
      ]
    },
    {
      id: "workflow-comparison", chapter: "outlook", type: "roadmap", label: "场景与工具对照",
      title: "用任务和交付物说明各自解决什么",
      subtitle: "按 zyh 分支的对照口径整理场景。第三方能力来自该分支引用的公开说明。",
      phases: [
        ["校务核对", "查适用条件和课程原表", "EduNexus 按届别、专业或办理对象找原文，交付结论、页码与办事线索。Dify 的知识检索可作为搭建文档工作流的环节。"],
        ["互动教学", "从资料制作一段可参与的课", "OpenMAIC 由主题或材料组织讲授、练习与互动教学。EduNexus 的课堂与算法实验室围绕课程内的具体页或状态展开。"],
        ["算法练习", "看失败、改代码、再验证", "EduNexus 用评测、导师和错题卡串起一次提交。学校课程空间适合编入题库与教学活动。"]
      ],
      line: "对照聚焦任务流程和结果形态。实录、评测判定与耗时仅覆盖分支记录里的样例。"
    },
    {
      id: "roadmap", chapter: "outlook", type: "roadmap", label: "试点与计划",
      title: "把演示推进为可评价的试点",
      subtitle: "先选范围明确的课程，和老师一起定义每项功能怎样算有效。",
      phases: [
        ["01 验证上课链路", "教师备课与学生使用", "选两类课件和一类算法练习，补齐共享资料与讲稿。记录翻页、首次出声、续讲、课件生成和媒体播放结果。"],
        ["02 建立运行基线", "可观测的服务和成本", "按课堂场景记录任务成功率和延迟。设置单人限额，对语音合成、渲染缓存和冷启动分开评估。"],
        ["03 形成合作课题", "企业共创与竞赛实践", "围绕多模态教学、Agentic Infra 与评测建立可复现实验。用教师反馈和学生作品完善展项。"]
      ],
      line: "需要共同确认：首批课程、教师参与方式、资料授权和每日模型预算。"
    },
    {
      id: "closing", chapter: "outlook", type: "closing", label: "讨论与回看",
      title: "让学生真正走过推理过程",
      subtitle: "借课堂互动、算法推演和可回看的笔记，把学会的过程呈现给老师和学生。",
      actions: [
        ["classroom", "回看模拟课堂"], ["algorithm-avatar", "回看算法数字人"], ["ppt", "回看课件生成"]
      ]
    }
  ]
};

// Keep the evidence appendix after the closing slide in presenter order.
const mainSlides = window.eduDeck.slides.filter(page => page.chapter !== "appendix");
const appendixSlides = window.eduDeck.slides.filter(page => page.chapter === "appendix");
window.eduDeck.slides = [...mainSlides, ...appendixSlides];
