import { defineConfig } from 'vitepress'

const groups = [
  {
    vi: 'Bắt đầu',
    en: 'Get started',
    topics: [
      ['getting-started', 'Hướng dẫn sử dụng', 'User guide'],
    ],
  },
  {
    vi: 'Tính năng',
    en: 'Features',
    topics: [
      ['installation', 'Cài đặt game & Blood files', 'Installation & Blood files'],
      ['stretch', 'True Stretch', 'True Stretch'],
      ['potato-graphic', 'Roblox Graphic (Aka Potato Graphic)', 'Roblox Graphic (Aka Potato Graphic)'],
      ['agent-picker', 'Agent Picker & Web', 'Agent Picker & Web'],
      ['party', 'Party', 'Party'],
      ['settings', 'Thiết lập', 'Settings'],
    ],
  },
  {
    vi: 'Hỗ trợ & thông tin',
    en: 'Help & information',
    topics: [
      ['troubleshooting', 'Khắc phục lỗi & FAQ', 'Troubleshooting & FAQ'],
      ['safety', 'An toàn & dữ liệu', 'Safety & data'],
      ['about', 'Giới thiệu & hỗ trợ', 'About & support'],
    ],
  },
]

const sidebar = (english = false) =>
  groups.map((group) => ({
    text: english ? group.en : group.vi,
    items: group.topics.map(([slug, vi, en]) => ({
      text: english ? en : vi,
      link: `${english ? '/en' : ''}/guide/${slug}`,
    })),
  }))

export default defineConfig({
  title: 'HiddenDisplay 3.0',
  description: 'Hướng dẫn HiddenDisplay 3.0: cài đặt, True Stretch, Roblox Graphic (Aka Potato Graphic), Blood files, Agent Picker, Party và Thiết lập.',
  base: `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`,
  appearance: 'dark',
  cleanUrls: false,
  locales: {
    root: {
      label: 'Tiếng Việt',
      lang: 'vi',
      title: 'HiddenDisplay 3.0',
      description: 'Wiki hướng dẫn sử dụng HiddenDisplay 3.0 cho người chơi VALORANT.',
      themeConfig: {
        nav: [
          { text: 'Hướng dẫn sử dụng', link: '/guide/getting-started' },
          { text: 'Khắc phục lỗi', link: '/guide/troubleshooting' },
          { text: 'Tải app', link: 'https://github.com/chemg0d/HiddenDisplay/releases' },
        ],
        sidebar: sidebar(),
        outline: { label: 'Trong trang này', level: [2, 3] },
        docFooter: { prev: 'Trang trước', next: 'Trang tiếp' },
        sidebarMenuLabel: 'Danh mục',
        returnToTopLabel: 'Về đầu trang',
        darkModeSwitchLabel: 'Giao diện',
        langMenuLabel: 'Ngôn ngữ',
        footer: {
          message: 'Dành cho HiddenDisplay 3.0 · Không liên kết với Riot Games.',
          copyright: 'HiddenDisplay by chemg0d',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      description: 'HiddenDisplay 3.0 user guides for VALORANT players.',
      themeConfig: {
        nav: [
          { text: 'User guide', link: '/en/guide/getting-started' },
          { text: 'Troubleshooting', link: '/en/guide/troubleshooting' },
          { text: 'Download', link: 'https://github.com/chemg0d/HiddenDisplay/releases' },
        ],
        sidebar: sidebar(true),
        outline: { label: 'On this page', level: [2, 3] },
        footer: {
          message: 'For HiddenDisplay 3.0 · Not affiliated with Riot Games.',
          copyright: 'HiddenDisplay by chemg0d',
        },
      },
    },
  },
  themeConfig: {
    siteTitle: 'HiddenDisplay 3.0',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/chemg0d/HiddenDisplay' },
      { icon: 'discord', link: 'https://discord.com/invite/qyazsuHkk5' },
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Tìm kiếm', buttonAriaLabel: 'Tìm trong wiki' },
              modal: {
                noResultsText: 'Không tìm thấy kết quả cho',
                resetButtonTitle: 'Xoá tìm kiếm',
                footer: {
                  selectText: 'chọn',
                  navigateText: 'di chuyển',
                  closeText: 'đóng',
                },
              },
            },
          },
        },
      },
    },
  },
})
