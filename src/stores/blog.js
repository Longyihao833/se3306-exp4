import { defineStore } from 'pinia'
import { getPosts } from '../api/posts'

export const useBlogStore = defineStore('blog', {
  state: () => ({
    // 接口返回的文章
    remotePosts: [],
    // 本站发布的文章（持久化，刷新后仍在）
    localPosts: [],
    likes: {},
    views: {},
    comments: {},
    loaded: false
  }),

  getters: {
    // 本地发布的文章排在最前面
    posts: (state) => [...state.localPosts, ...state.remotePosts],

    // 以 id 为键，方便详情页 O(1) 查找
    byId: (state) => {
      const map = {}
      for (const post of [...state.localPosts, ...state.remotePosts]) {
        map[post.id] = post
      }
      return map
    }
  },

  actions: {
    async fetchPosts() {
      this.remotePosts = await getPosts()
      this.loaded = true
    },

    like(id) {
      this.likes[id] = (this.likes[id] || 0) + 1
    },

    addView(id) {
      this.views[id] = (this.views[id] || 0) + 1
    },

    addPost({ title, content }) {
      const id = `local-${Date.now()}`
      this.localPosts.unshift({
        id,
        title,
        content: content || '作者很懒，暂时没有写正文。',
        summary: (content || '作者很懒，暂时没有写正文。').slice(0, 60),
        author: '我',
        date: new Date().toISOString().slice(0, 10),
        tags: ['新作']
      })
      return id
    },

    addComment(postId, text) {
      if (!this.comments[postId]) {
        this.comments[postId] = []
      }
      this.comments[postId].push({
        id: Date.now(),
        text,
        date: new Date().toLocaleString('zh-CN', {
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        })
      })
    }
  },

  // 只持久化用户产生的数据，接口数据每次重新拉取
  persist: {
    pick: ['localPosts', 'likes', 'views', 'comments']
  }
})
