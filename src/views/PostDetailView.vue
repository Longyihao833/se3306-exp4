<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBlogStore } from '../stores/blog'
import { useLoadingStore } from '../stores/ui'

const route = useRoute()
const blog = useBlogStore()
const loading = useLoadingStore()

const error = ref('')
const commentText = ref('')
const commentError = ref('')

const id = computed(() => route.params.id)
const post = computed(() => blog.byId[id.value])
const likes = computed(() => blog.likes[id.value] || 0)
const views = computed(() => blog.views[id.value] || 0)
const comments = computed(() => blog.comments[id.value] || [])
const paragraphs = computed(() =>
  post.value ? post.value.content.split('\n').filter((line) => line.trim()) : []
)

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

function submitComment() {
  const text = commentText.value.trim()
  if (!text) {
    commentError.value = '评论内容不能为空'
    return
  }
  blog.addComment(id.value, text)
  commentText.value = ''
  commentError.value = ''
}

onMounted(() => {
  if (!blog.loaded) load()
})

// 文章可用后累加一次浏览量
watch(
  () => post.value?.id,
  (postId) => {
    if (postId) blog.addView(postId)
  },
  { immediate: true }
)
</script>

<template>
  <section>
    <div v-if="error" class="panel state">
      <p class="state-title error-title">😵 {{ error }}</p>
      <p class="state-text">接口偶尔会失败，点击下面的按钮再试一次。</p>
      <button class="btn" type="button" @click="load">重试</button>
    </div>

    <div v-else-if="!blog.loaded" class="panel state">
      <span class="spinner" aria-hidden="true"></span>
      <p class="state-text">正在载入文章……</p>
    </div>

    <div v-else-if="!post" class="panel state">
      <p class="code">404</p>
      <p class="state-title">没有找到这篇文章</p>
      <p class="state-text">它可能已经被删除，或者地址里的 id 并不存在。</p>
      <RouterLink class="btn" to="/">返回首页</RouterLink>
    </div>

    <template v-else>
      <RouterLink class="back" to="/">← 返回列表</RouterLink>

      <article class="detail-card">
        <h1>{{ post.title }}</h1>
        <p class="meta">
          <span>{{ post.author }}</span>
          <span class="dot">·</span>
          <span>{{ post.date }}</span>
          <span class="dot">·</span>
          <span>浏览 {{ views }}</span>
        </p>

        <ul v-if="post.tags?.length" class="tags">
          <li v-for="tag in post.tags" :key="tag">#{{ tag }}</li>
        </ul>

        <div class="content">
          <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
        </div>

        <div class="actions">
          <button
            class="btn like-btn"
            :class="{ 'like-btn--active': likes > 0 }"
            type="button"
            @click="blog.like(id)"
          >
            <span aria-hidden="true">♥</span>
            <span>点赞 {{ likes }}</span>
          </button>
        </div>
      </article>

      <section class="comments">
        <h2>评论 <span class="count">{{ comments.length }}</span></h2>

        <ul v-if="comments.length" class="comment-list">
          <li v-for="comment in comments" :key="comment.id" class="comment">
            <p class="comment-text">{{ comment.text }}</p>
            <p class="comment-time">{{ comment.date }}</p>
          </li>
        </ul>
        <p v-else class="empty">还没有评论，来说两句吧。</p>

        <form class="comment-form" @submit.prevent="submitComment">
          <textarea
            v-model="commentText"
            rows="3"
            placeholder="写下你的评论…"
            @input="commentError = ''"
          ></textarea>
          <div class="form-foot">
            <span class="form-error">{{ commentError }}</span>
            <button class="btn" type="submit">发表评论</button>
          </div>
        </form>
      </section>
    </template>
  </section>
</template>

<style scoped>
.back {
  display: inline-block;
  margin-bottom: 14px;
  color: var(--color-muted);
  font-size: 14px;
  transition: color 0.2s;
}

.back:hover {
  color: var(--color-primary-dark);
}

.panel {
  padding: 48px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  text-align: center;
}

.state-title {
  font-size: 17px;
  font-weight: 600;
}

.error-title {
  color: var(--color-danger);
}

.state-text {
  margin: 8px 0 18px;
  color: var(--color-muted);
  font-size: 14px;
}

.code {
  color: rgba(66, 184, 131, 0.5);
  font-size: 56px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 2px;
}

.spinner {
  display: block;
  width: 26px;
  height: 26px;
  margin: 0 auto 12px;
  border: 3px solid #e8eef2;
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.detail-card {
  padding: 30px 32px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  box-shadow: var(--shadow);
}

h1 {
  font-size: 27px;
  line-height: 1.4;
}

.meta {
  margin-top: 8px;
  color: var(--color-muted);
  font-size: 13.5px;
}

.dot {
  margin: 0 7px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.tags li {
  padding: 2px 10px;
  border-radius: 999px;
  background: #f1f7f4;
  color: var(--color-primary-dark);
  font-size: 12px;
}

.content {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px dashed var(--color-line);
  color: #33404f;
}

.content p {
  margin-bottom: 12px;
  line-height: 1.9;
}

.actions {
  margin-top: 22px;
}

.like-btn {
  border: 1px solid rgba(228, 88, 88, 0.35);
  background: #fff;
  color: var(--color-danger);
}

.like-btn:hover {
  background: #fff5f5;
}

.like-btn--active {
  border-color: var(--color-danger);
  background: var(--color-danger);
  color: #fff;
}

.comments {
  margin-top: 24px;
  padding: 24px 26px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
}

.comments h2 {
  font-size: 17px;
}

.count {
  color: var(--color-muted);
  font-size: 14px;
  font-weight: 500;
}

.comment-list {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.comment {
  padding: 12px 14px;
  border-radius: 10px;
  background: #f7f9fb;
}

.comment-text {
  font-size: 14.5px;
  white-space: pre-wrap;
}

.comment-time {
  margin-top: 4px;
  color: #93a1b0;
  font-size: 12px;
}

.empty {
  margin-top: 12px;
  color: var(--color-muted);
  font-size: 14px;
}

.comment-form {
  margin-top: 16px;
}

.comment-form textarea {
  width: 100%;
  resize: vertical;
  padding: 12px 14px;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  outline: 0;
  background: #fbfcfd;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.comment-form textarea:focus {
  border-color: var(--color-primary);
  background: #fff;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.14);
}

.form-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
}

.form-error {
  color: var(--color-danger);
  font-size: 13px;
}

@media (max-width: 640px) {
  .detail-card {
    padding: 22px 20px;
  }

  .comments {
    padding: 20px;
  }
}
</style>
