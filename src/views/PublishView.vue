<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBlogStore } from '../stores/blog'

const router = useRouter()
const blog = useBlogStore()

const title = ref('')
const content = ref('')
const error = ref('')

function submit() {
  if (!title.value.trim()) {
    error.value = '标题不能为空，请先写一个标题'
    return
  }
  blog.addPost({ title: title.value.trim(), content: content.value.trim() })
  router.push('/')
}
</script>

<template>
  <section>
    <div class="page-head">
      <h1>发布文章</h1>
      <p class="lead">填写标题即可发布，发布后会自动回到列表页。</p>
    </div>

    <form class="form-card" @submit.prevent="submit">
      <label class="field">
        <span class="label">标题 <em>*</em></span>
        <input
          v-model="title"
          type="text"
          placeholder="给文章起一个标题"
          maxlength="60"
          @input="error = ''"
        />
        <span class="hint">{{ title.trim().length }}/60</span>
      </label>

      <label class="field">
        <span class="label">正文</span>
        <textarea v-model="content" rows="8" placeholder="写点什么吧（可留空）"></textarea>
      </label>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="form-actions">
        <RouterLink class="btn btn--ghost" to="/">取消</RouterLink>
        <button class="btn" type="submit">发布</button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.page-head {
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

.form-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 28px 30px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  box-shadow: var(--shadow);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-size: 14px;
  font-weight: 600;
}

.label em {
  color: var(--color-danger);
  font-style: normal;
}

.field input,
.field textarea {
  width: 100%;
  padding: 11px 14px;
  border: 1px solid var(--color-line);
  border-radius: 12px;
  outline: 0;
  background: #fbfcfd;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}

.field textarea {
  resize: vertical;
  line-height: 1.8;
}

.field input:focus,
.field textarea:focus {
  border-color: var(--color-primary);
  background: #fff;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.14);
}

.hint {
  align-self: flex-end;
  color: #9aa8b6;
  font-size: 12px;
}

.error {
  padding: 9px 14px;
  border-radius: 10px;
  background: #fff5f5;
  color: var(--color-danger);
  font-size: 13.5px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

@media (max-width: 640px) {
  .form-card {
    padding: 22px 20px;
  }
}
</style>
