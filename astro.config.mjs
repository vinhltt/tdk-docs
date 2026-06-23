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
            { label: 'Command Reference', translations: { vi: 'Tham chiếu lệnh' }, slug: 'command-reference' },
            { label: 'Document Flow', translations: { vi: 'Luồng tài liệu' }, slug: 'document-flow' },
            { label: 'Evolution Comparison', translations: { vi: 'So sánh tiến hóa' }, slug: 'evolution-comparison' },
            { label: 'Promote Convention', translations: { vi: 'Nâng cấp quy ước' }, slug: 'promote-convention' },
            { label: 'UT Backfill Usage', translations: { vi: 'Sử dụng bù unit test' }, slug: 'tdk-ut-backfill-skills-usage' },
            { label: 'UT Rule Migration', translations: { vi: 'Di chuyển quy tắc unit test' }, slug: 'migration-ut-rule-to-skill' },
          ],
        },
        {
          label: 'Scenarios',
          translations: { vi: 'Kịch bản' },
          items: [
            { label: '01 Full Feature Development', translations: { vi: '01 Phát triển tính năng đầy đủ' }, slug: 'scenarios/01-full-feature-development' },
            { label: '02 Quick Specification', translations: { vi: '02 Đặc tả nhanh' }, slug: 'scenarios/02-quick-specification' },
            { label: '03 Quality Review Analysis', translations: { vi: '03 Phân tích chất lượng' }, slug: 'scenarios/03-quality-review-analysis' },
            { label: '04 Unit Testing Full Pipeline', translations: { vi: '04 Quy trình unit test đầy đủ' }, slug: 'scenarios/04-unit-testing-full-pipeline' },
            { label: '05 Unit Testing Automated', translations: { vi: '05 Unit test tự động' }, slug: 'scenarios/05-unit-testing-automated' },
            { label: '06 Unit Testing Standalone', translations: { vi: '06 Unit test độc lập' }, slug: 'scenarios/06-unit-testing-standalone' },
            { label: '07 Project Setup Constitution', translations: { vi: '07 Thiết lập dự án và hiến chương' }, slug: 'scenarios/07-project-setup-constitution' },
            { label: '08 Workspace Docs Management', translations: { vi: '08 Quản lý tài liệu workspace' }, slug: 'scenarios/08-workspace-docs-management' },
            { label: '09 Progress Tracking', translations: { vi: '09 Theo dõi tiến độ' }, slug: 'scenarios/09-progress-tracking' },
            { label: '10 Mid Development Changes', translations: { vi: '10 Thay đổi giữa quá trình phát triển' }, slug: 'scenarios/10-mid-development-changes' },
            { label: '11 Resume Existing Feature', translations: { vi: '11 Tiếp tục tính năng đang làm' }, slug: 'scenarios/11-resume-existing-feature' },
            { label: '13 Multi Sub Workspace Monorepo', translations: { vi: '13 Monorepo nhiều sub-workspace' }, slug: 'scenarios/13-multi-sub-workspace-monorepo' },
          ],
        },
      ],
    }),
  ],
});
