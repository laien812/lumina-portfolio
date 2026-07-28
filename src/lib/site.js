// 站点全局配置 + 简历信息 —— 直接在这里修改你的个人信息
export const siteConfig = {
  name: '苏野',
  nameEn: 'SU YE',
  role: '摄影师 / 修图师',
  tagline: '用光与像素，把一件事讲清楚',
  // 首页一句话简介
  intro:
    '专注人像、风光与商业影像的拍摄与后期。擅长胶片质感、色彩管理与高精度修图，能独立完成从前期到成片的完整流程。',
  location: '上海',
  email: 'hello@lumina.blog',
  phone: '',
  avatar: 'https://picsum.photos/seed/lumina-avatar/480/480',
  // 把你的简历 PDF 放到 blog/public/resume.pdf，按钮即可下载
  resumeFile: '/resume.pdf',
  social: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'Behance', url: 'https://behance.net' },
    { label: '邮箱', url: 'mailto:hello@lumina.blog' },
  ],
}

// 简历页内容（按需修改）
export const resume = {
  skills: [
    '商业人像',
    '风光 / 旅行',
    '胶片摄影',
    '后期修图',
    '色彩管理',
    'Lightroom / Capture One',
    'Photoshop 高级合成',
    '棚拍布光',
  ],
  experience: [
    {
      period: '2023 — 至今',
      role: '自由摄影师 / 修图师',
      org: '独立接单',
      desc: '为品牌与个人提供拍摄与后期服务，覆盖人像、产品、空间等类型；独立完成约 60+ 个项目。',
    },
    {
      period: '2021 — 2023',
      role: '资深修图师',
      org: '某商业摄影工作室',
      desc: '负责高端人像与广告片的精修与调色，建立团队色彩管理流程，交付效率提升约 40%。',
    },
    {
      period: '2019 — 2021',
      role: '摄影助理',
      org: '某时尚摄影团队',
      desc: '参与时装与杂志拍摄，负责灯光、现场流程与素材整理，积累完整商业拍摄经验。',
    },
  ],
  clients: ['品牌 A', '品牌 B', '杂志 C', '工作室 D'],
  education: [
    { period: '2015 — 2019', school: '某大学', major: '视觉传达设计 学士' },
  ],
}
