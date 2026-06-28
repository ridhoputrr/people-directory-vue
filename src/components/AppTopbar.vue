<script setup>
import { useRoute } from 'vue-router'

defineProps({
  search: { type: String, default: '' },
})
const emit = defineEmits(['update:search'])

const route = useRoute()
</script>

<template>
  <header class="topbar">
    <div class="topbar__crumb">
      <span class="topbar__crumb-eyebrow">Indeks /</span>
      <h1 class="topbar__crumb-title">{{ route.meta.crumb || 'Direktori' }}</h1>
    </div>

    <div class="topbar__search" v-if="route.name === 'directory'">
      <span class="topbar__search-icon" aria-hidden="true">⌕</span>
      <input
        :value="search"
        @input="emit('update:search', $event.target.value)"
        type="text"
        placeholder="Cari nama atau email…"
        aria-label="Cari orang"
      />
    </div>
  </header>
</template>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 22px 36px;
  border-bottom: 1px solid var(--hairline);
  background: var(--paper);
  position: sticky;
  top: 0;
  z-index: 5;
}

.topbar__crumb-eyebrow {
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--warm-gray);
  margin-bottom: 2px;
}

.topbar__crumb-title {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 600;
  margin: 0;
  color: var(--ink);
}

.topbar__search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--paper-card);
  border: 1px solid var(--hairline);
  border-radius: 10px;
  padding: 9px 14px;
  width: 280px;
  flex-shrink: 0;
}

.topbar__search-icon {
  color: var(--warm-gray);
  font-size: 15px;
}

.topbar__search input {
  border: none;
  outline: none;
  background: transparent;
  font-family: var(--font-body);
  font-size: 14px;
  width: 100%;
  color: var(--ink);
}

.topbar__search input::placeholder {
  color: var(--warm-gray);
}

@media (max-width: 640px) {
  .topbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding: 18px 20px;
  }
  .topbar__search {
    width: 100%;
  }
}
</style>
