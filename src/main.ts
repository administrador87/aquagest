import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { registerSW } from 'virtual:pwa-register'
import App from '@/App.vue'
import router from '@/router'
import { useSyncStore } from '@/stores/sync'
import '@/utils/chartSetup'
import '@/style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

useSyncStore().iniciar()

app.mount('#app')

// A app instalada (PWA) fica aberta dias seguidos com a versão em cache. Procurar uma versão nova
// ao abrir/voltar à app e a cada 30 min; com registerType 'autoUpdate', quando o novo service
// worker assume o controlo a página recarrega sozinha — sem o utilizador ter de limpar a cache.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registo) {
    if (!registo) return
    const procurarAtualizacao = () => {
      if (navigator.onLine) registo.update().catch(() => {})
    }
    setInterval(procurarAtualizacao, 30 * 60 * 1000)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') procurarAtualizacao()
    })
  },
})
