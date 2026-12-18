import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { describe, it, expect } from 'vitest'
import { setup, $fetch, useTestContext } from '@nuxt/test-utils/e2e'
import { nitroInlineAssetPlugin } from '../src/inline-asset-plugin'

describe('nitroInlineAssetPlugin', async () => {
  await setup({
    rootDir: resolve(__dirname, './fixtures/inline-asset'),
  })

  const plugin = nitroInlineAssetPlugin()

  describe('resolveId', () => {
    it('ignores imports without ?inline', async () => {
      expect(await plugin.resolveId('./logo.svg')).toBeNull()
      expect(await plugin.resolveId('./logo.svg', '/some/importer.ts')).toBeNull()
      expect(await plugin.resolveId('/abs/logo.svg')).toBeNull()
    })

    it('resolves relative ?inline imports against the importer directory', async () => {
      expect(await plugin.resolveId('./assets/logo.svg?inline', '/some/dir/importer.ts'))
        .toBe('/some/dir/assets/logo.svg?inline')
    })

    it('returns null for relative ?inline import without an importer', async () => {
      expect(await plugin.resolveId('./assets/logo.svg?inline')).toBeNull()
    })

    it('passes through absolute ?inline imports unchanged', async () => {
      expect(await plugin.resolveId('/abs/logo.svg?inline'))
        .toBe('/abs/logo.svg?inline')
    })

    it('returns null for non-relative, non-absolute source with ?inline', async () => {
      expect(await plugin.resolveId('logo.svg?inline')).toBeNull()
      expect(await plugin.resolveId('some-package/logo.svg?inline')).toBeNull()
      expect(await plugin.resolveId('logo.svg?inline', '/some/importer.ts')).toBeNull()
    })

    it('resolves plain relative and absolute .css imports as ?inline', async () => {
      expect(await plugin.resolveId('./css/brand.css', '/some/dir/importer.vue'))
        .toBe('/some/dir/css/brand.css?inline')
      expect(await plugin.resolveId('/abs/brand.css')).toBe('/abs/brand.css?inline')
    })

    it('resolves aliased plain .css imports through the ?inline form', async () => {
      const calls: unknown[][] = []
      const context = {
        resolve: async (...args: unknown[]) => {
          calls.push(args)
          return { id: '/project/assets/email.css?inline' }
        },
      }
      expect(await plugin.resolveId.call(context, '~/assets/email.css', '/project/emails/A.vue'))
        .toBe('/project/assets/email.css?inline')
      expect(calls).toEqual([['~/assets/email.css?inline', '/project/emails/A.vue', { skipSelf: true }]])
    })
  })

  describe('load', () => {
    it('ignores ids without ?inline', async () => {
      expect(await plugin.load('/some/file.svg')).toBeNull()
    })

    it('returns null for unsupported file extensions', async () => {
      expect(await plugin.load('/some/file.txt?inline')).toBeNull()
      expect(await plugin.load('/some/file.pdf?inline')).toBeNull()
      expect(await plugin.load('/some/file.html?inline')).toBeNull()
    })

    it('returns a base64 data URL module for a supported image file', async () => {
      const svgPath = resolve(__dirname, 'fixtures/inline-asset/emails/assets/logo.svg')
      const result = await plugin.load(`${svgPath}?inline`)

      expect(result).toContain('export default "data:image/svg+xml;base64,')
      expect(result).toMatch(/";$/)
    })

    it('returns raw CSS string module for a .css file', async () => {
      const cssPath = resolve(__dirname, 'fixtures/inline-asset/emails/css/brand.css')
      const result = await plugin.load(`${cssPath}?inline`)

      expect(result).toContain('export default ')
      expect(result).toContain('--brand-color')
    })
  })

  it('inlines supported local assets imported with ?inline in rendered email', async () => {
    const { html: response } = await $fetch<{ html: string }>('/api/send-email', {
      method: 'POST',
      body: { name: 'InlineAsset' },
    })
    expect(response).toContain('<!DOCTYPE html')
    expect(response).toContain('data:image/svg+xml;base64,')
    expect(response).toContain('alt="Inline Logo"')
  })

  it('inlines CSS files imported with ?inline in rendered email', async () => {
    const { html: response } = await $fetch<{ html: string }>('/api/send-email', {
      method: 'POST',
      body: { name: 'InlineCss' },
    })
    expect(response).toContain('<!DOCTYPE html')
    expect(response).toContain('--brand-color')
    expect(response).toContain('data-id="__nuxt-email-style"')
  })

  it('inlines CSS files imported without ?inline in rendered email', async () => {
    const { html: response } = await $fetch<{ html: string }>('/api/send-email', {
      method: 'POST',
      body: { name: 'PlainCss' },
    })
    expect(response).toContain('--brand-color')
    expect(response).toContain('Plain CSS import test')
  })

  // Nitro's raw plugin marks such chunks, which disables `import.meta` rewriting in them (#86).
  it('keeps ROLLUP_NO_REPLACE out of the server build', async () => {
    const serverDir = join(useTestContext().nuxt!.options.nitro.output!.dir!, 'server')
    const files = await readdir(serverDir, { recursive: true })
    for (const file of files.filter(file => file.endsWith('.mjs'))) {
      expect(await readFile(join(serverDir, file), 'utf8'), file).not.toContain('ROLLUP_NO_REPLACE')
    }
  })
})
