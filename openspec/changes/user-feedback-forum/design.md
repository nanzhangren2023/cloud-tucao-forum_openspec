## 项目背景

本项目是一个 B/S 架构的用户体验吐槽论坛，目标是为用户提供一个快速、便捷的平台来分享产品使用体验。技术栈选择考虑了个人练习项目的特点：学习成本适中、生态成熟、易于部署。

**项目约束：**
- 后端：NestJS + TypeORM + SQLite（使用 sql.js）
- 前端：Angular 20+ + TinyUI + Quill
- 实时通信：Socket.io
- 部署：传统服务器（不需要 Docker/K8s）
- TinyUI 依赖：@cloud/tiny3、@cloud/tinyplus3、@cloud/tinycloud、@cloud/ti-base-shared、@cloud/ti-dynamic-form、@cloud/ti-tag-kit、@cloud/ti-themes、@cloud/tc-update

## 目标与非目标

**目标：**
- 实现完整的帖子 CRUD 功能（创建、读取、更新、删除）
- 实现评论功能，支持无限层级回复
- 实现点赞功能，支持对帖子和评论点赞
- 实现列表分页功能，每页 10 条数据
- 实现实时通信，评论和点赞实时推送到客户端
- 实现富文本编辑，支持基本格式（粗体、斜体、列表等）

**非目标：**
- 用户登录/注册功能（匿名发帖）
- 用户权限管理
- 图片/文件上传
- 搜索功能
- 管理员后台
- 移动端适配（响应式设计即可）

## 技术决策

### 1. 后端架构：NestJS + TypeORM + SQLite

**决策：** 使用 NestJS 作为后端框架，TypeORM 作为 ORM，SQLite（sql.js）作为数据库。

**理由：**
- NestJS 提供模块化架构，代码组织清晰，适合学习
- TypeORM 是 NestJS 官方推荐的 ORM，功能完善，支持多种数据库
- sql.js 是纯 JavaScript 实现的 SQLite，无需编译，兼容性好
- SQLite 是文件数据库，无需额外服务，部署简单

**替代方案考虑：**
- Prisma：配置简单，但存在兼容性问题
- MongoDB：不需要复杂查询，SQL 更适合

### 2. 前端架构：Angular 20+ + TinyUI + Quill

**决策：** 使用 Angular 20+ 作为前端框架，TinyUI 作为 UI 组件库，Quill 作为富文本编辑器。

**理由：**
- Angular 20+ 是最新 LTS 版本，性能更好
- TinyUI 是华为云企业级组件库，优先使用 tinycloud，其次 tinyplus3，最后 tiny3
- Quill 是成熟的富文本编辑器，Angular 生态支持好

**替代方案考虑：**
- Vue + TinyUI：也可以，但 Angular 更适合学习企业级开发
- 原生 WebSocket：Socket.io 更简单，兼容性好

### 3. 实时通信：Socket.io

**决策：** 使用 Socket.io 实现实时通信。

**理由：**
- NestJS 有官方 `@nestjs/platform-socket.io` 支持
- 自动处理重连、心跳
- 支持房间/命名空间，易于扩展

**替代方案考虑：**
- WebSocket 原生：需要自己处理重连
- SSE：适合单向实时，不适合双向

### 4. API 设计风格：REST + Socket.io

**决策：** REST API 处理业务操作，Socket.io 处理实时事件。

**理由：**
- REST 是标准风格，语义清晰
- Socket.io 适合实时推送，两者互补
- 保持简单，不过度设计

### 5. 数据模型设计

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    Post     │       │   Comment   │       │    Like     │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id          │       │ id          │       │ id          │
│ title       │       │ content     │       │ targetId    │
│ content     │◀─────▶│ postId      │       │ targetType  │
│ authorName  │ 1:N   │ authorName  │       │ (post/com)  │
│ createdAt   │       │ createdAt   │       │ createdAt   │
│ updatedAt   │       │ parentId    │       └─────────────┘
│ likeCount   │       │ likeCount   │
└─────────────┘       └─────────────┘
```

**理由：**
- 简单直接，无需额外关联表
- 无登录场景，用户名存储为字符串
- parentId 支持无限层级回复

## 项目规范

### 文档语言规范

> **原则：除了代码外的所有文档必须使用中文**

- 设计文档：使用中文
- 需求规格：使用中文
- 任务列表：使用中文
- 提交信息：可使用英文或中文
- 代码注释：使用英文或中文均可
- 代码变量/函数名：使用英文

### 开发模式规范

> **原则：代码实现采用 TDD（测试驱动开发）模式**

- 先编写测试用例，再编写实现代码
- 测试用例应覆盖规格文件中的所有场景
- 每个任务完成后需确保所有测试通过
- 后端使用 Jest + Supertest 进行单元测试和集成测试
- 前端使用 Jest + Angular Testing Utilities 进行单元测试

## 风险与权衡

### 风险 1：SQLite 并发写入

**风险：** SQLite 对并发写入支持有限，高并发时可能锁表。

**缓解：** 个人练习项目，预期并发不高。后续可迁移到 PostgreSQL。

### 风险 2：WebSocket 连接数

**风险：** 单服务器 WebSocket 连接数有上限（约数万）。

**缓解：** 个人练习项目，连接数不会达到上限。

### 风险 3：Quill 与 Angular 集成

**风险：** 第三方组件集成可能有兼容性问题。

**缓解：** Quill 是成熟库，Angular 社区有大量集成方案。

### 权衡 1：匿名发帖

**权衡：** 匿名发帖无法追踪用户，可能产生垃圾内容。

**缓解：** 本项目是个人练习，暂不考虑风控。生产环境需考虑 IP 限流、验证码等。

### 权衡 2：无后端验证

**权衡：** 无登录意味着所有操作都可伪造。

**缓解：** 个人练习项目，重点在功能实现。生产环境需增加 IP 限流、频率限制等。

## 部署计划

1. **开发阶段**
   - 创建 backend/ 和 frontend/ 目录结构
   - 实现后端 API 和 WebSocket 服务
   - 实现前端页面和组件

2. **部署阶段**
   - 构建前端：`ng build`
   - 配置 Nginx 静态文件服务
   - 使用 PM2 部署后端服务

3. **回滚方案**
   - 保留上一个稳定版本
   - 使用 Git 回滚代码

## 待定问题

1. **前端路由设计**：是否需要路由守卫？帖子详情页如何设计 URL？
2. **分页策略**：前端分页还是后端分页？是否需要无限滚动？
3. **错误处理**：前后端错误提示如何统一？
4. **部署配置**：Nginx 如何配置 API 代理和 WebSocket 转发？