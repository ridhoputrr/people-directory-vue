<script setup>
import { ref, onMounted, computed, inject } from 'vue'
import { RouterLink } from 'vue-router'
import { userApi } from '../services/api'

const users = ref([])
const status = ref('loading')
const errorMessage = ref('')
const page = ref(1)
const totalPages = ref(1)

const search = inject('search', ref(''))

function getLocalPeople() {
  return JSON.parse(localStorage.getItem('newPeople')) || []
}

async function loadPage(p = 1) {
  status.value = 'loading'

  try {
    const data = await userApi.list(p)

    const localPeople = getLocalPeople()

    users.value = [
      ...localPeople,
      ...data.data,
    ]

    page.value = data.page
    totalPages.value = data.total_pages
    status.value = 'success'
  } catch (err) {
    status.value = 'error'
    errorMessage.value = err.message || 'Terjadi kesalahan saat memuat data.'
  }
}

onMounted(() => loadPage(1))

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()

  if (!q) return users.value

  return users.value.filter((u) =>
    `${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(q)
  )
})

function goTo(p) {
  if (p < 1 || p > totalPages.value) return
  loadPage(p)
}
</script>

<template>
  <section class="directory">
    <!-- Loading state -->
    <div v-if="status === 'loading'" class="directory__grid">
      <div v-for="n in 6" :key="n" class="card card--skeleton" aria-hidden="true">
        <div class="card__notch"></div>
        <div class="skeleton skeleton--avatar"></div>
        <div class="skeleton skeleton--line" style="width: 70%"></div>
        <div class="skeleton skeleton--line" style="width: 50%"></div>
      </div>
    </div>

    <!-- Error state -->
    <div v-else-if="status === 'error'" class="state-message state-message--error">
      <p class="state-message__title">Data tidak bisa dimuat</p>
      <p class="state-message__body">{{ errorMessage }}</p>
      <button class="btn btn--primary" @click="loadPage(page)">Coba lagi</button>
    </div>

    <!-- Empty (search has no match) -->
    <div v-else-if="filtered.length === 0" class="state-message">
      <p class="state-message__title">Tidak ada yang cocok</p>
      <p class="state-message__body">Coba kata kunci lain, atau hapus pencarian.</p>
    </div>

    <!-- Success -->
    <template v-else>
      <div class="directory__grid">
        <RouterLink
          v-for="user in filtered"
          :key="user.id"
          :to="`/orang/${user.id}`"
          class="card"
        >
          <span class="card__notch" aria-hidden="true"></span>
          <img :src="user.avatar" :alt="`Foto ${user.first_name} ${user.last_name}`" class="card__avatar" />
          <h3 class="card__name">{{ user.first_name }} {{ user.last_name }}</h3>
          <p class="card__email">{{ user.email }}</p>
          <span class="card__id">REC-{{ String(user.id).padStart(3, '0') }}</span>
        </RouterLink>
      </div>

      <nav class="pagination" aria-label="Navigasi halaman">
        <button class="btn btn--ghost" :disabled="page <= 1" @click="goTo(page - 1)">← Sebelumnya</button>
        <span class="pagination__status">Halaman {{ page }} dari {{ totalPages }}</span>
        <button class="btn btn--ghost" :disabled="page >= totalPages" @click="goTo(page + 1)">Selanjutnya →</button>
      </nav>
    </template>
  </section>
</template>

<style scoped>
.directory__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 18px;
}

.card {
  position: relative;
  background: var(--paper-card);
  border: 1px solid var(--hairline);
  border-radius: 4px;
  padding: 22px 20px 20px;
  text-decoration: none;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.card:hover {
  border-color: var(--terracotta);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px -10px rgba(28, 27, 25, 0.25);
}

/* Signature: notch terpotong di pojok kanan atas, seperti kartu katalog perpustakaan */
.card__notch {
  position: absolute;
  top: 0;
  right: 0;
  width: 18px;
  height: 18px;
  background: var(--paper);
  clip-path: polygon(0 0, 100% 0, 100% 100%);
  border-bottom: 1px solid var(--hairline);
  border-left: 1px solid var(--hairline);
}

.card__avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 14px;
  border: 2px solid var(--paper-dim);
}

.card__name {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 4px;
}

.card__email {
  font-size: 13px;
  color: var(--warm-gray);
  margin: 0 0 14px;
  word-break: break-all;
}

.card__id {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sage);
  letter-spacing: 0.04em;
  margin-top: auto;
}

/* Skeleton loading */
.card--skeleton {
  pointer-events: none;
}

.skeleton {
  background: linear-gradient(90deg, var(--paper-dim) 25%, #f1ede4 50%, var(--paper-dim) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  border-radius: 4px;
}

.skeleton--avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  margin-bottom: 14px;
}

.skeleton--line {
  height: 12px;
  margin-bottom: 8px;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* State messages */
.state-message {
  border: 1px dashed var(--hairline);
  border-radius: 6px;
  padding: 48px 32px;
  text-align: center;
  max-width: 420px;
  margin: 40px auto;
}

.state-message--error {
  border-color: var(--terracotta-dim);
}

.state-message__title {
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 600;
  margin: 0 0 8px;
}

.state-message__body {
  color: var(--warm-gray);
  font-size: 14px;
  margin: 0 0 18px;
}

/* Pagination */
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 32px;
}

.pagination__status {
  font-family: var(--font-mono);
  font-size: 12.5px;
  color: var(--warm-gray);
}

.btn {
  font-family: var(--font-body);
  font-size: 13.5px;
  font-weight: 500;
  border-radius: 7px;
  padding: 9px 16px;
  cursor: pointer;
  transition: opacity 0.15s ease, background 0.15s ease;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn--ghost {
  background: transparent;
  border: 1px solid var(--hairline);
  color: var(--ink);
}

.btn--ghost:hover:not(:disabled) {
  background: var(--paper-dim);
}

.btn--primary {
  background: var(--terracotta);
  border: none;
  color: var(--paper);
}

.btn--primary:hover {
  background: #b5532f;
}
</style>
