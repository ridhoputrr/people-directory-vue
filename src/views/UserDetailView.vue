<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { userApi } from '../services/api'

const route = useRoute()
const router = useRouter()

const user = ref(null)
const status = ref('loading')
const errorMessage = ref('')
const actionMessage = ref('')
const isSaving = ref(false)
const isDeleting = ref(false)

const form = ref({ first_name: '', last_name: '', email: '' })

async function load() {
  status.value = 'loading'
  try {
    const data = await userApi.getById(route.params.id)
    user.value = data.data
    form.value = {
      first_name: data.data.first_name,
      last_name: data.data.last_name,
      email: data.data.email,
    }
    status.value = 'success'
  } catch (err) {
    status.value = 'error'
    errorMessage.value = err.message || 'Orang ini tidak ditemukan.'
  }
}

onMounted(load)

async function saveChanges() {
  isSaving.value = true
  actionMessage.value = ''
  try {
    await userApi.update(route.params.id, form.value)
    user.value = { ...user.value, ...form.value }
    actionMessage.value = 'Perubahan disimpan.'
  } catch (err) {
    actionMessage.value = `Gagal menyimpan: ${err.message}`
  } finally {
    isSaving.value = false
  }
}

async function deleteUser() {
  isDeleting.value = true
  try {
    await userApi.remove(route.params.id)
    router.push('/')
  } catch (err) {
    actionMessage.value = `Gagal menghapus: ${err.message}`
    isDeleting.value = false
  }
}
</script>

<template>
  <section class="detail">
    <RouterLink to="/" class="detail__back">← Kembali ke direktori</RouterLink>

    <div v-if="status === 'loading'" class="state-message">
      <p class="state-message__title">Memuat data orang…</p>
    </div>

    <div v-else-if="status === 'error'" class="state-message state-message--error">
      <p class="state-message__title">Tidak ditemukan</p>
      <p class="state-message__body">{{ errorMessage }}</p>
    </div>

    <div v-else class="detail__layout">
      <div class="detail__profile">
        <img :src="user.avatar" :alt="`Foto ${user.first_name}`" class="detail__avatar" />
        <h2 class="detail__name">{{ user.first_name }} {{ user.last_name }}</h2>
        <span class="detail__id">REC-{{ String(user.id).padStart(3, '0') }}</span>
      </div>

      <form class="detail__form" @submit.prevent="saveChanges">
        <h3 class="detail__form-title">Ubah data</h3>

        <label class="field">
          <span>Nama depan</span>
          <input v-model="form.first_name" type="text" required />
        </label>

        <label class="field">
          <span>Nama belakang</span>
          <input v-model="form.last_name" type="text" required />
        </label>

        <label class="field">
          <span>Email</span>
          <input v-model="form.email" type="email" required />
        </label>

        <div class="detail__actions">
          <button type="submit" class="btn btn--primary" :disabled="isSaving">
            {{ isSaving ? 'Menyimpan…' : 'Simpan perubahan' }}
          </button>
          <button type="button" class="btn btn--danger" :disabled="isDeleting" @click="deleteUser">
            {{ isDeleting ? 'Menghapus…' : 'Hapus orang ini' }}
          </button>
        </div>

        <p v-if="actionMessage" class="detail__action-message">{{ actionMessage }}</p>
        <p class="detail__note">
          Catatan: reqres.in API men-simulasikan respons sukses, perubahan tidak benar-benar tersimpan di server.
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.detail__back {
  display: inline-block;
  font-size: 13.5px;
  color: var(--sage);
  text-decoration: none;
  margin-bottom: 24px;
}

.detail__back:hover {
  text-decoration: underline;
}

.detail__layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 32px;
  align-items: start;
}

.detail__profile {
  background: var(--paper-card);
  border: 1px solid var(--hairline);
  border-radius: 6px;
  padding: 28px 22px;
  text-align: center;
}

.detail__avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--terracotta-dim);
  margin-bottom: 16px;
}

.detail__name {
  font-family: var(--font-display);
  font-size: 21px;
  margin: 0 0 6px;
}

.detail__id {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--sage);
}

.detail__form {
  background: var(--paper-card);
  border: 1px solid var(--hairline);
  border-radius: 6px;
  padding: 28px 28px 24px;
}

.detail__form-title {
  font-family: var(--font-display);
  font-size: 17px;
  margin: 0 0 20px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
  font-size: 13px;
  color: var(--warm-gray);
}

.field input {
  font-family: var(--font-body);
  font-size: 14.5px;
  color: var(--ink);
  padding: 9px 12px;
  border: 1px solid var(--hairline);
  border-radius: 6px;
  outline: none;
}

.field input:focus {
  border-color: var(--terracotta);
}

.detail__actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

.btn--danger {
  background: transparent;
  border: 1px solid var(--terracotta-dim);
  color: var(--terracotta);
}

.btn--danger:hover:not(:disabled) {
  background: var(--terracotta-dim);
}

.detail__action-message {
  font-size: 13px;
  margin-top: 14px;
  color: var(--sage);
}

.detail__note {
  font-size: 12px;
  color: var(--warm-gray);
  margin-top: 18px;
  border-top: 1px solid var(--hairline);
  padding-top: 14px;
}

@media (max-width: 700px) {
  .detail__layout {
    grid-template-columns: 1fr;
  }
}
</style>
