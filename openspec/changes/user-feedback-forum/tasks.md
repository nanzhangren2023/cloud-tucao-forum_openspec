## 1. 项目初始化

- [ ] 1.1 创建 backend 目录结构（NestJS 项目初始化）
- [ ] 1.2 创建 frontend 目录结构（Angular 20+ 项目初始化）
- [ ] 1.3 安装 TinyUI 依赖：@cloud/tiny3、@cloud/tinyplus3、@cloud/tinycloud、@cloud/ti-base-shared、@cloud/ti-dynamic-form、@cloud/ti-tag-kit、@cloud/ti-themes、@cloud/tc-update
- [ ] 1.4 配置 Prisma + SQLite 数据库
- [ ] 1.5 配置 Quill 富文本编辑器
- [ ] 1.6 配置 Socket.io 实时通信

## 2. 后端 - 数据模型

- [ ] 2.1 定义 Post 数据模型（Prisma Schema）
- [ ] 2.2 定义 Comment 数据模型
- [ ] 2.3 定义 Like 数据模型
- [ ] 2.4 执行数据库迁移
- [ ] 2.5 创建 Prisma Client 基础服务

## 3. 后端 - 帖子接口

- [ ] 3.1 实现 POST /api/posts（创建帖子）
- [ ] 3.2 实现 GET /api/posts（列表分页）
- [ ] 3.3 实现 GET /api/posts/:id（单个帖子）
- [ ] 3.4 实现 PATCH /api/posts/:id（更新帖子）
- [ ] 3.5 实现 DELETE /api/posts/:id（删除帖子）

## 4. 后端 - 评论接口

- [ ] 4.1 实现 POST /api/comments（创建评论）
- [ ] 4.2 实现 GET /api/posts/:postId/comments（获取帖子评论树）
- [ ] 4.3 实现 DELETE /api/comments/:id（删除评论）

## 5. 后端 - 点赞接口

- [ ] 5.1 实现 POST /api/likes（点赞帖子/评论）
- [ ] 5.2 实现 DELETE /api/likes/:id（取消点赞）
- [ ] 5.3 实现 GET /api/posts/:postId/like-status（获取帖子点赞状态）
- [ ] 5.4 实现 GET /api/comments/:commentId/like-status（获取评论点赞状态）

## 6. 后端 - WebSocket 实时通信

- [ ] 6.1 配置 Socket.io Gateway
- [ ] 6.2 实现连接/断开事件处理
- [ ] 6.3 实现加入/离开帖子房间
- [ ] 6.4 实现新评论事件广播
- [ ] 6.5 实现新点赞事件广播

## 7. 前端 - 项目基础

- [ ] 7.1 配置 HTTP 服务和 API 拦截器
- [ ] 7.2 配置 Socket.io 客户端连接
- [ ] 7.3 创建全局样式和主题
- [ ] 7.4 配置路由（首页、帖子详情、发帖页）

## 8. 前端 - 帖子模块

- [ ] 8.1 实现帖子列表组件（分页、加载更多）
- [ ] 8.2 实现帖子详情组件
- [ ] 8.3 实现发帖页面（集成 Quill 编辑器）
- [ ] 8.4 实现帖子编辑页面

## 9. 前端 - 评论模块

- [ ] 9.1 实现评论列表组件（树形结构）
- [ ] 9.2 实现评论输入组件
- [ ] 9.3 实现评论回复功能
- [ ] 9.4 实现实时评论更新

## 10. 前端 - 点赞模块

- [ ] 10.1 实现帖子点赞按钮
- [ ] 10.2 实现评论点赞按钮
- [ ] 10.3 实现实时点赞数更新

## 11. 集成与测试

- [ ] 11.1 前后端联调（API + WebSocket）
- [ ] 11.2 帖子 CRUD 功能测试
- [ ] 11.3 评论功能测试
- [ ] 11.4 点赞功能测试
- [ ] 11.5 实时通信测试

## 12. 部署准备

- [ ] 12.1 前端构建优化
- [ ] 12.2 Nginx 配置（静态文件 + API 代理）
- [ ] 12.3 PM2 后端服务配置
- [ ] 12.4 部署脚本编写