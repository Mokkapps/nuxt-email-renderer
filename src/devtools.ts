import { existsSync } from 'node:fs'
import type { Nuxt } from 'nuxt/schema'
import type { Resolver } from '@nuxt/kit'
import { addCustomTab } from '@nuxt/devtools-kit'

const DEVTOOLS_UI_ROUTE = '/__nuxt-email-renderer'
const DEVTOOLS_UI_LOCAL_PORT = 3300

export function setupDevToolsUI(nuxt: Nuxt, resolver: Resolver) {
  const clientPath = resolver.resolve('./client')

  // The published package ships a prebuilt client.
  if (existsSync(clientPath)) {
    nuxt.hook('nitro:config', (config) => {
      // A Vite middleware mounted here also claims the nested API routes on Nuxt 5.
      const nitro = config as import('nitropack/types').NitroConfig
      nitro.publicAssets ||= []
      nitro.publicAssets.push({ dir: clientPath, baseURL: DEVTOOLS_UI_ROUTE, fallthrough: true, maxAge: 0 })
    })
  }
  // In this repository, `pnpm client:dev` serves the client on a separate port.
  else {
    nuxt.hook('vite:extendConfig', (config) => {
      const vite = config as import('vite').UserConfig
      vite.server ||= {}
      vite.server.proxy ||= {}
      // Everything except the dev API, which this server handles.
      vite.server.proxy[`^${DEVTOOLS_UI_ROUTE}(?!/api/)`] = {
        target: `http://localhost:${DEVTOOLS_UI_LOCAL_PORT}${DEVTOOLS_UI_ROUTE}`,
        changeOrigin: true,
        followRedirects: true,
        rewrite: path => path.replace(DEVTOOLS_UI_ROUTE, ''),
      }
    })
  }

  addCustomTab({
    name: 'nuxt-email-renderer',
    title: 'Nuxt Email Renderer',
    icon: 'twemoji:incoming-envelope',
    view: {
      type: 'iframe',
      src: DEVTOOLS_UI_ROUTE,
    },
  }, nuxt)
}
