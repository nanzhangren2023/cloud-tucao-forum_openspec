## Why

需要一个用户可以自由吐槽产品体验的社区平台。当前市场上缺少一个轻量、专注的体验反馈论坛，用户可以快速发帖表达不满或建议，其他用户可以点赞支持、评论讨论，形成有价值的反馈闭环。

## What Changes

- **新增论坛前端**：基于 Angular + TinyUI 组件库，实现响应式界面
- **新增论坛后端**：基于 NestJS + Prisma + SQLite，提供 REST API 和 WebSocket 实时通信
- **新增帖子功能**：支持富文本发帖、编辑、删除、列表分页浏览
- **新增评论功能**：支持实时评论、无限层级回复
- **新增点赞功能**：支持对帖子和评论点赞，实时更新点赞数
- **新增实时通信**：基于 Socket.io 实现评论和点赞的实时推送

## Capabilities

### New Capabilities

- `post-management`: 帖子管理，包括发帖、编辑、删除、列表分页
- `comment-management`: 评论管理，包括发表评论、回复、列表查询
- `like-management`: 点赞管理，支持对帖子和评论点赞/取消点赞
- `real-time-communication`: 实时通信，通过 WebSocket 推送评论和点赞事件
- `rich-text-editor`: 富文本编辑，使用 Quill 编辑器支持格式文本

## Impact

- 新增 `frontend/` 目录：Angular + TinyUI 前端应用
- 新增 `backend/` 目录：NestJS + Prisma 后端服务
- 新增 `database/` 目录：SQLite 数据库文件存储
- 无影响现有系统（全新项目）