<script setup>
import { computed, onMounted, ref } from 'vue'
import PostItem from '../components/PostItem.vue'
import { useBlogStore } from '../stores/blog'
import { useLoadingStore } from '../stores/ui'

const blog = useBlogStore()
const loading = useLoadingStore()

const keyword = ref('')
const error = ref('')

// 派生值：关键词变化时自动重新过滤
const filtered = computed(() => {
  const kw = keyword.value.trim()
  if (!kw) return blog.posts
  return blog.posts.filter((post) => post.title.includes(kw))
})

async function load() {
  error.value = ''
  loading.start('正在载入文章……')
  try {
    await blog.fetchPosts()
  } catch {
    error.value = '载入失败，请稍后再试'
  } finally {
    loading.stop()
  }
}

function handleLike(id) {
  blog.like(id)
}

onMounted(() => {
  if (!blog.loaded) load()
})
</script>

<template>
  <section>
    <div class="page-head">
      <div>
        <h1>文章列表</h1>
        <p class="lead">共 {{ blog.posts.length }} 篇 · 支持搜索、点赞和查看详情</p>
      </div>

      <label class="search">
        <span class="search-icon" aria-hidden="true">⌕</span>
        <input v-model="keyword" type="search" placeholder="搜索文章标题…" />
        <button v-if="keyword" class="clear" type="button" aria-label="清空搜索" @click="keyword = ''">
          ×
        </button>
      </label>
    </div>

    <div v-if="error" class="panel state state--error">
      <p class="state-title">😵 {{ error }}</p>
      <p class="state-text">接口偶尔会失败，点击下面的按钮再试一次。</p>
      <button class="btn" type="button" @click="load">重试</button>
    </div>

    <div v-else-if="loading.isLoading && !blog.posts.length" class="skeleton">
      <div v-for="n in 3" :key="n" class="skeleton-card">
        <div class="line line--title"></div>
        <div class="line line--meta"></div>
        <div class="line"></div>
        <div class="line line--short"></div>
      </div>
      <p class="loading-text">正在载入……</p>
    </div>

    <ul v-else-if="filtered.length" class="post-list">
      <li v-for="post in filtered" :key="post.id">
        <PostItem :post="post" :likes="blog.likes[post.id] || 0" @like="handleLike" />
      </li>
    </ul>

    <div v-else class="panel state">
      <p class="state-title">
        {{ keyword ? '没有找到匹配的文章' : '还没有文章' }}
      </p>
      <p class="state-text">
        {{ keyword ? `换个关键词试试，例如“Vue3”。` : '去发布第一篇吧。' }}
      </p>
      <button v-if="keyword" class="btn btn--ghost" type="button" @click="keyword = ''">
        清空搜索
      </button>
      <RouterLink v-else class="btn" to="/posts/new">去发布</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 22px;
}

h1 {
  font-size: 28px;
  line-height: 1.3;
}

.lead {
  margin-top: 4px;
  color: var(--color-muted);
  font-size: 14px;
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: min(320px, 100%);
  padding: 9px 14px;
  border: 1px solid var(--color-line);
  border-radius: 999px;
  background: #fff;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.search:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.16);
}

.search-icon {
  color: var(--color-muted);
  font-size: 17px;
}

.search input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
}

.clear {
  border: 0;
  background: transparent;
  color: var(--color-muted);
  font-size: 17px;
  line-height: 1;
}

.post-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.panel {
  padding: 42px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  text-align: center;
}

.state-title {
  font-size: 17px;
  font-weight: 600;
}

.state-text {
  margin: 6px 0 18px;
  color: var(--color-muted);
  font-size: 14px;
}

.state--error .state-title {
  color: var(--color-danger);
}

.skeleton {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.skeleton-card {
  padding: 22px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
}

.line {
  height: 12px;
  margin-bottom: 10px;
  border-radius: 6px;
  background: linear-gradient(90deg, #eef2f5 25%, #f7f9fb 50%, #eef2f5 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
}

.line--title {
  width: 42%;
  height: 18px;
}

.line--meta {
  width: 24%;
  height: 10px;
}

.line--short {
  width: 60%;
  margin-bottom: 0;
}

@keyframes shimmer {
  from {
    background-position: 200% 0;
  }
  to {
    background-position: -200% 0;
  }
}

.loading-text {
  color: var(--color-muted);
  font-size: 13px;
  text-align: center;
}
</style>
