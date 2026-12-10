import { headingPhrases, type HeadingCopy } from './headings';

const title = (a: string, b: string): HeadingCopy => headingPhrases(a, b);

export const zh = {
  nav: {
    features: '功能',
    devices: '支持设备',
    ai: 'AI 助理',
    dashboard: '数据看板',
    docs: '文档',
    download: '下载',
    legal: '政策',
    menu: '导航菜单',
    skip: '跳到内容',
    theme: '切换网站主题',
  },
  description:
    'VitaBridge 是开源 Android 硬件伴侣和健康数据桥梁。用蓝牙直连多品牌穿戴与体脂秤，在本机查看记录，并按需通过 Health Connect、远程 MCP 与可编程看板使用自己的数据。',
  lead: '免厂商 App 用蓝牙直连手环、手表与体脂秤，在一处查看步数、心率、睡眠与体成分。需要时，一键接入 Health Connect、你的个人 AI 助理，或在网页看板中实时预览和通过 API 控制视图。',
  headline: title('开源硬件伴侣，', '开放健康数据桥梁'),
  previewButton: '在线预览数据看板',
  deviceCheckButton: '查询兼容设备',
  android: 'Android',
  license: 'AGPLv3 开源',
  roadmap: {
    label: '上手路线指引',
    items: [
      {
        step: '01 · 查设备',
        title: '站内检索具体型号与密钥要求',
        body: '直接在站内搜索 670 款穿戴与体脂秤型号，确认是否免密钥直连或支持体脂阻抗校准。',
        href: '/devices/',
        cta: '打开设备目录',
      },
      {
        step: '02 · 装应用',
        title: '安装 APK 并完成蓝牙与后台体检',
        body: '独立包名可与原版 Gadgetbridge 共存；内置后台保活体检，一步解决侧载通知与省电限制。',
        href: '/download/',
        cta: '前往下载与校验',
      },
      {
        step: '03 · 看数据 & 接 AI',
        title: '本机离线使用，或开启云端看板与 MCP',
        body: '默认纯本地运行；开启云热缓存后，可用只读密钥接入 AI 助理，或通过 API 远程控制网页看板。',
        href: '/dashboard/',
        cta: '体验数据看板',
      },
    ],
  },
  demo: {
    alt: 'VitaBridge 的今日看板、设备管理与运动记录界面演示',
    title: '界面演示',
    play: '播放演示',
    pause: '暂停演示',
    enlarge: '放大查看',
    close: '关闭界面演示',
  },
  github: '在 GitHub 上 Star',
  values: [
    {
      title: '多品牌蓝牙直连',
      body: '支持的手环、手表与体脂秤可直接与手机同步，日常使用无需厂商 App。加密型号在站内即可查看配对密钥提取步骤。',
    },
    {
      title: title('把日常记录', '放在一处'),
      body: '在清爽纸卡看板里查看步数、静息心率、睡眠分期与校准体脂率，按关注顺序排列卡片，也能回看每场训练的心率曲线。',
    },
    {
      title: title('数据由你', '选择出口'),
      body: '双向互通 Health Connect，或通过本机每日 JSONL、HTTPS Webhook、远程 MCP 与 API 可控看板使用自己的记录。',
    },
  ],
  gallery: {
    title: title('打开 VitaBridge，', '你会看到'),
    lead: '看今天的变化、管理已连接设备，再翻回每场训练的配速与心率区间。',
    labels: ['今日看板', '设备管理', '运动记录'],
    previous: '上一张截图',
    next: '下一张截图',
  },
  brand: {
    title: title('一部手机，', '连接不同品牌'),
    body: '站内已完整收录 125 个品牌、670 款设备型号及实验性适配状态，连接前可直接按型号检索。',
    more: '站内检索全部设备',
  },
  ai: {
    title: title('让 AI 助理查阅', '并联动你的看板'),
    body: '启用可选云同步后，可为每个 AI 助理签发独立、可随时撤销的 API 密钥：既能通过远程 MCP / REST 只读查询睡眠、运动和体脂趋势，也能按需授权助理向网页看板推送置顶洞察卡片。',
    alt: '从手机开启云同步，复制配置，再把只读接入信息交给 AI 助理',
    architectureAlt:
      '穿戴设备和 Health Connect 进入本机数据层，出口包括云端 MCP、网页看板、JSONL 和 Webhook',
    architectureLabel: '查看数据流向架构图',
    setupTitle: '三步接入个人 AI 助理',
    exampleAlt: 'AI 助理按需查询健康记录与接收体重更新的两个示例',
    steps: [
      {
        title: '邮箱验证，开启同步',
        body: '在应用内使用邮件验证码注册登录，自动上传最近 30 天结构化摘要（手机本地仍保留完整历史）。',
      },
      {
        title: '复制一句话或签发专属密钥',
        body: '在「一键 AI 接入」复制配置指令，或在网页看板为不同 Agent 签发带独立标签与权限的密钥。',
      },
      {
        title: '对话追问，或由 API 置顶简报',
        body: '支持远程 MCP 或 HTTP 的助理可随时查询趋势；开启看板写权限的密钥还可将晨起恢复建议置顶到网页看板。',
      },
    ],
    cardTitle: 'MCP、REST 与可控看板接口',
    more: '了解 MCP、REST 与可控看板',
    guide: '站内阅读完整接口文档',
    dashboardCta: '打开在线数据预览与 API 控制台',
    api: '查看服务端自描述端点 (/v1/health/guide)',
    source: '自托管部署指南',
    pull: '按需拉取（Pull · 主力）：通过远程 MCP (/mcp) 或只读 REST (/v1/health/*) 随时追问睡眠分期、体脂变化与训练负荷，免内网穿透。',
    push: '主动推送与看板联动（Push · 进阶）：支持 HTTPS Webhook 秒级推送称重/晨起事件、游标轮询 (/v1/health/events)，以及通过 /v1/dashboard/pins 由 Agent 推送看板洞察卡片。',
    hosting:
      '默认公共节点为 api.vitabridge.org，网页看板由浏览器通过 HTTPS 直接通信。你也可以用 Docker 自建 vitabridge-server 并在应用及看板中切换为自己的节点域名。',
  },
  privacy: {
    title: title('完整记录', '留在手机'),
    body: '日常蓝牙同步与本机看板无需注册账户。云端仅为 30 天滚动热缓存（补传历史保留 7 天），采用 HTTPS 传输与服务端 AES-256-GCM 静态加密（非端到端加密），上传前自动剥离真实蓝牙 MAC 与原始传感器数组。',
    more: '阅读隐私政策',
  },
  quick: {
    title: '三步开始使用',
    steps: [
      {
        title: '核对型号并安装官方 APK',
        body: '在站内「支持设备」确认型号是否需要配对密钥，随后下载官方签名 APK 安装（可与原版 Gadgetbridge 共存）。',
        href: '/devices/',
        cta: '检索支持设备',
      },
      {
        title: '蓝牙配对与后台保活体检',
        body: '关闭正在占用的厂商官方 App，在「设备」页点击加号配对，并到「设置 → 权限与后台保活体检」放行自启动与电池限制。',
        href: '/docs/pairing-key/',
        cta: '配对密钥与保活指南',
      },
      {
        title: '按需开启 Health Connect、看板或 AI 助理',
        body: '有外部训练（如 Open Gym）可开启 Health Connect 自动补全心率；需要跨端查看或接入 AI 时，开启云同步即可在网页看板预览与管理密钥。',
        href: '/dashboard/',
        cta: '打开数据看板',
      },
    ],
  },
  faq: {
    title: '常见问题',
    more: '阅读站内完整兼容性与排障指南',
    items: [
      {
        question: '没有 Google Play 或 Health Connect 的国内手机可以使用吗？',
        answer:
          '完全可以。手环/体脂秤蓝牙直连、通知转发、本机今日看板、远程 MCP / REST 云同步及即时称重/晨起事件均不依赖 Health Connect。仅与第三方运动 App 互通及依赖 HC 的定时增量 JSONL/Webhook 需要 Health Connect。',
      },
      {
        question: '配对时需要保留厂商官方 App 吗？哪些设备要配对密钥？',
        answer:
          '荣耀/华为手环、Garmin、Pebble、轻牛 QN、1byone、OKOK、云麦、有品等可直接配对；加密款小米/Redmi/华米穿戴及小米体脂秤 S400/S800 需先提取一次 32 位十六进制密钥，配对前请关闭厂商 App 以免抢占蓝牙。详见站内「配对密钥指南」。',
      },
      {
        question:
          '为什么多任务划掉卡片后手环收不到通知？体脂秤隔夜怎么免开 App 读数？',
        answer:
          '国产 ROM 上划卡片默认会强杀第三方后台。请在「设置 → 权限与后台保活体检」完成 5 项授权、启用「系统伴侣设备关联」并在最近任务给卡片加锁。Android 8+ 开启体脂秤「上秤自动唤醒」后，清晨直接上秤站稳 5–10 秒即可硬件唤醒读数。',
      },
      {
        question: '在网页看板登录账号时，健康数据会经过静态页面服务器吗？',
        answer:
          '不会。官网仅提供纯静态前端页面，浏览器会直接通过 HTTPS 与 api.vitabridge.org（或你自建的后端节点）通信；登录凭证仅保存在当前浏览器标签页会话（sessionStorage）中，关闭标签页即失效。',
      },
    ],
  },
  close: {
    title: title('把你的设备', '连起来'),
    contribute: '查看文档与自建指南',
  },
  features: {
    title: '功能全景',
    lead: '专注可靠的蓝牙硬件直连与开放健康数据流转——默认纯本地离线，出口完全由你按需开启。',
    extras: [
      {
        title: '跨 App 训练导入与心率融合',
        body: '通过 Health Connect 自动拉取 Open Gym 等力量/有氧训练，自动匹配并补全手环连续心率、心率区间（Z1–Z5）与配速分段；亦支持离线导入 GPX / FIT 路线。',
      },
      {
        title: '体脂秤围度校准与静息心率算法',
        body: '支持原始阻抗上报的体脂秤可在应用内通过腰围卷尺完成本地体脂校准与趋势平滑，避免固定公式偏差；首页提供 24 小时 ECG 风格心率波形。',
      },
      {
        title: '表盘安装与零云盘依赖备份',
        body: '兼容设备支持导入安装本地表盘（荣耀 .hnt、华为 .hwt、小米/华米 .bin/.zpk、Pebble .pbw、Fossil .wfb）；完整数据库与偏好可打包为 ZIP，支持一键导入原版 Gadgetbridge 备份。',
      },
      {
        title: '远程 MCP、网页看板与多通道出口',
        body: '内置公共热缓存节点与网页数据看板，支持签发多把带细粒度权限的 API 密钥，兼顾按天本地 JSONL（适合 Obsidian）与带 HMAC-SHA256 签名的 HTTPS Webhook。',
      },
    ],
  },
  devices: {
    title: '支持设备目录',
    lead: '直接从 VitaBridge Android 源码同步的完整硬件支持清单。无需跳转外部站点，即可按品牌、分类、配对密钥要求与阻抗校准能力检索具体型号。',
    jumpDirectory: '检索设备型号',
    jumpScales: '体脂秤能力对比',
    jumpPairingKey: '配对密钥提取指南',
    jumpOs: '手机系统要求',
    searchPlaceholder:
      '输入品牌或型号检索（例如：荣耀手环 10、S400、小米手环 9、Forerunner 265、轻牛、云麦…）',
    summaryTemplate:
      '共收录 {brands} 个品牌 · {total} 款设备（含 {exp} 款实验性适配 · {key} 款需配对密钥）',
    filterShowing: '当前匹配 {shown} 款设备（共 {brands} 个品牌）',
    expandAll: '展开全部品牌',
    collapseAll: '收起全部品牌',
    showAllBrands: '显示全部 {total} 个品牌（还有 {more} 个）',
    showTopBrands: '仅看常用 {top} 个品牌',
    resetFilters: '重置筛选',
    emptySearch:
      '未找到匹配的型号，请尝试输入英文型号、系列简称（如 Band 10 / Bip / GTR）或切换分类。',
    categories: {
      all: '全部',
      watch: '手表',
      band: '手环',
      scale: '体脂秤',
      ring_strap: '戒指与胸带',
      medical: '健康监测',
      peripheral: '耳机与外设',
    },
    quickToggles: {
      directOnly: '仅看免密钥直连',
      authKeyOnly: '需配对密钥',
      calibratedScale: '支持体脂阻抗校准',
      stableOnly: '仅看稳定适配',
    },
    badges: {
      experimental: '实验性',
      authKey: '需密钥',
      direct: '直连',
      impedance: '支持围度校准',
      modelsSuffix: '款',
    },
    osTitle: '手机系统与运行环境对照',
    osRows: [
      {
        os: 'Android 14 及以上（推荐）',
        status: '完整支持',
        tone: 'good',
        note: '系统原生内置 Health Connect，蓝牙长连、伴侣设备关联、体脂秤硬件过滤唤醒与全部数据出口均可开箱即用。',
      },
      {
        os: 'Android 8.0 – 13',
        status: '完整支持',
        tone: 'good',
        note: '支持后台硬件过滤 BLE 唤醒与伴侣设备关联；Android 8–11 扫描需开系统定位，Android 13+ 侧载需先开启「允许受限设置」，Android 9–13 需单独安装 Health Connect。',
      },
      {
        os: 'Android 7.0 – 7.1（API 24–25）',
        status: '基础支持',
        tone: 'info',
        note: '最低运行版本；手环同步与本机看板可用，缺少 Android 8+ 引入的硬件过滤后台体脂秤唤醒与伴侣设备关联。',
      },
      {
        os: 'HarmonyOS 2 / 3 / 4.x',
        status: '部分支持',
        tone: 'warn',
        note: '蓝牙直连、本机查看、远程 MCP / REST 云同步及即时称重/晨起事件可用；国行系统无原生 Health Connect，依赖 HC 的定时增量 JSONL/Webhook 无法触发。',
      },
      {
        os: 'HarmonyOS 5 / NEXT 及 iOS',
        status: '不支持',
        tone: 'muted',
        note: '仅提供原生 Android 安装包；HarmonyOS NEXT 移除了 AOSP 兼容层，iOS 无原生客户端。',
      },
    ],
    scaleTitle: '智能体重秤与体脂秤能力详表',
    scaleLead:
      '支持原始阻抗上报的型号均可在 VitaBridge 内配合腰围卷尺完成本地体脂率校准与平滑。隔夜免开 App 自动读数需 Android 8.0+，上秤后请平稳站立 5–10 秒等待低功耗扫描窗口捕获读数。',
    scaleHeaders: ['型号系列', '采集指标', '配对方式', '后台唤醒与省电控制'],
    scaleRows: [
      {
        model: '小米体脂秤 1 / 2（Mi Body Composition Scale）',
        metrics: '体重 + 阻抗体脂 + 本地围度校准',
        pairing: '免密钥直连',
        wake: '支持全天自动唤醒、按时段监听及称重后 N 秒自动休眠',
      },
      {
        model: '小米体重秤 1 / 2（Mi Smart Scale）',
        metrics: '仅体重',
        pairing: '免密钥直连',
        wake: '支持全天自动唤醒、按时段监听及自动休眠',
      },
      {
        model: '小米体脂秤 S400 / S400 Pro（实验性）',
        metrics: '体重 + 双频阻抗体脂 + 本地围度校准',
        pairing: '需 32 位米家 Bindkey（被动广播解密）',
        wake: '被动接收 MiBeacon v5 加密广播，零建连耗电',
      },
      {
        model: '小米体脂秤 S800 / 体重秤 S200（实验性）',
        metrics: '当前仅解析体重',
        pairing: '需 32 位米家 Bindkey',
        wake: '被动接收 MiBeacon v5 广播读数',
      },
      {
        model: '轻牛 / 芯海（QN-Scale CS20）与 1byone',
        metrics: '体重 + 阻抗体脂（1byone 支持围度校准）',
        pairing: '免密钥直连',
        wake: '完整支持全天唤醒、时段监听与称重后自动休眠',
      },
      {
        model:
          'OKOK 芯海广播秤 / 云麦好轻（SE·Mini·3代）/ 有品 PICOOC Mini Lite（实验性）',
        metrics: '体重 + 阻抗体脂 + 本地围度校准',
        pairing: '免密钥直连',
        wake: '支持后台监听捕获稳定读数',
      },
      {
        model: '通用标准蓝牙秤（Generic BLE GATT 0x181D）',
        metrics: '标准 GATT 体重（视固件而定）',
        pairing: '免密钥直连',
        wake: '支持全天或手动监听，由秤自身超时关机断开',
      },
    ],
    keyTitle: '站内配对密钥（AuthKey / Bindkey）提取与配对指南',
    keyLead:
      '凡在上方目录中标有「直连」的设备（如荣耀手环 9/10、华为手环/手表、Garmin、Pebble、轻牛、1byone、云麦等）均无需密钥。仅标有「需密钥」的加密型号在首次绑定前需填写一次 32 位十六进制密钥。',
    keySteps: [
      {
        title: '1. 区分你需要哪一种密钥',
        body: '小米 / Redmi 手环与手表（如小米手环 8/9/10、Redmi Watch 系列）及部分新款 Amazfit / Zepp OS 设备使用「32 位 AuthKey」（在 VitaBridge 内填写时以 0x 开头，共 34 个字符，如 0x1a2b...）；小米体脂秤 S400 / S800 则使用米家云端下发的「32 位 Bindkey」（大小写十六进制均可，应用会自动规范化校验）。',
      },
      {
        title: '2. 提取密钥的常用离线/云端方式',
        body: '① 小米运动健康 / Mi Fitness 系穿戴与米家体脂秤：先在官方 App 正常绑定一次设备，使其同步到云端，随后在电脑端使用开源脚本（如 Huami-token 或 Xiaomi-cloud-tokens-extractor）登录对应小米/Zepp 账号即可直接列出名下设备的 Bluetooth AuthKey / MiBeacon Bindkey；② 已 Root 手机也可直接从官方 App 数据目录（/data/data/com.mi.health 或 com.xiaomi.hm.health）的数据库/日志中读取 32 位 hex key。',
      },
      {
        title: '3. 断开官方 App 后再进 VitaBridge 填密钥配对',
        body: '拿到密钥后，不要在官方 App 内点击“解绑/恢复出厂”（解绑会令服务端刷新密钥导致旧密钥失效！），而是直接强行停止或卸载官方 App（也可先关闭官方 App 的蓝牙权限）。接着打开 VitaBridge →「设备」→ 点击加号扫描到设备 → 长按或进入认证设置填入密钥，再点连接即可完成加密握手。',
      },
    ],
    keyFaqLink: '阅读详细配对排障文档',
    compatFaqLink: '查看睡眠分期与系统兼容 FAQ',
  },
  dashboard: {
    title: title('健康数据预览 ', '与 API 可控看板'),
    lead: '免登录即可在浏览器内交互体验 14 天模拟健康样本；也可直连 api.vitabridge.org（或你的自托管节点），实时查看个人趋势、签发管理密钥，并支持 AI 助理通过 REST API 推送置顶洞察与调整看板布局。',
    archBadge: '纯前端浏览器直连 · 凭证不经过第三方中间层',
    modes: {
      demo: '交互演示预览（免登录）',
      apikey: 'API 密钥直连 (vb_mcp_*)',
      account: '云账号登录与密钥管理',
    },
    conn: {
      serverLabel: '服务端节点 (HTTPS)',
      serverPlaceholder: 'https://api.vitabridge.org',
      tokenLabel: 'API 密钥 (vb_mcp_xxx)',
      tokenPlaceholder: '粘贴只读或带看板控制权限的 vb_mcp_... 密钥',
      emailLabel: '注册邮箱',
      emailPlaceholder: 'you@example.com',
      passwordLabel: '登录密码',
      passwordPlaceholder: '输入云同步账号密码',
      anonToggle: '使用自托管匿名账号（Account ID + 恢复码）登录',
      emailToggle: '返回邮箱密码登录',
      accountIdLabel: '账号 ID (vb_...)',
      recoveryLabel: '恢复码 (vbr_...)',
      rememberSession: '仅保存在当前浏览器标签会话 (sessionStorage)',
      connectBtn: '连接并加载实时看板',
      loginBtn: '登录账号控制台',
      disconnectBtn: '断开并切回演示数据',
      refreshBtn: '刷新快照',
      demoBanner:
        '当前为免登录交互演示模式，展示内置 14 天模拟健康样本（涵盖手环睡眠与心率、体脂秤及力量训练数据）。可自由切换时间窗口、试用下方 API 操控与调试台；切换到上方「API 密钥直连」或「云账号登录」即可查看你的真实数据。',
      connectedReadOnly: '已通过只读密钥连接 · 健康数据与看板配置为只读模式',
      connectedEditable:
        '已连接可写会话 · 可直接在页面或通过 API 修改看板布局、目标线与置顶卡片',
    },
    controls: {
      rangeLabel: '时间窗口',
      days7: '近 7 天',
      days14: '近 14 天',
      days30: '近 30 天',
      days90: '近 90 天',
      focusLabel: '主趋势指标',
      customizeBtn: '看板布局与目标设置',
      apiControlBtn: 'API 操控与调试台',
      keyManagerBtn: 'API 密钥与云缓存管理',
    },
    metrics: {
      steps: '每日步数',
      resting_hr: '静息心率',
      hrv: '心率变异性 (HRV)',
      sleep: '睡眠时长',
      weight: '校准体重',
      body_fat: '体脂率',
      spo2: '平均血氧',
      stress: '平均压力',
      active_kcal: '活动千卡',
    },
    kpis: {
      steps: '日均步数',
      rhr: '静息心率 / HRV',
      sleep: '平均主睡眠',
      body: '最新体重 / 体脂',
      vitals: '血氧 / 压力均值',
      workouts: '周期训练累计',
      goalPrefix: '目标',
    },
    sections: {
      pinsTitle: 'AI 助理 / API 置顶洞察卡片',
      pinsEmpty:
        '暂无置顶卡片。你可以让个人 AI 助理调用 POST /v1/dashboard/pins 推送每日恢复简报，或在下方一键模拟推送。',
      addPinDemo: '模拟 AI 推送晨起简报卡片',
      overviewTitle: '核心指标趋势与达标线',
      intradayTitle: '单日高精度日内曲线',
      sleepTitle: '睡眠结构与单夜分期时序',
      bodyTitle: '体重与围度校准体脂趋势',
      workoutsTitle: '多源运动、心率区间与高频曲线',
      devicesTitle: '已配对硬件快照',
      eventsTitle: '实时事件流',
      layoutTitle: '看板布局与目标设置',
      keysTitle: 'API 密钥签发、权限开关与云热缓存管理',
      playgroundTitle: '交互式 REST & 看板控制 API 调试台',
    },
  },
  download: {
    title: title('下载 ', 'VitaBridge'),
    button: '下载 APK',
    lead: '获取官方签名 Android 安装包（独立包名，可与原版 Gadgetbridge 并存安装）。首次从浏览器安装时，请按系统提示允许该来源安装应用。',
    minAndroid: '最低系统',
    size: '安装包大小',
    date: '发布日期',
    checksum: 'APK 文件 SHA-256 校验值',
    certFingerprint: '官方签名证书 SHA-256 指纹',
    pkg: '应用包名',
    primary: '从 VitaBridge CDN 下载 APK',
    fallback: '从 GitHub 下载 APK',
    mirror: 'GitHub Releases 备用直链',
    notes: '版本更新记录',
    beta: '公测版本',
    instructions: '站内安装与避坑指南',
    sideloadTitle: '首次侧载安装必读（30 秒避坑）',
    sideloadTips: [
      'Android 13 及以上若发现「通知使用权」开关变灰：先打开系统「设置 → 应用 → VitaBridge → 右上角菜单 (⋮) → 允许受限设置」，即可正常开启通知转发。',
      '从原版 Gadgetbridge 迁移：在原版导出 ZIP 备份后，到 VitaBridge「设置 → 备份与迁移」直接导入即可完整继承历史数据。',
      '从本地自编译 Debug 包切换官方 Release 包：因签名密钥不同无法直接覆盖安装，请先导出备份、卸载旧 Debug 包后再安装官方包。',
    ],
    thanksTitle: title('感谢下载 ', 'VitaBridge'),
    thanksBody:
      '下载已自动开始。如果浏览器拦截了自动弹出下载，请点击下方主下载按钮，随后可先逛逛设备配对指南或在线数据看板。',
    thanksStar:
      '如果 VitaBridge 对你有帮助，欢迎到代码仓库点个 Star 支持开源维护。',
    feedback: '提交设备反馈或 Issue',
  },
  legal: {
    title: '政策与许可',
    lead: '查看 VitaBridge 如何处理数据、云服务的使用条件及开源许可。',
    draft: '草稿 · 待项目维护者审核',
  },
  missing: {
    title: '页面找不到了',
    lead: '请检查网址，或返回 VitaBridge 首页。',
    home: '返回首页',
  },
};
