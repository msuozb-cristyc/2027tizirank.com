# 移动端与桌面端适配审计（mobile-audit-final）

- **移动端抽屉导航**：`MobileNavigation.vue` 已集成并在 `<960px` 自动切换。
- **响应式网格**：`HeroSection.vue`、`RankingBoard.vue`、`BrandDirectoryView.vue`、`GuidesDirectoryView.vue`、`TroubleshootingDirectoryView.vue` 均在 `640px / 760px / 780px` 断点自动切换单列布局，表格具备横向滚动容器。
- **已知历史修复**：已修复 390px 下 `.tz-client-card` 横向溢出问题。
- **线上真机复测**：上线部署至 `https://2027tizirank.com/` 后建议在 360/390/768/1440px 复核一次。