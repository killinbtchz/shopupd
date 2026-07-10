import { createRouter, createWebHistory } from 'vue-router'

// Компоненты страниц
import Catalog from './views/catalog.vue'
import Main from './views/main.vue'
import Account from './views/account.vue'
import Login from './views/login.vue'
import Register from './views/register.vue'
import Cart from './views/cart.vue'
import Product from './views/product.vue'
import Users from './views/users.vue'

const routes = [
  {
    path: '/',
    name: 'main',
    component: Main,
  },
  {
    path: '/catalog',
    name: 'catalog',
    component: Catalog,
  },
  {
    path: '/account',
    name: 'account',
    component: Account,
    meta: { requiresAuth: true } 
  },
  {
    path: '/login',
    name: 'login',
    component: Login,
  },
  {
    path: '/register',
    name: 'register',
    component: Register,
  },
  {
    path: '/cart',
    name: 'cart',
    component: Cart,
    meta: { requiresAuth: true } 
  },
  {
    path: '/product/:id',
    name: 'product',
    component: Product,
  },
  {
    path: '/users/:id',
    name: 'users',
    component: Users
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    const token = localStorage.getItem('token')
    if (!token) {
      next({ name: 'login' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
