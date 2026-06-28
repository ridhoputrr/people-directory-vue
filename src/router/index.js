import { createRouter, createWebHashHistory } from 'vue-router'
import DirectoryView from '../views/DirectoryView.vue'
import UserDetailView from '../views/UserDetailView.vue'
import NewUserView from '../views/NewUserView.vue'

const routes = [
  {
    path: '/',
    name: 'directory',
    component: DirectoryView,
    meta: { title: 'Direktori', crumb: 'Semua orang' },
  },
  {
    path: '/orang/:id',
    name: 'user-detail',
    component: UserDetailView,
    meta: { title: 'Detail', crumb: 'Detail orang' },
  },
  {
    path: '/baru',
    name: 'new-user',
    component: NewUserView,
    meta: { title: 'Tambah', crumb: 'Tambah orang' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
