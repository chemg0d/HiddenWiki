import { defineConfig } from 'vitepress'

const topics = [
  ['game-folder', 'Dò thư mục game', 'Game folder detection'],
  ['getting-started', 'Cài đặt & bắt đầu', 'Install & start'],
  ['accounts', 'Tài khoản & Play', 'Accounts & Play'],
  ['mods', 'Mods & máu cam', 'Mods & orange blood'],
  ['fps', 'Tối ưu FPS', 'FPS optimization'],
  ['stretch', 'True Stretch', 'True Stretch'],
  ['reduce-graphics', 'Potato / Giảm đồ hoạ', 'Potato / Reduce graphics'],
  ['agent-picker', 'Agent Picker & Tier List', 'Agent Picker & Tier List'],
  ['lineups', 'Lineup Overlay', 'Lineup Overlay'],
  ['crosshair', 'Hai loại Crosshair', 'Two crosshair tools'],
  ['discord', 'Discord & cài đặt', 'Discord & settings'],
  ['troubleshooting', 'Khắc phục lỗi & FAQ', 'Troubleshooting & FAQ'],
  ['safety', 'An toàn & dữ liệu', 'Safety & data'],
  ['about', 'Giới thiệu & hỗ trợ', 'About & support'],
]

const sidebar = (english = false) => [
  {
    text: english ? 'Get started' : 'Bắt đầu',
    items: topics.slice(0, 3).map(([slug, vi, en]) => ({
      text: english ? en : vi,
      link: `${english ? '/en' : ''}/guide/${slug}`,
    })),
  },
  {
    text: english ? 'Features' : 'Tính năng',
    items: topics.slice(3, 11).map(([slug, vi, en]) => ({
      text: english ? en : vi,
      link: `${english ? '/en' : ''}/guide/${slug}`,
    })),
  },
  {
    text: english ? 'Help & information' : 'Hỗ trợ & thông tin',
    items: topics.slice(11).map(([slug, vi, en]) => ({
      text: english ? en : vi,
      link: `${english ? '/en' : ''}/guide/${slug}`,
    })),
  },
]

export default defineConfig({
  title: 'HiddenDisplay',
  description: 'Hướng dẫn HiddenDisplay: cài đặt, tài khoản, True Stretch, FPS và overlay.',
  base: `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`,
  appearance: 'dark',
  cleanUrls: false,
  locales: {
    root: {
      label: 'Tiếng Việt',
      lang: 'vi',
      title: 'HiddenDisplay',
      description: 'Wiki hướng dẫn sử dụng HiddenDisplay cho người chơi VALORANT.',
      themeConfig: {
        nav: [
          { text: 'Hướng dẫn', link: '/guide/getting-started' },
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
          message: 'Dành cho HiddenDisplay 2.6.1 · Không liên kết với Riot Games.',
          copyright: 'HiddenDisplay by chemg0d',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      description: 'HiddenDisplay user guides for VALORANT players.',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/en/guide/getting-started' },
          { text: 'Troubleshooting', link: '/en/guide/troubleshooting' },
          { text: 'Download', link: 'https://github.com/chemg0d/HiddenDisplay/releases' },
        ],
        sidebar: sidebar(true),
        outline: { label: 'On this page', level: [2, 3] },
        footer: {
          message: 'For HiddenDisplay 2.6.1 · Not affiliated with Riot Games.',
          copyright: 'HiddenDisplay by chemg0d',
        },
      },
    },
  },
  themeConfig: {
    siteTitle: 'HiddenDisplay',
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
