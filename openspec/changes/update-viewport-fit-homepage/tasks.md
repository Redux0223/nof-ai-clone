## 1. Implementation
- [ ] 1.1 将 `app/page.tsx` 的根容器改为 `h-screen overflow-hidden`（桌面端），Header/Ticker 占用固定高度，余下为主内容区。
- [ ] 1.2 在主内容区内使用网格：左侧主曲线图（优先增加横向占比，保持现有高度自适应），右侧交易流（固定高度、内部滚动）。
- [ ] 1.3 模型卡片区域保持默认密度与样式，作为内部滚动容器或分页，限制整体高度。
- [ ] 1.5 保持移动端断点行为不变（页面级滚动）。
- [ ] 1.6 跨 md/lg/xl 断点手动验证视感与滚动行为。
- [ ] 1.7 运行 `openspec validate update-viewport-fit-homepage --strict` 并修正问题。
