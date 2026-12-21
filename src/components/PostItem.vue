<script setup>
defineProps({
  post: {
    type: Object,
    required: true
  },
  likes: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['like'])
</script>

<template>
  <article class="post-item">
    <div class="post-body">
      <h2 class="post-title">
        <RouterLink :to="`/posts/${post.id}`">{{ post.title }}</RouterLink>
      </h2>
      <p class="post-meta">
        <span>{{ post.author }}</span>
        <span class="dot">·</span>
        <span>{{ post.date }}</span>
      </p>
      <p class="post-summary">{{ post.summary }}</p>
      <ul class="tags" v-if="post.tags?.length">
        <li v-for="tag in post.tags" :key="tag">#{{ tag }}</li>
      </ul>
    </div>

    <button class="like" :class="{ 'like--active': likes > 0 }" @click="emit('like', post.id)">
      <span class="heart" aria-hidden="true">♥</span>
      <span>{{ likes }}</span>
    </button>
  </article>
</template>

<style scoped>
.post-item {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 20px 22px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: var(--color-card);
  box-shadow: 0 2px 8px rgba(31, 45, 61, 0.04);
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.post-item:hover {
  transform: translateY(-2px);
  border-color: rgba(66, 184, 131, 0.4);
  box-shadow: var(--shadow);
}

.post-body {
  flex: 1;
  min-width: 0;
}

.post-title {
  margin-bottom: 4px;
  font-size: 19px;
  line-height: 1.45;
}

.post-title a {
  transition: color 0.2s;
}

.post-title a:hover {
  color: var(--color-primary-dark);
}

.post-meta {
  color: var(--color-muted);
  font-size: 13px;
}

.dot {
  margin: 0 6px;
}

.post-summary {
  margin-top: 8px;
  color: #4a5a6a;
  font-size: 14.5px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.tags li {
  padding: 2px 10px;
  border-radius: 999px;
  background: #f1f7f4;
  color: var(--color-primary-dark);
  font-size: 12px;
}

.like {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 54px;
  padding: 8px 10px;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  background: #fff;
  color: var(--color-muted);
  font-size: 13px;
  font-weight: 600;
  transition: color 0.2s, border-color 0.2s, background 0.2s, transform 0.15s;
}

.like:hover {
  border-color: rgba(228, 88, 88, 0.5);
  color: var(--color-danger);
}

.like:active {
  transform: scale(0.94);
}

.like--active {
  border-color: rgba(228, 88, 88, 0.5);
  background: #fff5f5;
  color: var(--color-danger);
}

.heart {
  font-size: 16px;
  line-height: 1;
}
</style>
