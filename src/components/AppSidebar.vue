<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const isActive = (name) => route.name === name
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar__brand">
      <span class="sidebar__mark">⟡</span>
      <div class="sidebar__brand-text">
        <strong>Indeks</strong>
        <span>People Directory</span>
      </div>
    </div>

    <nav class="sidebar__nav">
      <span class="sidebar__section-label">Navigasi</span>
      <RouterLink to="/" class="sidebar__link" :class="{ 'is-active': isActive('directory') }">
        <span class="sidebar__icon" aria-hidden="true">▦</span>
        Semua orang
      </RouterLink>
      <RouterLink to="/baru" class="sidebar__link" :class="{ 'is-active': isActive('new-user') }">
        <span class="sidebar__icon" aria-hidden="true">＋</span>
        Tambah orang
      </RouterLink>
    </nav>

    <div class="sidebar__footer">
      <span class="sidebar__section-label">Sumber data</span>
      <a class="sidebar__source" href="https://reqres.in" target="_blank" rel="noopener">
        reqres.in ↗
      </a>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  background: var(--ink);
  color: var(--paper);
  width: 240px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 28px 20px;
  position: sticky;
  top: 0;
}

.sidebar__brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
}

.sidebar__mark {
  font-size: 22px;
  color: var(--terracotta);
}

.sidebar__brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.sidebar__brand-text strong {
  font-family: var(--font-display);
  font-size: 19px;
  letter-spacing: 0.01em;
}

.sidebar__brand-text span {
  font-size: 11px;
  color: var(--warm-gray-on-ink);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.sidebar__section-label {
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--warm-gray-on-ink);
  margin: 0 0 10px 8px;
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  color: var(--paper-dim);
  text-decoration: none;
  font-size: 14.5px;
  transition: background 0.15s ease, color 0.15s ease;
}

.sidebar__link:hover {
  background: rgba(250, 248, 245, 0.06);
  color: var(--paper);
}

.sidebar__link.is-active {
  background: var(--terracotta);
  color: var(--ink);
  font-weight: 600;
}

.sidebar__icon {
  width: 18px;
  text-align: center;
  font-size: 14px;
}

.sidebar__footer {
  margin-top: auto;
  padding-top: 24px;
  border-top: 1px solid rgba(250, 248, 245, 0.1);
}

.sidebar__source {
  display: inline-block;
  margin-left: 8px;
  color: var(--sage-light);
  font-family: var(--font-mono);
  font-size: 12.5px;
  text-decoration: none;
}

.sidebar__source:hover {
  text-decoration: underline;
}

@media (max-width: 880px) {
  .sidebar {
    display: none;
  }
}
</style>
