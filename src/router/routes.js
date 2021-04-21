
const routes = [
  {
    path: '/',
    component: () => import('layouts/AppLayout.vue'),
    children: [
      { path: '', component: () => import('pages/Index.vue') },
      { path: '/task/:id', component: () => import('pages/Task.vue') },
      { path: '/settings', component: () => import('pages/Setting.vue') },
      { path: '/tab/:id', component: () => import('pages/Page.vue') },
    ]
  },
  {
    path: '/signin',
    component: () => import('layouts/Blank.vue'),
    children: [
      { path: 'email&password', component: () => import('pages/LoginOption/SignIn.vue') },
      { path: '', component: () => import('pages/Login.vue') },
    ]
  },
]

// Always leave this as last one
if (process.env.MODE !== 'ssr') {
  routes.push({
    path: '*',
    component: () => import('pages/Error404.vue')
  })
}

export default routes
