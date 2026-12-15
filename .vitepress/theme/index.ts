import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import EcosystemStrip from './components/EcosystemStrip.vue'
import PackageSwitcher from './components/PackageSwitcher.vue'
import StarterKits from './components/StarterKits.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-features-after': () => h('div', [h(StarterKits), h(EcosystemStrip)]),
      'sidebar-nav-before': () => h(PackageSwitcher),
    })
  },
}
