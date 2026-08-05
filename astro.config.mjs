import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://vinhltt.github.io',
  base: '/tdk-docs',
  integrations: [
    starlight({
      title: 'TDK Docs',
      description: 'Guides and scenarios for TiHon Development Kit.',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        vi: {
          label: 'Tiếng Việt',
          lang: 'vi',
        },
      },
      sidebar: [
        {
          label: 'Overview',
          translations: { vi: 'Tổng quan' },
          slug: 'index',
        },
        {
          label: 'Core Guides',
          translations: { vi: 'Hướng dẫn cốt lõi' },
          items: [
            { label: 'Epic Start Guide', translations: { vi: 'Hướng dẫn bắt đầu epic' }, slug: 'epic-start-guide' },
            { label: 'TDK Skills Guide', translations: { vi: 'Hướng dẫn skill TDK' }, slug: 'tdk-skills-guide' },
            { label: 'Document Flow', translations: { vi: 'Luồng tài liệu' }, slug: 'document-flow' },
            { label: 'Promote Convention', translations: { vi: 'Nâng cấp quy ước' }, slug: 'promote-convention' },
          ],
        },
        {
          label: 'Setup',
          translations: { vi: 'Thiết lập' },
          items: [
            { label: 'Installation', translations: { vi: 'Cài đặt' }, slug: 'setup/installation' },
            { label: 'Claude Code Environment', translations: { vi: 'Môi trường Claude Code' }, slug: 'setup/claude-code-environment' },
            { label: 'Plugin Marketplace Setup', translations: { vi: 'Thiết lập marketplace plugin' }, slug: 'setup/plugin-marketplace-setup' },
            { label: 'Context7 MCP Setup', translations: { vi: 'Thiết lập Context7 MCP' }, slug: 'setup/ctx7-mcp-setup' },
            { label: 'GitHub MCP Setup', translations: { vi: 'Thiết lập GitHub MCP' }, slug: 'setup/github-mcp-setup' },
            { label: 'Obsidian Plugins Windows', translations: { vi: 'Obsidian plugins trên Windows' }, slug: 'setup/obsidian-plugins-windows' },
          ],
        },
        {
          label: 'Scenarios',
          translations: { vi: 'Kịch bản' },
          items: [
            { label: '01 Full Feature Development', translations: { vi: '01 Phát triển tính năng đầy đủ' }, slug: 'scenarios/01-full-feature-development' },
            { label: '02 Quick Specification', translations: { vi: '02 Đặc tả nhanh' }, slug: 'scenarios/02-quick-specification' },
            { label: '03 Quality Review Analysis', translations: { vi: '03 Phân tích chất lượng' }, slug: 'scenarios/03-quality-review-analysis' },
            { label: '07 Project Setup Constitution', translations: { vi: '07 Thiết lập dự án và hiến chương' }, slug: 'scenarios/07-project-setup-constitution' },
            { label: '08 Workspace Docs Management', translations: { vi: '08 Quản lý tài liệu workspace' }, slug: 'scenarios/08-workspace-docs-management' },
            { label: '09 Progress Tracking', translations: { vi: '09 Theo dõi tiến độ' }, slug: 'scenarios/09-progress-tracking' },
            { label: '10 Mid Development Changes', translations: { vi: '10 Thay đổi giữa quá trình phát triển' }, slug: 'scenarios/10-mid-development-changes' },
            { label: '11 Resume Existing Feature', translations: { vi: '11 Tiếp tục tính năng đang làm' }, slug: 'scenarios/11-resume-existing-feature' },
            { label: '13 Multi Sub Workspace Monorepo', translations: { vi: '13 Monorepo nhiều sub-workspace' }, slug: 'scenarios/13-multi-sub-workspace-monorepo' },
            { label: '14 Greenfield Full Start Architecture Topology', translations: { vi: '14 Bắt đầu greenfield đầy đủ' }, slug: 'scenarios/14-greenfield-full-start-architecture-topology' },
          ],
        },
      ],
    }),
  ],
});
