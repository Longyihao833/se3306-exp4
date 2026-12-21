import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PostDetailView from '../views/PostDetailView.vue'
import PublishView from '../views/PublishView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: '首页' } },
    { path: '/posts/new', name: 'publish', component: PublishView, meta: { title: '发布文章' } },
    { path: '/posts/:id', name: 'post', component: PostDetailView, meta: { title: '文章详情' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: '页面不存在' } }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

// 全局前置守卫：切换页面时同步标题
router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Vue3 博客` : 'Vue3 博客'
})

export default router
