import { withBase } from '../lib/assets'

export const site = {
  name: '孙健翔',
  latin: 'SUN JIANXIANG',
  role: 'AIGC 视觉设计 / AI 广告创意',
  school: '广州美术学院',
  major: '智能工程与创意设计',
  grade: '2025 级本科',
  location: '广东广州',
  email: '3227693354@qq.com',
  phoneDisplay: '+86 13544582318',
  phoneHref: 'tel:+8613544582318',
  status: '2026 作品集',
  description:
    '孙健翔，广州美术学院智能工程与创意设计专业 2025 级本科生。作品集收录 AI 广告短片、校园宣传片与活动影像，以及从概念、分镜到成片的全过程。',
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ?? '',
}

export const navItems = [
  { label: '关于', href: '#about', key: 'about' },
  { label: '作品', href: '#work', key: 'work' },
  { label: '优势', href: '#strengths', key: 'strengths' },
  { label: '联系', href: '#contact', key: 'contact' },
]

export type Stat = {
  value: string
  unit?: string
  label: string
  note: string
}

export const stats: Stat[] = [
  { value: '02', label: 'AI 广告成片', note: "1'19\" / 0'35\"" },
  { value: '3000', label: '单条最高播放', note: '校易班宣传片' },
  { value: '15', unit: '场', label: '校园活动影像统筹', note: '校易班工作站影视部' },
  { value: '10', unit: '人', label: '团队协作', note: '学生会影视部' },
]

export const about = {
  intro:
    '我是孙健翔，广州美术学院智能工程与创意设计专业 2025 级本科生。我的工作从一句 brief 开始，经过分镜、旁白与剪辑，落到能被播放的成片。',
  experience: [
    {
      index: '01',
      title: 'AI 广告短片',
      meta: "2 支成片 / 1'19\" · 0'35\"",
      body: '《推门》《震波沙场》的策划、分镜、生成与成片交付。',
    },
    {
      index: '02',
      title: '校易班工作站 · 影视部部长',
      meta: '15 场 / 10 人',
      body: '统筹校园活动影像执行与团队协作；兼任新生班主任助理，负责 120 名新生日常联络。',
    },
    {
      index: '03',
      title: '校园宣传片与活动影像',
      meta: '30 人现场 / 1 天采集',
      body: '校易班宣传片、《空间与场域》结课视频、金融反诈 AI 视频。',
    },
  ],
  note: '我相信视觉不是把信息变好看，而是把信息变得能被记住。',
}

export const tools = [
  'Nano Banana Pro',
  '即梦 / Seedance',
  'Premiere Pro',
  '剪映',
  'Figma',
]

export const marqueeItems = [
  'NINE FRAMES, ONE TAKE',
  'AI AD FILM',
  'AIGC VISUAL DESIGN',
  'NANO BANANA PRO',
  'SEEDANCE',
  'PREMIERE PRO',
  '9:16 / 1:1',
  'GUANGZHOU',
]

export type StrengthMetric = {
  value: string
  label: string
}

export type Strength = {
  key: string
  tag: string
  title: string
  body: string
  metrics: StrengthMetric[]
  note: string
}

export const strengths: Strength[] = [
  {
    key: 'film',
    tag: 'FILM / 成片',
    title: 'AI 广告成片',
    body: '《推门》《震波沙场》2 支成片，从全案策划、分镜、提示词到成片交付全程完成。',
    metrics: [
      { value: '02', label: '支成片' },
      { value: "1'19\" · 0'35\"", label: '时长' },
      { value: '03', label: '款 AI 工具' },
    ],
    note: 'Nano Banana Pro · 即梦 · Seedance',
  },
  {
    key: 'visual',
    tag: 'VISION / 视觉',
    title: '视觉设计与品牌表达',
    body: '把 4 个产品功能转译为 4 个视觉意象，3 轮迭代完成 18 格分镜与落版系统。',
    metrics: [
      { value: '04', label: '个意象' },
      { value: '03 轮', label: '迭代' },
      { value: '18 格', label: '分镜' },
    ],
    note: '9:16 / 1:1 裁切 · 米白调色 · -14 LUFS / -1 dBTP',
  },
  {
    key: 'rhythm',
    tag: 'RHYTHM / 节奏',
    title: '镜头节奏与规范控制',
    body: '《震波沙场》18 镜、平均 1.67 秒一镜，全片只留 1 个硬切点；竖版与声音规范前置。',
    metrics: [
      { value: '1.67s', label: '平均镜长' },
      { value: '01', label: '个硬切点' },
      { value: '06 段', label: '无 BGM 音效' },
    ],
    note: '5 色比例 60 / 20 / 12 / 6 / 2 · 9:16 竖版重构图',
  },
  {
    key: 'delivery',
    tag: 'DELIVERY / 交付',
    title: '效率与稳定交付',
    body: '《空间与场域》3 小时完成剪辑交付；金融反诈用 AI 分镜替代实拍，节省 4 天。',
    metrics: [
      { value: '3 h', label: '完成成片' },
      { value: '39s', label: '成片长度' },
      { value: '4 天', label: '节省时间' },
    ],
    note: '13 版分镜 → 10 张可用画面 · 30 人 / 1 天现场',
  },
  {
    key: 'reach',
    tag: 'REACH / 传播',
    title: '成片传播效果',
    body: '校易班宣传片发布后播放 3000，被校级账号转载并作为迎新物料；课程视频播放 2500。',
    metrics: [
      { value: '3000', label: '校易班播放' },
      { value: '852', label: '推文阅读' },
      { value: '97', label: '转发' },
    ],
    note: '空间与场域 2500 播放 / 62 转发 · 金融反诈 291 阅读 / 6 转发',
  },
  {
    key: 'team',
    tag: 'TEAM / 协作',
    title: '组织与工具',
    body: '校易班工作站影视部部长，带 10 人团队；兼任新生班主任助理，负责 120 名新生日常联络。',
    metrics: [
      { value: '15 场', label: '校园活动' },
      { value: '10 人', label: '团队' },
      { value: '120 人', label: '新生联络' },
    ],
    note: '剪映 · Premiere Pro · Figma',
  },
]

export type ProjectLayout = 'full' | 'split-left' | 'wide' | 'split-right' | 'inset'

export type ProjectMedia = {
  src: string
  alt: string
  label: string
}

export type Project = {
  slug: string
  index: string
  title: string
  latin: string
  category: string
  year: string
  duration: string
  roles: string[]
  summary: string
  cover: string
  coverAlt: string
  caption: string
  layout: ProjectLayout
  aspect: string
  brief: string
  approach: { title: string; body: string }[]
  specs: { label: string; value: string }[]
  outcomes: { value: string; label: string }[]
  timeline?: { durationSec: number; cuts: { at: number; label: string }[] }
  conceptFrame: boolean
  video?: string
  gallery?: ProjectMedia[]
}

export const projects: Project[] = [
  {
    slug: 'tuimen',
    index: '01',
    title: '推门',
    latin: 'PUSH THE DOOR',
    category: 'AI 产品广告短片',
    year: '2026.12',
    duration: "1'19\"",
    roles: ['全案策划', '分镜脚本', 'AI 视频制作'],
    summary: '把四个产品功能，翻成四个能被看见、被记住的动作。',
    cover: withBase('/media/work/tuimen-cover.webp'),
    coverAlt: '《推门》成片截帧：手持白色游戏手柄，光线从窗边落下',
    caption: "成片截帧 / FILM STILL · 01'00\"",
    layout: 'full',
    aspect: '16 / 9',
    brief:
      '产品功能太抽象，直接讲参数没有人会停下来。我负责从策略到成片的全流程，把四个功能翻译成「推门、入水、被托住、同频」四个意象：先让观众感到，再让观众理解。',
    approach: [
      {
        title: '先定意象，再写脚本',
        body: '3 轮迭代定稿脚本。每个功能只对应一个动词和一个画面，避免用特效堆信息。',
      },
      {
        title: '把节奏写进分镜',
        body: '18 格分镜标注景别、运镜、光位与转场，预留 8.7s / 12s / 21s 三个硬切点，剪辑时不再凭感觉找节奏。',
      },
      {
        title: '把统一留给后期',
        body: '落版字幕版式、米白调色与无音乐混音规范前置：-14 LUFS、-1 dBTP；附带 9:16 与 1:1 裁切规格。',
      },
      {
        title: '九格到成片',
        body: 'Nano Banana Pro 生成资产图与九宫格，即梦 Multi-Phase 完成镜头视频，最后统一剪辑、调色与输出。',
      },
    ],
    specs: [
      { label: '成片时长', value: "1'19\"" },
      { label: '分镜', value: '18 格' },
      { label: '硬切点', value: '8.7s / 12s / 21s' },
      { label: '旁白', value: '53 字 / 6 句' },
      { label: '混音', value: '-14 LUFS / -1 dBTP' },
      { label: '交付比例', value: '9:16 / 1:1' },
    ],
    outcomes: [
      { value: "1'19\"", label: '成片时长' },
      { value: '04', label: '功能翻译成意象' },
      { value: '18', label: '分镜数' },
      { value: '53', label: '旁白字数' },
    ],
    timeline: {
      durationSec: 79,
      cuts: [
        { at: 8.7, label: '硬切点' },
        { at: 12, label: '硬切点' },
        { at: 21, label: '硬切点' },
      ],
    },
    conceptFrame: false,
    video: withBase('/media/video/tuimen.mp4'),
    gallery: [
      {
        src: withBase('/media/work/tuimen-water.webp'),
        alt: '《推门》成片截帧：手指探入水面',
        label: 'FILM STILL / 入水',
      },
      {
        src: withBase('/media/work/groove-board.webp'),
        alt: 'GROOVE 01 手柄淘宝展示图，同一款产品的视觉规范板',
        label: 'MATERIAL / 淘宝展示图',
      },
    ],
  },
  {
    slug: 'shockwave',
    index: '02',
    title: '震波沙场',
    latin: 'SHOCKWAVE',
    category: '游戏手柄 AI 广告片',
    year: '2025.12',
    duration: "0'35\"",
    roles: ['策划', '分镜', 'AI 视频制作'],
    summary: '把看不见的震动，做成一片会发光的克莱因蓝细沙。',
    cover: withBase('/media/work/shockwave-cover.webp'),
    coverAlt: '《震波沙场》成片截帧：白色手柄悬在克莱因蓝细沙与水面之上',
    caption: "成片截帧 / FILM STILL · 00'26\"",
    layout: 'split-left',
    aspect: '16 / 9',
    brief:
      '震感是手柄最难被拍出来的卖点。我用克莱因蓝细沙显形震动，让每一次反馈都有形状。全片 35 秒，18 个镜头，平均 1.67 秒一镜，只有 15 秒处一次硬切。',
    approach: [
      {
        title: '一个材质，承担全部视觉',
        body: '细沙在震动下形成波纹，蓝成为唯一强调色；把触感转成可见的波形。',
      },
      {
        title: '把镜头压到最短',
        body: '9:16 竖版重构图，18 镜平均 1.67 秒；只用一次硬切，其余靠运动与光线衔接。',
      },
      {
        title: '色彩与声音先写规则',
        body: '5 色比例 60 / 20 / 12 / 6 / 2，调色弧线提前定；6 段无 BGM 音效，字幕放底部 1/4，每行至少停留 1.2 秒。',
      },
      {
        title: '九宫格到成片',
        body: 'Nano Banana Pro 产出九宫格与单格高清，Seedance 续成视频，再统一调色、字幕与音效。',
      },
    ],
    specs: [
      { label: '成片时长', value: "0'35\"" },
      { label: '镜头', value: '18 镜' },
      { label: '平均镜长', value: '1.67 秒' },
      { label: '硬切', value: '15s 唯一一次' },
      { label: '色彩比例', value: '60 / 20 / 12 / 6 / 2' },
      { label: '声音', value: '6 段无 BGM 音效' },
      { label: '交付比例', value: '9:16' },
    ],
    outcomes: [
      { value: "0'35\"", label: '成片时长' },
      { value: '18', label: '镜头数' },
      { value: '15s', label: '唯一硬切' },
      { value: '1.67s', label: '平均镜长' },
    ],
    timeline: {
      durationSec: 35,
      cuts: [{ at: 15, label: '唯一硬切' }],
    },
    conceptFrame: false,
    video: withBase('/media/video/shockwave.mp4'),
    gallery: [
      {
        src: withBase('/media/work/groove-poster.webp'),
        alt: 'GROOVE 01 手柄品牌主视觉海报：手感有节',
        label: 'KEY VISUAL / 品牌海报',
      },
      {
        src: withBase('/media/work/groove-board.webp'),
        alt: 'GROOVE 01 手柄淘宝展示图，同一款产品的视觉规范板',
        label: 'MATERIAL / 淘宝展示图',
      },
    ],
  },
  {
    slug: 'antifraud',
    index: '03',
    title: '金融反诈',
    latin: 'ANTI-FRAUD',
    category: '金融反诈宣传 AI 视频',
    year: '2026.07',
    duration: "1'49\"",
    roles: ['主剪辑'],
    summary: '实拍成本高、演员不可得，于是把分镜交给 AI，把判断留给人。',
    cover: withBase('/media/work/antifraud-cover.webp'),
    coverAlt: '《金融反诈》成片截帧：夜晚宿舍里，女生坐在书桌前查看手机',
    caption: "成片截帧 / FILM STILL · 00'54\"",
    layout: 'wide',
    aspect: '21 / 9',
    brief:
      '项目来自广美湾区创新学院。实拍成本高、演员不可得，我放弃实拍方案，改用 AI 分镜：Nano Banana 生成分镜图，即梦逐镜生成视频，最后在剪映完成剪辑、字幕、调色与配乐。',
    approach: [
      {
        title: '先用 AI 把分镜试出来',
        body: '13 版分镜迭代，保留 10 张可用画面；把不可拍的镜头先做出来，再决定哪些保留。',
      },
      {
        title: '把节省下来的时间用在成片',
        body: '较实拍方案节省 4 天。最终 1 分 49 秒成片，用于学院公众号传播。',
      },
      {
        title: '发布后的真实数据',
        body: '学院公众号推文阅读 291，转发 6。数字不大，但完整记录了从物料到传播的闭环。',
      },
    ],
    specs: [
      { label: '成片时长', value: "1'49\"" },
      { label: '分镜迭代', value: '13 版' },
      { label: '可用画面', value: '10 张' },
      { label: '节省时间', value: '4 天' },
      { label: '发布渠道', value: '学院公众号' },
      { label: '推文阅读', value: '291' },
      { label: '转发', value: '6' },
    ],
    outcomes: [
      { value: '13', label: '分镜迭代' },
      { value: '10', label: '可用画面' },
      { value: '4', label: '节省时间' },
      { value: '291', label: '推文阅读' },
    ],
    conceptFrame: false,
    video: withBase('/media/video/antifraud.mp4'),
    gallery: [
      {
        src: withBase('/media/work/antifraud-phone.webp'),
        alt: '《金融反诈》成片截帧：女生低头看着手机屏幕',
        label: 'FILM STILL / 失衡',
      },
      {
        src: withBase('/media/work/antifraud-loan.webp'),
        alt: '《金融反诈》成片截帧：手指触碰手机上的额度提升界面',
        label: 'FILM STILL / 诱导',
      },
    ],
  },
  {
    slug: 'e-class',
    index: '04',
    title: '校易班',
    latin: 'E-CLASS PROMO',
    category: '校易班党委学生会宣传片',
    year: '2026.09',
    duration: "2'49\"",
    roles: ['拍摄', '主剪辑'],
    summary: '30 个人、1 天拍摄、2 分 49 秒成片，一次把现场和后期都握在手里。',
    cover: withBase('/media/work/eclass-cover.webp'),
    coverAlt: '校易班宣传片成片截帧：校易班学生工作站门牌',
    caption: "成片截帧 / FILM STILL · 00'35\"",
    layout: 'split-right',
    aspect: '16 / 9',
    brief:
      '主导创意构思与分镜脚本，统筹 30 人现场执行，1 天完成素材采集；再用剪映与 Premiere Pro 完成剪辑、拼接、字幕、调色与动效包装。成片发布于校内平台，播放 3000，校级账号转载并作为迎新物料。',
    approach: [
      {
        title: '现场不是自由发挥',
        body: '提前确定分镜和现场分工，30 人按同一张拍摄表工作；一天之内完成全部素材采集。',
      },
      {
        title: '把同一套素材用两次',
        body: '主片之外，校级账号转载与迎新物料继续使用同一批画面，让一次拍摄覆盖更多场景。',
      },
      {
        title: '发布后的真实数据',
        body: '校级公众号推文阅读 852，转发 97；校内平台播放 3000。',
      },
    ],
    specs: [
      { label: '成片时长', value: "2'49\"" },
      { label: '现场', value: '30 人 / 1 天' },
      { label: '团队', value: '10 人' },
      { label: '校内播放', value: '3000' },
      { label: '推文阅读', value: '852' },
      { label: '转发', value: '97' },
      { label: '使用场景', value: '迎新物料' },
    ],
    outcomes: [
      { value: '3000', label: '校内播放' },
      { value: '852', label: '推文阅读' },
      { value: '97', label: '转发' },
      { value: '30', label: '现场统筹人数' },
    ],
    conceptFrame: false,
    video: withBase('/media/video/e-class.mp4'),
    gallery: [
      {
        src: withBase('/media/work/eclass-students.webp'),
        alt: '校易班宣传片成片截帧：两位成员在办公室整理文件',
        label: 'FILM STILL / 现场',
      },
      {
        src: withBase('/media/work/eclass-room.webp'),
        alt: '校易班宣传片成片截帧：成员围坐在桌前讨论',
        label: 'FILM STILL / 讨论',
      },
    ],
  },
  {
    slug: 'space-field',
    index: '05',
    title: '空间与场域',
    latin: 'SPACE & FIELD',
    category: '结课活动视频',
    year: '2026.06',
    duration: "0'39\"",
    roles: ['主剪辑'],
    summary: '60 段素材、3 小时、39 秒成片；先建库，再剪辑。',
    cover: withBase('/media/work/space-cover.webp'),
    coverAlt: '《空间与场域》成片截帧：俯拍校园中庭里由蓝红色箱体组成的大型装置',
    caption: "成片截帧 / FILM STILL · 00'22\"",
    layout: 'inset',
    aspect: '16 / 9',
    brief:
      '跟拍归档 60 段素材，按「场景、机位、可用度」建立可复用素材库，再在 3 小时内完成剪辑、节奏卡点、字幕配乐、调色与穿帮排查，交付 39 秒结课活动视频。',
    approach: [
      {
        title: '先整理，再开始',
        body: '60 段素材按场景、机位、可用度分类，找镜头的时间被压到最短，最终 3 小时内完成成片。',
      },
      {
        title: '39 秒也要有节奏',
        body: '剪辑卡点、字幕、配乐、调色与穿帮排查一次完成；成片用于朋友圈传播教学成果。',
      },
      {
        title: '发布后的真实数据',
        body: '朋友圈播放 2500，转发 62。',
      },
    ],
    specs: [
      { label: '成片时长', value: "0'39\"" },
      { label: '素材', value: '60 段' },
      { label: '完成时间', value: '3 小时' },
      { label: '朋友圈播放', value: '2500' },
      { label: '转发', value: '62' },
      { label: '项目类型', value: '结课活动视频' },
    ],
    outcomes: [
      { value: '60', label: '素材数' },
      { value: '3h', label: '完成成片' },
      { value: '2500', label: '朋友圈播放' },
      { value: '62', label: '转发' },
    ],
    conceptFrame: false,
    video: withBase('/media/video/space-field.mp4'),
    gallery: [
      {
        src: withBase('/media/work/space-exhibit.webp'),
        alt: '《空间与场域》成片截帧：路过结课展映现场的人群',
        label: 'FILM STILL / 现场',
      },
      {
        src: withBase('/media/work/space-map.webp'),
        alt: '《空间与场域》成片截帧：结课展映视觉地图',
        label: 'FILM STILL / 视觉系统',
      },
    ],
  },
]

export const projectBySlug = (slug?: string) => projects.find((project) => project.slug === slug)

export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}
