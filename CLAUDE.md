# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

用户体验吐槽论坛（cloud-tucao-forum），B/S 架构的匿名发帖、评论、点赞应用。后端 NestJS + TypeORM + SQLite，前端 Angular 20 + TinyUI + Socket.io。无用户认证，帖子作者名为自由输入的字符串。

## 开发命令

### 后端（backend/）

```bash
cd backend
npm install
npm run start:dev          # 开发模式启动（ts-node，端口 3000）
npm run build              # tsc 编译
npm start                  # 运行编译后代码
npm test                   # Jest 单元测试
npm run test:watch         # Jest 监听模式
npm run test:cov           # Jest 覆盖率
npm run test:perf          # 性能基准测试（perf-test/api-benchmark.ts）
```

### 前端（frontend/）

```bash
cd frontend
npm install
npm start                  # ng serve，端口 4200
npm run build              # ng build 生产构建
npm test                   # Karma 单元测试
npm run test:e2e           # Playwright E2E 测试（自动启动 dev server）
npm run test:e2e:headed    # Playwright 有头模式
npm run test:e2e:ui        # Playwright UI 模式
```

前后端为独立 npm 项目，无根级 package.json。开发时需分别启动。

## 架构

### 后端

NestJS 11 模块化架构，全局前缀 `api`，全局 `ValidationPipe`（whitelist + transform）。

**四个功能模块：**

| 模块 | 路由 | 说明 |
|------|------|------|
| PostsModule | `/api/posts` CRUD | 分页查询（默认 page=1, limit=10, DESC），findOne 含 comments/likes 关联 |
| CommentsModule | `/api/comments` + `/api/comments/post/:postId` | 支持 parentId 嵌套回复，findByPostId 构建树形结构 |
| LikesModule | `/api/likes` 多态点赞 | targetType 为 'post' 或 'comment'，唯一约束 (targetId, targetType) |
| EventsModule | WebSocket Gateway (Socket.io) | 客户端加入 `post:{id}` 房间，广播 newComment/likeUpdated 事件 |

**数据库：** sql.js（纯 JS SQLite），文件存储在 `./database/forum.db`，TypeORM synchronize: true（无迁移文件）。

**实体关系：** Post → OneToMany(Comment, Like)；Comment → 自引用 parentId（嵌套回复）→ OneToMany(Like)；Like → 多态关联 Post/Comment。

**注意：** `backend/src/prisma/` 是废弃代码，项目使用 TypeORM 而非 Prisma。

### 前端

Angular 20 standalone 组件（无 NgModule），懒加载路由。

**路由：** `/` → HomeComponent（帖子列表）；`/post/:id` → PostDetailComponent（详情+评论树+实时更新）；`/create` → CreatePostComponent；`/edit/:id` → EditPostComponent。

**关键服务：**
- `ApiService`：HttpClient 封装，API 基地址硬编码 `http://localhost:3000/api`
- `SocketService`：Socket.io 客户端，RxJS Observable 桥接 WebSocket 事件

**UI 库：** TinyUI 生态（@cloud/tiny3, tinyplus3, tinycloud 等）；ngx-quill 富文本编辑器。

### 部署

`deployment/` 目录：Nginx 反代 `/api/` → localhost:3000、`/socket.io/` WebSocket 升级；PM2 管理后端进程；deploy.sh 一键构建部署。

## 开发规范

- 后端 DTO 使用 class-validator 装饰器进行输入校验
- 后端 TypeScript 配置较宽松（strictNullChecks OFF, noImplicitAny OFF），前端为严格模式
- 前端组件生成默认 skipTests（angular.json schematics 配置）
- 生产构建预算：警告 500kB / 错误 1MB
- 设计文档要求 TDD 开发模式
- 项目文档、规格、任务列表、UI 文本均为中文，代码标识符为英文

## OpenSpec 工作流

`openspec/` 目录包含规格驱动开发流程，当前有一个已完成的变更 `user-feedback-forum`，含 proposal/design/tasks/specs。通过 `.claude/` 中的技能（opsx:propose/explore/apply/archive）管理变更流程。
