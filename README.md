# Vue3 博客（实验四）

把实验三的博客站点用 Vue3 重写一遍：组合式 API、单文件组件、Vue Router、Pinia 持久化、Axios 请求与加载/错误三态。

## 技术栈

- Vue 3（`<script setup>` 组合式 API）
- Vite
- Vue Router（动态路由、全局前置守卫）
- Pinia + pinia-plugin-persistedstate
- Axios（自定义 adapter 模拟接口）

## 运行

```bash
pnpm install
pnpm dev      # http://localhost:5173
pnpm build    # 产物输出到 dist/
```

## 六项任务与实现位置

| 任务 | 要求 | 实现 |
| --- | --- | --- |
| 一、跑起来与组件化 | 工程可运行；`PostItem` 接收 props 复用 | [App.vue](src/App.vue)、[PostItem.vue](src/components/PostItem.vue)、[HomeView.vue](src/views/HomeView.vue) |
| 二、列表与搜索 | `v-model` 收关键词、`computed` 过滤、空状态 `v-if` | [HomeView.vue](src/views/HomeView.vue) |
| 三、点赞与浏览量 | 子组件 `emit` 上抛、计数写入 store 并持久化 | [PostItem.vue](src/components/PostItem.vue)、[blog.js](src/stores/blog.js) |
| 四、详情与路由 | `/posts/:id` 取参、刷新不丢、404 | [router/index.js](src/router/index.js)、[PostDetailView.vue](src/views/PostDetailView.vue) |
| 五、发布与评论 | 空标题拦截、发布后回列表、评论持久化 | [PublishView.vue](src/views/PublishView.vue)、[PostDetailView.vue](src/views/PostDetailView.vue) |
| 六、加载与错误 | 模拟 0.5~1 秒延迟、失败可重试 | [posts.js](src/api/posts.js)、[ui.js](src/stores/ui.js)、[HomeView.vue](src/views/HomeView.vue) |

## 关键实现说明

- **数据分层**：接口返回的文章在 `remotePosts`，本站发布的文章在 `localPosts`，`posts` getter 合并后渲染；点赞、浏览量、评论以文章 id 为键存在 store 中。
- **持久化**：`persist` 只保留用户产生的数据（`localPosts` / `likes` / `views` / `comments`），文章正文每次进入页面重新请求。
- **模拟接口**：`src/api/posts.js` 使用 Axios 自定义 adapter，延迟 500~1000ms，并有 25% 概率失败，用来演示“加载中 / 成功 / 失败重试”三态。
- **三态处理**：加载时首页显示骨架屏、详情页显示转圈；失败时展示错误说明和“重试”按钮；成功后渲染列表，搜索无结果时显示空状态。

## 目录结构

```
src/
├── api/posts.js          # Axios 实例 + 模拟接口
├── components/PostItem.vue
├── router/index.js
├── stores/blog.js        # 文章、点赞、浏览量、评论
├── stores/ui.js          # 加载状态
├── styles/main.css
├── views/HomeView.vue
├── views/PostDetailView.vue
├── views/PublishView.vue
└── views/NotFoundView.vue
```

## 页面路由

- `/` 文章列表（搜索、点赞）
- `/posts/new` 发布文章
- `/posts/:id` 文章详情（点赞、浏览量、评论）
- 其他路径 → 404

## 实验报告与截图

完整的实验报告（含技术点对照、AI 使用声明、实验体会）见 [实验报告.md](实验报告.md)。

截图位于 `screenshots/`，按六个任务命名，共 17 张：

| 任务 | 截图 |
| --- | --- |
| 一、组件化 | `任务1-01-文章列表与点赞按钮.png`、`任务1-02-点赞后数字加一.png` |
| 二、搜索 | `任务2-01-搜索过滤.png`、`任务2-02-空结果提示.png` |
| 三、点赞持久化 | `任务3-01-点赞写入store.png`、`任务3-02-刷新后点赞仍在.png` |
| 四、路由 | `任务4-01-详情页-posts-1.png`、`任务4-02-刷新详情页不丢.png`、`任务4-03-404页面.png` |
| 五、发布评论 | `任务5-01-空标题不能发布.png`、`任务5-02-发布后列表出现新文章.png`、`任务5-03-评论即时显示.png`、`任务5-04-评论刷新后仍在.png` |
| 六、三态 | `任务6-01-加载中.png`、`任务6-02-成功列表.png`、`任务6-03-失败状态.png`、`任务6-04-重试恢复.png` |
