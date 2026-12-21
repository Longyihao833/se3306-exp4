import axios, { AxiosError } from 'axios'

// 模拟接口的失败概率，方便演示“失败 + 重试”
const FAIL_RATE = 0.25

const seedPosts = [
  {
    id: 1,
    title: '你好，博客站',
    author: '小周',
    date: '2026-12-01',
    tags: ['随笔', 'Vue3'],
    summary: '从一份 12 行的基线代码出发，记录博客站点的第一篇文章。',
    content:
      '这是博客站的第一篇文章。页面只做三件事：展示文章、显示点赞数、点击按钮让数字加一。\n\n看似简单，却已经包含了 Vue3 最核心的思路：数据驱动视图。我们只修改 ref 里的数据，页面会自动跟着更新，不需要手写 DOM 操作。'
  },
  {
    id: 2,
    title: '用 computed 做搜索过滤',
    author: '小周',
    date: '2026-12-05',
    tags: ['Vue3', '组合式 API'],
    summary: '搜索框一变，列表立刻过滤：computed 会把结果缓存起来。',
    content:
      '搜索过滤的写法非常固定：一个 ref 保存关键词，一个 computed 基于关键词返回过滤后的列表。\n\ncomputed 与普通函数的区别在于缓存：依赖没有变化时，多次读取 computed 不会再执行计算函数；普通函数每次调用都会重新执行。模板里频繁使用的派生数据，优先用 computed。'
  },
  {
    id: 3,
    title: '组件通信：props 与 emits',
    author: '阿岚',
    date: '2026-12-08',
    tags: ['组件', '通信'],
    summary: '列表项只负责展示，点赞动作交给父组件处理，数据流向更清晰。',
    content:
      '把文章卡片拆成 PostItem 组件后，父组件通过 props 把文章数据传下去，子组件通过 emits 把点赞事件抛上来。\n\n这样 PostItem 不依赖任何全局状态，既好测试，也能在首页和详情页复用。'
  },
  {
    id: 4,
    title: '路由参数与 404 页面',
    author: '阿岚',
    date: '2026-12-11',
    tags: ['Vue Router'],
    summary: '/posts/:id 打开对应文章，乱输的地址落到 404 页面。',
    content:
      '动态路由让一个组件服务多篇文章：useRoute 拿到 params.id，再在仓库里按 id 查文章。\n\n查不到文章时显示 404 提示，比空白页面友好得多；整体路径不匹配则由通配路由处理。'
  },
  {
    id: 5,
    title: 'Pinia 与本地持久化',
    author: '小周',
    date: '2026-12-14',
    tags: ['Pinia', '状态管理'],
    summary: '点赞、评论、浏览量写进 store，并用插件持久化到 localStorage。',
    content:
      '跨页面共享的数据放进 Pinia store：点赞数、浏览量、评论列表都以文章 id 为键保存。\n\n配合持久化插件，刷新页面后这些数据依然存在；而文章正文仍然由接口提供，两者职责分明。'
  },
  {
    id: 6,
    title: '加载、成功与失败三态',
    author: '阿岚',
    date: '2026-12-18',
    tags: ['Axios', '用户体验'],
    summary: '接口有 0.5 到 1 秒延迟，还可能失败，所以界面必须交代清楚。',
    content:
      '请求发出后显示加载提示，成功后渲染列表，失败时给出错误说明和“重试”按钮。\n\n三态处理看起来是细节，却决定了页面在网络不稳定时的可用性。'
  }
]

function clone(data) {
  return JSON.parse(JSON.stringify(data))
}

// 用自定义 adapter 模拟后端：0.5~1 秒延迟，并有一定概率失败
const client = axios.create({ baseURL: '/api', timeout: 8000 })

client.defaults.adapter = (config) =>
  new Promise((resolve, reject) => {
    const delay = 500 + Math.random() * 500
    setTimeout(() => {
      if (Math.random() < FAIL_RATE) {
        reject(new AxiosError('模拟接口异常', 'ERR_NETWORK', config))
        return
      }
      resolve({
        data: clone(seedPosts),
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      })
    }, delay)
  })

export function getPosts() {
  return client.get('/posts').then((res) => res.data)
}
