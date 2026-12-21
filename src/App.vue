<script setup>
import { useLoadingStore } from './stores/ui'

const loading = useLoadingStore()
</script>

<template>
  <div class="app">
    <div class="progress" :class="{ 'is-active': loading.isLoading }"></div>

    <header class="site-header">
      <div class="container header-inner">
        <RouterLink class="brand" to="/">
          <span class="logo">V</span>
          <span class="brand-text">Vue3 博客</span>
        </RouterLink>
        <nav class="nav">
          <RouterLink to="/">首页</RouterLink>
          <RouterLink to="/posts/new">发布</RouterLink>
        </nav>
      </div>
    </header>

    <main class="site-main container">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="site-footer">
      <div class="container">SE3306 · 实验四 · Vue3 博客迁移</div>
    </footer>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
}

.progress {
  position: fixed;
  z-index: 20;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), #7fe0b4);
  transform: scaleX(0);
  transform-origin: left;
  opacity: 0;
  transition: opacity 0.2s;
}

.progress.is-active {
  opacity: 1;
  animation: loading 1.1s ease-in-out infinite;
}

@keyframes loading {
  0% {
    transform: scaleX(0);
  }
  60% {
    transform: scaleX(0.8);
  }
  100% {
    transform: scaleX(0.97);
  }
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid rgba(230, 234, 240, 0.8);
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(10px);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.2px;
}

.logo {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 9px;
  background: var(--color-primary);
  color: #fff;
  font-size: 15px;
}

.nav {
  display: flex;
  gap: 4px;
}

.nav a {
  padding: 7px 14px;
  border-radius: 999px;
  color: var(--color-muted);
  font-weight: 500;
  transition: color 0.2s, background 0.2s;
}

.nav a:hover {
  color: var(--color-ink);
  background: #f0f4f2;
}

.nav a.router-link-active {
  background: rgba(66, 184, 131, 0.13);
  color: var(--color-primary-dark);
}

.site-main {
  flex: 1;
  padding-top: 32px;
  padding-bottom: 56px;
}

.site-footer {
  padding: 22px 0 30px;
  color: #93a1b0;
  font-size: 13px;
  text-align: center;
}
</style>
