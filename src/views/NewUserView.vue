<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { userApi } from '../services/api'

const router = useRouter()

const form = ref({ first_name: '', last_name: '', email: '', job: '' })
const isSubmitting = ref(false)
const errorMessage = ref('')
const result = ref(null)

function saveToLocalStorage(person) {
  const savedPeople = JSON.parse(localStorage.getItem('newPeople')) || []
  savedPeople.unshift(person)
  localStorage.setItem('newPeople', JSON.stringify(savedPeople))
}

async function submit() {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    const data = await userApi.create(form.value)

    const newPerson = {
      id: Date.now(),
      first_name: form.value.first_name,
      last_name: form.value.last_name,
      email: form.value.email,
      job: form.value.job,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
        form.value.first_name + ' ' + form.value.last_name
      )}`,
      isLocal: true,
    }

    saveToLocalStorage(newPerson)

    result.value = {
      ...data,
      id: newPerson.id,
    }
  } catch (err) {
    errorMessage.value = err.message || 'Gagal membuat data orang baru.'
  } finally {
    isSubmitting.value = false
  }
}

function addAnother() {
  result.value = null
  form.value = { first_name: '', last_name: '', email: '', job: '' }
}
</script>

<template>
  <section class="new-user">
    <RouterLink to="/" class="new-user__back">← Kembali ke direktori</RouterLink>

    <div v-if="result" class="state-message">
      <p class="state-message__title">Orang baru dibuat ✦</p>
      <p class="state-message__body">
        {{ form.first_name }} {{ form.last_name }} berhasil disimpan di browser dengan ID
        <span class="mono">{{ result.id }}</span>.
      </p>

      <div class="new-user__result-actions">
        <button class="btn btn--ghost" @click="addAnother">Tambah lagi</button>
        <RouterLink to="/" class="btn btn--primary">Lihat direktori</RouterLink>
      </div>
    </div>

    <form v-else class="new-user__form" @submit.prevent="submit">
      <h3 class="new-user__title">Tambah orang baru</h3>
      <p class="new-user__subtitle">
        Data dikirim ke API simulasi dan disimpan ke browser menggunakan localStorage.
      </p>

      <label class="field">
        <span>Nama depan</span>
        <input v-model="form.first_name" type="text" required placeholder="Contoh: Sari" />
      </label>

      <label class="field">
        <span>Nama belakang</span>
        <input v-model="form.last_name" type="text" required placeholder="Contoh: Wulandari" />
      </label>

      <label class="field">
        <span>Email</span>
        <input v-model="form.email" type="email" required placeholder="sari@contoh.id" />
      </label>

      <label class="field">
        <span>Pekerjaan</span>
        <input v-model="form.job" type="text" placeholder="Contoh: UI Designer" />
      </label>

      <p v-if="errorMessage" class="new-user__error">{{ errorMessage }}</p>

      <button type="submit" class="btn btn--primary" :disabled="isSubmitting">
        {{ isSubmitting ? 'Mengirim…' : 'Buat data orang' }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.new-user__back {
  display: inline-block;
  font-size: 13.5px;
  color: var(--sage);
  text-decoration: none;
  margin-bottom: 24px;
}

.new-user__back:hover {
  text-decoration: underline;
}

.new-user__form {
  background: var(--paper-card);
  border: 1px solid var(--hairline);
  border-radius: 6px;
  padding: 30px 30px 26px;
  max-width: 480px;
}

.new-user__title {
  font-family: var(--font-display);
  font-size: 19px;
  margin: 0 0 6px;
}

.new-user__subtitle {
  font-size: 13px;
  color: var(--warm-gray);
  margin: 0 0 22px;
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

.new-user__error {
  color: var(--terracotta);
  font-size: 13px;
  margin-bottom: 14px;
}

.new-user__result-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 10px;
}

.mono {
  font-family: var(--font-mono);
  color: var(--sage);
}
</style>