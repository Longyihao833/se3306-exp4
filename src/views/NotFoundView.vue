<template>
  <section class="panel">
    <p class="code">404</p>
    <h1>页面走丢了</h1>
    <p class="text">你访问的地址不存在，检查一下链接，或者回到首页继续浏览。</p>
    <RouterLink class="btn" to="/">返回首页</RouterLink>
  </section>
</template>

<style scoped>
.panel {
  padding: 72px 24px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius);
  background: #fff;
  text-align: center;
}

.code {
  color: rgba(66, 184, 131, 0.5);
  font-size: 72px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 3px;
}

h1 {
  margin-top: 8px;
  font-size: 24px;
}

.text {
  margin: 10px 0 22px;
  color: var(--color-muted);
  font-size: 14.5px;
}
</style>
