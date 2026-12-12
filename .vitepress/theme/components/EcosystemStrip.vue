<script setup lang="ts">
import { withBase } from 'vitepress'

const packages = [
  { name: 'Auth', slug: 'auth' },
  { name: 'API', slug: 'api' },
  { name: 'Schema', slug: 'schema' },
  { name: 'Search', slug: 'search' },
  { name: 'Queues', slug: 'queues' },
  { name: 'Storage', slug: 'storage' },
  { name: 'Notifications', slug: 'notifications' },
  { name: 'Payments', slug: 'pesa' },
  { name: 'Broadcasting', slug: 'broadcasting' },
  { name: 'AI', slug: 'ai' },
  { name: 'PDF', slug: 'pdf' },
  { name: 'Inertia.js', slug: 'inertia' },
  { name: 'Vite', slug: 'vite-plugin' },
  { name: 'Base', slug: 'base' },
]
</script>

<template>
  <section class="eco">
    <div class="eco-inner">
      <h2>One ecosystem, many packages</h2>
      <p class="eco-sub">
        Start with a kit. Then add only what your app needs. Each package installs and
        configures itself.
      </p>

      <ul class="eco-pills">
        <li v-for="pkg in packages" :key="pkg.slug">
          <a :href="withBase(`/packages/${pkg.slug}/`)">{{ pkg.name }}</a>
        </li>
      </ul>

      <p class="eco-cmd"><code>php spark jengo:install &lt;package&gt;</code></p>

      <p class="eco-foot">
        <a :href="withBase('/packages/base/')">Browse the package docs <span aria-hidden="true">→</span></a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.eco {
  padding: 8px 24px 64px;
}

.eco-inner {
  max-width: 960px;
  margin: 0 auto;
  padding-top: 32px;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}

.eco h2 {
  font-size: 23px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--vp-c-text-1);
}

.eco-sub {
  max-width: 560px;
  margin: 8px auto 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.eco-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 22px auto 0;
  padding: 0;
  list-style: none;
}

.eco-pills a {
  display: inline-block;
  padding: 5px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 600;
  transition: border-color 0.2s, color 0.2s;
}

.eco-pills a:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.eco-cmd {
  margin-top: 22px;
}

.eco-cmd code {
  display: inline-block;
  padding: 7px 12px;
  border-radius: 6px;
  background: var(--vp-code-block-bg);
  color: var(--vp-c-text-1);
  font-size: 12.5px;
}

.eco-foot {
  margin-top: 16px;
  font-size: 13.5px;
}

.eco-foot a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
