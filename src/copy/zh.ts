import { headingPhrases } from './headings';

export const zh = {
  nav: {
    features: '功能',
    devices: '支持设备',
    ai: 'AI 助理',
    docs: '文档',
    download: '下载',
    legal: '政策',
    menu: '导航菜单',
    skip: '跳到内容',
    theme: '切换网站主题',
  },
  description:
    'VitaBridge 是开源 Android 硬件伴侣和健康数据桥梁。用蓝牙直连多品牌穿戴与体脂秤，在本机查看记录，按需接入 Health Connect 和 AI 助理。',
  lead: '用蓝牙连接手环、手表和体脂秤，在一处查看健康记录。需要时，把数据接到 Health Connect 或自己的 AI 助理。',
  headline: headingPhrases('开源硬件伴侣，', '开放健康数据桥梁'),
  android: 'Android',
  license: 'AGPLv3 开源',
  demo: {
    alt: 'VitaBridge 的今日看板、设备管理与运动记录界面演示',
    play: '播放界面演示',
    close: '关闭界面演示',
    caption: 'VitaBridge 今日看板',
    screenshot: 'VitaBridge 今日看板显示运动热量、心率、睡眠和体重',
  },
  github: '在 GitHub 上 Star',
  values: [
    {
      title: '多品牌蓝牙直连',
      body: '支持的手环、手表与体脂秤可以直接与手机同步，日常使用无需厂商 App。部分型号配对时需要授权密钥。',
    },
    {
      title: headingPhrases('把日常记录', '放在一处'),
      body: '在纸卡看板里查看步数、心率、睡眠和体重。按你的关注顺序排列卡片，也能回看训练记录。',
    },
    {
      title: headingPhrases('数据由你', '选择出口'),
      body: '用 Health Connect 交换授权数据，或通过本机 JSONL、HTTPS Webhook 和只读 MCP 使用自己的记录。',
    },
  ],
  gallery: {
    title: headingPhrases('打开 VitaBridge，', '你会看到'),
    lead: '看今天的变化、管理已连接设备，再翻回每场训练的记录。',
    labels: ['今日看板', '设备管理', '运动记录'],
    previous: '上一张截图',
    next: '下一张截图',
  },
  brand: {
    title: headingPhrases('一部手机，', '连接不同品牌'),
    body: '支持范围随设备型号、固件与协议而异，请先查询具体型号。',
    more: '查看设备兼容性',
  },
  ai: {
    title: headingPhrases('让 AI 助理查阅', '你授权的记录'),
    body: '如果启用云同步，你可以给每个助理发一把独立、可撤销的只读密钥，从支持远程 MCP 或 REST 的客户端查询睡眠、运动和体重趋势。',
    alt: '从手机开启云同步，复制配置，再把只读接入信息交给 AI 助理',
    architectureAlt:
      '穿戴设备和 Health Connect 进入本机数据层，出口包括云端 MCP、JSONL 和 Webhook',
    architectureLabel: '查看数据流向',
    setupTitle: '接入步骤',
    exampleAlt: 'AI 助理按需查询健康记录与接收体重更新的两个示例',
    steps: [
      {
        title: '邮箱验证，开启同步',
        body: '使用邮件验证码注册，开启云同步后自动同步最近 30 天的记录。',
      },
      {
        title: '复制一行配置',
        body: '在 App 的一键 AI 接入页复制包含接入地址和只读密钥的配置。',
      },
      {
        title: '粘贴给 AI 助理',
        body: '将配置交给支持远程 MCP 或 REST 的助理，即可查询已同步的记录。',
      },
    ],
    more: '了解 MCP 与 REST',
    guide: '打开接入指南',
    api: '查看 REST 字段与示例',
    source: '查看服务端源码',
    pull: '按需查询。通过 MCP 或 REST 读取已同步的记录。',
    push: '主动推送。配置 HTTPS Webhook 接收称重或晨起等事件，或用 REST 轮询事件。',
    hosting:
      '默认节点为 api.vitabridge.org。也可以部署自己的 vitabridge-server，并在应用高级设置中切换节点。',
  },
  privacy: {
    title: headingPhrases('完整记录', '留在手机'),
    body: '日常使用无需账户。云同步由你开启，使用 HTTPS 和服务端静态加密，云同步并非端到端加密。诊断报告会在你预览并确认后发送。',
    more: '阅读隐私政策',
  },
  quick: {
    title: '三步开始使用',
    steps: [
      {
        title: '安装官方 APK',
        body: '下载 APK，在 Android 上打开并确认安装。',
      },
      {
        title: '配对设备',
        body: '授权蓝牙后，打开「设备」并点击加号。需要同步外部训练时，再配置 Health Connect。',
      },
      {
        title: '按需接入 AI 助理',
        body: '在「设置 → 导出与推送」中打开一键 AI 接入，创建云账户，然后复制配置给你的助理。',
      },
    ],
  },
  faq: {
    title: '常见问题',
    more: '查看完整兼容性 FAQ',
    items: [
      {
        question: '没有 Google Play 或 Health Connect 可以使用吗？',
        answer:
          '蓝牙同步和本机看板仍可使用。Health Connect 互通，以及依赖它的定时增量 JSONL 和 Webhook 同步，需要 Health Connect 可用。',
      },
      {
        question: '配对时需要厂商 App 吗？',
        answer:
          '多数受支持设备可以直接配对。部分小米或 Amazfit 型号需要先获取配对密钥。开始配对前，建议关闭正在占用设备连接的 App。',
      },
      {
        question: '为什么清理后台后手环收不到通知？',
        answer:
          '手机系统可能停止后台服务。到「设置 → 权限与后台保活体检」检查通知权限和电池优化，并按照文档设置系统自启或最近任务锁定。',
      },
      {
        question: '必须注册账号吗？',
        answer:
          '不需要。配对、查看本机历史和本机备份都无需账号，使用公共云节点同步和接入 AI 时才需要云账户。',
      },
    ],
  },
  close: {
    title: headingPhrases('把你的设备', '连起来'),
    contribute: '参与贡献',
  },
  features: {
    title: '功能',
    lead: '用同一个应用连接设备、整理本机记录，也可以把数据交给你选的应用或服务。',
    extras: [
      {
        title: '导入训练和轨迹',
        body: '从 Health Connect 导入 Open Gym 等应用的训练。也可以导入 GPX 或 FIT，并在本机查看路线。',
      },
      {
        title: '本机备份与迁移',
        body: '将数据库、偏好和本机文件打包为 ZIP。可以导入原有 Gadgetbridge 备份。',
      },
      {
        title: '表盘与提醒',
        body: '支持的型号可安装表盘、接收天气和筛选后的通知。可用项目由设备协议决定。',
      },
    ],
  },
  devices: {
    title: '支持设备',
    lead: 'VitaBridge 沿用 Gadgetbridge 的多品牌设备驱动。连接前请查看型号和固件对应的功能。',
    wearables: '手环与手表',
    scales: '体重秤与体脂秤',
    wearablesBody:
      '华为和荣耀部分手环、小米和 Redmi、Amazfit 和 Zepp OS、Garmin、Pebble、Fossil、卡西欧等。部分加密型号需要配对密钥。',
    scalesBody:
      '小米体脂秤 1 / 2、轻牛（QN）、1byone、云麦、Beurer 与部分通用 BLE 体重秤。测量项目与后台唤醒能力因型号而异。',
    limits: '已知限制',
    limitsBody:
      '荣耀 Watch 5 / 6 与小米体脂秤 S400 暂未支持。手机需支持运行 Android 应用，HarmonyOS NEXT 和 iOS 无法使用。',
    officialList: '查询 Gadgetbridge 设备列表',
    keyGuide: '查看配对密钥说明',
  },
  download: {
    title: headingPhrases('下载 ', 'VitaBridge'),
    button: '下载 APK',
    lead: '下载 Android 安装包。首次安装时，Android 可能要求允许当前来源安装应用。',
    minAndroid: '最低系统',
    size: '安装包大小',
    date: '发布日期',
    checksum: 'SHA-256 校验值',
    pkg: '应用包名',
    primary: '从 VitaBridge 下载 APK',
    fallback: '从 GitHub 下载 APK',
    mirror: 'GitHub Releases 备用下载',
    notes: '阅读版本说明',
    beta: '公测版本',
    instructions: '安装帮助',
    thanksTitle: headingPhrases('感谢下载 ', 'VitaBridge'),
    thanksBody:
      '下载会自动开始。如果浏览器拦截了自动下载，可以点击下面的按钮。',
    thanksStar: '如果 VitaBridge 对你有用，欢迎到项目仓库点个 Star。',
    feedback: '通过 GitHub Issues 反馈',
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
