import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: { title: 'MAG-16 马格测试' }
  },
  {
    path: '/test',
    name: 'test',
    component: () => import('../views/Test.vue'),
    meta: { title: '答题中 | MAG-16' }
  },
  {
    path: '/loading',
    name: 'loading',
    component: () => import('../views/Loading.vue'),
    meta: { title: '正在分析 | MAG-16' }
  },
  {
    path: '/result',
    name: 'result',
    component: () => import('../views/Result.vue'),
    meta: { title: '我的马格 | MAG-16' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'MAG-16 马格测试'
})

export default router
