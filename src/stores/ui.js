import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', {
  state: () => ({
    active: 0,
    message: ''
  }),

  getters: {
    isLoading: (state) => state.active > 0
  },

  actions: {
    start(message = '正在载入……') {
      this.message = message
      this.active++
    },

    stop() {
      this.active = Math.max(0, this.active - 1)
    }
  }
})
