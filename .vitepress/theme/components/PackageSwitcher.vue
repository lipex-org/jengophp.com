<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'

const groups = [
  {
    text: 'Foundational & Core',
    items: [
      { slug: 'base', name: 'Base' },
      { slug: 'schema', name: 'Schema' },
      { slug: 'search', name: 'Search' },
      { slug: 'queues', name: 'Queues' },
      { slug: 'storage', name: 'Storage' },
      { slug: 'auth', name: 'Authentication' },
      { slug: 'api', name: 'API' },
    ],
  },
  {
    text: 'Real-Time & Networking',
    items: [
      { slug: 'notifications', name: 'Notifications' },
      { slug: 'pesa', name: 'Pesa (Payments)' },
      { slug: 'broadcasting', name: 'Broadcasting' },
    ],
  },
  {
    text: 'Enterprise & Media',
    items: [
      { slug: 'ai', name: 'Artificial Intelligence' },
      { slug: 'pdf', name: 'PDF' },
    ],
  },
  {
    text: 'Frontend & Tooling',
    items: [
      { slug: 'inertia', name: 'Inertia.js' },
      { slug: 'vite-plugin', name: 'Vite' },
    ],
  },
]

const { page } = useData()
const router = useRouter()

const root = ref<HTMLElement | null>(null)
const open = ref(false)

const allPackages = groups.flatMap((group) => group.items)

const current = computed(() => {
  const relative = page.value.relativePath || ''
  if (!relative.startsWith('packages/')) return ''
  const slug = relative.split('/')[1]
  return allPackages.some((pkg) => pkg.slug === slug) ? slug : ''
})

const currentName = computed(
  () => allPackages.find((pkg) => pkg.slug === current.value)?.name ?? 'Select a package'
)

function select(slug: string) {
  open.value = false
  if (slug !== current.value) {
    router.go(withBase(`/packages/${slug}/`))
  }
}

function onDocumentClick(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) {
    open.value = false
  }
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    open.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div v-if="current" ref="root" class="pkg-switcher">
    <span class="pkg-label">Package</span>

    <button
      type="button"
      class="pkg-button"
      :class="{ 'is-open': open }"
      aria-haspopup="listbox"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="pkg-current">{{ currentName }}</span>
      <svg
        class="pkg-chevron"
        viewBox="0 0 20 20"
        width="14"
        height="14"
        aria-hidden="true"
      >
        <path
          d="M5 7.5 10 12.5 15 7.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>

    <div v-if="open" class="pkg-menu" role="listbox" aria-label="Select a package">
      <div v-for="group in groups" :key="group.text" class="pkg-group">
        <span class="pkg-group-title">{{ group.text }}</span>
        <button
          v-for="pkg in group.items"
          :key="pkg.slug"
          type="button"
          role="option"
          class="pkg-option"
          :class="{ 'is-active': pkg.slug === current }"
          :aria-selected="pkg.slug === current"
          @click="select(pkg.slug)"
        >
          <span>{{ pkg.name }}</span>
          <svg
            v-if="pkg.slug === current"
            viewBox="0 0 20 20"
            width="13"
            height="13"
            aria-hidden="true"
          >
            <path
              d="M4 10.5 8 14.5 16 5.5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pkg-switcher {
  position: relative;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.pkg-label {
  display: block;
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

.pkg-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background-color: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s;
}

.pkg-button:hover,
.pkg-button.is-open {
  border-color: var(--vp-c-brand-1);
}

.pkg-button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

.pkg-current {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pkg-chevron {
  flex: 0 0 auto;
  color: var(--vp-c-text-3);
  transition: transform 0.2s;
}

.pkg-button.is-open .pkg-chevron {
  transform: rotate(180deg);
}

.pkg-menu {
  position: absolute;
  z-index: 20;
  top: calc(100% - 14px);
  right: 0;
  left: 0;
  max-height: 340px;
  padding: 6px;
  overflow-y: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background-color: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-2);
}

.pkg-group + .pkg-group {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--vp-c-divider);
}

.pkg-group-title {
  display: block;
  padding: 4px 8px 6px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

.pkg-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border-radius: 5px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;
}

.pkg-option:hover {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.pkg-option.is-active {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.pkg-option:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}
</style>
