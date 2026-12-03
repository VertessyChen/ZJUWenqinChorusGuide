
import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',

  title: '文琴合唱团宣传工作指南',
  description: '宣传规范、制作教程与素材资源',

  // 部署到 GitHub 项目仓库时使用
  base: '/ZJUWenqinChorusGuide/',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '工作指南', link: '/workflow' },
      { text: '素材中心', link: '/resources' }
    ],

    sidebar: [
      {
        text: '宣传工作手册',
        items: [
          { text: '工作流程', link: '/workflow' },
          { text: '视觉设计规范', link: '/design' },
          { text: '版权与 AI 使用规范', link: '/copyright' }
        ]
      },
      {
        text: '素材资源',
        items: [
          { text: '素材下载中心', link: '/resources' }
        ]
      }
    ],

    search: {
      provider: 'local'
    },

    outline: {
      label: '本页目录'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    lastUpdated: {
      text: '最后更新'
    }
  },

  lastUpdated: true
})
