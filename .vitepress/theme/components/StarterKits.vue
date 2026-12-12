<script setup lang="ts">
import { withBase } from 'vitepress'

const kits = [
  {
    name: 'Default',
    tag: 'PHP + Tailwind',
    text: 'Server-rendered PHP views. The smallest kit, with no JavaScript framework.',
    command: 'jengo new my-app --kit=default',
    link: '/guide/starter-kits/default.html',
    accent: '#10b981',
  },
  {
    name: 'React 19',
    tag: 'Inertia SPA',
    text: 'React pages with Inertia.js. Good for dashboards and apps with a lot of interaction.',
    command: 'jengo new my-app --kit=react',
    link: '/guide/starter-kits/react.html',
    accent: '#38bdf8',
  },
  {
    name: 'Vue 3',
    tag: 'Inertia SPA',
    text: 'Vue pages with Inertia.js. Easy to read, and easy to grow over time.',
    command: 'jengo new my-app --kit=vue',
    link: '/guide/starter-kits/vue.html',
    accent: '#42b883',
  },
  {
    name: 'Svelte 5',
    tag: 'Inertia SPA',
    text: 'Svelte pages with Inertia.js. Small bundles and fast first paint.',
    command: 'jengo new my-app --kit=svelte',
    link: '/guide/starter-kits/svelte.html',
    accent: '#ff5c00',
  },
]

const steps = [
  { title: 'Install the installer', command: 'composer global require jengo/installer' },
  { title: 'Run one kit command', command: 'jengo new my-app --kit=react' },
  { title: 'Start the app', command: 'cd my-app && jengo dev' },
]
</script>

<template>
  <section class="sk">
    <div class="sk-inner">
      <div class="sk-head">
        <h2>Choose your starter kit</h2>
        <p>
          Each kit creates a complete application: CodeIgniter 4, Vite, Tailwind CSS, SQLite,
          an initial Git commit, and the folder layout that the docs use.
        </p>
      </div>

      <div class="sk-grid">
        <a
          v-for="kit in kits"
          :key="kit.name"
          :href="withBase(kit.link)"
          class="sk-card"
        >
          <span
            class="sk-tag"
            :style="{ color: kit.accent, borderColor: kit.accent + '40', background: kit.accent + '14' }"
          >
            {{ kit.tag }}
          </span>
          <h3>{{ kit.name }}</h3>
          <p>{{ kit.text }}</p>
          <code>{{ kit.command }}</code>
          <span class="sk-more">Open the guide <span aria-hidden="true">→</span></span>
        </a>
      </div>

      <div class="sk-steps">
        <div v-for="(step, i) in steps" :key="step.title" class="sk-step">
          <span class="sk-num">{{ i + 1 }}</span>
          <div>
            <strong>{{ step.title }}</strong>
            <code>{{ step.command }}</code>
          </div>
        </div>
      </div>

      <p class="sk-foot">
        Not sure which kit fits?
        <a :href="withBase('/guide/starter-kits/')">Compare all four kits</a>
        or
        <a :href="withBase('/guide/getting-started')">read the quick start</a>.
      </p>
    </div>
  </section>
</template>

<style scoped>
.sk {
  padding: 48px 24px 24px;
}

.sk-inner {
  max-width: 1152px;
  margin: 0 auto;
}

.sk-head {
  max-width: 720px;
  margin: 0 auto 32px;
  text-align: center;
}

.sk-head h2 {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}

.sk-head p {
  margin-top: 10px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.sk-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(232px, 1fr));
  gap: 16px;
}

.sk-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s, transform 0.2s;
}

.sk-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.sk-tag {
  align-self: flex-start;
  padding: 2px 8px;
  border: 1px solid;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.sk-card h3 {
  font-size: 18px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.sk-card p {
  flex: 1;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.sk-card code,
.sk-step code {
  display: block;
  padding: 8px 10px;
  overflow-x: auto;
  border-radius: 6px;
  background: var(--vp-code-block-bg);
  color: var(--vp-c-text-1);
  font-size: 12px;
  white-space: nowrap;
}

.sk-more {
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.sk-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
  margin-top: 32px;
  padding-top: 28px;
  border-top: 1px solid var(--vp-c-divider);
}

.sk-step {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.sk-step strong {
  display: block;
  margin-bottom: 6px;
  font-size: 13.5px;
  color: var(--vp-c-text-1);
}

.sk-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex: 0 0 24px;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
}

.sk-step > div {
  min-width: 0;
  flex: 1;
}

.sk-foot {
  margin-top: 28px;
  text-align: center;
  font-size: 13.5px;
  color: var(--vp-c-text-2);
}

.sk-foot a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
